/**
 * Core type definitions for the CA Final Advanced Financial Management (AFM)
 * Advisory Desk Simulator (`fmFinal`).
 *
 * Canonical Time Model:
 *   - 1 cycle = 1 quarter (3 calendar months; 4 cycles per financial year).
 *   - All deadlines, tenures, warning windows, non-competes, and decision lags
 *     are measured strictly in cycles unless explicitly suffixed with `Months`.
 *
 * Decoupling Note:
 *   - Kept completely separate from CA Inter FM (`src/types/fmInter/*`).
 *   - Do NOT import from or mutate CA Inter FM contracts from this file;
 *     integration points are exposed via `caInterExtensionHooks`.
 */

// ---------------------------------------------------------------------------
// 1. Canonical Time Model Constants
// ---------------------------------------------------------------------------

/** Number of calendar months represented by one simulation cycle (1 quarter). */
export const CYCLE_MONTHS = 3 as const;

/** Number of simulation cycles per financial year. */
export const CYCLES_PER_YEAR = 4 as const;

/** Cycles remaining before a mandate deadline triggers a warning alert. */
export const DEADLINE_WARNING_CYCLES = 1 as const;

// ---------------------------------------------------------------------------
// 2. Core Domain Unions & Supporting Enums
// ---------------------------------------------------------------------------

export type MandateType =
  | 'DERIVATIVES_STRATEGY'
  | 'HEDGE_FOREX'
  | 'HEDGE_INTEREST_RATE'
  | 'VALUATION_MANDATE'
  | 'M_A_STRUCTURE'
  | 'INTERNATIONAL_PROJECT'
  | 'CAPITAL_BUDGETING_ADV'
  | 'RISK_REPORT'
  | 'PORTFOLIO_STRATEGY'
  | 'SECURITIZATION_DEAL'
  | 'MUTUAL_FUND_EVAL'
  | 'STARTUP_FINANCE'
  | 'FINANCIAL_POLICY'
  | 'SECURITY_ANALYSIS';

/** CA Final AFM ICAI syllabus chapters (Chapters 1–15). */
export type ChapterTag =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15;

export type ClientType =
  | 'PROMOTER_FAMILY'
  | 'LISTED_TREASURY'
  | 'PE_VC_FUND'
  | 'PSU_GOVERNMENT'
  | 'MNC_SUBSIDIARY'
  | 'FAMILY_OFFICE'
  | 'STARTUP_FOUNDER'
  | 'DISTRESSED_SPECIAL';

export type ClientRiskProfile =
  | 'RISK_AVERSE'
  | 'BALANCED'
  | 'RISK_TAKING'
  | 'SPECULATIVE'
  | 'HEDGE_MANDATED';

export type EngagementChannel =
  | 'TIER1_RETAINER'
  | 'PARTNER_REFERRAL'
  | 'CLIENT_REFERRAL'
  | 'COLD_INBOUND'
  | 'BEAUTY_PARADE'
  | 'REGULATORY_MANDATED'
  | 'TIED_RELATED_PARTY';

export type MandateStatus =
  | 'INTAKE'
  | 'DATA_ROOM_OPEN'
  | 'CALCULATED'
  | 'CHALLENGED'
  | 'REVIEWED'
  | 'SUBMITTED'
  | 'EXECUTING'
  | 'RESOLVED'
  | 'DROPPED';

export type MandateOutcomeState =
  | 'CLOSED_OPTIMAL'
  | 'CLOSED_ACCEPTABLE'
  | 'CLOSED_SUBOPTIMAL'
  | 'CLOSED_LOSS'
  | 'FAILED_DD'
  | 'FAILED_APPROVAL'
  | 'FAILED_FINANCING'
  | 'FAILED_VOTE'
  | 'FAILED_INTEGRATION'
  | 'FAILED_CLIENT_WALKAWAY';

export type AdvisoryCareerLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type AdvisoryFirmTier =
  | 'T1_BOUTIQUE_ADVISORY'
  | 'T2_MID_DOMESTIC_IB'
  | 'T3_LARGE_DOMESTIC_IB'
  | 'T4_GLOBAL_BIG4_CORP_FIN'
  | 'T5_RISK_CONSULTING'
  | 'T6_CFO_ADVISORY';

export type DeliverableType =
  | 'DERIVATIVES_STRATEGY_MEMO'
  | 'FOREX_HEDGE_POLICY'
  | 'INTEREST_RATE_HEDGE_PROPOSAL'
  | 'VALUATION_REPORT'
  | 'MA_STRUCTURE_DECK'
  | 'INTL_PROJECT_APPRAISAL'
  | 'CAPITAL_BUDGETING_ADVISORY'
  | 'RISK_VAR_REPORT'
  | 'PORTFOLIO_STRATEGY_MEMO'
  | 'SECURITIZATION_TERM_SHEET'
  | 'MUTUAL_FUND_EVALUATION'
  | 'STARTUP_FINANCING_NOTE'
  | 'FINANCIAL_POLICY_CHARTER'
  | 'SECURITY_ANALYSIS_REPORT';

export type ClientSizeBand =
  | 'MICRO_UNDER_50CR'
  | 'SMALL_50_TO_250CR'
  | 'MID_250_TO_1000CR'
  | 'LARGE_1000_TO_5000CR'
  | 'MEGA_OVER_5000CR';

export type HiddenFactImportance = 'CRITICAL' | 'IMPORTANT' | 'MINOR';

export type SeniorReviewOutcome = 'ACCEPTED' | 'REVISED' | 'OVERRIDDEN' | 'PENDING';

export type RegulatoryEventType =
  | 'CHINESE_WALL'
  | 'INSIDER_TRADING'
  | 'CONFLICT'
  | 'INDEPENDENCE'
  | 'FAIRNESS_OPINION'
  | 'FILING_DEADLINE';

export type RegulatorySeverity = 'INFO' | 'WARNING' | 'BREACH';

export type RegulatoryResolution =
  | 'DECLINED'
  | 'RING_FENCED'
  | 'DISCLOSED'
  | 'PROCEEDED'
  | 'ESCALATED';

export type DealFrictionType =
  | 'DD'
  | 'APPROVAL'
  | 'FINANCING'
  | 'VOTE'
  | 'INTEGRATION';

export type DealFrictionImpact = 'RENEGOTIATE' | 'DELAY' | 'KILL';

export type AnalystStatus =
  | 'AVAILABLE'
  | 'ASSIGNED'
  | 'OVERLOADED'
  | 'ON_LEAVE'
  | 'RESIGNED';

export type FailureEventType =
  | 'MANDATE_FAILURE'
  | 'CLIENT_LOSS'
  | 'COMPLIANCE_BREACH'
  | 'INDEMNITY_CLAIM'
  | 'KEY_PERSON_DEPARTURE'
  | 'FIRM_FAILURE'
  | 'BURNOUT'
  | 'MARKET_CRASH'
  | 'REGULATORY_INVESTIGATION';

export type ChallengeCategory =
  | 'NULL_HYPOTHESIS'
  | 'COMPETITOR'
  | 'DOWNSIDE'
  | 'FEE'
  | 'CFO'
  | 'MODEL'
  | 'IMPATIENCE';

export type ChallengePlayerResponse =
  | 'DEFEND'
  | 'REVISE'
  | 'CLARIFY'
  | 'CONCEDE';

export type MacroRegime =
  | 'BULL'
  | 'BEAR'
  | 'SIDEWAYS'
  | 'GOLDILOCKS_EXPANSION'
  | 'RATE_HIKE_TIGHTENING'
  | 'FX_STRESS_VOLATILE'
  | 'LIQUIDITY_CRUNCH'
  | 'CREDIT_RECOVERY'
  | 'STAGFLATION_PRESSURE';

export type AdvisoryInstrument =
  | 'FORWARD'
  | 'FUTURES'
  | 'CALL'
  | 'PUT'
  | 'COLLAR'
  | 'SWAP_IRS'
  | 'SWAP_CCS'
  | 'FRA'
  | 'CAP_FLOOR'
  | 'MONEY_MARKET'
  | 'LEADING_LAGGING'
  | 'NETTING'
  | 'CONVERTIBLE_NOTE'
  | 'CCPS'
  | 'TERM_DEBT'
  | 'EQUITY_ISSUE'
  | 'PTC_TRANCHE'
  | 'ETF_BASKET'
  | 'DIRECT_EQUITY'
  | 'WAIT_OR_NO_HEDGE';

// ---------------------------------------------------------------------------
// 3. Reference Metadata Maps
// ---------------------------------------------------------------------------

export const AFM_CHAPTER_LABELS: Readonly<Record<ChapterTag, string>> = {
  1: 'Financial Policy and Corporate Strategy',
  2: 'Risk Management',
  3: 'Advanced Capital Budgeting Decisions',
  4: 'Security Analysis',
  5: 'Security Valuation',
  6: 'Portfolio Management',
  7: 'Securitization',
  8: 'Mutual Funds',
  9: 'Derivatives Analysis and Valuation',
  10: 'Foreign Exchange Exposure and Risk Management',
  11: 'International Financial Management',
  12: 'Interest Rate Risk Management',
  13: 'Business Valuation',
  14: 'Mergers, Acquisitions and Corporate Restructuring',
  15: 'Startup Finance',
};

export const ADVISORY_CAREER_TITLES: Readonly<Record<AdvisoryCareerLevel, string>> = {
  1: 'Analyst',
  2: 'Senior Analyst',
  3: 'Associate',
  4: 'Senior Associate / Manager',
  5: 'Vice President (VP)',
  6: 'Director / Principal',
  7: 'Managing Director / Partner',
  8: 'Head of Advisory / Senior Partner',
};

export const ADVISORY_FIRM_TIER_LABELS: Readonly<Record<AdvisoryFirmTier, string>> = {
  T1_BOUTIQUE_ADVISORY: 'T1 · Boutique Financial Advisory',
  T2_MID_DOMESTIC_IB: 'T2 · Mid-Sized Domestic Investment Bank',
  T3_LARGE_DOMESTIC_IB: 'T3 · Large Domestic Investment Bank',
  T4_GLOBAL_BIG4_CORP_FIN: 'T4 · Global Big-4 Corporate Finance',
  T5_RISK_CONSULTING: 'T5 · Specialist Treasury & Risk Consulting',
  T6_CFO_ADVISORY: 'T6 · Strategic CFO Advisory Practice',
};

// ---------------------------------------------------------------------------
// 4. Client & Brief Contracts
// ---------------------------------------------------------------------------

export interface HedgingPolicy {
  prescribedInstruments: string[];
  maxTenorMonths: number;
}

export interface ClientProfile {
  clientId: string;
  name: string;
  clientType: ClientType;
  sector: string;
  /** Turnover band of the client entity. */
  size: ClientSizeBand | string;
  riskProfile: ClientRiskProfile;
  /** Typical approval latency in cycles (1–4 quarters). */
  decisionCycleCycles: 1 | 2 | 3 | 4;
  relationshipAgeCycles: number;
  previousMandatesCompleted: number;
  /** 0–100 client stickiness and trust index. */
  loyaltyScore: number;
  hedgingPolicy: HedgingPolicy | null;
  isRelatedToFirm: boolean;
  isAuditClient: boolean;
}

export interface HiddenBriefFact {
  fact: string;
  importance: HiddenFactImportance;
  revealedByQuestion: string;
}

export interface ClientBrief {
  briefId: string;
  mandateId: string;
  narrativeText: string;
  statedFacts: string[];
  hiddenFacts: HiddenBriefFact[];
  availableFollowUpQuestions: string[];
}

// ---------------------------------------------------------------------------
// 5. Mandate, Data Room & Outcome Contracts
// ---------------------------------------------------------------------------

export interface MandateDataRoom {
  financials: Record<string, unknown>;
  exposures?: Record<string, unknown>;
  termSheets?: Record<string, unknown>[];
  marketData?: Record<string, unknown>;
  boardNotes?: string[];
  contracts?: Record<string, unknown>[];
  valuationInputs?: Record<string, unknown>;
  regulatoryFilings?: Record<string, unknown>[];
}

export interface ClientSatisfactionFactor {
  factor: string;
  weight: number;
}

export interface ClientSatisfactionModel {
  baselineSatisfaction: number;
  factors: ClientSatisfactionFactor[];
}

export interface RegulatoryConstraints {
  chineseWall: boolean;
  insiderTradingWindow: boolean;
  conflictOfInterest: boolean;
  independenceIssue: boolean;
}

export interface DealFrictionProfile {
  ddRisk: number;
  approvalRisk: number;
  financingRisk: number;
  voteRisk: number;
  integrationRisk: number;
}

export interface Mandate {
  mandateId: string;
  type: MandateType;
  chapterTag: ChapterTag;
  client: ClientProfile;
  engagementChannel: EngagementChannel;
  brief: ClientBrief;
  dataRoom: MandateDataRoom;
  /** Absolute cycle index by which the deliverable is due. */
  deadlineCycle: number;
  /** Cycles remaining until deadline from current cycle. */
  dueInCycles: number;
  /** Instruments the advisor may deploy (e.g., ['FORWARD', 'CALL', 'MONEY_MARKET']). */
  availableInstruments: string[];
  requiredDeliverable: DeliverableType;
  /** 0–100 score assigned after completing the calculation chain. */
  processQualityScore: number;
  /** 0–100 score evaluating final advisory recommendation quality. */
  recommendationQualityScore: number;
  hiddenCorrectMethod: string;
  hiddenCorrectRecommendation: string;
  hiddenMethodRationale: string;
  outcomeDistribution: Record<MandateOutcomeState, number>;
  clientSatisfactionModel: ClientSatisfactionModel;
  regulatoryConstraints: RegulatoryConstraints;
  dealFrictionProfile: DealFrictionProfile;
  status: MandateStatus;
}

export interface AdvisoryPortfolioMandate {
  mandateId: string;
  status: MandateStatus;
  enteredCycle: number;
  submittedCycle?: number;
  resolvedCycle?: number;
  clientId: string;
  chapterTag: ChapterTag;
  processQualityScore: number;
  recommendationQualityScore: number;
  clientSatisfactionDelta: number;
  feeEarnedCr: number;
  feePendingCr: number;
  commissionSplitCr: number;
  feeWriteOffCr: number;
  /** Assigned analyst IDs from `AdvisoryDeskState.team`. */
  teamAssigned: string[];
  seniorReviewOutcome: SeniorReviewOutcome;
}

// ---------------------------------------------------------------------------
// 6. Firm Economics, Governance, Team & Events
// ---------------------------------------------------------------------------

export interface FirmEconomicsCycle {
  cycle: number;
  retainerFeeCr: number;
  successFeeCr: number;
  hourlyFeeCr: number;
  grossFeeCr: number;
  realizationRatePct: number;
  utilizationRatePct: number;
  referralSplitCr: number;
  salaryCostCr: number;
  researchCostCr: number;
  complianceCostCr: number;
  writeOffCr: number;
  netPnlCr: number;
  wcGapCr: number;
  capitalAdequacyPct: number;
}

export interface RegulatoryConstraintConsequence {
  reputationDelta: number;
  complianceLogDelta: number;
  feeDelta: number;
}

export interface RegulatoryConstraintEvent {
  eventId: string;
  cycle: number;
  mandateId: string;
  type: RegulatoryEventType;
  severity: RegulatorySeverity;
  resolution: RegulatoryResolution;
  consequence: RegulatoryConstraintConsequence;
}

export interface DealFrictionEvent {
  eventId: string;
  cycle: number;
  mandateId: string;
  type: DealFrictionType;
  found: string;
  impactOnDeal: DealFrictionImpact;
  playerResponse?: string;
  resolutionScore?: number;
}

export interface TeamAnalyst {
  analystId: string;
  name: string;
  level: AdvisoryCareerLevel;
  sectorSpecialty: string;
  /** 0–100 technical execution score. */
  skillScore: number;
  /** 0–100 deadline and QA reliability score. */
  reliabilityScore: number;
  salaryCrPerCycle: number;
  delegationCostPerTask: number;
  /** 0–100 retention loyalty score. */
  loyaltyScore: number;
  hiredAtCycle: number;
  status: AnalystStatus;
}

export interface CompensationStructure {
  baseSalaryCrPerCycle: number;
  bonusPotentialPct: number;
  bonusAwardedCr: number;
  deferredBonusCr: number;
  deferredClawbackCr: number;
  carrySharePct: number;
  coInvestmentCr: number;
  signOnBonusCr: number;
  signOnForfeitRemainingCycles: number;
  nonCompeteRemainingCycles: number;
}

export interface FailureEvent {
  eventId: string;
  cycle: number;
  type: FailureEventType;
  triggeredBy: string;
  clientId?: string;
  mandateId?: string;
  immediateEffect: string;
  recoveryPath: string;
  resolved: boolean;
}

export interface AdversarialChallenge {
  challengeId: string;
  mandateId: string;
  question: string;
  category: ChallengeCategory;
  playerResponse?: ChallengePlayerResponse;
  responseScore?: number;
  /** Cycle index by which the player must respond. */
  deadlineCycle: number;
}

// ---------------------------------------------------------------------------
// 7. Deliverables & Top-Level Advisory Desk State
// ---------------------------------------------------------------------------

export interface MandateMemoRubricBreakdown {
  calculationAccuracy: number;
  methodAppropriateness: number;
  clientFit: number;
  recommendation: number;
  documentation: number;
}

export interface MandateMemo {
  memoId: string;
  mandateId: string;
  cycle: number;
  type: DeliverableType;
  content: Record<string, unknown>;
  /** 0–100 overall rubric score. */
  qualityScore: number;
  rubricBreakdown: MandateMemoRubricBreakdown;
  clientSatisfactionImpact: number;
}

export interface AdvisoryCareerState {
  level: AdvisoryCareerLevel;
  title: string;
  firm: AdvisoryFirmTier;
  tenureCycles: number;
  promotionPoints: number;
  /** 0–100 market & partner reputation. */
  reputation: number;
  /** 0–100 compliance and conflict-hygiene score. */
  cleanBookScore: number;
  warnings: number;
  sponsorshipPledged: boolean;
  compensation: CompensationStructure;
}

export interface AdvisoryDeskState {
  gameId: string;
  randomSeed: number;
  currentCycle: number;
  actionSlotsRemaining: number;
  career: AdvisoryCareerState;
  activeMandates: AdvisoryPortfolioMandate[];
  completedMandates: AdvisoryPortfolioMandate[];
  /** Visible mandate intake queue available to accept or decline. */
  mandatePipeline: Mandate[];
  clients: ClientProfile[];
  team: TeamAnalyst[];
  /** 0–100 internal firm culture and morale score. */
  firmCultureScore: number;
  firmEconomicsHistory: FirmEconomicsCycle[];
  regulatoryLog: RegulatoryConstraintEvent[];
  dealFrictionLog: DealFrictionEvent[];
  failureLog: FailureEvent[];
  compensationHistory: CompensationStructure[];
  bookOfMandates: MandateMemo[];
  macroRegime: MacroRegime;
  caInterExtensionHooks: Record<string, unknown>;
}
