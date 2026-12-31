import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  OperationType,
  auth,
  googleProvider,
  handleFirestoreError,
  loadFirestore,
} from '../lib/firebase';
import {
  AgeBand,
  MONTHLY_PRICE_INR,
  ModuleEntitlementRecord,
  ModuleId,
  PaidModuleId,
  PaymentMethod,
  PaymentMode,
  PaymentOrderRecord,
  PlanId,
  SUBSCRIPTION_DAYS,
  UserProfileRecord,
  VALIDATION_LIMITS,
  getPlanById,
} from '../lib/plans';
import type { PaymentResultData } from '../components/payments/PaymentResultPage';
import { teardownCloudSync } from '../utils/cloudSync';

function createTrackingReference(prefix: 'PAY-CNL' | 'PAY-ERR' | 'PAY-CHK'): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${datePart}-${rand}`;
}

export interface SignupConsentPayload {
  ageBand: AgeBand;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfileRecord | null;
  entitlements: Set<PaidModuleId>;
  orders: PaymentOrderRecord[];
  isAdmin: boolean;
  subscriptionExpiresAt: Date | null;
  isSubscriptionActive: boolean;
  paymentMode: PaymentMode;
  loadingAccountData: boolean;
  pendingStripeBanner: { ok: boolean; message: string } | null;
  dismissStripeBanner: () => void;
  paymentResult: PaymentResultData | null;
  setPaymentResult: (result: PaymentResultData | null) => void;
  dismissPaymentResult: () => void;
  paymentModal: { open: boolean; planId: PlanId; tab: 'plans' | 'history' };
  openPaymentModal: (planId?: PlanId, tab?: 'plans' | 'history') => void;
  closePaymentModal: () => void;
  hasModuleAccess: (moduleId: ModuleId) => boolean;
  hasFullModuleAccess: (moduleId: ModuleId) => boolean;
  signInWithGoogle: (consent?: SignupConsentPayload) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (
    displayName: string,
    email: string,
    password: string,
    consent?: SignupConsentPayload
  ) => Promise<void>;
  sendResetEmail: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  signOutUser: () => Promise<void>;
  deleteMyAccount: () => Promise<{
    ok: boolean;
    requiresRecentLogin?: boolean;
    error?: string;
  }>;
  completePurchase: (
    planId: PlanId,
    method: Exclude<PaymentMethod, 'stripe_checkout' | 'razorpay_checkout'>
  ) => Promise<{
    ok: boolean;
    redirected?: boolean;
    order?: PaymentOrderRecord;
    error?: string;
  }>;
  refreshAccountData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function formatAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please check your credentials and try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before finishing. Please try again.';
    case 'auth/cancelled-popup-request':
      return 'Another sign-in popup was opened. Please close extra popups and try again.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in popup. Please allow popups for this site and click Continue with Google again.';
    case 'auth/unauthorized-domain': {
      const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
      return `Sign-in is blocked because "${host}" is not yet in Firebase Console → Authentication → Settings → Authorized domains.`;
    }
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method. Please sign in with email & password instead.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact support.';
    case 'auth/invalid-api-key':
      return 'Firebase configuration error (invalid API key). Please check the app settings.';
    case 'auth/internal-error':
      return 'Authentication service returned an unexpected error. Please allow popups/cookies and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment before trying again.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled yet in Firebase Console (Authentication → Sign-in method). Please enable Google and Email/Password there.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and try again.';
    case 'auth/requires-recent-login':
      return 'For your security, please sign out and sign back in before retrying this action.';
    default:
      return code
        ? `Unable to complete authentication (${code}). Please try again.`
        : 'Unable to complete authentication. Please try again.';
  }
}

function safeHttpsPhotoUrl(raw: string | null | undefined): string | undefined {
  if (!raw || raw.length > VALIDATION_LIMITS.photoUrlMax) return undefined;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

function isSafeStripeCheckoutUrl(raw: string | undefined): raw is string {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'checkout.stripe.com' || parsed.hostname.endsWith('.stripe.com'))
    );
  } catch {
    return false;
  }
}

function sanitizeDisplayName(raw: string | null | undefined, email: string | null | undefined): string {
  const candidate = (raw ?? '').trim() || (email ? email.split('@')[0] : 'CA Student');
  return candidate.slice(0, VALIDATION_LIMITS.displayNameMax) || 'CA Student';
}

function toDate(value: unknown): Date | null {
  if (
    value !== null &&
    typeof value === 'object' &&
    'toDate' in value &&
    typeof (value as { toDate?: unknown }).toDate === 'function'
  ) {
    const dt = (value as { toDate: () => Date }).toDate();
    return Number.isNaN(dt.getTime()) ? null : dt;
  }
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  return null;
}

function toIsoString(value: unknown): string {
  const dt = toDate(value);
  return dt ? dt.toISOString() : new Date().toISOString();
}

function computeFallbackPeriodEnd(): Date {
  return new Date(Date.now() + SUBSCRIPTION_DAYS * 24 * 60 * 60 * 1000);
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [entitlements, setEntitlements] = useState<Set<PaidModuleId>>(new Set());
  const [subscriptionExpiresAt, setSubscriptionExpiresAt] = useState<Date | null>(null);
  const [orders, setOrders] = useState<PaymentOrderRecord[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [paymentMode, setPaymentMode] = useState<PaymentMode>('sandbox');
  const [loadingAccountData, setLoadingAccountData] = useState(false);
  const [pendingStripeBanner, setPendingStripeBanner] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [paymentResult, setPaymentResult] = useState<PaymentResultData | null>(null);
  const [paymentModal, setPaymentModal] = useState<{
    open: boolean;
    planId: PlanId;
    tab: 'plans' | 'history';
  }>({ open: false, planId: 'monthly-all-access', tab: 'plans' });
  const verifiedSessionRef = useRef<string | null>(null);
  const pendingConsentRef = useRef<SignupConsentPayload | null>(null);

  const openPaymentModal = useCallback(
    (planId: PlanId = 'monthly-all-access', tab: 'plans' | 'history' = 'plans') => {
      setPaymentModal({ open: true, planId, tab });
    },
    []
  );
  const closePaymentModal = useCallback(() => {
    setPaymentModal((prev) => ({ ...prev, open: false }));
  }, []);

  // Load server payment configuration (stripe vs sandbox) once
  useEffect(() => {
    let active = true;
    fetch('/api/payments/config')
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { mode?: PaymentMode };
        if (
          active &&
          (data.mode === 'razorpay' || data.mode === 'stripe' || data.mode === 'sandbox')
        ) {
          setPaymentMode(data.mode);
        }
      })
      .catch(() => {
        // Default safely to sandbox mode if config endpoint is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const syncUserAndLoadData = useCallback(async (firebaseUser: User) => {
    setLoadingAccountData(true);
    const uid = firebaseUser.uid;
    const userDocPath = `users/${uid}`;

    try {
      const { db, fs } = await loadFirestore();
      const { collection, doc, getDoc, getDocs, limit, orderBy, query, serverTimestamp, setDoc } = fs;
      // 1. Ensure user profile exists (retry once if Firestore is briefly reconnecting)
      const userRef = doc(db, 'users', uid);
      let userSnap;
      try {
        try {
          userSnap = await getDoc(userRef);
        } catch (firstErr) {
          const code =
            typeof firstErr === 'object' && firstErr !== null && 'code' in firstErr
              ? String((firstErr as { code: unknown }).code)
              : '';
          const msg = firstErr instanceof Error ? firstErr.message : String(firstErr);
          if (code === 'unavailable' || /the client is offline|unavailable/i.test(msg)) {
            await new Promise((r) => setTimeout(r, 700));
            userSnap = await getDoc(userRef);
          } else {
            throw firstErr;
          }
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, userDocPath);
      }

      if (!userSnap.exists()) {
        const providerId = firebaseUser.providerData[0]?.providerId;
        const authProvider: 'google' | 'password' =
          providerId === 'google.com' ? 'google' : 'password';
        const safeEmail = (firebaseUser.email ?? 'student@example.com').slice(
          0,
          VALIDATION_LIMITS.emailMax
        );
        const safeName = sanitizeDisplayName(firebaseUser.displayName, safeEmail);
        const pendingConsent = pendingConsentRef.current;
        pendingConsentRef.current = null;
        const safePhotoUrl = safeHttpsPhotoUrl(firebaseUser.photoURL);
        const newProfile: UserProfileRecord = {
          uid,
          displayName: safeName,
          email: safeEmail,
          authProvider,
          role: 'student',
          ...(safePhotoUrl ? { photoURL: safePhotoUrl } : {}),
          ...(pendingConsent
            ? {
                ageBand: pendingConsent.ageBand,
                consentAcceptedAt: serverTimestamp(),
              }
            : {}),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        try {
          await setDoc(userRef, newProfile);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, userDocPath);
        }
        setProfile({
          uid,
          displayName: safeName,
          email: safeEmail,
          ...(safePhotoUrl ? { photoURL: safePhotoUrl } : {}),
          authProvider,
          role: 'student',
          ...(pendingConsent
            ? {
                ageBand: pendingConsent.ageBand,
                consentAcceptedAt: new Date().toISOString(),
              }
            : {}),
        });
      } else {
        pendingConsentRef.current = null;
        setProfile(userSnap.data() as UserProfileRecord);
      }

      // 2. Verify master access strictly on the server (zero emails or hashes in client bundle)
      let masterFlag = false;
      try {
        const idToken = await firebaseUser.getIdToken();
        const masterResp = await fetch('/api/auth/master-status', {
          headers: { Authorization: `Bearer ${idToken}` },
          cache: 'no-store',
        });
        if (masterResp.ok) {
          const data = (await masterResp.json()) as { isMaster?: boolean };
          masterFlag = data.isMaster === true;
        }
      } catch {
        masterFlag = false;
      }
      if (!masterFlag) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', uid));
          masterFlag = adminSnap.exists();
        } catch {
          masterFlag = false;
        }
      }
      setIsAdmin(masterFlag);

      // 3. Load module entitlements and keep only currently active (unexpired) ones
      const entPath = `users/${uid}/entitlements`;
      try {
        const entQ = query(collection(db, entPath), limit(20));
        const entSnap = await getDocs(entQ);
        const nowMs = Date.now();
        const activeModules = new Set<PaidModuleId>();
        let latestExpiry: Date | null = null;

        entSnap.forEach((docSnap) => {
          const data = docSnap.data() as Partial<ModuleEntitlementRecord>;
          if (
            data.moduleId !== 'audit' &&
            data.moduleId !== 'law' &&
            data.moduleId !== 'fm'
          ) {
            return;
          }
          const expiresDate = toDate(data.expiresAt);
          if (expiresDate && (!latestExpiry || expiresDate.getTime() > latestExpiry.getTime())) {
            latestExpiry = expiresDate;
          }
          if (expiresDate && expiresDate.getTime() > nowMs) {
            activeModules.add(data.moduleId);
          }
        });

        setEntitlements(activeModules);
        setSubscriptionExpiresAt(latestExpiry);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, entPath);
      }

      // 4. Load order history (bounded, owner-scoped)
      const ordPath = `users/${uid}/orders`;
      try {
        const ordQ = query(
          collection(db, ordPath),
          orderBy('createdAt', 'desc'),
          limit(50)
        );
        const ordSnap = await getDocs(ordQ);
        const list: PaymentOrderRecord[] = [];
        ordSnap.forEach((docSnap) => {
          const data = docSnap.data() as PaymentOrderRecord;
          list.push({
            ...data,
            createdAtIso: toIsoString(data.createdAt),
            periodEndIso: data.periodEnd ? toIsoString(data.periodEnd) : undefined,
          });
        });
        setOrders(list);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, ordPath);
      }
    } finally {
      setLoadingAccountData(false);
    }
  }, []);

  const persistVerifiedOrderAtomic = useCallback(
    async (payload: {
      uid: string;
      orderId: string;
      planId: PlanId;
      planLabel: string;
      modulesUnlocked: PaidModuleId[];
      amountInr: number;
      method: PaymentMethod;
      paymentMode: PaymentMode;
      reference: string;
      periodEndDate: Date;
    }): Promise<PaymentOrderRecord> => {
      const {
        uid,
        orderId,
        planId,
        planLabel,
        modulesUnlocked,
        amountInr,
        method,
        paymentMode: mode,
        reference,
        periodEndDate,
      } = payload;

      const { db, fs } = await loadFirestore();
      const { Timestamp, doc, serverTimestamp, writeBatch } = fs;
      const orderRef = doc(db, 'users', uid, 'orders', orderId);
      const batch = writeBatch(db);
      const periodEndTs = Timestamp.fromDate(periodEndDate);

      const orderDoc = {
        orderId,
        uid,
        planId,
        planLabel: planLabel.slice(0, 80),
        modulesUnlocked,
        amountInr,
        billingInterval: 'month' as const,
        currency: 'INR' as const,
        method,
        paymentMode: mode,
        status: 'paid' as const,
        reference,
        periodStart: serverTimestamp(),
        periodEnd: periodEndTs,
        createdAt: serverTimestamp(),
      };
      batch.set(orderRef, orderDoc);

      for (const moduleId of modulesUnlocked) {
        const entRef = doc(db, 'users', uid, 'entitlements', moduleId);
        const entDoc: ModuleEntitlementRecord = {
          uid,
          moduleId,
          planId,
          orderId,
          paymentMode: mode,
          unlockedAt: serverTimestamp(),
          expiresAt: periodEndTs,
        };
        batch.set(entRef, entDoc);
      }

      try {
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${uid}/orders/${orderId}`);
      }

      return {
        ...orderDoc,
        createdAtIso: new Date().toISOString(),
        periodEndIso: periodEndDate.toISOString(),
      };
    },
    []
  );

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          await syncUserAndLoadData(nextUser);
        } catch {
          // Structured error already logged by handleFirestoreError
        }
      } else {
        setProfile(null);
        setEntitlements(new Set());
        setSubscriptionExpiresAt(null);
        setOrders([]);
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, [syncUserAndLoadData]);

  // Verify Stripe Checkout return redirect automatically
  useEffect(() => {
    if (!authReady || !user || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const paymentState = params.get('payment');
    const sessionId = params.get('session_id');

    if (paymentState === 'cancelled' || paymentState === 'failed') {
      const ref = createTrackingReference('PAY-CNL');
      setPaymentResult({
        status: 'failed',
        reference: ref,
        planLabel: 'Pro 30-Day Pass',
        amountInr: MONTHLY_PRICE_INR,
        method: 'stripe_checkout',
        paymentMode: 'stripe',
        timestampIso: new Date().toISOString(),
        message:
          paymentState === 'cancelled'
            ? 'Your checkout was cancelled before completion. No amount was deducted from your account.'
            : 'Your payment could not be completed. No charge was applied — you can safely try again below.',
      });
      setPendingStripeBanner(null);
      window.history.replaceState(window.history.state, '', window.location.pathname);
      return;
    }

    if (paymentState !== 'success' || !sessionId) return;
    if (verifiedSessionRef.current === sessionId) return;
    verifiedSessionRef.current = sessionId;

    void (async () => {
      try {
        const idToken = await user.getIdToken();
        const res = await fetch('/api/payments/verify-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({ sessionId }),
        });
        const data = (await res.json()) as {
          verified?: boolean;
          orderId?: string;
          reference?: string;
          planId?: PlanId;
          planLabel?: string;
          modulesUnlocked?: PaidModuleId[];
          amountInr?: number;
          method?: PaymentMethod;
          paymentMode?: PaymentMode;
          periodEndIso?: string;
          error?: string;
        };

        if (!res.ok || !data.verified || !data.orderId || !data.planId || !data.modulesUnlocked) {
          const ref = data.reference ?? createTrackingReference('PAY-ERR');
          setPaymentResult({
            status: 'failed',
            reference: ref,
            orderId: data.orderId,
            planLabel: data.planLabel ?? 'Pro 30-Day Pass',
            amountInr: data.amountInr ?? MONTHLY_PRICE_INR,
            method: data.method ?? 'stripe_checkout',
            paymentMode: 'stripe',
            timestampIso: new Date().toISOString(),
            message:
              data.error ??
              'We could not verify this payment session. Please save the reference number above and retry or contact support.',
          });
          setPendingStripeBanner(null);
          return;
        }

        const parsedEnd = data.periodEndIso ? toDate(data.periodEndIso) : null;
        const periodEndDate =
          parsedEnd && parsedEnd.getTime() > Date.now()
            ? parsedEnd
            : computeFallbackPeriodEnd();

        const { db, fs } = await loadFirestore();
        const existingOrderSnap = await fs.getDoc(fs.doc(db, 'users', user.uid, 'orders', data.orderId));
        if (!existingOrderSnap.exists()) {
          await persistVerifiedOrderAtomic({
            uid: user.uid,
            orderId: data.orderId,
            planId: data.planId,
            planLabel: data.planLabel ?? 'Pro 30-Day Pass',
            modulesUnlocked: data.modulesUnlocked,
            amountInr: data.amountInr ?? MONTHLY_PRICE_INR,
            method: data.method ?? 'stripe_checkout',
            paymentMode: 'stripe',
            reference: data.reference ?? data.orderId,
            periodEndDate,
          });
        }
        await syncUserAndLoadData(user);
        setPaymentResult({
          status: 'success',
          reference: data.reference ?? data.orderId,
          orderId: data.orderId,
          planLabel: data.planLabel ?? 'Pro 30-Day Pass',
          amountInr: data.amountInr ?? MONTHLY_PRICE_INR,
          method: data.method ?? 'stripe_checkout',
          paymentMode: 'stripe',
          periodEndIso: periodEndDate.toISOString(),
          timestampIso: new Date().toISOString(),
          message: `Thank you! Your ${data.planLabel ?? 'Pro 30-Day Pass'} is now active across all 3 tracks — Audit & Ethics, Corporate Affairs, and FM Investor’s Desk.`,
        });
        setPendingStripeBanner(null);
      } catch {
        setPaymentResult({
          status: 'failed',
          reference: createTrackingReference('PAY-ERR'),
          planLabel: 'Pro 30-Day Pass',
          amountInr: MONTHLY_PRICE_INR,
          method: 'stripe_checkout',
          paymentMode: 'stripe',
          timestampIso: new Date().toISOString(),
          message:
            'We hit a network hiccup while verifying your payment. If money was deducted, please share the reference number above with support.',
        });
        setPendingStripeBanner(null);
      } finally {
        window.history.replaceState(window.history.state, '', window.location.pathname);
      }
    })();
  }, [authReady, user, persistVerifiedOrderAtomic, syncUserAndLoadData]);

  const isSubscriptionActive = useMemo(() => {
    if (isAdmin) return true;
    return entitlements.size > 0;
  }, [entitlements, isAdmin]);

  const hasFullModuleAccess = useCallback(
    (moduleId: ModuleId): boolean => {
      if (isAdmin) return true;
      return entitlements.has(moduleId);
    },
    [entitlements, isAdmin]
  );

  const hasModuleAccess = useCallback(
    (moduleId: ModuleId): boolean => hasFullModuleAccess(moduleId),
    [hasFullModuleAccess]
  );

  const signInWithGoogle = useCallback(async (consent?: SignupConsentPayload) => {
    if (consent) {
      pendingConsentRef.current = consent;
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      pendingConsentRef.current = null;
      throw err;
    }
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  }, []);

  const signUpWithEmail = useCallback(
    async (
      displayName: string,
      email: string,
      password: string,
      consent?: SignupConsentPayload
    ) => {
      if (consent) {
        pendingConsentRef.current = consent;
      }
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const safeName = sanitizeDisplayName(displayName, email);
        await updateProfile(cred.user, { displayName: safeName });
        try {
          await sendEmailVerification(cred.user);
        } catch {
          // Non-blocking: verification email can be resent from the profile menu
        }
        try {
          await syncUserAndLoadData(cred.user);
        } catch {
          // Account creation succeeded; onAuthStateChanged will retry syncing profile data.
        }
      } catch (err) {
        pendingConsentRef.current = null;
        throw err;
      }
    },
    [syncUserAndLoadData]
  );

  const sendResetEmail = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const resendVerification = useCallback(async () => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    teardownCloudSync();
    await signOut(auth);
  }, []);

  const deleteMyAccount = useCallback(async (): Promise<{
    ok: boolean;
    requiresRecentLogin?: boolean;
    error?: string;
  }> => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      return { ok: false, error: 'You are not signed in.' };
    }

    // Check recent sign-in freshness BEFORE removing Firestore records so we
    // never wipe profile/order data if deleteUser would reject as stale.
    const lastSignInMs = currentUser.metadata.lastSignInTime
      ? new Date(currentUser.metadata.lastSignInTime).getTime()
      : 0;
    if (!lastSignInMs || Date.now() - lastSignInMs > 4.5 * 60 * 1000) {
      return {
        ok: false,
        requiresRecentLogin: true,
        error:
          'For security, please sign out and sign back in before permanently deleting your account.',
      };
    }

    const uid = currentUser.uid;
    try {
      const { db, fs } = await loadFirestore();
      const { collection, doc, getDocs, limit, query, writeBatch } = fs;
      const entSnap = await getDocs(query(collection(db, 'users', uid, 'entitlements'), limit(50)));
      const ordSnap = await getDocs(query(collection(db, 'users', uid, 'orders'), limit(400)));
      const progSnap = await getDocs(query(collection(db, 'users', uid, 'progress'), limit(20)));
      const docsToDelete = [
        ...entSnap.docs.map((d) => d.ref),
        ...ordSnap.docs.map((d) => d.ref),
        ...progSnap.docs.map((d) => d.ref),
        doc(db, 'users', uid),
      ];

      // Commit deletions in batches well under Firestore's 500-write limit
      for (let i = 0; i < docsToDelete.length; i += 400) {
        const batch = writeBatch(db);
        for (const ref of docsToDelete.slice(i, i + 400)) {
          batch.delete(ref);
        }
        await batch.commit();
      }

      teardownCloudSync();
      await deleteUser(currentUser);

      setUser(null);
      setProfile(null);
      setEntitlements(new Set());
      setSubscriptionExpiresAt(null);
      setOrders([]);
      setIsAdmin(false);

      return { ok: true };
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : '';
      if (code === 'auth/requires-recent-login') {
        return {
          ok: false,
          requiresRecentLogin: true,
          error:
            'For security, please sign out and sign back in before permanently deleting your account.',
        };
      }
      return {
        ok: false,
        error: formatAuthError(err),
      };
    }
  }, []);

  const completePurchase = useCallback(
    async (
      planId: PlanId,
      method: Exclude<PaymentMethod, 'stripe_checkout' | 'razorpay_checkout'>
    ): Promise<{
      ok: boolean;
      redirected?: boolean;
      order?: PaymentOrderRecord;
      error?: string;
    }> => {
      if (!user) {
        return { ok: false, error: 'Please sign in before subscribing.' };
      }
      const plan = getPlanById(planId);
      if (!plan) {
        return { ok: false, error: 'Selected plan does not exist.' };
      }
      if (isAdmin) {
        return { ok: false, error: 'This account already has full master access.' };
      }

      const idToken = await user.getIdToken();

      if (paymentMode === 'razorpay') {
        try {
          const orderRes = await fetch('/api/payments/razorpay/create-order', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${idToken}`,
            },
            body: JSON.stringify({ planId }),
          });
          const orderData = (await orderRes.json()) as {
            keyId?: string;
            orderId?: string;
            amountPaise?: number;
            currency?: string;
            planLabel?: string;
            error?: string;
          };
          if (!orderRes.ok || !orderData.keyId || !orderData.orderId || !orderData.amountPaise) {
            return {
              ok: false,
              error: orderData.error ?? 'Could not create Razorpay order.',
            };
          }

          type RazorpayHandlerResponse = {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          };
          type RazorpayInstance = {
            open: () => void;
            on: (event: string, cb: (payload: { error?: { description?: string } }) => void) => void;
          };
          type RazorpayCtor = new (opts: Record<string, unknown>) => RazorpayInstance;

          const loadRazorpayScript = (): Promise<boolean> =>
            new Promise((resolve) => {
              const win = window as Window & { Razorpay?: RazorpayCtor };
              if (win.Razorpay) {
                resolve(true);
                return;
              }
              const existing = document.querySelector<HTMLScriptElement>(
                'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
              );
              if (existing) {
                existing.addEventListener('load', () => resolve(Boolean(win.Razorpay)), { once: true });
                existing.addEventListener('error', () => resolve(false), { once: true });
                return;
              }
              const script = document.createElement('script');
              script.src = 'https://checkout.razorpay.com/v1/checkout.js';
              script.async = true;
              script.onload = () => resolve(Boolean(win.Razorpay));
              script.onerror = () => resolve(false);
              document.head.appendChild(script);
            });

          const loaded = await loadRazorpayScript();
          const RazorpayCheckout = (window as Window & { Razorpay?: RazorpayCtor }).Razorpay;
          if (!loaded || !RazorpayCheckout) {
            return {
              ok: false,
              error: 'Unable to load Razorpay Checkout. Please check your connection and try again.',
            };
          }

          return await new Promise((resolve) => {
            let settled = false;
            const finish = (outcome: {
              ok: boolean;
              redirected?: boolean;
              order?: PaymentOrderRecord;
              error?: string;
            }) => {
              if (settled) return;
              settled = true;
              resolve(outcome);
            };

            const rzp = new RazorpayCheckout({
              key: orderData.keyId,
              amount: orderData.amountPaise,
              currency: orderData.currency ?? 'INR',
              name: 'Chartered Seed Studio',
              description: `${orderData.planLabel ?? plan.name} — One-time 30-day access`,
              order_id: orderData.orderId,
              prefill: {
                name: profile?.displayName ?? user.displayName ?? undefined,
                email: user.email ?? undefined,
              },
              theme: { color: '#0F2942' },
              modal: {
                ondismiss: () => {
                  finish({
                    ok: false,
                    error: 'Payment window was closed before completing checkout. No amount was charged.',
                  });
                },
              },
              handler: async (response: RazorpayHandlerResponse) => {
                try {
                  const freshToken = await user.getIdToken();
                  const verifyRes = await fetch('/api/payments/razorpay/verify', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${freshToken}`,
                    },
                    body: JSON.stringify(response),
                  });
                  const verifyData = (await verifyRes.json()) as {
                    verified?: boolean;
                    orderId?: string;
                    reference?: string;
                    modulesUnlocked?: PaidModuleId[];
                    periodEndIso?: string;
                    error?: string;
                  };
                  if (
                    !verifyRes.ok ||
                    !verifyData.verified ||
                    !verifyData.orderId ||
                    !verifyData.reference ||
                    !verifyData.modulesUnlocked
                  ) {
                    finish({
                      ok: false,
                      error: verifyData.error ?? 'Razorpay payment verification failed.',
                    });
                    return;
                  }

                  const parsedEnd = verifyData.periodEndIso ? toDate(verifyData.periodEndIso) : null;
                  const periodEndDate =
                    parsedEnd && parsedEnd.getTime() > Date.now()
                      ? parsedEnd
                      : computeFallbackPeriodEnd();

                  const order = await persistVerifiedOrderAtomic({
                    uid: user.uid,
                    orderId: verifyData.orderId,
                    planId: plan.id,
                    planLabel: plan.name,
                    modulesUnlocked: plan.modulesUnlocked,
                    amountInr: plan.priceInr,
                    method: 'razorpay_checkout',
                    paymentMode: 'razorpay',
                    reference: verifyData.reference,
                    periodEndDate,
                  });

                  await syncUserAndLoadData(user);
                  finish({ ok: true, order });
                } catch (err) {
                  finish({
                    ok: false,
                    error:
                      err instanceof Error
                        ? err.message
                        : 'Unable to record verified Razorpay payment.',
                  });
                }
              },
            });

            rzp.on('payment.failed', (failure) => {
              finish({
                ok: false,
                error:
                  failure.error?.description ??
                  'Your Razorpay payment could not be completed. Please try again.',
              });
            });

            rzp.open();
          });
        } catch {
          return { ok: false, error: 'Network error while starting Razorpay checkout.' };
        }
      }

      if (paymentMode === 'stripe') {
        try {
          const res = await fetch('/api/payments/create-checkout-session', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${idToken}`,
            },
            body: JSON.stringify({ planId }),
          });
          const data = (await res.json()) as { url?: string; error?: string };
          if (!res.ok || !isSafeStripeCheckoutUrl(data.url)) {
            return { ok: false, error: data.error ?? 'Could not initiate subscription checkout.' };
          }
          window.location.assign(data.url);
          return { ok: true, redirected: true };
        } catch {
          return { ok: false, error: 'Network error while starting checkout.' };
        }
      }

      // Transparent Sandbox / Test-Mode monthly subscription flow
      try {
        const res = await fetch('/api/payments/complete-sandbox', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({ planId, method }),
        });
        const data = (await res.json()) as {
          verified?: boolean;
          orderId?: string;
          reference?: string;
          planId?: PlanId;
          planLabel?: string;
          modulesUnlocked?: PaidModuleId[];
          amountInr?: number;
          periodEndIso?: string;
          error?: string;
        };
        if (!res.ok || !data.verified || !data.orderId || !data.reference || !data.modulesUnlocked) {
          return { ok: false, error: data.error ?? 'Unable to record subscription.' };
        }

        const parsedEnd = data.periodEndIso ? toDate(data.periodEndIso) : null;
        const periodEndDate =
          parsedEnd && parsedEnd.getTime() > Date.now()
            ? parsedEnd
            : computeFallbackPeriodEnd();

        const order = await persistVerifiedOrderAtomic({
          uid: user.uid,
          orderId: data.orderId,
          planId: plan.id,
          planLabel: plan.name,
          modulesUnlocked: plan.modulesUnlocked,
          amountInr: plan.priceInr,
          method,
          paymentMode: 'sandbox',
          reference: data.reference,
          periodEndDate,
        });

        await syncUserAndLoadData(user);

        return { ok: true, order };
      } catch (err) {
        return {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : 'Unable to save subscription receipt to your account.',
        };
      }
    },
    [user, profile?.displayName, isAdmin, paymentMode, persistVerifiedOrderAtomic, syncUserAndLoadData]
  );

  const refreshAccountData = useCallback(async () => {
    if (user) {
      await syncUserAndLoadData(user);
    }
  }, [user, syncUserAndLoadData]);

  const value = useMemo<AuthContextValue>(
    () => ({
      authReady,
      user,
      profile,
      entitlements,
      orders,
      isAdmin,
      subscriptionExpiresAt,
      isSubscriptionActive,
      paymentMode,
      loadingAccountData,
      pendingStripeBanner,
      dismissStripeBanner: () => setPendingStripeBanner(null),
      paymentResult,
      setPaymentResult,
      dismissPaymentResult: () => setPaymentResult(null),
      paymentModal,
      openPaymentModal,
      closePaymentModal,
      hasModuleAccess,
      hasFullModuleAccess,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      sendResetEmail,
      resendVerification,
      signOutUser,
      deleteMyAccount,
      completePurchase,
      refreshAccountData,
    }),
    [
      authReady,
      user,
      profile,
      entitlements,
      orders,
      isAdmin,
      subscriptionExpiresAt,
      isSubscriptionActive,
      paymentMode,
      loadingAccountData,
      pendingStripeBanner,
      paymentResult,
      paymentModal,
      openPaymentModal,
      closePaymentModal,
      hasModuleAccess,
      hasFullModuleAccess,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      sendResetEmail,
      resendVerification,
      signOutUser,
      deleteMyAccount,
      completePurchase,
      refreshAccountData,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
