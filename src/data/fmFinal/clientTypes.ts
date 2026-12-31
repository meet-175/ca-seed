/**
 * Client Type Profiles, Relationship Dynamics, Governance Rules & Deterministic
 * Client Generator for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Canonical Time Model:
 *   - 1 cycle = 1 quarter (3 calendar months; 4 cycles per financial year).
 *   - `decisionCycleMin`, `decisionCycleMax`, `decisionCycleCycles`, and
 *     `relationshipAgeCycles` are strictly measured in quarterly cycles.
 *   - Only `hedgingPolicyDefault.maxTenorMonths` uses calendar months.
 *
 * Decoupling Note:
 *   - Pure data & deterministic factory module. Do NOT import from CA Inter FM
 *     (`src/types/fmInter/*` or `src/components/fm-inter/*`).
 */

import type {
  ClientProfile,
  ClientRiskProfile,
  ClientSizeBand,
  ClientType,
  HedgingPolicy,
  HiddenFactImportance,
  MandateType,
} from '../../types/fmFinal/core';

// ---------------------------------------------------------------------------
// 1. Interfaces & Canonical Lists
// ---------------------------------------------------------------------------

export type BadOutcomeResponse = 'REHIRE' | 'WALK' | 'RENEGOTIATE' | 'ESCALATE';

export interface RelationshipDynamics {
  /** 0–100 minimum trust/reputation index needed to win a new mandate. */
  trustRequiredToWin: number;
  /** Loyalty points decayed per inactive cycle without touchpoints. */
  loyaltyDecayRate: number;
  /** 0–1 probability of returning with a repeat mandate after acceptable work. */
  repeatMandateProbability: number;
  /** 0–1 probability of referring another corporate client after optimal work. */
  referralProbability: number;
  /** 0–1 willingness to accept premium fee quotes above tier median. */
  premiumPricingTolerance: number;
}

export interface HiddenFactPattern {
  pattern: string;
  importance: HiddenFactImportance;
}

export interface ClientBriefTemplate {
  commonPhrases: string[];
  hiddenFactPatterns: HiddenFactPattern[];
}

export interface FeeToleranceProfile {
  minRetainerCrPerCycle: number;
  maxRetainerCrPerCycle: number;
  maxSuccessFeePct: number;
  feeSensitivity: 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';
  description: string;
}

export interface ClientTypeProfile {
  type: ClientType;
  displayName: string;
  sectorExamples: string[];
  /** Minimum approval latency in quarterly cycles (1–4). */
  decisionCycleMin: 1 | 2 | 3 | 4;
  /** Maximum approval latency in quarterly cycles (1–4). */
  decisionCycleMax: 1 | 2 | 3 | 4;
  defaultRiskProfile: ClientRiskProfile;
  secondaryRiskProfiles: ClientRiskProfile[];
  hedgingPolicyDefault: HedgingPolicy | null;
  relationshipDynamics: RelationshipDynamics;
  briefTemplate: ClientBriefTemplate;
  preferredDeliverableFormat: string;
  responseToBadOutcome: BadOutcomeResponse;
  typicalFeeTolerance: FeeToleranceProfile;
}

export interface ClientTypeGovernanceRule {
  canBeRelatedToFirm: boolean;
  canBeAuditClient: boolean;
  prefersTiedBusiness: boolean;
  requiresBoardApproval: boolean;
}

export const ALL_CLIENT_TYPES: readonly ClientType[] = [
  'PROMOTER_FAMILY',
  'LISTED_TREASURY',
  'PE_VC_FUND',
  'PSU_GOVERNMENT',
  'MNC_SUBSIDIARY',
  'FAMILY_OFFICE',
  'STARTUP_FOUNDER',
  'DISTRESSED_SPECIAL',
] as const;

export const ALL_CLIENT_SIZE_BANDS: readonly ClientSizeBand[] = [
  'MICRO_UNDER_50CR',
  'SMALL_50_TO_250CR',
  'MID_250_TO_1000CR',
  'LARGE_1000_TO_5000CR',
  'MEGA_OVER_5000CR',
] as const;

// ---------------------------------------------------------------------------
// 2. Deterministic Local PRNG (no engine dependency from data layer)
// ---------------------------------------------------------------------------

function hashString(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length) % items.length];
}

function intBetween(rng: () => number, min: number, max: number): number {
  if (max <= min) return min;
  return min + Math.floor(rng() * (max - min + 1));
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

// ---------------------------------------------------------------------------
// 3. The 8 Canonical Client Type Profiles
// ---------------------------------------------------------------------------

export const CLIENT_TYPE_PROFILES: Readonly<Record<ClientType, ClientTypeProfile>> = {
  PROMOTER_FAMILY: {
    type: 'PROMOTER_FAMILY',
    displayName: 'Promoter-Led Business Group',
    sectorExamples: [
      'Specialty Chemicals',
      'Cement & Building Materials',
      'Textiles & Apparel Exports',
      'Auto Components',
      'Sugar & Agri-Processing',
      'Real Estate Development',
    ],
    decisionCycleMin: 1,
    decisionCycleMax: 2,
    defaultRiskProfile: 'BALANCED',
    secondaryRiskProfiles: ['RISK_TAKING', 'RISK_AVERSE'],
    hedgingPolicyDefault: {
      prescribedInstruments: ['FORWARD', 'CALL', 'PUT', 'COLLAR'],
      maxTenorMonths: 12,
    },
    relationshipDynamics: {
      trustRequiredToWin: 55,
      loyaltyDecayRate: 2.5,
      repeatMandateProbability: 0.72,
      referralProbability: 0.58,
      premiumPricingTolerance: 0.35,
    },
    briefTemplate: {
      commonPhrases: [
        'We do not want to lose family control under any structure.',
        'My uncle always used forwards only; keep it simple and practical.',
        'What is the bank saving vs the fee you are quoting us?',
        'If rupee depreciates, we export anyway—just cap our downside.',
      ],
      hiddenFactPatterns: [
        {
          pattern: 'Promoter pledge on listed group shares exceeding 35% creates margin-call risk.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Undisclosed related-party trade receivable or inter-corporate deposit inside group.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Informal family succession split requires ring-fenced cash flows post-restructuring.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Verbal comfort given to a regional lender for maintaining minimum DSCR.',
          importance: 'MINOR',
        },
      ],
    },
    preferredDeliverableFormat: 'Concise Hindi-English board note with 1-page promoter summary and clear cash-flow table',
    responseToBadOutcome: 'RENEGOTIATE',
    typicalFeeTolerance: {
      minRetainerCrPerCycle: 0.08,
      maxRetainerCrPerCycle: 0.45,
      maxSuccessFeePct: 1.5,
      feeSensitivity: 'HIGH',
      description: 'Prefers modest quarterly retainer paired with milestone or savings-linked success fees.',
    },
  },

  LISTED_TREASURY: {
    type: 'LISTED_TREASURY',
    displayName: 'Listed Corporate Treasury',
    sectorExamples: [
      'IT Services & BPM',
      'Pharmaceuticals & API',
      'Automobiles & EV',
      'Consumer Durables & FMCG',
      'Steel & Metals',
      'Telecom Infrastructure',
    ],
    decisionCycleMin: 1,
    decisionCycleMax: 3,
    defaultRiskProfile: 'HEDGE_MANDATED',
    secondaryRiskProfiles: ['RISK_AVERSE', 'BALANCED'],
    hedgingPolicyDefault: {
      prescribedInstruments: ['FORWARD', 'SWAP_IRS', 'SWAP_CCS', 'FRA', 'CAP_FLOOR', 'COLLAR'],
      maxTenorMonths: 24,
    },
    relationshipDynamics: {
      trustRequiredToWin: 65,
      loyaltyDecayRate: 3.5,
      repeatMandateProbability: 0.68,
      referralProbability: 0.34,
      premiumPricingTolerance: 0.48,
    },
    briefTemplate: {
      commonPhrases: [
        'Our Audit Committee tracks Ind AS 109 hedge effectiveness every quarter.',
        'Board policy prohibits net option selling and speculative open positions.',
        'Benchmark our effective hedge rate against the budget exchange rate.',
        'Can this structure withstand statutory auditor scrutiny and LODR disclosures?',
      ],
      hiddenFactPatterns: [
        {
          pattern: 'Existing legacy derivative mark-to-market loss has breached board stop-loss limit.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Forecasted foreign-currency revenues lack high-probability documentation under Ind AS 109.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'CFO faces upcoming quarterly earnings call and wants minimal P&L volatility.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Treasury bank line limit is 85% utilized with one consortium lender.',
          importance: 'IMPORTANT',
        },
      ],
    },
    preferredDeliverableFormat: 'Audit Committee deck with Ind AS 109 sensitivity matrix, VaR tables, and policy compliance sign-off',
    responseToBadOutcome: 'WALK',
    typicalFeeTolerance: {
      minRetainerCrPerCycle: 0.25,
      maxRetainerCrPerCycle: 1.5,
      maxSuccessFeePct: 0.75,
      feeSensitivity: 'MEDIUM',
      description: 'Budgeted annual advisory retainers; strictly resists opaque commission add-ons.',
    },
  },

  PE_VC_FUND: {
    type: 'PE_VC_FUND',
    displayName: 'Private Equity / Venture Capital Fund',
    sectorExamples: [
      'Growth Buyout Platforms',
      'Fintech & Digital Lending',
      'Healthcare Delivery & Diagnostics',
      'SaaS & Enterprise Software',
      'Specialty Retail & D2C',
      'Renewable Energy Assets',
    ],
    decisionCycleMin: 1,
    decisionCycleMax: 2,
    defaultRiskProfile: 'RISK_TAKING',
    secondaryRiskProfiles: ['SPECULATIVE', 'BALANCED'],
    hedgingPolicyDefault: null,
    relationshipDynamics: {
      trustRequiredToWin: 62,
      loyaltyDecayRate: 4.5,
      repeatMandateProbability: 0.64,
      referralProbability: 0.62,
      premiumPricingTolerance: 0.85,
    },
    briefTemplate: {
      commonPhrases: [
        'We care about net MOIC and IRR under base, upside, and downside exit multiples.',
        'Investment Committee meets on Thursday—turn around the model sensitivity by tomorrow.',
        'Show us where the arbitrage or mispricing sits versus listed Indian comps.',
        'Factor in holdco leverage, liquidation preference, and SEBI AIF compliance.',
      ],
      hiddenFactPatterns: [
        {
          pattern: 'Target fund is nearing end of deployment period and faces LP pressure to close fast.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Co-investor drag-along or tag-along clause restricts exit structure flexibility.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Management ESOP pool refresh triggers unmodelled 4–6% dilution on exit.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Competing global PE bidder already has debt underwriting lined up.',
          importance: 'MINOR',
        },
      ],
    },
    preferredDeliverableFormat: 'IC-ready financial model pack with dynamic DCF/LBO bridges, football-field chart, and red-flag memo',
    responseToBadOutcome: 'WALK',
    typicalFeeTolerance: {
      minRetainerCrPerCycle: 0.4,
      maxRetainerCrPerCycle: 2.5,
      maxSuccessFeePct: 2.5,
      feeSensitivity: 'LOW',
      description: 'Pays top-decile fees for speed, conviction, and deal certainty.',
    },
  },

  PSU_GOVERNMENT: {
    type: 'PSU_GOVERNMENT',
    displayName: 'PSU / Government Undertaking',
    sectorExamples: [
      'Power Generation & Transmission',
      'Oil, Gas & Refining',
      'Railways & Urban Transit',
      'Defence Manufacturing',
      'Ports & Shipping',
      'Public Sector Banking & NBFCs',
    ],
    decisionCycleMin: 3,
    decisionCycleMax: 4,
    defaultRiskProfile: 'RISK_AVERSE',
    secondaryRiskProfiles: ['HEDGE_MANDATED'],
    hedgingPolicyDefault: {
      prescribedInstruments: ['FORWARD', 'SWAP_IRS', 'SWAP_CCS'],
      maxTenorMonths: 18,
    },
    relationshipDynamics: {
      trustRequiredToWin: 72,
      loyaltyDecayRate: 1.5,
      repeatMandateProbability: 0.56,
      referralProbability: 0.2,
      premiumPricingTolerance: 0.12,
    },
    briefTemplate: {
      commonPhrases: [
        'Every recommendation must survive CAG audit and CVC vigilance review.',
        'Selection is strictly L1-compliant under the approved tender terms of reference.',
        'Confirm adherence to RBI/FEMA/DIPAM guidelines with exact circular references.',
        'We cannot authorize exotic derivatives or asymmetric option structures.',
      ],
      hiddenFactPatterns: [
        {
          pattern: 'Pending vigilance query on a prior hedging contract makes board ultra-cautious.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Administrative ministry directive requires capex continuity despite sub-hurdle IRR.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Board approval quorum is delayed due to upcoming CMD retirement and transition.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Sovereign-guaranteed external borrowing has specific currency-matching covenants.',
          importance: 'MINOR',
        },
      ],
    },
    preferredDeliverableFormat: 'Formal RFP-bound report with statutory citations, audit trail annexures, and conservative sensitivity case',
    responseToBadOutcome: 'ESCALATE',
    typicalFeeTolerance: {
      minRetainerCrPerCycle: 0.12,
      maxRetainerCrPerCycle: 0.65,
      maxSuccessFeePct: 0.35,
      feeSensitivity: 'VERY_HIGH',
      description: 'Fixed L1 tender fees with strict caps, zero discretionary bonus tolerance, and long receivable cycles.',
    },
  },

  MNC_SUBSIDIARY: {
    type: 'MNC_SUBSIDIARY',
    displayName: 'MNC Indian Subsidiary',
    sectorExamples: [
      'Global Capability Centres (GCC)',
      'Industrial Automation & Engineering',
      'Consumer Electronics',
      'Global Pharma Manufacturing',
      'Automotive OEMs',
      'Logistics & Cold Chain',
    ],
    decisionCycleMin: 2,
    decisionCycleMax: 4,
    defaultRiskProfile: 'HEDGE_MANDATED',
    secondaryRiskProfiles: ['RISK_AVERSE', 'BALANCED'],
    hedgingPolicyDefault: {
      prescribedInstruments: ['FORWARD', 'SWAP_IRS', 'NETTING', 'LEADING_LAGGING', 'MONEY_MARKET'],
      maxTenorMonths: 18,
    },
    relationshipDynamics: {
      trustRequiredToWin: 70,
      loyaltyDecayRate: 3.0,
      repeatMandateProbability: 0.74,
      referralProbability: 0.42,
      premiumPricingTolerance: 0.68,
    },
    briefTemplate: {
      commonPhrases: [
        'This needs regional HQ sign-off in Singapore, Zurich, or London.',
        'Ensure alignment with global treasury policy, FEMA pricing, and transfer pricing.',
        'Provide dual-currency reporting in INR and parent functional currency (USD/EUR).',
        'Our global ethics desk flags any unapproved bank counterparty immediately.',
      ],
      hiddenFactPatterns: [
        {
          pattern: 'Parent inter-company royalty/ECB pricing faces transfer-pricing scrutiny from ITAT.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Global treasury cash-pooling template conflicts with Indian FEMA outbound restrictions.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Local MD compensation is tied to INR EBITDA margin, diverging from HQ FX goals.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Parent recently issued global guidance restricting local advisory vendor spend.',
          importance: 'MINOR',
        },
      ],
    },
    preferredDeliverableFormat: 'Executive slide deck in global Big-4 template with dual-currency outputs and FEMA/TP compliance matrix',
    responseToBadOutcome: 'WALK',
    typicalFeeTolerance: {
      minRetainerCrPerCycle: 0.35,
      maxRetainerCrPerCycle: 2.0,
      maxSuccessFeePct: 1.0,
      feeSensitivity: 'LOW',
      description: 'Predictable global rate cards and timely payment for compliant, HQ-ready deliverables.',
    },
  },

  FAMILY_OFFICE: {
    type: 'FAMILY_OFFICE',
    displayName: 'Ultra-HNI Single/Multi Family Office',
    sectorExamples: [
      'Multi-Asset Wealth Allocation',
      'Private Credit & Venture Secondaries',
      'Listed Equities & Direct Deals',
      'Commercial REITs & Yields',
      'Structured Notes & AIFs',
      'Cross-Border LRS Investments',
    ],
    decisionCycleMin: 1,
    decisionCycleMax: 2,
    defaultRiskProfile: 'BALANCED',
    secondaryRiskProfiles: ['RISK_TAKING', 'RISK_AVERSE'],
    hedgingPolicyDefault: {
      prescribedInstruments: ['FUTURES', 'CALL', 'PUT', 'ETF_BASKET'],
      maxTenorMonths: 12,
    },
    relationshipDynamics: {
      trustRequiredToWin: 68,
      loyaltyDecayRate: 2.0,
      repeatMandateProbability: 0.78,
      referralProbability: 0.7,
      premiumPricingTolerance: 0.72,
    },
    briefTemplate: {
      commonPhrases: [
        'Post-tax alpha matters more than gross benchmark outperformance.',
        'Discretion is non-negotiable—never circulate our principal name in the market.',
        'Compare active mutual funds and PMS fees net of tax drag against index ETFs.',
        'We want permanent capital protection first, then opportunistic compounding.',
      ],
      hiddenFactPatterns: [
        {
          pattern: 'Principal holds concentrated legacy equity block accounting for over 60% of net worth.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Unhedged offshore LRS or feeder-fund exposure creates estate/FEMA reporting complexity.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Next-generation trustee wants higher ESG/venture allocation against CIO preference.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Near-term philanthropic commitment requires unexpected liquidity in 2 cycles.',
          importance: 'MINOR',
        },
      ],
    },
    preferredDeliverableFormat: 'Bespoke CIO memorandum with post-tax Sharpe/Sortino attribution, drawdown charts, and estate lens',
    responseToBadOutcome: 'WALK',
    typicalFeeTolerance: {
      minRetainerCrPerCycle: 0.15,
      maxRetainerCrPerCycle: 1.1,
      maxSuccessFeePct: 1.25,
      feeSensitivity: 'MEDIUM',
      description: 'Values independent fee-only conflict-free advice and pays reliably for trust.',
    },
  },

  STARTUP_FOUNDER: {
    type: 'STARTUP_FOUNDER',
    displayName: 'Venture-Backed Startup Founder',
    sectorExamples: [
      'B2B SaaS & AI Platforms',
      'Consumer Fintech & Payments',
      'D2C Brands & Quick Commerce',
      'EV Mobility & Battery Tech',
      'EdTech & Digital Health',
      'AgriTech & Supply Chain',
    ],
    decisionCycleMin: 1,
    decisionCycleMax: 1,
    defaultRiskProfile: 'SPECULATIVE',
    secondaryRiskProfiles: ['RISK_TAKING', 'BALANCED'],
    hedgingPolicyDefault: null,
    relationshipDynamics: {
      trustRequiredToWin: 45,
      loyaltyDecayRate: 5.0,
      repeatMandateProbability: 0.52,
      referralProbability: 0.66,
      premiumPricingTolerance: 0.25,
    },
    briefTemplate: {
      commonPhrases: [
        'We have 9 months of runway—how do we stretch it without a down round?',
        'Convertible note vs CCPS vs venture debt: which protects my ownership best?',
        'Rule 11UA valuation cannot break the next investor term sheet cap.',
        'Keep the model founder-friendly; investors care about ARR growth and burn multiple.',
      ],
      hiddenFactPatterns: [
        {
          pattern: 'Monthly cash burn jumped 40% recently; true runway is 2–3 months shorter than stated.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Prior seed CCPS carries a 2x participating liquidation preference and anti-dilution ratchet.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Pending GST or TDS statutory demand could stall investor due diligence.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Co-founder vesting cliff expires before the proposed Series A closing cycle.',
          importance: 'IMPORTANT',
        },
      ],
    },
    preferredDeliverableFormat: 'Crisp investor-grade narrative deck with cap-table waterfall, unit economics, and runway scenario sheet',
    responseToBadOutcome: 'RENEGOTIATE',
    typicalFeeTolerance: {
      minRetainerCrPerCycle: 0.04,
      maxRetainerCrPerCycle: 0.25,
      maxSuccessFeePct: 3.0,
      feeSensitivity: 'HIGH',
      description: 'Cash-constrained retainers offset by higher contingent success fees or equity-linked upside.',
    },
  },

  DISTRESSED_SPECIAL: {
    type: 'DISTRESSED_SPECIAL',
    displayName: 'Distressed / Special Situations Borrower',
    sectorExamples: [
      'EPC & Road Infrastructure',
      'Thermal Power & Utilities',
      'Steel & Alloy Foundries',
      'Hospitality & Aviation',
      'Retail & Apparel Chains',
      'Paper & Textile Mills',
    ],
    decisionCycleMin: 1,
    decisionCycleMax: 2,
    defaultRiskProfile: 'RISK_AVERSE',
    secondaryRiskProfiles: ['SPECULATIVE', 'BALANCED'],
    hedgingPolicyDefault: {
      prescribedInstruments: ['FORWARD', 'SWAP_IRS', 'TERM_DEBT'],
      maxTenorMonths: 6,
    },
    relationshipDynamics: {
      trustRequiredToWin: 50,
      loyaltyDecayRate: 3.5,
      repeatMandateProbability: 0.44,
      referralProbability: 0.28,
      premiumPricingTolerance: 0.55,
    },
    briefTemplate: {
      commonPhrases: [
        'Committee of Creditors needs a viable resolution plan before the 270-day IBC deadline.',
        'Model debt sustainability under a 40–60% haircut and deferred NCD coupon.',
        'We need urgent bridge liquidity before an account slips into SMA-2 / NPA.',
        'Show liquidation value vs going-concern resolution value clearly.',
      ],
      hiddenFactPatterns: [
        {
          pattern: 'Hidden contingent bank guarantee invocation threatens immediate working-capital freeze.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Forensic audit flags potential preferential or fraudulent transactions under IBC Sec 43/66.',
          importance: 'CRITICAL',
        },
        {
          pattern: 'Key plant licence or environmental clearance expires inside the turnaround horizon.',
          importance: 'IMPORTANT',
        },
        {
          pattern: 'Dissenting operational creditor is preparing an NCLT admission petition.',
          importance: 'IMPORTANT',
        },
      ],
    },
    preferredDeliverableFormat: 'CoC-ready turnaround dossier with 13-week cash-flow bridge, haircut waterfall, and IBC Sec 29A checklist',
    responseToBadOutcome: 'ESCALATE',
    typicalFeeTolerance: {
      minRetainerCrPerCycle: 0.2,
      maxRetainerCrPerCycle: 1.25,
      maxSuccessFeePct: 2.25,
      feeSensitivity: 'MEDIUM',
      description: 'Demands upfront escrow or priority CIRP-cost retainer due to counterparty default risk.',
    },
  },
};

// ---------------------------------------------------------------------------
// 4. Governance & Independence Rules Matrix
// ---------------------------------------------------------------------------

export const clientTypeRules: Readonly<Record<ClientType, ClientTypeGovernanceRule>> = {
  PROMOTER_FAMILY: {
    canBeRelatedToFirm: true,
    canBeAuditClient: true,
    prefersTiedBusiness: true,
    requiresBoardApproval: false,
  },
  LISTED_TREASURY: {
    canBeRelatedToFirm: false,
    canBeAuditClient: true,
    prefersTiedBusiness: false,
    requiresBoardApproval: true,
  },
  PE_VC_FUND: {
    canBeRelatedToFirm: true,
    canBeAuditClient: false,
    prefersTiedBusiness: true,
    requiresBoardApproval: false,
  },
  PSU_GOVERNMENT: {
    canBeRelatedToFirm: false,
    canBeAuditClient: true,
    prefersTiedBusiness: false,
    requiresBoardApproval: true,
  },
  MNC_SUBSIDIARY: {
    canBeRelatedToFirm: false,
    canBeAuditClient: true,
    prefersTiedBusiness: false,
    requiresBoardApproval: true,
  },
  FAMILY_OFFICE: {
    canBeRelatedToFirm: true,
    canBeAuditClient: false,
    prefersTiedBusiness: true,
    requiresBoardApproval: false,
  },
  STARTUP_FOUNDER: {
    canBeRelatedToFirm: true,
    canBeAuditClient: false,
    prefersTiedBusiness: false,
    requiresBoardApproval: false,
  },
  DISTRESSED_SPECIAL: {
    canBeRelatedToFirm: false,
    canBeAuditClient: false,
    prefersTiedBusiness: false,
    requiresBoardApproval: true,
  },
};

// ---------------------------------------------------------------------------
// 5. Default Risk Profile Mapping (MandateType × ClientType)
// ---------------------------------------------------------------------------

export function defaultRiskProfileFor(
  mandateType: MandateType,
  clientType: ClientType
): ClientRiskProfile {
  const profile = CLIENT_TYPE_PROFILES[clientType];

  // Hedging & interest-rate mandates
  if (
    mandateType === 'HEDGE_FOREX' ||
    mandateType === 'HEDGE_INTEREST_RATE' ||
    mandateType === 'RISK_REPORT'
  ) {
    if (clientType === 'LISTED_TREASURY' || clientType === 'MNC_SUBSIDIARY') {
      return 'HEDGE_MANDATED';
    }
    if (clientType === 'PE_VC_FUND' || clientType === 'STARTUP_FOUNDER') {
      return 'SPECULATIVE';
    }
    if (clientType === 'PSU_GOVERNMENT' || clientType === 'DISTRESSED_SPECIAL') {
      return 'RISK_AVERSE';
    }
    return 'BALANCED';
  }

  // Pure derivatives strategy
  if (mandateType === 'DERIVATIVES_STRATEGY') {
    if (clientType === 'PE_VC_FUND' || clientType === 'STARTUP_FOUNDER') {
      return 'SPECULATIVE';
    }
    if (clientType === 'FAMILY_OFFICE' || clientType === 'PROMOTER_FAMILY') {
      return 'RISK_TAKING';
    }
    if (clientType === 'LISTED_TREASURY' || clientType === 'MNC_SUBSIDIARY') {
      return 'HEDGE_MANDATED';
    }
    return 'RISK_AVERSE';
  }

  // High-conviction transaction & startup mandates
  if (mandateType === 'STARTUP_FINANCE') {
    if (clientType === 'PSU_GOVERNMENT' || clientType === 'DISTRESSED_SPECIAL') {
      return 'RISK_AVERSE';
    }
    if (clientType === 'PE_VC_FUND' || clientType === 'STARTUP_FOUNDER') {
      return 'SPECULATIVE';
    }
    return 'RISK_TAKING';
  }

  if (
    mandateType === 'M_A_STRUCTURE' ||
    mandateType === 'INTERNATIONAL_PROJECT'
  ) {
    if (clientType === 'PSU_GOVERNMENT' || clientType === 'DISTRESSED_SPECIAL') {
      return 'RISK_AVERSE';
    }
    if (clientType === 'PE_VC_FUND') {
      return 'RISK_TAKING';
    }
    if (clientType === 'STARTUP_FOUNDER') {
      return 'SPECULATIVE';
    }
    return 'BALANCED';
  }

  // Valuation, securitization & policy mandates
  if (
    mandateType === 'VALUATION_MANDATE' ||
    mandateType === 'SECURITIZATION_DEAL' ||
    mandateType === 'FINANCIAL_POLICY' ||
    mandateType === 'CAPITAL_BUDGETING_ADV'
  ) {
    if (clientType === 'PSU_GOVERNMENT' || clientType === 'DISTRESSED_SPECIAL') {
      return 'RISK_AVERSE';
    }
    if (clientType === 'LISTED_TREASURY' || clientType === 'MNC_SUBSIDIARY') {
      return mandateType === 'SECURITIZATION_DEAL' ? 'BALANCED' : 'RISK_AVERSE';
    }
    if (clientType === 'PE_VC_FUND') {
      return 'RISK_TAKING';
    }
    return 'BALANCED';
  }

  // Portfolio, mutual fund & security analysis mandates
  if (
    mandateType === 'PORTFOLIO_STRATEGY' ||
    mandateType === 'MUTUAL_FUND_EVAL' ||
    mandateType === 'SECURITY_ANALYSIS'
  ) {
    if (clientType === 'PSU_GOVERNMENT' || clientType === 'DISTRESSED_SPECIAL') {
      return 'RISK_AVERSE';
    }
    if (clientType === 'PE_VC_FUND' || clientType === 'STARTUP_FOUNDER') {
      return 'RISK_TAKING';
    }
    if (clientType === 'FAMILY_OFFICE' || clientType === 'PROMOTER_FAMILY') {
      return 'BALANCED';
    }
    return 'BALANCED';
  }

  return profile.defaultRiskProfile;
}

// ---------------------------------------------------------------------------
// 6. Deterministic Client Name Pools
// ---------------------------------------------------------------------------

const NAME_PREFIXES: Readonly<Record<ClientType, readonly string[]>> = {
  PROMOTER_FAMILY: ['Mahavir', 'Surya', 'Kaveri', 'Shreeji', 'Bharatiya', 'Deccan', 'Aravalli', 'Vardhman'],
  LISTED_TREASURY: ['IndusPeak', 'Coromandel', 'ApexCore', 'BharatGrid', 'NovaChem', 'ZenithTech', 'Meridian', 'Crestline'],
  PE_VC_FUND: ['Sahyadri Capital', 'Kala Partners', 'IndusEdge PE', 'Verve Growth', 'Lotus Creek Fund', 'Pinnacle India Fund', 'Aurelia Ventures', 'Nexus Bridge Capital'],
  PSU_GOVERNMENT: ['Rashtriya', 'Bharat', 'National', 'Hindustan', 'Dakshin', 'Paschim', 'Central', 'Pragati'],
  MNC_SUBSIDIARY: ['EuroAxis India', 'PacificRim Corp India', 'NordicFlow India', 'Aether Global India', 'Helios Systems India', 'Veridian Tech India', 'Continental Dynamics India', 'Kyoto Precision India'],
  FAMILY_OFFICE: ['Mehta Legacy', 'Singhania Family', 'Rao Capital', 'Kapoor Sovereign', 'Desai Heritage', 'Kothari Family', 'Nair Private', 'Bajaj Estate'],
  STARTUP_FOUNDER: ['FluxPay', 'KisanLoop', 'StackNova', 'VoltRide', 'MedBridge', 'QuickCart', 'CloudKatha', 'FinMint'],
  DISTRESSED_SPECIAL: ['Deccan Infra', 'Eastern Alloys', 'Ganga Thermal', 'Crown Textiles', 'Vindhya EPC', 'Monarch Hospitality', 'Sterling Paper', 'Horizon Carriers'],
};

const NAME_SUFFIXES: Readonly<Record<ClientType, readonly string[]>> = {
  PROMOTER_FAMILY: ['Industries Ltd', 'Holdings Pvt Ltd', 'Group', 'Agro Ltd', 'Chemicals Ltd', 'Mills Ltd'],
  LISTED_TREASURY: ['Limited', 'Enterprises Ltd', 'Global Ltd', 'Corp Ltd', 'Pharma Ltd', 'Motors Ltd'],
  PE_VC_FUND: ['Fund III', 'Fund IV', 'Opportunities Fund', 'Growth Partners', 'AIF Category II', 'Buyout LP'],
  PSU_GOVERNMENT: ['Power Corp Ltd', 'Energy Undertaking', 'Infra Authority', 'Heavy Engg Ltd', 'Ports Corp', 'Petroleum Ltd'],
  MNC_SUBSIDIARY: ['Pvt Ltd', 'Global Services Pvt Ltd', 'Manufacturing India Ltd', 'Mobility Pvt Ltd', 'Solutions Pvt Ltd'],
  FAMILY_OFFICE: ['LLP', 'Private Office', 'Investment Trust', 'Holdings LLP'],
  STARTUP_FOUNDER: ['Technologies Pvt Ltd', 'Labs Pvt Ltd', 'AI Pvt Ltd', 'Fintech Pvt Ltd', 'Commerce Pvt Ltd'],
  DISTRESSED_SPECIAL: ['Projects Ltd (Under Resolution)', 'Steels Ltd', 'Power Ltd', 'Exports Ltd', 'Infrastructure Ltd'],
};

const SIZE_BAND_LOYALTY_MOD: Readonly<Record<ClientSizeBand, number>> = {
  MICRO_UNDER_50CR: -4,
  SMALL_50_TO_250CR: 0,
  MID_250_TO_1000CR: 3,
  LARGE_1000_TO_5000CR: 6,
  MEGA_OVER_5000CR: 8,
};

// ---------------------------------------------------------------------------
// 7. Deterministic Client Profile Generator
// ---------------------------------------------------------------------------

/**
 * Deterministically generates a `ClientProfile` matching the selected
 * `clientType` and `sizeBand`. Same `(seed, clientType, sizeBand)` always
 * produces the exact same `ClientProfile`.
 */
export function generateClient(
  seed: number | string,
  clientType: ClientType,
  sizeBand: ClientSizeBand
): ClientProfile {
  const rng = mulberry32(hashString(`client:${seed}:${clientType}:${sizeBand}`));
  const profile = CLIENT_TYPE_PROFILES[clientType];
  const rules = clientTypeRules[clientType];

  const prefix = pick(rng, NAME_PREFIXES[clientType]);
  const suffix = pick(rng, NAME_SUFFIXES[clientType]);
  const name = `${prefix} ${suffix}`.trim();
  const sector = pick(rng, profile.sectorExamples);

  // Pick default risk profile 70% of the time, secondary otherwise.
  const useSecondary = rng() >= 0.7 && profile.secondaryRiskProfiles.length > 0;
  const riskProfile: ClientRiskProfile = useSecondary
    ? pick(rng, profile.secondaryRiskProfiles)
    : profile.defaultRiskProfile;

  const rawCycle = intBetween(rng, profile.decisionCycleMin, profile.decisionCycleMax);
  const decisionCycleCycles = clamp(rawCycle, 1, 4) as 1 | 2 | 3 | 4;

  // Existing relationship history (can be brand-new cold client or seasoned account)
  const isReturning = rng() < profile.relationshipDynamics.repeatMandateProbability * 0.6;
  const previousMandatesCompleted = isReturning ? intBetween(rng, 1, 6) : 0;
  const relationshipAgeCycles = isReturning ? intBetween(rng, 2, 20) : 0;

  const baseLoyalty = isReturning ? intBetween(rng, 60, 88) : intBetween(rng, 38, 62);
  const loyaltyScore = clamp(baseLoyalty + SIZE_BAND_LOYALTY_MOD[sizeBand], 15, 98);

  const hedgingPolicy: HedgingPolicy | null = profile.hedgingPolicyDefault
    ? {
        prescribedInstruments: [...profile.hedgingPolicyDefault.prescribedInstruments],
        maxTenorMonths: profile.hedgingPolicyDefault.maxTenorMonths,
      }
    : null;

  const isRelatedToFirm = rules.canBeRelatedToFirm ? rng() < 0.18 : false;
  const isAuditClient = rules.canBeAuditClient ? rng() < 0.22 : false;

  const shortHash = hashString(`${seed}:${clientType}:${sizeBand}:${name}`)
    .toString(36)
    .toUpperCase()
    .slice(0, 6);

  return {
    clientId: `CLI-${clientType.slice(0, 4)}-${shortHash}`,
    name,
    clientType,
    sector,
    size: sizeBand,
    riskProfile,
    decisionCycleCycles,
    relationshipAgeCycles,
    previousMandatesCompleted,
    loyaltyScore,
    hedgingPolicy,
    isRelatedToFirm,
    isAuditClient,
  };
}

// ---------------------------------------------------------------------------
// 8. Self-Test Harness
// ---------------------------------------------------------------------------

export interface ClientTypesSelfTestResult {
  passed: boolean;
  profilesVerified: number;
  clientsGenerated: number;
  failures: string[];
}

export function selfTestClientTypes(): ClientTypesSelfTestResult {
  const failures: string[] = [];

  // 1. Verify every ClientType has a complete profile and governance rule
  for (const type of ALL_CLIENT_TYPES) {
    const profile = CLIENT_TYPE_PROFILES[type];
    const rule = clientTypeRules[type];
    if (!profile) {
      failures.push(`Missing profile for ${type}`);
      continue;
    }
    if (!rule) {
      failures.push(`Missing governance rule for ${type}`);
      continue;
    }
    if (profile.type !== type) {
      failures.push(`Profile type mismatch for ${type}: got ${profile.type}`);
    }
    if (profile.sectorExamples.length < 3) {
      failures.push(`${type} has fewer than 3 sector examples`);
    }
    if (profile.decisionCycleMin > profile.decisionCycleMax) {
      failures.push(`${type} has decisionCycleMin > decisionCycleMax`);
    }
    if (profile.briefTemplate.commonPhrases.length < 2) {
      failures.push(`${type} has insufficient brief commonPhrases`);
    }
    if (profile.briefTemplate.hiddenFactPatterns.length < 2) {
      failures.push(`${type} has insufficient hiddenFactPatterns`);
    }
    const rd = profile.relationshipDynamics;
    if (
      rd.repeatMandateProbability < 0 ||
      rd.repeatMandateProbability > 1 ||
      rd.referralProbability < 0 ||
      rd.referralProbability > 1 ||
      rd.premiumPricingTolerance < 0 ||
      rd.premiumPricingTolerance > 1
    ) {
      failures.push(`${type} relationshipDynamics probabilities out of [0, 1]`);
    }
  }

  // 2. Test generateClient determinism & rule compliance across all 8 types
  let clientsGenerated = 0;
  for (let i = 0; i < ALL_CLIENT_TYPES.length; i++) {
    const type = ALL_CLIENT_TYPES[i];
    const sizeBand = ALL_CLIENT_SIZE_BANDS[i % ALL_CLIENT_SIZE_BANDS.length];
    const c1 = generateClient('SEED-2026', type, sizeBand);
    const c2 = generateClient('SEED-2026', type, sizeBand);
    clientsGenerated += 1;

    if (JSON.stringify(c1) !== JSON.stringify(c2)) {
      failures.push(`Non-deterministic generateClient output for ${type}`);
    }
    if (c1.clientType !== type) {
      failures.push(`Generated clientType mismatch for ${type}`);
    }
    if (c1.decisionCycleCycles < 1 || c1.decisionCycleCycles > 4) {
      failures.push(`Invalid decisionCycleCycles ${c1.decisionCycleCycles} for ${type}`);
    }
    if (c1.loyaltyScore < 0 || c1.loyaltyScore > 100) {
      failures.push(`Invalid loyaltyScore ${c1.loyaltyScore} for ${type}`);
    }
    const rule = clientTypeRules[type];
    if (!rule.canBeRelatedToFirm && c1.isRelatedToFirm) {
      failures.push(`Rule violation: ${type} marked isRelatedToFirm=true`);
    }
    if (!rule.canBeAuditClient && c1.isAuditClient) {
      failures.push(`Rule violation: ${type} marked isAuditClient=true`);
    }
  }

  // 3. Spot-check defaultRiskProfileFor expectations
  if (defaultRiskProfileFor('HEDGE_FOREX', 'LISTED_TREASURY') !== 'HEDGE_MANDATED') {
    failures.push('Expected HEDGE_FOREX on LISTED_TREASURY to be HEDGE_MANDATED');
  }
  if (defaultRiskProfileFor('HEDGE_FOREX', 'PE_VC_FUND') !== 'SPECULATIVE') {
    failures.push('Expected HEDGE_FOREX on PE_VC_FUND to be SPECULATIVE');
  }
  if (defaultRiskProfileFor('HEDGE_INTEREST_RATE', 'PSU_GOVERNMENT') !== 'RISK_AVERSE') {
    failures.push('Expected HEDGE_INTEREST_RATE on PSU_GOVERNMENT to be RISK_AVERSE');
  }
  if (defaultRiskProfileFor('STARTUP_FINANCE', 'STARTUP_FOUNDER') !== 'SPECULATIVE') {
    failures.push('Expected STARTUP_FINANCE on STARTUP_FOUNDER to be SPECULATIVE');
  }

  return {
    passed: failures.length === 0,
    profilesVerified: ALL_CLIENT_TYPES.length,
    clientsGenerated,
    failures,
  };
}
