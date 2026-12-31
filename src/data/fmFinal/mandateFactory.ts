/**
 * Programmatic Mandate Builder Factory for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Converts compact `MandateSpec` definitions into complete, deterministic,
 * fully-typed `Mandate` objects ready for engine evaluation and UI rendering.
 *
 * Canonical Time Model:
 *   - 1 cycle = 1 quarter (3 calendar months; 4 cycles per financial year).
 *   - `tenorMonths` is in calendar months; `deadlineCycle` and `dueInCycles`
 *     are strictly in quarterly cycles.
 *
 * Decoupling Note:
 *   - Zero modifications to or imports from CA Inter FM (`src/types/fmInter/*`
 *     or `src/components/fm-inter/*`).
 */

import {
  CYCLE_MONTHS,
  type ChapterTag,
  type ClientProfile,
  type ClientRiskProfile,
  type ClientSatisfactionModel,
  type ClientSizeBand,
  type ClientType,
  type DealFrictionProfile,
  type DeliverableType,
  type EngagementChannel,
  type HiddenBriefFact,
  type Mandate,
  type MandateDataRoom,
  type MandateOutcomeState,
  type MandateStatus,
  type MandateType,
  type RegulatoryConstraints,
} from '../../types/fmFinal/core';
import {
  CLIENT_TYPE_PROFILES,
  clientTypeRules,
  defaultRiskProfileFor,
  generateClient,
} from './clientTypes';

// ---------------------------------------------------------------------------
// 1. Public Input Specification Types
// ---------------------------------------------------------------------------

export interface ExposureDetails {
  /** Primary currency pair (e.g. 'USD/INR') or rate benchmark (e.g. '6M MIBOR'). */
  underlying: string;
  /** Direction or nature of exposure (e.g. 'EXPORT_RECEIVABLE', 'FLOATING_DEBT'). */
  direction: string;
  /** Notional amount in INR crore. */
  notionalCr: number;
  /** Optional foreign currency notional (e.g. 'USD 15M'). */
  fxAmountLabel?: string;
  /** Spot exchange rate or current floating rate (%). */
  spotOrCurrentRate: number;
  /** Forward rate or par swap rate (%). */
  forwardOrBenchmarkRate?: number;
  /** Implied annualized volatility (%) where options/swaptions apply. */
  impliedVolPct?: number;
  /** Domestic risk-free / borrowing rate (%). */
  domesticRatePct?: number;
  /** Foreign interest rate (%) for FX parity / money-market hedges. */
  foreignRatePct?: number;
  /** Extra variant tag (e.g. 'ALM_MISMATCH', 'CORPORATE_BOND_PORTFOLIO'). */
  variant?: string;
}

export interface MandateSpec {
  mandateId: string;
  seed?: number | string;
  title?: string;
  mandateType: MandateType;
  chapterTag: ChapterTag;
  clientType: ClientType;
  clientSizeBand?: ClientSizeBand;
  /** Explicit override when a scenario targets a specific risk profile. */
  clientRiskProfile?: ClientRiskProfile;
  /** Optional override for client sector. */
  sectorOverride?: string;
  /** Optional override for client name. */
  clientNameOverride?: string;
  engagementChannel: EngagementChannel;
  currentCycle?: number;
  /** Explicit due-in-cycles override (otherwise derived from client + tenor). */
  dueInCyclesOverride?: number;
  tenorMonths: number;
  exposureDetails: ExposureDetails;
  availableInstruments: string[];
  correctMethod: string;
  correctRecommendation: string;
  methodRationale?: string;
  /** Optional narrative context overriding auto-generated brief text. */
  briefNarrative?: string;
  statedFacts?: string[];
  hiddenFacts?: HiddenBriefFact[];
  followUpQuestions?: string[];
  boardNotes?: string[];
  /** Optional partial outcome weights (normalized automatically to 1.0). */
  qualityDistribution?: Partial<Record<MandateOutcomeState, number>>;
  requiredDeliverable?: DeliverableType;
  regulatoryOverrides?: Partial<RegulatoryConstraints>;
  dealFrictionOverrides?: Partial<DealFrictionProfile>;
  initialStatus?: MandateStatus;
}

// ---------------------------------------------------------------------------
// 2. Canonical Lookup Tables
// ---------------------------------------------------------------------------

const DEFAULT_DELIVERABLE_BY_TYPE: Readonly<Record<MandateType, DeliverableType>> = {
  DERIVATIVES_STRATEGY: 'DERIVATIVES_STRATEGY_MEMO',
  HEDGE_FOREX: 'FOREX_HEDGE_POLICY',
  HEDGE_INTEREST_RATE: 'INTEREST_RATE_HEDGE_PROPOSAL',
  VALUATION_MANDATE: 'VALUATION_REPORT',
  M_A_STRUCTURE: 'MA_STRUCTURE_DECK',
  INTERNATIONAL_PROJECT: 'INTL_PROJECT_APPRAISAL',
  CAPITAL_BUDGETING_ADV: 'CAPITAL_BUDGETING_ADVISORY',
  RISK_REPORT: 'RISK_VAR_REPORT',
  PORTFOLIO_STRATEGY: 'PORTFOLIO_STRATEGY_MEMO',
  SECURITIZATION_DEAL: 'SECURITIZATION_TERM_SHEET',
  MUTUAL_FUND_EVAL: 'MUTUAL_FUND_EVALUATION',
  STARTUP_FINANCE: 'STARTUP_FINANCING_NOTE',
  FINANCIAL_POLICY: 'FINANCIAL_POLICY_CHARTER',
  SECURITY_ANALYSIS: 'SECURITY_ANALYSIS_REPORT',
};

const ALL_OUTCOME_KEYS: readonly MandateOutcomeState[] = [
  'CLOSED_OPTIMAL',
  'CLOSED_ACCEPTABLE',
  'CLOSED_SUBOPTIMAL',
  'CLOSED_LOSS',
  'FAILED_DD',
  'FAILED_APPROVAL',
  'FAILED_FINANCING',
  'FAILED_VOTE',
  'FAILED_INTEGRATION',
  'FAILED_CLIENT_WALKAWAY',
];

const ZERO_OUTCOMES: Record<MandateOutcomeState, number> = {
  CLOSED_OPTIMAL: 0,
  CLOSED_ACCEPTABLE: 0,
  CLOSED_SUBOPTIMAL: 0,
  CLOSED_LOSS: 0,
  FAILED_DD: 0,
  FAILED_APPROVAL: 0,
  FAILED_FINANCING: 0,
  FAILED_VOTE: 0,
  FAILED_INTEGRATION: 0,
  FAILED_CLIENT_WALKAWAY: 0,
};

/**
 * Base outcome templates per mandate type.
 * Hedge mandates default to the requested 40 / 25 / 15 / 10 / 5 / 5 profile.
 */
export const BASE_OUTCOME_TEMPLATES: Readonly<
  Record<MandateType, Record<MandateOutcomeState, number>>
> = {
  HEDGE_FOREX: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.4,
    CLOSED_ACCEPTABLE: 0.25,
    CLOSED_SUBOPTIMAL: 0.15,
    CLOSED_LOSS: 0.1,
    FAILED_CLIENT_WALKAWAY: 0.05,
    FAILED_APPROVAL: 0.05,
  },
  HEDGE_INTEREST_RATE: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.4,
    CLOSED_ACCEPTABLE: 0.25,
    CLOSED_SUBOPTIMAL: 0.15,
    CLOSED_LOSS: 0.1,
    FAILED_CLIENT_WALKAWAY: 0.05,
    FAILED_APPROVAL: 0.05,
  },
  DERIVATIVES_STRATEGY: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.36,
    CLOSED_ACCEPTABLE: 0.24,
    CLOSED_SUBOPTIMAL: 0.16,
    CLOSED_LOSS: 0.14,
    FAILED_CLIENT_WALKAWAY: 0.05,
    FAILED_APPROVAL: 0.05,
  },
  VALUATION_MANDATE: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.38,
    CLOSED_ACCEPTABLE: 0.27,
    CLOSED_SUBOPTIMAL: 0.15,
    CLOSED_LOSS: 0.08,
    FAILED_DD: 0.04,
    FAILED_APPROVAL: 0.03,
    FAILED_CLIENT_WALKAWAY: 0.05,
  },
  M_A_STRUCTURE: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.28,
    CLOSED_ACCEPTABLE: 0.22,
    CLOSED_SUBOPTIMAL: 0.14,
    CLOSED_LOSS: 0.08,
    FAILED_DD: 0.08,
    FAILED_APPROVAL: 0.07,
    FAILED_FINANCING: 0.05,
    FAILED_VOTE: 0.04,
    FAILED_INTEGRATION: 0.02,
    FAILED_CLIENT_WALKAWAY: 0.02,
  },
  INTERNATIONAL_PROJECT: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.3,
    CLOSED_ACCEPTABLE: 0.24,
    CLOSED_SUBOPTIMAL: 0.14,
    CLOSED_LOSS: 0.08,
    FAILED_DD: 0.05,
    FAILED_APPROVAL: 0.08,
    FAILED_FINANCING: 0.05,
    FAILED_VOTE: 0.02,
    FAILED_INTEGRATION: 0.02,
    FAILED_CLIENT_WALKAWAY: 0.02,
  },
  CAPITAL_BUDGETING_ADV: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.4,
    CLOSED_ACCEPTABLE: 0.28,
    CLOSED_SUBOPTIMAL: 0.14,
    CLOSED_LOSS: 0.08,
    FAILED_APPROVAL: 0.05,
    FAILED_CLIENT_WALKAWAY: 0.05,
  },
  RISK_REPORT: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.42,
    CLOSED_ACCEPTABLE: 0.28,
    CLOSED_SUBOPTIMAL: 0.14,
    CLOSED_LOSS: 0.06,
    FAILED_APPROVAL: 0.05,
    FAILED_CLIENT_WALKAWAY: 0.05,
  },
  PORTFOLIO_STRATEGY: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.38,
    CLOSED_ACCEPTABLE: 0.26,
    CLOSED_SUBOPTIMAL: 0.16,
    CLOSED_LOSS: 0.1,
    FAILED_CLIENT_WALKAWAY: 0.06,
    FAILED_APPROVAL: 0.04,
  },
  SECURITIZATION_DEAL: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.32,
    CLOSED_ACCEPTABLE: 0.26,
    CLOSED_SUBOPTIMAL: 0.14,
    CLOSED_LOSS: 0.08,
    FAILED_DD: 0.04,
    FAILED_APPROVAL: 0.08,
    FAILED_FINANCING: 0.04,
    FAILED_CLIENT_WALKAWAY: 0.04,
  },
  MUTUAL_FUND_EVAL: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.44,
    CLOSED_ACCEPTABLE: 0.28,
    CLOSED_SUBOPTIMAL: 0.14,
    CLOSED_LOSS: 0.06,
    FAILED_CLIENT_WALKAWAY: 0.05,
    FAILED_APPROVAL: 0.03,
  },
  STARTUP_FINANCE: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.28,
    CLOSED_ACCEPTABLE: 0.22,
    CLOSED_SUBOPTIMAL: 0.14,
    CLOSED_LOSS: 0.1,
    FAILED_DD: 0.08,
    FAILED_FINANCING: 0.1,
    FAILED_APPROVAL: 0.03,
    FAILED_CLIENT_WALKAWAY: 0.05,
  },
  FINANCIAL_POLICY: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.4,
    CLOSED_ACCEPTABLE: 0.28,
    CLOSED_SUBOPTIMAL: 0.14,
    CLOSED_LOSS: 0.06,
    FAILED_VOTE: 0.04,
    FAILED_APPROVAL: 0.04,
    FAILED_CLIENT_WALKAWAY: 0.04,
  },
  SECURITY_ANALYSIS: {
    ...ZERO_OUTCOMES,
    CLOSED_OPTIMAL: 0.4,
    CLOSED_ACCEPTABLE: 0.26,
    CLOSED_SUBOPTIMAL: 0.16,
    CLOSED_LOSS: 0.08,
    FAILED_CLIENT_WALKAWAY: 0.06,
    FAILED_APPROVAL: 0.04,
  },
};

const HEDGE_MANDATE_TYPES = new Set<MandateType>([
  'HEDGE_FOREX',
  'HEDGE_INTEREST_RATE',
  'DERIVATIVES_STRATEGY',
  'RISK_REPORT',
  'MUTUAL_FUND_EVAL',
  'PORTFOLIO_STRATEGY',
  'SECURITY_ANALYSIS',
  'CAPITAL_BUDGETING_ADV',
  'FINANCIAL_POLICY',
]);

// ---------------------------------------------------------------------------
// 3. Internal Programmatic Builders
// ---------------------------------------------------------------------------

function round4(v: number): number {
  return Math.round(v * 10000) / 10000;
}

function normalizeDistribution(
  raw: Record<MandateOutcomeState, number>
): Record<MandateOutcomeState, number> {
  let sum = 0;
  for (const key of ALL_OUTCOME_KEYS) {
    sum += Math.max(0, raw[key] ?? 0);
  }
  const normalized = { ...ZERO_OUTCOMES };
  if (sum <= 0) {
    normalized.CLOSED_OPTIMAL = 0.4;
    normalized.CLOSED_ACCEPTABLE = 0.25;
    normalized.CLOSED_SUBOPTIMAL = 0.15;
    normalized.CLOSED_LOSS = 0.1;
    normalized.FAILED_CLIENT_WALKAWAY = 0.05;
    normalized.FAILED_APPROVAL = 0.05;
    return normalized;
  }
  let running = 0;
  let lastNonZeroKey: MandateOutcomeState = 'CLOSED_OPTIMAL';
  for (const key of ALL_OUTCOME_KEYS) {
    const val = Math.max(0, raw[key] ?? 0);
    if (val > 0) lastNonZeroKey = key;
    const rounded = round4(val / sum);
    normalized[key] = rounded;
    running += rounded;
  }
  // Eliminate floating-point drift on the final non-zero bucket
  const drift = round4(1 - running);
  normalized[lastNonZeroKey] = round4(Math.max(0, normalized[lastNonZeroKey] + drift));
  return normalized;
}

function buildOutcomeDistribution(
  mandateType: MandateType,
  override?: Partial<Record<MandateOutcomeState, number>>
): Record<MandateOutcomeState, number> {
  const base = { ...BASE_OUTCOME_TEMPLATES[mandateType] };
  if (!override) {
    return normalizeDistribution(base);
  }
  const merged = { ...ZERO_OUTCOMES };
  for (const key of ALL_OUTCOME_KEYS) {
    merged[key] = override[key] ?? 0;
  }
  return normalizeDistribution(merged);
}

function buildSatisfactionModel(clientType: ClientType): ClientSatisfactionModel {
  const profile = CLIENT_TYPE_PROFILES[clientType];
  const rd = profile.relationshipDynamics;
  const baseline = Math.round(45 + rd.repeatMandateProbability * 25);

  switch (clientType) {
    case 'LISTED_TREASURY':
      return {
        baselineSatisfaction: baseline,
        factors: [
          { factor: 'Ind AS 109 hedge effectiveness & policy adherence', weight: 0.35 },
          { factor: 'Execution spread & effective rate vs budget', weight: 0.3 },
          { factor: 'Audit Committee clarity & disclosure readiness', weight: 0.2 },
          { factor: 'Timeliness before quarterly earnings call', weight: 0.15 },
        ],
      };
    case 'MNC_SUBSIDIARY':
      return {
        baselineSatisfaction: baseline,
        factors: [
          { factor: 'Global HQ policy & FEMA/TP compliance', weight: 0.35 },
          { factor: 'Dual-currency reporting accuracy', weight: 0.25 },
          { factor: 'Counterparty credit discipline', weight: 0.2 },
          { factor: 'Regional treasury sign-off turnaround', weight: 0.2 },
        ],
      };
    case 'PE_VC_FUND':
      return {
        baselineSatisfaction: baseline,
        factors: [
          { factor: 'Net IRR / payoff convexity vs downside protection', weight: 0.35 },
          { factor: 'Model turnaround speed for IC deadline', weight: 0.25 },
          { factor: 'Structuring creativity & market edge', weight: 0.25 },
          { factor: 'Execution certainty', weight: 0.15 },
        ],
      };
    case 'STARTUP_FOUNDER':
      return {
        baselineSatisfaction: baseline,
        factors: [
          { factor: 'Cash runway preservation & low upfront premium', weight: 0.35 },
          { factor: 'Simplicity of operational execution', weight: 0.25 },
          { factor: 'Protection against catastrophic drawdown', weight: 0.25 },
          { factor: 'Fee fairness & founder friendliness', weight: 0.15 },
        ],
      };
    case 'PROMOTER_FAMILY':
      return {
        baselineSatisfaction: baseline,
        factors: [
          { factor: 'Downside protection & family wealth preservation', weight: 0.35 },
          { factor: 'Plain-English communication & trust', weight: 0.25 },
          { factor: 'Bank cost savings vs advisory fee', weight: 0.25 },
          { factor: 'Discretion & confidentiality', weight: 0.15 },
        ],
      };
    default:
      return {
        baselineSatisfaction: baseline,
        factors: [
          { factor: 'Analytical accuracy & calculation integrity', weight: 0.35 },
          { factor: 'Risk-profile fit & policy compliance', weight: 0.3 },
          { factor: 'Clarity of recommendation & documentation', weight: 0.2 },
          { factor: 'Responsiveness & commercial transparency', weight: 0.15 },
        ],
      };
  }
}

function buildRegulatoryConstraints(
  mandateType: MandateType,
  client: ClientProfile,
  channel: EngagementChannel,
  overrides?: Partial<RegulatoryConstraints>
): RegulatoryConstraints {
  const rules = clientTypeRules[client.clientType];
  const isListed = client.clientType === 'LISTED_TREASURY';

  const base: RegulatoryConstraints = {
    chineseWall:
      mandateType === 'M_A_STRUCTURE' && (isListed || client.clientType === 'PE_VC_FUND'),
    insiderTradingWindow:
      isListed && (mandateType === 'M_A_STRUCTURE' || mandateType === 'VALUATION_MANDATE'),
    conflictOfInterest:
      channel === 'TIED_RELATED_PARTY' || (rules.canBeRelatedToFirm && client.isRelatedToFirm),
    independenceIssue:
      client.isAuditClient &&
      (mandateType === 'VALUATION_MANDATE' ||
        mandateType === 'M_A_STRUCTURE' ||
        mandateType === 'DERIVATIVES_STRATEGY'),
  };

  return { ...base, ...overrides };
}

function buildDealFrictionProfile(
  mandateType: MandateType,
  overrides?: Partial<DealFrictionProfile>
): DealFrictionProfile {
  if (HEDGE_MANDATE_TYPES.has(mandateType)) {
    return {
      ddRisk: 0,
      approvalRisk: 0,
      financingRisk: 0,
      voteRisk: 0,
      integrationRisk: 0,
      ...overrides,
    };
  }

  let base: DealFrictionProfile;
  switch (mandateType) {
    case 'M_A_STRUCTURE':
      base = { ddRisk: 0.28, approvalRisk: 0.24, financingRisk: 0.18, voteRisk: 0.16, integrationRisk: 0.22 };
      break;
    case 'INTERNATIONAL_PROJECT':
      base = { ddRisk: 0.2, approvalRisk: 0.26, financingRisk: 0.2, voteRisk: 0.1, integrationRisk: 0.16 };
      break;
    case 'STARTUP_FINANCE':
      base = { ddRisk: 0.26, approvalRisk: 0.08, financingRisk: 0.25, voteRisk: 0.08, integrationRisk: 0.06 };
      break;
    case 'SECURITIZATION_DEAL':
      base = { ddRisk: 0.16, approvalRisk: 0.2, financingRisk: 0.14, voteRisk: 0.05, integrationRisk: 0.04 };
      break;
    case 'VALUATION_MANDATE':
      base = { ddRisk: 0.14, approvalRisk: 0.1, financingRisk: 0.04, voteRisk: 0.08, integrationRisk: 0 };
      break;
    default:
      base = { ddRisk: 0, approvalRisk: 0, financingRisk: 0, voteRisk: 0, integrationRisk: 0 };
  }

  return { ...base, ...overrides };
}

function buildDataRoom(spec: MandateSpec, client: ClientProfile): MandateDataRoom {
  const exp = spec.exposureDetails;
  const termSheets: Record<string, unknown>[] = spec.availableInstruments.map((inst) => ({
    instrument: inst,
    tenorMonths: spec.tenorMonths,
    notionalCr: exp.notionalCr,
    underlying: exp.underlying,
    indicativeQuote: exp.forwardOrBenchmarkRate ?? exp.spotOrCurrentRate,
  }));

  const marketData: Record<string, unknown> = {
    underlying: exp.underlying,
    spotOrCurrentRate: exp.spotOrCurrentRate,
    forwardOrBenchmarkRate: exp.forwardOrBenchmarkRate ?? null,
    impliedVolPct: exp.impliedVolPct ?? null,
    domesticRatePct: exp.domesticRatePct ?? 7.1,
    foreignRatePct: exp.foreignRatePct ?? null,
    tenorMonths: spec.tenorMonths,
  };

  const exposures: Record<string, unknown> = {
    underlying: exp.underlying,
    direction: exp.direction,
    notionalCr: exp.notionalCr,
    fxAmountLabel: exp.fxAmountLabel ?? null,
    tenorMonths: spec.tenorMonths,
    variant: exp.variant ?? null,
  };

  const regulatoryFilings: Record<string, unknown>[] = [];
  if (client.clientType === 'LISTED_TREASURY') {
    regulatoryFilings.push({ regime: 'Ind AS 109 / SEBI LODR', required: true });
  }
  if (client.clientType === 'MNC_SUBSIDIARY') {
    regulatoryFilings.push({ regime: 'FEMA / RBI Hedging Guidelines', required: true });
  }

  return {
    financials: {
      notionalCr: exp.notionalCr,
      mandateSizeCr: exp.notionalCr,
      tenorMonths: spec.tenorMonths,
      clientRiskProfile: client.riskProfile,
      chapterTag: spec.chapterTag,
    },
    exposures,
    termSheets,
    marketData,
    boardNotes: spec.boardNotes ?? [
      `${client.name} board policy risk profile: ${client.riskProfile}.`,
      `Mandate horizon: ${spec.tenorMonths} months (~${Math.max(1, Math.ceil(spec.tenorMonths / CYCLE_MONTHS))} cycles).`,
    ],
    regulatoryFilings,
  };
}

// ---------------------------------------------------------------------------
// 4. Primary Export: `buildMandate(spec)`
// ---------------------------------------------------------------------------

export function buildMandate(spec: MandateSpec): Mandate {
  const seed = spec.seed ?? spec.mandateId;
  const sizeBand: ClientSizeBand =
    spec.clientSizeBand ??
    (spec.exposureDetails.notionalCr >= 5000
      ? 'MEGA_OVER_5000CR'
      : spec.exposureDetails.notionalCr >= 1000
      ? 'LARGE_1000_TO_5000CR'
      : spec.exposureDetails.notionalCr >= 250
      ? 'MID_250_TO_1000CR'
      : spec.exposureDetails.notionalCr >= 50
      ? 'SMALL_50_TO_250CR'
      : 'MICRO_UNDER_50CR');

  const generated = generateClient(seed, spec.clientType, sizeBand);
  const client: ClientProfile = {
    ...generated,
    name: spec.clientNameOverride ?? generated.name,
    sector: spec.sectorOverride ?? generated.sector,
    riskProfile:
      spec.clientRiskProfile ?? defaultRiskProfileFor(spec.mandateType, spec.clientType),
  };

  const clientTypeProfile = CLIENT_TYPE_PROFILES[spec.clientType];
  const currentCycle = spec.currentCycle ?? 1;
  const defaultDue = Math.min(
    4,
    Math.max(1, client.decisionCycleCycles + (spec.tenorMonths > 18 ? 1 : 0))
  );
  const dueInCycles = spec.dueInCyclesOverride ?? defaultDue;
  const deadlineCycle = currentCycle + dueInCycles;

  const exp = spec.exposureDetails;
  const statedFacts = spec.statedFacts ?? [
    `Exposure: ₹${exp.notionalCr} Cr (${exp.direction}) in ${exp.underlying} for ${spec.tenorMonths} months.`,
    `Current rate: ${exp.spotOrCurrentRate}${exp.forwardOrBenchmarkRate !== undefined ? ` | Benchmark/Forward: ${exp.forwardOrBenchmarkRate}` : ''}.`,
    `Client risk profile: ${client.riskProfile} (${clientTypeProfile.displayName}).`,
  ];

  const hiddenFacts: HiddenBriefFact[] =
    spec.hiddenFacts ??
    clientTypeProfile.briefTemplate.hiddenFactPatterns.slice(0, 2).map((p, idx) => ({
      fact: p.pattern,
      importance: p.importance,
      revealedByQuestion:
        idx === 0
          ? 'Can you share existing hedging positions, covenants, or mark-to-market limits?'
          : 'Are there any internal board stop-losses or upcoming earnings/refinancing deadlines?',
    }));

  const availableFollowUpQuestions = spec.followUpQuestions ?? [
    'What are the board-approved hedging policy caps and permitted instruments?',
    'Is cash-flow hedge accounting (Ind AS 109) effectiveness required on this exposure?',
    'What is the maximum acceptable premium outlay or upfront MTM volatility?',
  ];

  const narrativeText =
    spec.briefNarrative ??
    `${spec.title ? `${spec.title} — ` : ''}${client.name} (${client.sector}) seeks advisory on a ₹${exp.notionalCr} Cr ` +
      `${exp.direction.toLowerCase().replace(/_/g, ' ')} exposure in ${exp.underlying} over ${spec.tenorMonths} months. ` +
      `${clientTypeProfile.briefTemplate.commonPhrases[0]}`;

  return {
    mandateId: spec.mandateId,
    type: spec.mandateType,
    chapterTag: spec.chapterTag,
    client,
    engagementChannel: spec.engagementChannel,
    brief: {
      briefId: `BRF-${spec.mandateId}`,
      mandateId: spec.mandateId,
      narrativeText,
      statedFacts,
      hiddenFacts,
      availableFollowUpQuestions,
    },
    dataRoom: buildDataRoom(spec, client),
    deadlineCycle,
    dueInCycles,
    availableInstruments: [...spec.availableInstruments],
    requiredDeliverable:
      spec.requiredDeliverable ?? DEFAULT_DELIVERABLE_BY_TYPE[spec.mandateType],
    processQualityScore: 0,
    recommendationQualityScore: 0,
    hiddenCorrectMethod: spec.correctMethod,
    hiddenCorrectRecommendation: spec.correctRecommendation,
    hiddenMethodRationale:
      spec.methodRationale ??
      `Selected ${spec.correctMethod} to align ${exp.underlying} risk profile (${client.riskProfile}) with ${clientTypeProfile.displayName} objectives.`,
    outcomeDistribution: buildOutcomeDistribution(spec.mandateType, spec.qualityDistribution),
    clientSatisfactionModel: buildSatisfactionModel(spec.clientType),
    regulatoryConstraints: buildRegulatoryConstraints(
      spec.mandateType,
      client,
      spec.engagementChannel,
      spec.regulatoryOverrides
    ),
    dealFrictionProfile: buildDealFrictionProfile(
      spec.mandateType,
      spec.dealFrictionOverrides
    ),
    status: spec.initialStatus ?? 'INTAKE',
  };
}
