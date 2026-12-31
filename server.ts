import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import zlib from 'zlib';
import Stripe from 'stripe';
import Razorpay from 'razorpay';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type PlanId = 'monthly-all-access';
type PaidModuleId = 'audit' | 'law' | 'fm';
type SandboxMethod = 'upi' | 'card' | 'netbanking';

interface ServerPlan {
  id: PlanId;
  name: string;
  priceInr: number;
  billingInterval: 'month';
  periodDays: number;
  modulesUnlocked: PaidModuleId[];
}

const SERVER_PLANS: Record<PlanId, ServerPlan> = {
  'monthly-all-access': {
    id: 'monthly-all-access',
    name: 'Pro 30-Day Pass',
    priceInr: 99,
    billingInterval: 'month',
    periodDays: 30,
    modulesUnlocked: ['audit', 'law', 'fm'],
  },
};

// Server-only salted scrypt digests for master accounts (never bundled into client JS or returned via API).
const MASTER_DIGEST_SALT = '99dff65b9b5a6f51867f9722de19036c';
const MASTER_DIGEST_HEXES: readonly string[] = [
  '542146ed963379704866dd2a034446a67a98af08a8b9fcf0a54039beba0009be',
  '8e3b203e0aa0880512e104d11f260b045318cbba2d5d9913182756433b68e8b5',
];

const EXTRA_MASTER_EMAILS = new Set(
  (process.env.MASTER_ADMIN_EMAILS ?? '')
    .split(',')
    .map((v) => v.trim().toLowerCase())
    .filter((v) => v.length >= 3)
);

function loadFirebaseProjectId(): string {
  const fromEnv = (process.env.FIREBASE_PROJECT_ID ?? '').trim();
  if (fromEnv) return fromEnv;
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8')) as { projectId?: unknown };
      if (typeof parsed.projectId === 'string' && parsed.projectId.trim()) {
        return parsed.projectId.trim();
      }
    }
  } catch {
    // Handled gracefully below
  }
  return '';
}

const FIREBASE_PROJECT_ID = loadFirebaseProjectId();
const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
}

let cachedCerts: { certs: Record<string, string>; expiresAtMs: number; fetchedAtMs: number } | null = null;

async function fetchGooglePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (
    cachedCerts &&
    (!forceRefresh || now - cachedCerts.fetchedAtMs < 60_000) &&
    cachedCerts.expiresAtMs > now
  ) {
    return cachedCerts.certs;
  }
  const resp = await fetch(GOOGLE_CERTS_URL);
  if (!resp.ok) {
    throw new Error('Failed to fetch Firebase signing certificates.');
  }
  const certs = (await resp.json()) as Record<string, string>;
  const cacheControl = resp.headers.get('cache-control') ?? '';
  const maxAgeMatch = /max-age=(\d+)/i.exec(cacheControl);
  const ttlSec = maxAgeMatch ? Math.min(3600, Math.max(60, Number(maxAgeMatch[1]))) : 1800;
  cachedCerts = { certs, expiresAtMs: now + ttlSec * 1000, fetchedAtMs: now };
  return certs;
}

function decodeBase64UrlJson(segment: string): Record<string, unknown> | null {
  if (!/^[A-Za-z0-9_-]+$/.test(segment)) return null;
  try {
    const buf = Buffer.from(segment, 'base64url');
    const parsed = JSON.parse(buf.toString('utf8')) as unknown;
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

async function verifyFirebaseBearerToken(req: express.Request): Promise<VerifiedFirebaseUser | null> {
  if (!FIREBASE_PROJECT_ID) return null;
  const authHeader = req.headers.authorization;
  if (typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  if (token.length < 32 || token.length > 8192) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [headerB64, payloadB64, signatureB64] = parts;
  if (!/^[A-Za-z0-9_-]+$/.test(signatureB64)) return null;
  const header = decodeBase64UrlJson(headerB64);
  const payload = decodeBase64UrlJson(payloadB64);
  if (!header || !payload) return null;

  if (
    header.alg !== 'RS256' ||
    typeof header.kid !== 'string' ||
    header.kid.length === 0 ||
    header.kid.length > 128
  ) {
    return null;
  }

  let certs = await fetchGooglePublicCerts(false);
  if (!Object.prototype.hasOwnProperty.call(certs, header.kid)) {
    certs = await fetchGooglePublicCerts(true);
  }
  if (!Object.prototype.hasOwnProperty.call(certs, header.kid)) return null;
  const certPem = certs[header.kid];
  if (typeof certPem !== 'string' || !certPem.includes('BEGIN CERTIFICATE')) return null;

  const signingInput = `${headerB64}.${payloadB64}`;
  const signature = Buffer.from(signatureB64, 'base64url');
  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(signingInput);
  verifier.end();
  if (!verifier.verify(certPem, signature)) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  const exp = typeof payload.exp === 'number' ? payload.exp : 0;
  const iat = typeof payload.iat === 'number' ? payload.iat : 0;
  const aud = payload.aud;
  const iss = payload.iss;
  const sub = payload.sub;

  if (exp <= nowSec || iat > nowSec + 120 || exp - iat > 3900) return null;
  if (aud !== FIREBASE_PROJECT_ID) return null;
  if (iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) return null;
  if (typeof sub !== 'string' || !ID_PATTERN.test(sub)) return null;

  return {
    uid: sub,
    email: typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '',
    emailVerified: payload.email_verified === true,
  };
}

function scryptAsync(input: string, salt: string, keyLen: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(input, salt, keyLen, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey);
    });
  });
}

async function isMasterAccount(verified: VerifiedFirebaseUser): Promise<boolean> {
  if (!verified.emailVerified || !verified.email) return false;
  if (EXTRA_MASTER_EMAILS.has(verified.email)) return true;

  const candidate = await scryptAsync(verified.email, MASTER_DIGEST_SALT, 32);
  let matched = false;
  for (const hex of MASTER_DIGEST_HEXES) {
    const expected = Buffer.from(hex, 'hex');
    if (expected.length === candidate.length && crypto.timingSafeEqual(candidate, expected)) {
      matched = true;
    }
  }
  return matched;
}

const ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;
const SANDBOX_METHODS = new Set<SandboxMethod>(['upi', 'card', 'netbanking']);

const isProd = process.env.NODE_ENV === 'production';
const razorpayKeyId = (process.env.RAZORPAY_KEY_ID ?? '').trim();
const razorpayKeySecret = (process.env.RAZORPAY_KEY_SECRET ?? '').trim();
const razorpayWebhookSecret = (process.env.RAZORPAY_WEBHOOK_SECRET ?? '').trim();
const razorpay =
  razorpayKeyId && razorpayKeySecret
    ? new Razorpay({ key_id: razorpayKeyId, key_secret: razorpayKeySecret })
    : null;
const stripeSecretKey = (process.env.STRIPE_SECRET_KEY ?? '').trim();
const stripeWebhookSecret = (process.env.STRIPE_WEBHOOK_SECRET ?? '').trim();
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;
const sandboxAvailable = !razorpay && !stripe && !isProd;
const paymentMode: 'razorpay' | 'stripe' | 'sandbox' = razorpay
  ? 'razorpay'
  : stripe
    ? 'stripe'
    : 'sandbox';

function isValidPlanId(val: unknown): val is PlanId {
  return typeof val === 'string' && Object.prototype.hasOwnProperty.call(SERVER_PLANS, val);
}

function resolveAppOrigin(req: express.Request): string | null {
  const configured = (process.env.APP_URL ?? '').trim().replace(/\/+$/, '');
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === 'https:' || (!isProd && parsed.protocol === 'http:')) {
        return parsed.origin;
      }
    } catch {
      return null;
    }
    return null;
  }

  // Never trust arbitrary Host / X-Forwarded-Host headers in production for payment redirect URLs.
  if (isProd) return null;

  const protoHeader = String(req.headers['x-forwarded-proto'] ?? req.protocol ?? 'http')
    .split(',')[0]
    .trim();
  const hostHeader = String(req.headers['x-forwarded-host'] ?? req.headers.host ?? 'localhost:3000')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const hostOnly = hostHeader.replace(/:\d+$/, '');
  const allowedDevHost =
    hostOnly === 'localhost' ||
    hostOnly === '127.0.0.1' ||
    hostOnly === 'chartered-seed.online' ||
    hostOnly === 'www.chartered-seed.online' ||
    hostOnly.endsWith('.run.app');
  if (!allowedDevHost || !/^[a-z0-9.\-:]+$/.test(hostHeader)) {
    return 'http://localhost:3000';
  }
  const safeProto = protoHeader === 'https' ? 'https' : 'http';
  return `${safeProto}://${hostHeader}`;
}

function isSafeStripeCheckoutUrl(raw: string | null | undefined): raw is string {
  if (typeof raw !== 'string' || !raw) return false;
  try {
    const u = new URL(raw);
    return (
      u.protocol === 'https:' &&
      (u.hostname === 'checkout.stripe.com' || u.hostname.endsWith('.stripe.com'))
    );
  } catch {
    return false;
  }
}

// Memory-bounded per-IP fixed-window rate limiter to prevent CPU / API abuse.
function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, { count: number; resetAt: number }>();
  const MAX_TRACKED_KEYS = 2000;

  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const now = Date.now();
    const key = String(req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);

    if (buckets.size >= MAX_TRACKED_KEYS) {
      for (const [k, v] of buckets) {
        if (v.resetAt <= now) buckets.delete(k);
      }
      if (buckets.size >= MAX_TRACKED_KEYS) {
        const oldestKey = buckets.keys().next().value;
        if (typeof oldestKey === 'string') buckets.delete(oldestKey);
      }
    }

    const entry = buckets.get(key);
    if (!entry || entry.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (entry.count >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
      return;
    }

    entry.count += 1;
    next();
  };
}

function generateReceiptId(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `${prefix}-${stamp}-${rand}`;
}

function addDaysIso(days: number): string {
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(self)');
    if (isProd) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  const authRateLimit = createRateLimiter(30, 60_000);
  const paymentRateLimit = createRateLimiter(20, 60_000);
  const webhookRateLimit = createRateLimiter(120, 60_000);

  // Raw-body payment webhook endpoint — MUST be mounted before express.json()
  // so gateway signature verification receives the exact unparsed byte payload.
  app.post(
    '/api/payments/webhook',
    webhookRateLimit,
    express.raw({ type: 'application/json', limit: '256kb' }),
    async (req, res) => {
      if (!stripe || !stripeWebhookSecret) {
        res.status(503).json({ error: 'Payment webhook is not configured on this server.' });
        return;
      }

      const sig = req.headers['stripe-signature'];
      if (typeof sig !== 'string' || !sig.trim()) {
        res.status(400).json({ error: 'Missing webhook signature header.' });
        return;
      }

      let event: Stripe.Event;
      try {
        event = stripe.webhooks.constructEvent(req.body as Buffer, sig, stripeWebhookSecret);
      } catch (err) {
        console.error(
          'Webhook signature verification failed:',
          err instanceof Error ? err.message : String(err)
        );
        res.status(400).json({ error: 'Invalid webhook signature.' });
        return;
      }

      try {
        switch (event.type) {
          case 'checkout.session.completed': {
            // TODO (Production Launch): Plug in server-side persistence (e.g., Firebase Admin SDK
            // or database upsert) to grant/extend 30-day pass entitlement idempotently using
            // session.metadata.userId and session.metadata.planId.
            break;
          }
          case 'checkout.session.async_payment_failed': {
            // TODO (Production Launch): Notify user if an async one-time payment failed before
            // unlocking access. No autopay or recurring mandates are created on this platform.
            break;
          }
          default:
            break;
        }
        res.json({ received: true });
      } catch (err) {
        console.error('Webhook processing error:', err instanceof Error ? err.message : String(err));
        res.status(500).json({ error: 'Webhook handler error.' });
      }
    }
  );

  // Raw-body Razorpay webhook endpoint — MUST be mounted before express.json()
  // so HMAC-SHA256 signature verification receives the exact unparsed byte payload.
  app.post(
    '/api/payments/razorpay/webhook',
    webhookRateLimit,
    express.raw({ type: 'application/json', limit: '256kb' }),
    (req, res) => {
      if (!razorpay || !razorpayWebhookSecret) {
        res.status(503).json({ error: 'Razorpay webhook is not configured on this server.' });
        return;
      }

      const sig = req.headers['x-razorpay-signature'];
      if (typeof sig !== 'string' || !sig.trim()) {
        res.status(400).json({ error: 'Missing Razorpay webhook signature header.' });
        return;
      }

      const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
      const expectedHex = crypto
        .createHmac('sha256', razorpayWebhookSecret)
        .update(rawBody)
        .digest('hex');
      const providedBuf = Buffer.from(sig.trim(), 'utf8');
      const expectedBuf = Buffer.from(expectedHex, 'utf8');
      if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
        res.status(400).json({ error: 'Invalid Razorpay webhook signature.' });
        return;
      }

      try {
        const event = JSON.parse(rawBody.toString('utf8')) as { event?: string };
        switch (event.event) {
          case 'payment.captured':
          case 'order.paid': {
            // TODO (Production Launch): Optionally plug in server-side persistence using
            // Firebase Admin SDK (on non-Starter projects) for idempotent fulfillment.
            break;
          }
          case 'payment.failed': {
            break;
          }
          default:
            break;
        }
        res.json({ received: true });
      } catch {
        res.status(400).json({ error: 'Malformed webhook payload.' });
      }
    }
  );

  app.use(express.json({ limit: '16kb' }));

  // Server-side master access check (requires verified Firebase ID token; never leaks emails or hashes)
  app.get('/api/auth/master-status', authRateLimit, async (req, res) => {
    try {
      const verified = await verifyFirebaseBearerToken(req);
      if (!verified) {
        res.status(401).json({ error: 'Authentication required.' });
        return;
      }
      res.setHeader('Cache-Control', 'no-store');
      res.json({ isMaster: await isMasterAccount(verified) });
    } catch {
      res.status(503).json({ error: 'Unable to verify account status.' });
    }
  });

  // Public payment mode metadata (never exposes secrets)
  app.get('/api/payments/config', (_req, res) => {
    res.json({
      mode: paymentMode,
      sandboxAvailable,
      currency: 'INR',
      billingInterval: 'month',
      plans: Object.values(SERVER_PLANS),
    });
  });

  // Live Razorpay one-time 30-day pass order creation (no autopay / no auto-renewal)
  app.post('/api/payments/razorpay/create-order', paymentRateLimit, async (req, res) => {
    if (!razorpay || !razorpayKeyId) {
      res.status(409).json({
        error: 'Live Razorpay payments are not configured on this server.',
        mode: paymentMode,
      });
      return;
    }

    const verified = await verifyFirebaseBearerToken(req).catch(() => null);
    if (!verified) {
      res.status(401).json({ error: 'Please sign in before starting checkout.' });
      return;
    }

    const { planId } = req.body ?? {};
    if (!isValidPlanId(planId)) {
      res.status(400).json({ error: 'Invalid plan selected.' });
      return;
    }

    const plan = SERVER_PLANS[planId];
    const amountPaise = plan.priceInr * 100;
    const receipt = generateReceiptId('RZP').slice(0, 40);

    try {
      const order = await razorpay.orders.create({
        amount: amountPaise,
        currency: 'INR',
        receipt,
        notes: {
          userId: verified.uid,
          planId: plan.id,
        },
      });

      res.json({
        mode: 'razorpay',
        keyId: razorpayKeyId,
        orderId: order.id,
        amountPaise: order.amount,
        currency: order.currency,
        planId: plan.id,
        planLabel: plan.name,
        receipt,
      });
    } catch (error) {
      console.error('Razorpay order create error:', error instanceof Error ? error.message : String(error));
      res.status(502).json({ error: 'Unable to create Razorpay order. Please try again.' });
    }
  });

  // Verify completed Razorpay payment via HMAC-SHA256 signature + server-side API check
  app.post('/api/payments/razorpay/verify', paymentRateLimit, async (req, res) => {
    if (!razorpay || !razorpayKeySecret) {
      res.status(409).json({ verified: false, error: 'Live Razorpay payments are not configured.' });
      return;
    }

    const verified = await verifyFirebaseBearerToken(req).catch(() => null);
    if (!verified) {
      res.status(401).json({ verified: false, error: 'Please sign in to verify payment.' });
      return;
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body ?? {};
    if (
      typeof razorpay_order_id !== 'string' ||
      !/^order_[a-zA-Z0-9]+$/.test(razorpay_order_id) ||
      typeof razorpay_payment_id !== 'string' ||
      !/^pay_[a-zA-Z0-9]+$/.test(razorpay_payment_id) ||
      typeof razorpay_signature !== 'string' ||
      !/^[a-fA-F0-9]{64}$/.test(razorpay_signature)
    ) {
      res.status(400).json({ verified: false, error: 'Invalid Razorpay payment verification payload.' });
      return;
    }

    const expectedSig = crypto
      .createHmac('sha256', razorpayKeySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');
    const providedBuf = Buffer.from(razorpay_signature.toLowerCase(), 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
      res.status(400).json({ verified: false, error: 'Payment signature verification failed.' });
      return;
    }

    try {
      const order = await razorpay.orders.fetch(razorpay_order_id);
      const orderNotes = (order.notes ?? {}) as Record<string, unknown>;
      if (String(orderNotes.userId ?? '') !== verified.uid) {
        res.status(403).json({ verified: false, error: 'Order does not belong to this account.' });
        return;
      }

      const planId = orderNotes.planId;
      if (!isValidPlanId(planId)) {
        res.status(400).json({ verified: false, error: 'Invalid plan metadata on Razorpay order.' });
        return;
      }

      const plan = SERVER_PLANS[planId];
      const expectedPaise = plan.priceInr * 100;
      if (Number(order.amount) !== expectedPaise || String(order.currency).toUpperCase() !== 'INR') {
        res.status(400).json({ verified: false, error: 'Payment amount or currency mismatch.' });
        return;
      }

      const payment = await razorpay.payments.fetch(razorpay_payment_id);
      if (
        payment.order_id !== razorpay_order_id ||
        Number(payment.amount) !== expectedPaise ||
        String(payment.currency).toUpperCase() !== 'INR' ||
        (payment.status !== 'captured' && payment.status !== 'authorized')
      ) {
        res.status(402).json({ verified: false, error: 'Payment has not completed yet.' });
        return;
      }

      const safeRef = razorpay_payment_id.replace(/[^a-zA-Z0-9_]/g, '').slice(0, 128);
      const firestoreOrderId = `ord_rzp_${safeRef}`.slice(0, 128);
      const periodEndIso = addDaysIso(plan.periodDays);

      res.json({
        verified: true,
        orderId: firestoreOrderId,
        reference: safeRef,
        planId: plan.id,
        planLabel: plan.name,
        modulesUnlocked: plan.modulesUnlocked,
        amountInr: plan.priceInr,
        billingInterval: plan.billingInterval,
        currency: 'INR',
        method: 'razorpay_checkout',
        paymentMode: 'razorpay',
        periodEndIso,
      });
    } catch (error) {
      console.error('Razorpay verify error:', error instanceof Error ? error.message : String(error));
      res.status(502).json({ verified: false, error: 'Unable to verify payment with Razorpay.' });
    }
  });

  // Live Stripe one-time 30-day pass Checkout Session creation (no autopay / no auto-renewal)
  app.post('/api/payments/create-checkout-session', paymentRateLimit, async (req, res) => {
    if (!stripe) {
      res.status(409).json({
        error: 'Live Stripe payments are not configured on this server. Use sandbox mode.',
        mode: 'sandbox',
      });
      return;
    }

    const verified = await verifyFirebaseBearerToken(req).catch(() => null);
    if (!verified) {
      res.status(401).json({ error: 'Please sign in before starting checkout.' });
      return;
    }

    const { planId } = req.body ?? {};
    if (!isValidPlanId(planId)) {
      res.status(400).json({ error: 'Invalid plan selected.' });
      return;
    }

    const plan = SERVER_PLANS[planId];
    const origin = resolveAppOrigin(req);
    if (!origin) {
      res.status(503).json({ error: 'Application URL is not configured for live checkout.' });
      return;
    }

    try {
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        customer_email:
          verified.email && verified.email.length >= 3 && verified.email.length <= 160
            ? verified.email
            : undefined,
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: 'inr',
              unit_amount: plan.priceInr * 100,
              product_data: {
                name: `Chartered Seed Studio — ${plan.name}`,
                description:
                  'One-time 30-day full access (no autopay — manual renewal only) to Audit & Ethics, Corporate Affairs, and FM Investor’s Desk',
              },
            },
          },
        ],
        metadata: {
          userId: verified.uid,
          planId: plan.id,
        },
        success_url: `${origin}/?payment=success&session_id={CHECKOUT_SESSION_ID}&plan=${encodeURIComponent(plan.id)}`,
        cancel_url: `${origin}/?payment=cancelled`,
      });

      if (!isSafeStripeCheckoutUrl(session.url)) {
        res.status(502).json({ error: 'Invalid checkout URL returned by payment provider.' });
        return;
      }

      res.json({
        mode: 'stripe',
        sessionId: session.id,
        url: session.url,
      });
    } catch (error) {
      console.error('Stripe checkout session error:', error instanceof Error ? error.message : String(error));
      res.status(502).json({ error: 'Unable to start checkout. Please try again.' });
    }
  });

  // Verify completed Stripe one-time 30-day pass Checkout Session
  app.post('/api/payments/verify-session', paymentRateLimit, async (req, res) => {
    if (!stripe) {
      res.status(409).json({ error: 'Live Stripe payments are not configured.' });
      return;
    }

    const verified = await verifyFirebaseBearerToken(req).catch(() => null);
    if (!verified) {
      res.status(401).json({ verified: false, error: 'Please sign in to verify payment.' });
      return;
    }

    const { sessionId } = req.body ?? {};
    if (typeof sessionId !== 'string' || !/^cs_[a-zA-Z0-9_]+$/.test(sessionId)) {
      res.status(400).json({ error: 'Invalid session ID.' });
      return;
    }

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status !== 'paid') {
        res.status(402).json({ verified: false, error: 'Payment has not completed yet.' });
        return;
      }
      if (session.metadata?.userId !== verified.uid) {
        res.status(403).json({ verified: false, error: 'Session does not belong to this account.' });
        return;
      }
      const planId = session.metadata?.planId;
      if (!isValidPlanId(planId)) {
        res.status(400).json({ verified: false, error: 'Invalid plan metadata on payment session.' });
        return;
      }

      const plan = SERVER_PLANS[planId];
      const expectedPaise = plan.priceInr * 100;
      if (typeof session.amount_total !== 'number' || session.amount_total !== expectedPaise) {
        res.status(400).json({ verified: false, error: 'Payment amount mismatch.' });
        return;
      }

      const periodEndIso = addDaysIso(plan.periodDays);

      const safeRef = session.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
      const orderId = `ord_${safeRef}`.slice(0, 128);

      res.json({
        verified: true,
        orderId,
        reference: safeRef,
        planId: plan.id,
        planLabel: plan.name,
        modulesUnlocked: plan.modulesUnlocked,
        amountInr: plan.priceInr,
        billingInterval: plan.billingInterval,
        currency: 'INR',
        method: 'stripe_checkout',
        paymentMode: 'stripe',
        periodEndIso,
      });
    } catch (error) {
      console.error('Stripe verify session error:', error instanceof Error ? error.message : String(error));
      res.status(502).json({ verified: false, error: 'Unable to verify payment session.' });
    }
  });

  // Transparent Sandbox / Test-Mode one-time 30-day pass issuance when running outside production without a live gateway
  app.post('/api/payments/complete-sandbox', paymentRateLimit, async (req, res) => {
    if (isProd || razorpay || stripe) {
      res.status(403).json({
        error: isProd
          ? 'Sandbox checkout is disabled in production.'
          : 'Sandbox checkout is disabled while a live payment gateway is active.',
      });
      return;
    }

    const verified = await verifyFirebaseBearerToken(req).catch(() => null);
    if (!verified) {
      res.status(401).json({ error: 'Please sign in before completing checkout.' });
      return;
    }

    const { planId, method } = req.body ?? {};
    if (!isValidPlanId(planId)) {
      res.status(400).json({ error: 'Invalid plan selected.' });
      return;
    }
    if (typeof method !== 'string' || !SANDBOX_METHODS.has(method as SandboxMethod)) {
      res.status(400).json({ error: 'Invalid payment method selected.' });
      return;
    }

    const plan = SERVER_PLANS[planId];
    const orderId = generateReceiptId('SUB');
    const reference = generateReceiptId('SBX');
    const periodEndIso = addDaysIso(plan.periodDays);

    res.json({
      verified: true,
      orderId,
      reference,
      planId: plan.id,
      planLabel: plan.name,
      modulesUnlocked: plan.modulesUnlocked,
      amountInr: plan.priceInr,
      billingInterval: plan.billingInterval,
      currency: 'INR',
      method,
      paymentMode: 'sandbox',
      periodEndIso,
    });
  });

  // Unknown API routes return JSON 404
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    const MIME_TYPES: Record<string, string> = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.mjs': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.svg': 'image/svg+xml',
      '.xml': 'application/xml',
      '.txt': 'text/plain; charset=utf-8',
      '.wasm': 'application/wasm',
      '.webp': 'image/webp',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.woff2': 'font/woff2',
    };
    const COMPRESSIBLE_EXTS = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.xml', '.txt']);

    interface CachedAsset {
      mtimeMs: number;
      size: number;
      etag: string;
      br?: Buffer;
      gz?: Buffer;
    }
    const MAX_CACHE_BYTES = 48 * 1024 * 1024; // 48 MB memory ceiling
    let cachedBytes = 0;
    const assetCache = new Map<string, CachedAsset>();

    const rememberBuffer = (key: string, entry: CachedAsset, buf: Buffer, kind: 'br' | 'gz') => {
      if (buf.length > 6 * 1024 * 1024) return;
      while (cachedBytes + buf.length > MAX_CACHE_BYTES && assetCache.size > 0) {
        const oldestKey = assetCache.keys().next().value;
        if (!oldestKey) break;
        const old = assetCache.get(oldestKey);
        if (old?.br) cachedBytes -= old.br.length;
        if (old?.gz) cachedBytes -= old.gz.length;
        assetCache.delete(oldestKey);
      }
      if (entry[kind]) cachedBytes -= entry[kind]!.length;
      entry[kind] = buf;
      cachedBytes += buf.length;
      assetCache.set(key, entry);
    };

    const sendCompressedStatic = (req: express.Request, res: express.Response, filePath: string, isImmutable: boolean): boolean => {
      let stat: fs.Stats;
      try {
        stat = fs.statSync(filePath);
        if (!stat.isFile()) return false;
      } catch {
        return false;
      }
      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext];
      if (!contentType) return false;

      let entry = assetCache.get(filePath);
      if (!entry || entry.mtimeMs !== stat.mtimeMs || entry.size !== stat.size) {
        if (entry?.br) cachedBytes -= entry.br.length;
        if (entry?.gz) cachedBytes -= entry.gz.length;
        entry = {
          mtimeMs: stat.mtimeMs,
          size: stat.size,
          etag: `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`,
        };
        assetCache.set(filePath, entry);
      }

      res.setHeader('Content-Type', contentType);
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('ETag', entry.etag);
      res.setHeader(
        'Cache-Control',
        isImmutable ? 'public, max-age=31536000, immutable' : 'no-cache'
      );

      if (req.headers['if-none-match'] === entry.etag) {
        res.status(304).end();
        return true;
      }

      if (req.method === 'HEAD') {
        res.end();
        return true;
      }

      if (!COMPRESSIBLE_EXTS.has(ext) || stat.size < 1024) {
        res.setHeader('Content-Length', String(stat.size));
        fs.createReadStream(filePath).pipe(res);
        return true;
      }

      const acceptEncoding = String(req.headers['accept-encoding'] ?? '');
      if (acceptEncoding.includes('br')) {
        res.setHeader('Content-Encoding', 'br');
        if (entry.br) {
          res.setHeader('Content-Length', String(entry.br.length));
          res.end(entry.br);
          return true;
        }
        const raw = fs.readFileSync(filePath);
        const compressed = zlib.brotliCompressSync(raw, {
          params: { [zlib.constants.BROTLI_PARAM_QUALITY]: isImmutable ? 5 : 4 },
        });
        rememberBuffer(filePath, entry, compressed, 'br');
        res.setHeader('Content-Length', String(compressed.length));
        res.end(compressed);
        return true;
      }

      if (acceptEncoding.includes('gzip')) {
        res.setHeader('Content-Encoding', 'gzip');
        if (entry.gz) {
          res.setHeader('Content-Length', String(entry.gz.length));
          res.end(entry.gz);
          return true;
        }
        const raw = fs.readFileSync(filePath);
        const compressed = zlib.gzipSync(raw, { level: 6 });
        rememberBuffer(filePath, entry, compressed, 'gz');
        res.setHeader('Content-Length', String(compressed.length));
        res.end(compressed);
        return true;
      }

      res.setHeader('Content-Length', String(stat.size));
      fs.createReadStream(filePath).pipe(res);
      return true;
    };

    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      if (req.path.includes('\0')) {
        res.status(400).end();
        return;
      }
      const segments = req.path.split('/');
      if (segments.some((seg) => seg.startsWith('.') && seg.length > 1)) {
        res.status(403).end();
        return;
      }
      const safeRel = path.normalize(req.path).replace(/^(\.\.(\/|\\|$))+/, '');
      const candidate = path.resolve(distDir, `.${safeRel}`);
      if (
        candidate.startsWith(distDir + path.sep) &&
        fs.existsSync(candidate) &&
        fs.statSync(candidate).isFile()
      ) {
        const isAsset = safeRel.startsWith('/assets/') || safeRel.startsWith('\\assets\\');
        if (sendCompressedStatic(req, res, candidate, isAsset)) return;
      }
      next();
    });

    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          const isAsset = filePath.includes(`${path.sep}assets${path.sep}`);
          res.setHeader(
            'Cache-Control',
            isAsset ? 'public, max-age=31536000, immutable' : 'no-cache'
          );
        },
      })
    );
    app.get(/.*/, (req, res) => {
      if (sendCompressedStatic(req, res, indexHtml, false)) return;
      res.status(503).send('Application build not found.');
    });
  }

  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Chartered Seed Studio server listening on http://localhost:${port} (payments: ${paymentMode}, sandbox: ${sandboxAvailable})`);
  });
}

void createServer();
