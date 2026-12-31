export type ModuleId = 'audit' | 'law' | 'fm';
export type PaidModuleId = ModuleId;
export type PlanId = 'monthly-all-access';
export type BillingInterval = 'month';
export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'stripe_checkout' | 'razorpay_checkout';
export type PaymentMode = 'razorpay' | 'stripe' | 'sandbox';

export type AgeBand = '18_plus' | 'under_18_guardian_consented';

export const MONTHLY_PRICE_INR = 99 as const;
export const SUBSCRIPTION_DAYS = 30 as const;

/**
 * Configure GST / tax phrasing displayed alongside ₹99/30 days (SAC 999293 —
 * online education / coaching services). Toggle this string before launch
 * depending on whether your GST registration treats ₹99 as inclusive or
 * exclusive of 18% GST.
 */
export const PRICE_TAX_LABEL = 'inclusive of applicable taxes (SAC 999293)';

/**
 * Every signed-in student receives ONE large flagship module free inside
 * each of the three tracks. Purchasing the one-time 30-day pass (no autopay)
 * unlocks all remaining modules across Audit & Ethics, Corporate Affairs, and FM Desk.
 */
export const FREE_FLAGSHIP_MODULES: Record<
  ModuleId,
  {
    shortLabel: string;
    title: string;
    scope: string;
    lockedSummary: string;
  }
> = {
  audit: {
    shortLabel: '21-WP Statutory Desk',
    title: 'The Audit Desk — Full Statutory Engagement',
    scope: '5 phases · 21 working papers · SA 200–706 (~59 min)',
    lockedSummary:
      'CA Final Command Center, SA 330 Control Room, CARO/Ethics/Company Clause Checkers, C01–C40 & F01–F40 Evidence Labs, and 120+ standalone SA labs.',
  },
  law: {
    shortLabel: 'Shadow Meeting Room',
    title: 'Department 5 — The Shadow Meeting Room',
    scope: '12 core scenarios · 26 section labs · 24-type catalogue (~735 min)',
    lockedSummary:
      'Departments 1–4 & 6 (Incorporation, Share Capital, Charges, Governance, Restructuring), Public Co Track, LLP & Foreign Co, CA Final Hub & MCA Filing Desk.',
  },
  fm: {
    shortLabel: 'Core Analyst Desk',
    title: 'Core Analyst Desk (Pipeline, Analyze, Actions, Portfolio & Deliverables)',
    scope: 'Full 5-tab investment loop across real 3-year financials',
    lockedSummary:
      'Events & Info Desk, Firm P&L & LP Fundraising, Career & Firm Switch (T1–T4 / L1–L8), and Ethics & Post-Mortem with peer ranking.',
  },
};

export const FREE_AUDIT_GAME_ID = 'audit-desk-full' as const;

export const NEW_YEAR_FREE_WINDOW_DAYS = 5 as const; // January 1–5 (IST) every year

/**
 * 20 bonus Audit & Ethics modules unlocked free for everyone during the first
 * 5 days of every calendar year (Jan 1–5, IST).
 */
export const NEW_YEAR_FREE_AUDIT_GAME_IDS: ReadonlySet<string> = new Set([
  'sa330-control-room',
  'clause-checker-caro',
  'clause-checker-ethics',
  'clause-checker-company',
  'ca-final-sqc1',
  'ca-final-sa200',
  'ca-final-sa210',
  'ca-final-sa220-eqcr',
  'ca-final-sa230',
  'ca-final-sa240',
  'ca-final-sa250',
  'ca-final-sa500',
  'ca-final-sa501',
  'ca-final-sa505',
  'ca-final-sa510',
  'ca-final-sa520',
  'ca-final-sa530',
  'ca-final-sa540',
  'ca-final-sa550',
  'ca-final-sa560',
]);

export function getIstMonthDay(now: Date = new Date()): {
  year: number;
  month: number;
  day: number;
} {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === 'year')?.value ?? now.getUTCFullYear());
  const month = Number(parts.find((p) => p.type === 'month')?.value ?? now.getUTCMonth() + 1);
  const day = Number(parts.find((p) => p.type === 'day')?.value ?? now.getUTCDate());
  return { year, month, day };
}

export function isNewYearFreeEventActive(now: Date = new Date()): boolean {
  const { month, day } = getIstMonthDay(now);
  return month === 1 && day >= 1 && day <= NEW_YEAR_FREE_WINDOW_DAYS;
}

export function isAuditGameFreeNow(gameId: string, now: Date = new Date()): boolean {
  if (gameId === FREE_AUDIT_GAME_ID) return true;
  if (isNewYearFreeEventActive(now) && NEW_YEAR_FREE_AUDIT_GAME_IDS.has(gameId)) {
    return true;
  }
  return false;
}

export const VALIDATION_LIMITS = {
  displayNameMin: 1,
  displayNameMax: 80,
  emailMin: 3,
  emailMax: 160,
  photoUrlMax: 500,
  idMin: 1,
  idMax: 128,
  orderIdMin: 4,
  idPattern: /^[a-zA-Z0-9_-]+$/,
} as const;

export interface PricingPlan {
  id: PlanId;
  name: string;
  tagline: string;
  priceInr: number;
  billingInterval: BillingInterval;
  periodDays: number;
  modulesUnlocked: PaidModuleId[];
  highlights: string[];
  recommended?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'monthly-all-access',
    name: 'Pro 30-Day Pass',
    tagline: 'All 3 complete tracks · one-time 30-day pass · no autopay (manual renewal)',
    priceInr: MONTHLY_PRICE_INR,
    billingInterval: 'month',
    periodDays: SUBSCRIPTION_DAYS,
    modulesUnlocked: ['audit', 'law', 'fm'],
    recommended: true,
    highlights: [
      'Full Audit & Ethics — all 129 CA Inter & Final labs, SA 330, Clause Checkers & C01–C40 / F01–F40',
      'Full Corporate Affairs — Depts 1–6, Public Co, LLP, Foreign Co, CA Final Hub & MCA Filing Desk',
      'Full FM Investor’s Desk — all 9 executive tabs (Events, Firm & LPs, Career L1–L8, Ethics & Peer Ranking)',
      '1 large flagship module in each track remains free even if you do not subscribe',
    ],
  },
];

export function getPlanById(planId: string): PricingPlan | undefined {
  return PRICING_PLANS.find((p) => p.id === planId);
}

export function getPlanForModule(_moduleId: PaidModuleId): PlanId {
  return 'monthly-all-access';
}

export interface PaymentOrderRecord {
  orderId: string;
  uid: string;
  planId: PlanId;
  planLabel: string;
  modulesUnlocked: PaidModuleId[];
  amountInr: number;
  billingInterval: BillingInterval;
  currency: 'INR';
  method: PaymentMethod;
  paymentMode: PaymentMode;
  status: 'paid';
  reference: string;
  periodStart?: unknown;
  periodEnd?: unknown;
  periodEndIso?: string;
  createdAt?: unknown;
  createdAtIso?: string;
}

export interface ModuleEntitlementRecord {
  uid: string;
  moduleId: PaidModuleId;
  planId: PlanId;
  orderId: string;
  paymentMode: PaymentMode;
  unlockedAt?: unknown;
  expiresAt?: unknown;
}

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  authProvider: 'google' | 'password';
  role: 'student';
  ageBand?: AgeBand;
  consentAcceptedAt?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatShortDate(isoOrDate: string | Date | null | undefined): string {
  if (!isoOrDate) return '—';
  const date = typeof isoOrDate === 'string' ? new Date(isoOrDate) : isoOrDate;
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
