/**
 * Core type definitions for the CA Inter Financial Management
 * Investment, Advisory & Career Simulator (`fmInter`).
 *
 * Designed to stay decoupled from Audit and Corporate Affairs modules,
 * with explicit `caFinalExtensionHooks` slots so CA Final AFM can extend
 * company records and desk state without breaking existing contracts.
 */

// ---------------------------------------------------------------------------
// 1. Career Progression & Firm Tiers
// ---------------------------------------------------------------------------

export type CareerLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type CareerTrack = 'INVESTMENT' | 'ADVISORY_CA';

export type FirmTier =
  | 'T1_BOUTIQUE'
  | 'T2_MID_DOMESTIC'
  | 'T3_LARGE_DOMESTIC'
  | 'T4_GLOBAL';

export interface CareerLevelTitle {
  level: CareerLevel;
  investmentTitle: string;
  advisoryCaTitle: string;
  typicalAuthorityScope: string;
  minReputation: number;
  minCleanBookScore: number;
}

export const CAREER_LEVEL_TITLES: Readonly<Record<CareerLevel, CareerLevelTitle>> = {
  1: {
    level: 1,
    investmentTitle: 'Research Associate',
    advisoryCaTitle: 'Associate',
    typicalAuthorityScope: 'Single-company financial spreads, ratio diagnostics & draft notes',
    minReputation: 0,
    minCleanBookScore: 0,
  },
  2: {
    level: 2,
    investmentTitle: 'Equity / Credit Analyst',
    advisoryCaTitle: 'Senior Associate',
    typicalAuthorityScope: 'Independent valuation memos, credit notes & small-ticket pitches',
    minReputation: 20,
    minCleanBookScore: 55,
  },
  3: {
    level: 3,
    investmentTitle: 'Senior Analyst',
    advisoryCaTitle: 'Assistant Manager',
    typicalAuthorityScope: 'Sector coverage, messy-data reconciliation & working capital reviews',
    minReputation: 35,
    minCleanBookScore: 62,
  },
  4: {
    level: 4,
    investmentTitle: 'Associate Vice President (AVP)',
    advisoryCaTitle: 'Manager',
    typicalAuthorityScope: 'Portfolio position recommendations, capex sign-off & team QA',
    minReputation: 48,
    minCleanBookScore: 68,
  },
  5: {
    level: 5,
    investmentTitle: 'Vice President (VP)',
    advisoryCaTitle: 'Senior Manager',
    typicalAuthorityScope: 'Capital allocation proposals, M&A/divestment workstreams & LP memos',
    minReputation: 60,
    minCleanBookScore: 74,
  },
  6: {
    level: 6,
    investmentTitle: 'Portfolio Manager / Principal',
    advisoryCaTitle: 'Director / Associate Partner',
    typicalAuthorityScope: 'Discretionary book limits, borrowing-line usage & IC voting',
    minReputation: 72,
    minCleanBookScore: 78,
  },
  7: {
    level: 7,
    investmentTitle: 'Senior Portfolio Manager / Managing Director',
    advisoryCaTitle: 'Partner',
    typicalAuthorityScope: 'Mandate ownership, LP fundraising & firm-wide ethical escalations',
    minReputation: 84,
    minCleanBookScore: 82,
  },
  8: {
    level: 8,
    investmentTitle: 'CIO / Managing Partner',
    advisoryCaTitle: 'Managing Partner',
    typicalAuthorityScope: 'Investment Committee chair, risk appetite & firm capital strategy',
    minReputation: 92,
    minCleanBookScore: 86,
  },
};

export interface FirmTierMetadata {
  tier: FirmTier;
  label: string;
  startingCapitalPoolCr: number;
  borrowingLineMultiple: number;
  analystSlotsPerCycle: number;
  mandateComplexityNote: string;
}

export const FIRM_TIER_LABELS: Readonly<Record<FirmTier, FirmTierMetadata>> = {
  T1_BOUTIQUE: {
    tier: 'T1_BOUTIQUE',
    label: 'Tier 1 · Boutique Advisory / PMS',
    startingCapitalPoolCr: 75,
    borrowingLineMultiple: 0.25,
    analystSlotsPerCycle: 3,
    mandateComplexityNote: 'High-conviction small/mid-cap mandates with tight analyst bandwidth',
  },
  T2_MID_DOMESTIC: {
    tier: 'T2_MID_DOMESTIC',
    label: 'Tier 2 · Mid-Sized Domestic Fund / CA Firm',
    startingCapitalPoolCr: 250,
    borrowingLineMultiple: 0.4,
    analystSlotsPerCycle: 4,
    mandateComplexityNote: 'Balanced listed/unlisted book with domestic institutional LPs',
  },
  T3_LARGE_DOMESTIC: {
    tier: 'T3_LARGE_DOMESTIC',
    label: 'Tier 3 · Large Domestic AMC / Big Practice',
    startingCapitalPoolCr: 900,
    borrowingLineMultiple: 0.5,
    analystSlotsPerCycle: 5,
    mandateComplexityNote: 'Multi-sector coverage, IC governance & formal regulatory scrutiny',
  },
  T4_GLOBAL: {
    tier: 'T4_GLOBAL',
    label: 'Tier 4 · Global Asset Manager / Investment Bank',
    startingCapitalPoolCr: 2500,
    borrowingLineMultiple: 0.65,
    analystSlotsPerCycle: 6,
    mandateComplexityNote: 'Cross-cycle institutional mandates, strict ethics & global LP oversight',
  },
};

export interface CareerState {
  level: CareerLevel;
  track: CareerTrack;
  firmTier: FirmTier;
  firmName: string;
  currentTitle: string;
  cyclesAtCurrentLevel: number;
  promotionsEarned: number;
  warningsCount: number;
  probationActive: boolean;
  /** Number of consecutive clean review cycles toward next promotion. */
  promotionStreak: number;
  /** Set when starting at L8 (CIO / Managing Partner) mode. */
  endGameCycles?: number;
  endGameMetric?: 'reputation_and_clean_book';
}

// ---------------------------------------------------------------------------
// 2. Outcomes, Latent Quality & Turnaround Classifications
// ---------------------------------------------------------------------------

export type OutcomeState =
  | 'SUPER_RETURN'
  | 'EXPECTED_RETURN'
  | 'BELOW_EXPECTED'
  | 'FRAUD';

export type HoldOutcomeState =
  | 'TURNAROUND'
  | 'SLOW_RECOVERY'
  | 'DEAD_MONEY'
  | 'VALUE_TRAP_OR_FRAUD';

export type LatentQuality =
  | 'GOOD'
  | 'AVERAGE'
  | 'WEAK'
  | 'FRAUDULENT';

export type TurnaroundQuality =
  | 'RECOVERABLE'
  | 'UNCERTAIN'
  | 'VALUE_TRAP';

export interface OutcomeDistribution {
  SUPER_RETURN: number;
  EXPECTED_RETURN: number;
  BELOW_EXPECTED: number;
  FRAUD: number;
}

// ---------------------------------------------------------------------------
// 3. Corporate Actions & Deliverable Types
// ---------------------------------------------------------------------------

export type CorporateActionType =
  | 'INVEST'
  | 'STAY'
  | 'HOLD'
  | 'AVERAGE_DOWN'
  | 'DIVEST'
  | 'MERGE'
  | 'DISSOLVE'
  | 'STRATEGIC_ALLIANCE';

export type DeliverableType =
  | 'EQUITY_VALUATION'
  | 'CREDIT_RESEARCH'
  | 'MACRO_ANALYSIS'
  | 'MA_PITCHBOOK'
  | 'REGULATORY_FILING';

// ---------------------------------------------------------------------------
// 4. Company Universe (400 Companies)
// ---------------------------------------------------------------------------

export type CapBucket = 'SMALL' | 'MID' | 'LARGE';

export type FactorTag =
  | 'CYCLICAL'
  | 'RATE_SENSITIVE'
  | 'EXPORT'
  | 'LEVERAGED'
  | 'SMALL_CAP'
  | 'DEFENSIVE';

export interface AnnualFinancials {
  fiscalYear: string; // e.g. 'FY2023-24', 'FY2024-25', 'FY2025-26'
  revenue: number; // INR Cr
  ebitda: number; // INR Cr
  ebit: number; // INR Cr
  interest: number; // INR Cr
  pat: number; // INR Cr
  cfo: number; // Cash Flow from Operations (INR Cr)
  capex: number; // Capital Expenditure (INR Cr)
  totalDebt: number; // INR Cr
  cash: number; // INR Cr
  equity: number; // Book Net Worth (INR Cr)
  currentAssets: number; // INR Cr
  currentLiabilities: number; // INR Cr
  receivables: number; // INR Cr
  inventory: number; // INR Cr
  payables: number; // INR Cr
  dividendPaid: number; // INR Cr
  sharesCr: number; // Diluted share count in Crores
  sharePrice: number; // INR per share
}

export type FinancialMetricKey = keyof Omit<AnnualFinancials, 'fiscalYear'>;

export type DataDiscrepancySeverity = 'MINOR' | 'MATERIAL' | 'CRITICAL';

export interface MessyDataDiscrepancy {
  id: string;
  fiscalYear: string;
  metric: FinancialMetricKey;
  audited: number;
  managementDeck: number;
  screener: number;
  severity: DataDiscrepancySeverity;
  /** Short explanation revealed once the player reconciles the primary filing. */
  rootCauseNote: string;
  /** Whether the management deck or screener is deliberately misleading. */
  suspectSource: 'MANAGEMENT_DECK' | 'SCREENER' | 'BOTH' | 'TIMING_DIFFERENCE';
}

export type RedFlagCategory =
  | 'CASH_FLOW_DIVERGENCE'
  | 'RECEIVABLES_BLOAT'
  | 'RELATED_PARTY'
  | 'LEVERAGE_COVENANT'
  | 'GOVERNANCE'
  | 'AUDITOR_QUALIFICATION'
  | 'CAPITALISATION_AGGRESSIVE'
  | 'PLEDGE_PROMOTER'
  | 'WORKING_CAPITAL_STRESS'
  | 'OFF_BALANCE_SHEET';

export interface RedFlagItem {
  id: string;
  category: RedFlagCategory;
  headline: string;
  detail: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  /** Filing/note where the flag can be verified (e.g. 'Note 18 · RPT Schedule'). */
  evidenceSource: string;
  /** Score penalty avoided or conviction bonus earned when flagged correctly. */
  impactWeight: number;
}

export interface CompanyRedFlags {
  visible: RedFlagItem[];
  hiddenUntilAnalysis: RedFlagItem[];
}

export type CapexFundingMix =
  | 'INTERNAL_ACCRUALS'
  | 'TERM_DEBT'
  | 'EQUITY_DILUTION'
  | 'MIXED_DEBT_EQUITY';

export interface CapexProposal {
  id: string;
  title: string;
  outlayCr: number;
  durationYears: number;
  annualIncrementalCashFlowsCr: number[];
  salvageValueCr: number;
  workingCapitalOutlayCr: number;
  expectedIrrPct: number;
  hurdleWaccPct: number;
  fundingMix: CapexFundingMix;
  isStrategicNecessity: boolean;
  executionRisk: 'LOW' | 'MEDIUM' | 'HIGH';
}

export type DividendPolicyType =
  | 'STABLE_PAYOUT'
  | 'CONSTANT_DPS'
  | 'RESIDUAL'
  | 'GROWTH_RETENTION'
  | 'ERRATIC'
  | 'DEBT_FUNDED_DIVIDEND';

export interface DividendPolicy {
  policyType: DividendPolicyType;
  targetPayoutRatioPct: number;
  trailing3YPayoutRatiosPct: [number, number, number];
  lastDpsInr: number;
  roePct: number;
  costOfEquityPct: number;
  walterModelSignal: 'RETAIN' | 'DISTRIBUTE' | 'INDIFFERENT';
  gordonGrowthPct: number;
  /** Flags if dividends exceed free cash flow or rely on fresh borrowing. */
  debtFundedWarning: boolean;
}

export type CorporateEventType =
  | 'EARNINGS_SURPRISE'
  | 'PROMOTER_PLEDGE_CHANGE'
  | 'CREDIT_RATING_ACTION'
  | 'REGULATORY_NOTICE'
  | 'CAPEX_DELAY'
  | 'MA_RUMOUR'
  | 'MANAGEMENT_EXIT'
  | 'BUYBACK_ANNOUNCEMENT'
  | 'RIGHTS_ISSUE'
  | 'DEBT_REFINANCING'
  | 'AUDITOR_RESIGNATION';

export interface CorporateEvent {
  id: string;
  cycle: number;
  type: CorporateEventType;
  headline: string;
  summary: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  priceImpactPct: number;
  requiresAction: boolean;
  resolved?: boolean;
}

export interface CompanyRecord {
  id: string;
  name: string;
  ticker: string;
  sector: string;
  marketCapCr: number;
  capBucket: CapBucket;
  factorTags: FactorTag[];
  leverageType: 'FLOATING' | 'FIXED' | 'MIXED' | 'NONE';
  /** Trading liquidity score from 1 (illiquid) to 100 (deeply liquid). */
  liquidityScore: number;
  /** Three consecutive annual financial statements ordered oldest → latest. */
  financials3Y: [AnnualFinancials, AnnualFinancials, AnnualFinancials];
  messyDataDiscrepancies: MessyDataDiscrepancy[];
  redFlags: CompanyRedFlags;
  capexProposal: CapexProposal;
  dividendPolicy: DividendPolicy;
  latentQuality: LatentQuality;
  baseOutcomeDistribution: OutcomeDistribution;
  turnaroundQuality: TurnaroundQuality;
  corporateEvents: CorporateEvent[];
  /** Extension slot reserved for CA Final AFM fields (DCF, FX, Beta, M&A). */
  caFinalExtensionHooks?: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// 5. Hold Memo & Forced Conviction Controls
// ---------------------------------------------------------------------------

export interface HoldMilestone {
  description: string;
  dueCycle: number;
  metric: string;
  met: boolean;
}

export interface ForcedTriggerEvent {
  triggerCode: string;
  description: string;
  firedAtCycle: number;
  actionRequired: boolean;
}

export interface HoldMemo {
  thesis: string;
  milestones: HoldMilestone[];
  horizonCycles: number;
  runwayMonths: number;
  fundingPath: string;
  exitTriggers: string[];
  opportunityCostNote: string;
  maxExposureCapPct: number;
  lockedAtCycle: number;
  /** Player/model conviction score from 0 to 100. */
  convictionScore: number;
  forcedTriggersFired: ForcedTriggerEvent[];
}

// ---------------------------------------------------------------------------
// 6. Portfolio, Reports, Tasks, LPs, Biases & Desk State
// ---------------------------------------------------------------------------

export type MacroRegimeName =
  | 'EXPANSION'
  | 'GOLDILOCKS'
  | 'STAGFLATION'
  | 'TIGHTENING'
  | 'RECESSION'
  | 'CREDIT_CRUNCH';

export interface MacroRegime {
  name: MacroRegimeName;
  cycleStarted: number;
  repoRatePct: number;
  inflationPct: number;
  gdpGrowthPct: number;
  inrPerUsd: number;
  creditSpreadBps: number;
  equityRiskPremiumPct: number;
  factorMultipliers: Record<FactorTag, number>;
  narrative: string;
  /** Lagged (cycle-1) 3-cycle trailing return momentum per sector. */
  sectorMomentum?: Record<string, number>;
  /** Internal trailing return buffer used to maintain the 1-cycle display lag. */
  sectorMomentumHistory?: Record<string, number[]>;
}

export type PositionStatus = 'ACTIVE' | 'EXITED' | 'MERGED' | 'DISSOLVED';

export interface PortfolioPosition {
  positionId: string;
  companyId: string;
  ticker: string;
  companyName: string;
  status: PositionStatus;
  entryCycle: number;
  lastActionCycle: number;
  investedCr: number;
  currentValueCr: number;
  averageEntryPrice: number;
  unitsCr: number;
  ownershipPct: number;
  unrealisedPnlCr: number;
  realisedPnlCr: number;
  dividendsReceivedCr: number;
  /** True once player runs deep primary-source diligence on this company. */
  diligenceCompleted: boolean;
  discoveredRedFlagIds: string[];
  reconciledDiscrepancyIds: string[];
  actionHistory: Array<{
    cycle: number;
    action: CorporateActionType;
    amountCr: number;
    note: string;
  }>;
  holdMemo?: HoldMemo;
  resolvedOutcome?: OutcomeState;
  holdOutcome?: HoldOutcomeState;
  /** Opportunity cost vs market benchmark (%) on resolved holds (negative = lagged). */
  opportunityCostPct?: number;
  /** Market impact slippage cost incurred on entry/exit (INR Cr). */
  marketImpactCostCr?: number;
  /** Personal co-investment amount committed alongside desk trade (INR Cr). */
  personalCoInvestCr?: number;
  /** True once required SEBI stake disclosure has been filed. */
  disclosureFiled?: boolean;
  /** Stake additions accumulated in the current financial year (% of market cap). */
  fyStakeAddedPct?: number;
  resolvedAtCycle?: number;
}

export type ReportStatus = 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'REVISED';

export interface AnalyticalReport {
  reportId: string;
  companyId?: string;
  title: string;
  deliverableType: DeliverableType;
  createdAtCycle: number;
  submittedAtCycle?: number;
  status: ReportStatus;
  /** Headline recommendation aligned with corporate action or stance. */
  stance: CorporateActionType | 'BUY' | 'ACCUMULATE' | 'NEUTRAL' | 'REDUCE' | 'SELL' | 'AVOID';
  keyValuationMetricLabel?: string;
  keyValuationValue?: number;
  targetPriceOrRange?: string;
  thesisSummary: string;
  redFlagsCited: string[];
  discrepanciesCaught: string[];
  score?: number; // 0–100
  reviewerComment?: string;
  reputationDelta?: number;
}

export interface DeskTask {
  taskId: string;
  title: string;
  description: string;
  deliverableType: DeliverableType;
  relatedCompanyId?: string;
  dueCycle: number;
  slotCost: number;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  rewardReputation: number;
  penaltyReputation: number;
  rewardFeeCr: number;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'MISSED';
  completedReportId?: string;
}

export interface CyclePnlEntry {
  cycle: number;
  macroRegime: MacroRegimeName;
  openingNavCr: number;
  closingNavCr: number;
  realisedPnlCr: number;
  unrealisedPnlDeltaCr: number;
  dividendsEarnedCr: number;
  advisoryFeesCr: number;
  borrowingInterestCr: number;
  managementExpensesCr: number;
  benchmarkReturnPct: number;
  portfolioReturnPct: number;
  netCashFlowCr: number;
}

export type LpMandateStyle =
  | 'CAPITAL_PRESERVATION'
  | 'VALUE_LONG_TERM'
  | 'GROWTH_AGGRESSIVE'
  | 'INCOME_YIELD'
  | 'ESG_GOVERNANCE';

export interface LimitedPartner {
  lpId: string;
  name: string;
  type: 'PENSION' | 'ENDOWMENT' | 'FAMILY_OFFICE' | 'INSURER' | 'SOVEREIGN' | 'HNI_POOL';
  committedCapitalCr: number;
  mandateStyle: LpMandateStyle;
  satisfaction: number; // 0–100
  redemptionRiskPct: number; // 0–100
  patienceCycles: number;
  redLines: string[];
  lastComment?: string;
}

export interface BehaviouralBiasTracker {
  /** 0–100 intensity score for each tracked cognitive bias. */
  anchoring: number;
  sunkCostFallacy: number;
  confirmationBias: number;
  overconfidence: number;
  lossAversion: number;
  herdMentality: number;
  recencyBias: number;
  narrativeFallacy: number;
  /** Event log of triggered bias warnings for debrief coaching. */
  incidents: Array<{
    cycle: number;
    bias:
      | 'ANCHORING'
      | 'SUNK_COST_FALLACY'
      | 'CONFIRMATION_BIAS'
      | 'OVERCONFIDENCE'
      | 'LOSS_AVERSION'
      | 'HERD_MENTALITY'
      | 'RECENCY_BIAS'
      | 'NARRATIVE_FALLACY';
    companyId?: string;
    detail: string;
    severityDelta: number;
  }>;
}

export interface MissedOpportunityRecord {
  id: string;
  cycle: number;
  companyId: string;
  ticker: string;
  companyName: string;
  reason: 'PASSED_ON_WINNER' | 'EXITED_TOO_EARLY' | 'INSUFFICIENT_SLOTS' | 'CAPITAL_CONSTRAINED' | 'UNHEEDED_SIGNAL';
  realisedBenchmarkGainPct: number;
  estimatedForegonePnlCr: number;
  lesson: string;
}

export type EthicalEventCategory =
  | 'INSIDER_TIP'
  | 'CONFLICT_OF_INTEREST'
  | 'WINDOW_DRESSING'
  | 'CHERRY_PICKING_DATA'
  | 'SUPPRESSED_RED_FLAG'
  | 'FEE_PRESSURE'
  | 'WHISTLEBLOWER_DILEMMA'
  | 'LP_SIDE_LETTER';

export interface EthicalLogEntry {
  id: string;
  cycle: number;
  category: EthicalEventCategory;
  promptSummary: string;
  decisionTaken: string;
  compliant: boolean;
  reputationDelta: number;
  cleanBookDelta: number;
  consequenceNote: string;
  relatedCompanyId?: string;
}

export interface TeamAnalyst {
  analystId: string;
  name: string;
  sectorSpecialty: string;
  skillScore: number;           // 0-100
  reliabilityScore: number;     // 0-100 (probability their analysis is sound)
  salaryCrPerCycle: number;
  delegationCostPerTask: number; // action slots
  hiredAtCycle: number;
  status: 'ACTIVE' | 'PROBATION' | 'TERMINATED';
  loyaltyScore: number;         // 0-100 (affects culture score)
}

export interface CareerHistoryMeta {
  hasPriorCareer: boolean;
  priorCareersCount?: number;
  lastOutcome?: string;
}

export interface FinalCareerReport {
  finalReputation: number;       // 0-100
  finalCleanBookScore: number;   // 0-100
  totalPpAccumulated: number;
  bookSize: number;              // # reports
  peerPercentile: number | null;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  completedAtCycle: number;
}

export interface PlayerDeskState {
  gameId: string;
  randomSeed: string;
  /**
   * Integer. Cycle 1 is the player's first quarter. `financials3Y` = last 12
   * quarters (cycles currentCycle-12 .. currentCycle-1). STCG/LTCG cutoff =
   * 4 cycles. Hold horizon = 2-6 cycles. Macro regime persists 4-6 cycles.
   * Action slots reset at cycle start.
   */
  currentCycle: number;
  actionSlotsRemaining: number;
  capitalPoolCr: number;
  borrowingLineCr: number;
  borrowedAmountCr: number;
  borrowingCostPct: number;
  /** Overall market & firm reputation score (0–100). */
  reputation: number;
  /** Governance, data integrity & compliance score (0–100). */
  cleanBookScore: number;
  macroRegime: MacroRegime;
  portfolio: PortfolioPosition[];
  bookOfReports: AnalyticalReport[];
  /**
   * Per-cycle task queue. Cleared at the start of each new cycle after marking
   * unfinished tasks as MISSED. MISSED tasks feed cleanBookScore deductions.
   */
  taskQueue: DeskTask[];
  /** Count of unfinished tasks marked MISSED at the start of the current cycle. */
  missedTasksThisCycle: number;
  team: TeamAnalyst[];
  firmCultureScore: number;     // 0-100
  history: CareerHistoryMeta;
  tutorialSeen?: boolean;
  finalCareerReport?: FinalCareerReport;
  personalNetWorthCr: number;
  personalCoInvestPct: number;   // 0-25% of portfolio
  personalDrawdownPct: number;   // running P&L on co-investment
  personalExpensesCrPerCycle: number;
  personalLifestyleTier: 'FRUGAL' | 'MODERATE' | 'LUXURY';
  energyLevel: number;           // 0-100
  burnoutFlag: boolean;
  /** If set, new LP capital fundraising is blocked through this cycle number. */
  lpFundraisingBlockedUntilCycle?: number;
  /** Total personal co-investment P&L earned/lost (INR Cr). */
  personalCoInvestPnlCr?: number;
  careerState: CareerState;
  firmPnlHistory: CyclePnlEntry[];
  lps: LimitedPartner[];
  behaviouralBiases: BehaviouralBiasTracker;
  missedOpportunities: MissedOpportunityRecord[];
  ethicalLog: EthicalLogEntry[];
  /** Extension slot reserved for CA Final AFM desk state (FX book, derivatives, M&A pipeline). */
  caFinalExtensionHooks?: Record<string, unknown>;
}

/**
 * CANONICAL TIME MODEL — single source of truth
 * 1 cycle = 1 fiscal quarter (3 months)
 * 4 cycles = 1 fiscal year (12 months)
 */
export const CYCLE_MONTHS = 3;
export const CYCLES_PER_YEAR = 4;
export const STCG_CUTOFF_CYCLES = 4;        // >4 cycles = LTCG
export const LTCG_HOLDING_MONTHS = 12;
export const HOLD_HORIZON_MIN_CYCLES = 2;   // 6 months
export const HOLD_HORIZON_MAX_CYCLES = 6;   // 18 months
export const MACRO_REGIME_MIN_CYCLES = 4;
export const MACRO_REGIME_MAX_CYCLES = 6;
export const FINANCIALS_HISTORY_CYCLES = 12; // 3 years
export const DEFAULT_ACTION_SLOTS_PER_CYCLE = 6;
