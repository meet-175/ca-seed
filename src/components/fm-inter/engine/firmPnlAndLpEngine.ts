/**
 * Firm P&L, Capital Adequacy & Limited Partner (LP) Capital Engine
 * for the CA Inter Financial Management Simulator (`fmInter`).
 *
 * Covers:
 *   1. `computeCycleFirmPnl`  — Management & performance fee revenue, research,
 *                               team salaries (L3+), compliance cost surge on
 *                               breaches, borrowing interest, and capital
 *                               adequacy / deleveraging guardrails.
 *   2. `processLpBehaviour`   — Three LP archetypes (`FAMILY_OFFICE`, `HNI`,
 *                               `INSTITUTION`) with distinct risk tolerances,
 *                               patience horizons, redemption requests, and
 *                               Redemption Gate vs. liquidation trade-offs.
 *   3. `pitchNewLpCapital`    — LP fundraising driven primarily by
 *                               `cleanBookScore` and `reputation` rather than
 *                               undocumented lucky returns, with optional
 *                               side-letter fee vs. lock-up trade-offs.
 */

import type {
  CyclePnlEntry,
  FirmTier,
  LimitedPartner,
  LpMandateStyle,
  PlayerDeskState,
} from '../../../types/fmInter/core';
import {
  FIRM_TIER_CONFIG,
  LEVEL_CONFIG,
  type InfoQualityTier,
} from './careerStore';
import { computeCleanBookScore } from './careerAndEthicsEngine';
import { createScopedRng } from './outcomeEngine';

// ---------------------------------------------------------------------------
// Constants & Shared Helpers
// ---------------------------------------------------------------------------

const QUARTERS_PER_YEAR = 4;

const MANAGEMENT_FEE_ANNUAL_PCT_BY_TIER: Readonly<Record<FirmTier, number>> = {
  T1_BOUTIQUE: 1.5,
  T2_MID_DOMESTIC: 1.75,
  T3_LARGE_DOMESTIC: 1.25,
  T4_GLOBAL: 1.0,
};

const PERFORMANCE_FEE_PCT_BY_TIER: Readonly<Record<FirmTier, number>> = {
  T1_BOUTIQUE: 20,
  T2_MID_DOMESTIC: 20,
  T3_LARGE_DOMESTIC: 18,
  T4_GLOBAL: 15,
};

const DEFAULT_HURDLE_RATE_ANNUAL_PCT = 8;

const RESEARCH_TIER_QUARTERLY_COST_CR: Readonly<Record<InfoQualityTier, number>> = {
  PUBLIC: 0.05,
  PAID_DATA: 0.28,
  MGMT_CALLS: 0.45,
  CHANNEL_CHECKS: 0.85,
  FULL_DATAROOM: 1.4,
  BOARD_ACCESS: 1.9,
};

const ANALYST_QUARTERLY_SALARY_CR_BY_TIER: Readonly<Record<FirmTier, number>> = {
  T1_BOUTIQUE: 0.14,
  T2_MID_DOMESTIC: 0.22,
  T3_LARGE_DOMESTIC: 0.34,
  T4_GLOBAL: 0.55,
};

const BASE_COMPLIANCE_QUARTERLY_COST_CR_BY_TIER: Readonly<Record<FirmTier, number>> = {
  T1_BOUTIQUE: 0.12,
  T2_MID_DOMESTIC: 0.3,
  T3_LARGE_DOMESTIC: 0.85,
  T4_GLOBAL: 2.1,
};

const COMPLIANCE_BREACH_SURGE_MULTIPLIER = 0.65;

const MIN_CAPITAL_ADEQUACY_RATIO_PCT = 14;
const WARNING_CAPITAL_ADEQUACY_RATIO_PCT = 20;
const CRITICAL_DELEVERAGE_RATIO_PCT = 10;

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

// ---------------------------------------------------------------------------
// Public Types
// ---------------------------------------------------------------------------

export type CapitalAdequacyStatus =
  | 'HEALTHY'
  | 'WARNING'
  | 'FORCED_DELEVERAGING'
  | 'FUND_WIND_DOWN_WARNING';

export interface ComputeFirmPnlOptions {
  /** Cycle return % used to compute performance fee above hurdle rate. */
  cycleReturnPct?: number;
  /** Annual hurdle rate % (default 8% p.a., i.e. 2% per quarterly cycle). */
  hurdleRateAnnualPct?: number;
  /** Override management fee % p.a. (e.g. after side-letter discounts). */
  managementFeeAnnualPct?: number;
  /** Override performance fee % (e.g. 20%). */
  performanceFeePct?: number;
  /** Extra paid data / channel check modules consumed this cycle. */
  channelChecksCount?: number;
  /** Override count of hired L3+ analysts on the player's desk. */
  hiredAnalystsCount?: number;
  /** Override compliance breaches counted for cost escalation. */
  complianceBreachesCount?: number;
  /** Advisory/mandate fee income earned this cycle (INR Cr). */
  advisoryFeesCr?: number;
  /** Benchmark return % for the CyclePnlEntry record. */
  benchmarkReturnPct?: number;
}

export interface FirmPnlResult {
  cycle: number;
  aumCr: number;
  equityNavCr: number;
  activeInvestedCr: number;
  cashAvailableCr: number;
  revenue: {
    managementFeeCr: number;
    performanceFeeCr: number;
    advisoryFeesCr: number;
    totalRevenueCr: number;
    effectiveMgmtFeeAnnualPct: number;
    effectivePerfFeePct: number;
    hurdleRateCyclePct: number;
    excessReturnAboveHurdlePct: number;
  };
  costs: {
    researchCostCr: number;
    teamSalariesCr: number;
    hiredAnalystsL3Plus: number;
    complianceCostCr: number;
    complianceBreachesCount: number;
    borrowingInterestCr: number;
    fixedOverheadCr: number;
    totalCostsCr: number;
  };
  netOperatingPnlCr: number;
  closingEquityNavCr: number;
  capitalAdequacy: {
    status: CapitalAdequacyStatus;
    capitalAdequacyRatioPct: number;
    requiredBufferCr: number;
    actualBufferCr: number;
    bufferShortfallCr: number;
    leverageRatio: number;
    triggersForcedDeleveraging: boolean;
    windDownWarning: boolean;
    suggestedDeleverageCr: number;
    alerts: string[];
  };
  /** Ready-to-append history record matching `PlayerDeskState['firmPnlHistory']`. */
  cyclePnlEntry: CyclePnlEntry;
}

export type LpArchetype = 'FAMILY_OFFICE' | 'HNI' | 'INSTITUTION';

export interface LpArchetypeProfile {
  archetype: LpArchetype;
  label: string;
  /** Quarterly return % below which dissatisfaction spikes. */
  badQuarterThresholdPct: number;
  /** Quarterly return % considered a severe drawdown. */
  severeDrawdownThresholdPct: number;
  /** Default patience horizon in quarterly cycles. */
  basePatienceCycles: number;
  /** Weight of cleanBookScore vs raw performance in keeping the LP happy. */
  governanceWeight: number;
  /** Weight of quarterly LP reporting quality. */
  reportingSensitivity: number;
  /** Multiplier for redemption size when triggers fire. */
  redemptionMultiplier: number;
  /** Reputation hit if the player invokes a Redemption Gate on this LP. */
  gateReputationPenalty: number;
}

export const LP_ARCHETYPE_PROFILES: Readonly<Record<LpArchetype, LpArchetypeProfile>> = {
  FAMILY_OFFICE: {
    archetype: 'FAMILY_OFFICE',
    label: 'Family Office',
    badQuarterThresholdPct: -4.5,
    severeDrawdownThresholdPct: -9.5,
    basePatienceCycles: 3,
    governanceWeight: 1.0,
    reportingSensitivity: 1.0,
    redemptionMultiplier: 0.9,
    gateReputationPenalty: 7,
  },
  HNI: {
    archetype: 'HNI',
    label: 'High-Net-Worth (HNI) Pool',
    badQuarterThresholdPct: -2.5,
    severeDrawdownThresholdPct: -6.5,
    basePatienceCycles: 2,
    governanceWeight: 0.7,
    reportingSensitivity: 0.85,
    redemptionMultiplier: 1.25,
    gateReputationPenalty: 5,
  },
  INSTITUTION: {
    archetype: 'INSTITUTION',
    label: 'Institutional Investor',
    badQuarterThresholdPct: -6.0,
    severeDrawdownThresholdPct: -12.0,
    basePatienceCycles: 4,
    governanceWeight: 1.45,
    reportingSensitivity: 1.35,
    redemptionMultiplier: 0.8,
    gateReputationPenalty: 12,
  },
};

export interface LpBehaviourOptions {
  /** Quality of quarterly LP communication/reporting (0–100, default 75). */
  lpReportingScore?: number;
  /** Optional current cycle for deterministic logging. */
  currentCycle?: number;
}

export interface LpRedemptionRequest {
  requestId: string;
  lpId: string;
  lpName: string;
  archetype: LpArchetype;
  committedCapitalCr: number;
  requestedPct: number;
  requestedAmountCr: number;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  triggerReasons: string[];
  liquidationOption: {
    capitalOutflowCr: number;
    remainingCommitmentCr: number;
    reputationDelta: number;
    note: string;
  };
  gateOption: {
    canGate: boolean;
    lockCycles: number;
    reputationPenalty: number;
    satisfactionPenalty: number;
    note: string;
  };
}

export interface LpBehaviourResult {
  updatedLps: LimitedPartner[];
  redemptionRequests: LpRedemptionRequest[];
  totalRequestedRedemptionCr: number;
  totalReputationPenaltyIfAllGated: number;
  averageSatisfactionAfter: number;
  summaryNotes: string[];
}

export interface RedemptionDecisionResult {
  updatedLp: LimitedPartner;
  capitalOutflowCr: number;
  reputationDelta: number;
  gateInvoked: boolean;
  gateLockCycles: number;
  note: string;
}

export interface LpSideLetterOffer {
  id: string;
  label: string;
  mgmtFeeDiscountBps: number;
  perfFeeDiscountBps: number;
  lockUpCycles: number;
  coInvestPriority: boolean;
  governanceCovenant: string;
  description: string;
}

export interface PitchNewLpOptions {
  targetArchetype?: LpArchetype;
  requestedAmountCr?: number;
  /** If true and an offer exists, applies the side-letter terms to the result. */
  acceptSideLetter?: boolean;
}

export interface PitchNewLpResult {
  approved: boolean;
  archetype: LpArchetype;
  readinessScore: number;
  thresholdRequired: number;
  scoreBreakdown: {
    cleanBookContribution: number;
    reputationContribution: number;
    pitchQualityContribution: number;
    documentedTrackRecordContribution: number;
    luckDiscountPenalty: number;
  };
  luckDiscountApplied: boolean;
  offeredCommitmentCr: number;
  effectiveMgmtFeeDiscountBps: number;
  effectivePerfFeeDiscountBps: number;
  lockUpCycles: number;
  sideLetterOffer?: LpSideLetterOffer;
  newLp?: LimitedPartner;
  reputationDelta: number;
  feedback: string[];
}

// ---------------------------------------------------------------------------
// 1. Firm P&L & Capital Adequacy Engine
// ---------------------------------------------------------------------------

/**
 * Computes the quarterly firm P&L statement, borrowing interest, compliance
 * surge, analyst payroll, and capital adequacy / deleveraging checks.
 */
export function computeCycleFirmPnl(
  state: PlayerDeskState,
  options: ComputeFirmPnlOptions = {}
): FirmPnlResult {
  const tier = state.careerState.firmTier;
  const level = state.careerState.level;
  const tierCfg = FIRM_TIER_CONFIG[tier];
  const levelCfg = LEVEL_CONFIG[level];

  const activePositions = state.portfolio.filter((p) => p.status === 'ACTIVE');
  const activeInvestedCr = round2(
    activePositions.reduce((sum, p) => sum + p.currentValueCr, 0)
  );
  const cashAvailableCr = round2(Math.max(0, state.capitalPoolCr));
  const lpCommittedCr = round2(
    state.lps.reduce((sum, lp) => sum + lp.committedCapitalCr, 0)
  );

  // Gross AUM reflects deployed book + cash reserve (floored by LP commitments if fresh fund).
  const aumCr = round2(Math.max(cashAvailableCr + activeInvestedCr, lpCommittedCr));
  const equityNavCr = round2(Math.max(0, cashAvailableCr + activeInvestedCr - state.borrowedAmountCr));

  // Derive cycle return % if caller did not pass an explicit value.
  const latestHistory = state.firmPnlHistory[state.firmPnlHistory.length - 1];
  const impliedUnrealisedReturnPct =
    activeInvestedCr > 0
      ? (activePositions.reduce((sum, p) => sum + p.unrealisedPnlCr, 0) /
          Math.max(1, activePositions.reduce((sum, p) => sum + p.investedCr, 0))) *
        100
      : 0;
  const cycleReturnPct = round2(
    options.cycleReturnPct ?? latestHistory?.portfolioReturnPct ?? impliedUnrealisedReturnPct
  );

  // --- Revenue ---
  const effectiveMgmtFeeAnnualPct = round2(
    Math.max(0.4, options.managementFeeAnnualPct ?? MANAGEMENT_FEE_ANNUAL_PCT_BY_TIER[tier])
  );
  const effectivePerfFeePct = round2(
    Math.max(5, options.performanceFeePct ?? PERFORMANCE_FEE_PCT_BY_TIER[tier])
  );
  const hurdleRateAnnualPct = options.hurdleRateAnnualPct ?? DEFAULT_HURDLE_RATE_ANNUAL_PCT;
  const hurdleRateCyclePct = round2(hurdleRateAnnualPct / QUARTERS_PER_YEAR);

  const managementFeeCr = round2(aumCr * (effectiveMgmtFeeAnnualPct / 100 / QUARTERS_PER_YEAR));

  const excessReturnAboveHurdlePct = round2(Math.max(0, cycleReturnPct - hurdleRateCyclePct));
  const eligibleFeeBaseCr = Math.max(0, activeInvestedCr || aumCr);
  const performanceFeeCr = round2(
    eligibleFeeBaseCr * (excessReturnAboveHurdlePct / 100) * (effectivePerfFeePct / 100)
  );

  const advisoryFeesCr = round2(Math.max(0, options.advisoryFeesCr ?? 0));
  const totalRevenueCr = round2(managementFeeCr + performanceFeeCr + advisoryFeesCr);

  // --- Costs ---
  const tierScale =
    tier === 'T4_GLOBAL' ? 2.2 : tier === 'T3_LARGE_DOMESTIC' ? 1.5 : tier === 'T2_MID_DOMESTIC' ? 1.15 : 1.0;

  const baseResearchCr = RESEARCH_TIER_QUARTERLY_COST_CR[levelCfg.infoQualityTier] * tierScale;
  const extraChannelChecksCr = Math.max(0, options.channelChecksCount ?? 0) * 0.18 * tierScale;
  const researchCostCr = round2(baseResearchCr + extraChannelChecksCr);

  // Team salaries apply to L3+ hired analysts on the player's desk.
  const defaultHiredAnalysts = level >= 3 ? levelCfg.teamSlots : 0;
  const hiredAnalystsL3Plus = Math.max(0, Math.round(options.hiredAnalystsCount ?? defaultHiredAnalysts));
  const teamSalariesCr = round2(hiredAnalystsL3Plus * ANALYST_QUARTERLY_SALARY_CR_BY_TIER[tier]);

  // Compliance cost jumps sharply after any regulatory/ethical breach or probation flag.
  const ethicalBreaches = state.ethicalLog.filter((e) => !e.compliant).length;
  const complianceBreachesCount = Math.max(
    0,
    options.complianceBreachesCount ?? ethicalBreaches + state.careerState.warningsCount
  );
  const cleanBookSurchargeMultiplier = state.cleanBookScore < 65 ? 1.35 : state.cleanBookScore < 75 ? 1.12 : 1.0;
  const probationMultiplier = state.careerState.probationActive ? 1.45 : 1.0;
  const complianceCostCr = round2(
    BASE_COMPLIANCE_QUARTERLY_COST_CR_BY_TIER[tier] *
      (1 + complianceBreachesCount * COMPLIANCE_BREACH_SURGE_MULTIPLIER) *
      cleanBookSurchargeMultiplier *
      probationMultiplier
  );

  // Quarterly borrowing interest accrued on `borrowedAmountCr`.
  const borrowingInterestCr = round2(
    Math.max(0, state.borrowedAmountCr) * (Math.max(0, state.borrowingCostPct) / 100 / QUARTERS_PER_YEAR)
  );

  const fixedOverheadCr = round2(tierCfg.fixedCostCr / QUARTERS_PER_YEAR);
  const totalCostsCr = round2(
    researchCostCr + teamSalariesCr + complianceCostCr + borrowingInterestCr + fixedOverheadCr
  );

  const netOperatingPnlCr = round2(totalRevenueCr - totalCostsCr);
  const closingEquityNavCr = round2(equityNavCr + netOperatingPnlCr);

  // --- Capital Adequacy & Deleveraging Check ---
  // Risk-weighted assets count deployed equities/credit at 100%, debt-funded exposure at 125%, cash at 0%.
  const riskWeightedAssetsCr = round2(
    Math.max(1, activeInvestedCr + state.borrowedAmountCr * 1.25 + fixedOverheadCr * 6)
  );
  const capitalAdequacyRatioPct = round2((closingEquityNavCr / riskWeightedAssetsCr) * 100);
  const requiredBufferCr = round2(
    Math.max(fixedOverheadCr * 4, riskWeightedAssetsCr * (MIN_CAPITAL_ADEQUACY_RATIO_PCT / 100))
  );
  const actualBufferCr = round2(closingEquityNavCr);
  const bufferShortfallCr = round2(Math.max(0, requiredBufferCr - actualBufferCr));
  const leverageRatio = round2(
    state.borrowedAmountCr / Math.max(1, closingEquityNavCr)
  );

  const alerts: string[] = [];
  let status: CapitalAdequacyStatus = 'HEALTHY';
  let triggersForcedDeleveraging = false;
  let windDownWarning = false;
  let suggestedDeleverageCr = 0;

  if (closingEquityNavCr <= fixedOverheadCr * 2 || capitalAdequacyRatioPct < CRITICAL_DELEVERAGE_RATIO_PCT) {
    status = 'FUND_WIND_DOWN_WARNING';
    triggersForcedDeleveraging = state.borrowedAmountCr > 0;
    windDownWarning = true;
    suggestedDeleverageCr = round2(Math.min(state.borrowedAmountCr, Math.max(bufferShortfallCr * 1.5, state.borrowedAmountCr * 0.5)));
    alerts.push(
      `Fund wind-down warning: capital adequacy fell to ${capitalAdequacyRatioPct}% (minimum ${MIN_CAPITAL_ADEQUACY_RATIO_PCT}%).`
    );
    if (triggersForcedDeleveraging) {
      alerts.push(
        `Immediate deleveraging required: repay at least ₹${suggestedDeleverageCr} Cr of borrowings.`
      );
    }
  } else if (capitalAdequacyRatioPct < MIN_CAPITAL_ADEQUACY_RATIO_PCT || bufferShortfallCr > 0) {
    status = 'FORCED_DELEVERAGING';
    triggersForcedDeleveraging = true;
    suggestedDeleverageCr = round2(Math.max(bufferShortfallCr, state.borrowedAmountCr * 0.25));
    alerts.push(
      `Capital adequacy breach (${capitalAdequacyRatioPct}% < ${MIN_CAPITAL_ADEQUACY_RATIO_PCT}%). Shortfall: ₹${bufferShortfallCr} Cr.`
    );
    alerts.push(
      `Forced deleveraging triggered: cut debt or liquidate positions to free ₹${suggestedDeleverageCr} Cr.`
    );
  } else if (capitalAdequacyRatioPct < WARNING_CAPITAL_ADEQUACY_RATIO_PCT || leverageRatio > 0.65) {
    status = 'WARNING';
    alerts.push(
      `Capital buffer thinning (${capitalAdequacyRatioPct}% CAR, ${leverageRatio}x debt/equity). Avoid adding new leverage.`
    );
  }

  if (complianceBreachesCount > 0) {
    alerts.push(
      `Compliance cost elevated (${complianceBreachesCount} active breach${complianceBreachesCount > 1 ? 'es' : ''}/warning${complianceBreachesCount > 1 ? 's' : ''}) — remediation required to restore normal run-rate.`
    );
  }

  const benchmarkReturnPct = round2(options.benchmarkReturnPct ?? latestHistory?.benchmarkReturnPct ?? hurdleRateCyclePct);
  const dividendsEarnedCr = round2(
    activePositions.reduce((sum, p) => sum + p.dividendsReceivedCr, 0) * 0.1
  );

  const cyclePnlEntry: CyclePnlEntry = {
    cycle: state.currentCycle,
    macroRegime: state.macroRegime.name,
    openingNavCr: equityNavCr,
    closingNavCr: closingEquityNavCr,
    realisedPnlCr: round2(performanceFeeCr),
    unrealisedPnlDeltaCr: round2(activeInvestedCr * (cycleReturnPct / 100)),
    dividendsEarnedCr,
    advisoryFeesCr: round2(managementFeeCr + advisoryFeesCr),
    borrowingInterestCr,
    managementExpensesCr: round2(researchCostCr + teamSalariesCr + complianceCostCr + fixedOverheadCr),
    benchmarkReturnPct,
    portfolioReturnPct: cycleReturnPct,
    netCashFlowCr: netOperatingPnlCr,
  };

  return {
    cycle: state.currentCycle,
    aumCr,
    equityNavCr,
    activeInvestedCr,
    cashAvailableCr,
    revenue: {
      managementFeeCr,
      performanceFeeCr,
      advisoryFeesCr,
      totalRevenueCr,
      effectiveMgmtFeeAnnualPct,
      effectivePerfFeePct,
      hurdleRateCyclePct,
      excessReturnAboveHurdlePct,
    },
    costs: {
      researchCostCr,
      teamSalariesCr,
      hiredAnalystsL3Plus,
      complianceCostCr,
      complianceBreachesCount,
      borrowingInterestCr,
      fixedOverheadCr,
      totalCostsCr,
    },
    netOperatingPnlCr,
    closingEquityNavCr,
    capitalAdequacy: {
      status,
      capitalAdequacyRatioPct,
      requiredBufferCr,
      actualBufferCr,
      bufferShortfallCr,
      leverageRatio,
      triggersForcedDeleveraging,
      windDownWarning,
      suggestedDeleverageCr,
      alerts,
    },
    cyclePnlEntry,
  };
}

// ---------------------------------------------------------------------------
// 2. LP Behaviour, Redemption Requests & Redemption Gates
// ---------------------------------------------------------------------------

export function mapLpTypeToArchetype(lpType: LimitedPartner['type']): LpArchetype {
  if (lpType === 'FAMILY_OFFICE') return 'FAMILY_OFFICE';
  if (lpType === 'HNI_POOL') return 'HNI';
  return 'INSTITUTION';
}

/**
 * Evaluates quarterly LP sentiment, patience decay, and redemption requests
 * across the three archetypes (`FAMILY_OFFICE`, `HNI`, `INSTITUTION`).
 */
export function processLpBehaviour(
  lps: LimitedPartner[],
  cycleReturnPct: number,
  reputation: number,
  cleanBookScore: number,
  holdHorizonsBreached: number,
  options: LpBehaviourOptions = {}
): LpBehaviourResult {
  const lpReportingScore = clamp(options.lpReportingScore ?? 75, 0, 100);
  const currentCycle = options.currentCycle ?? 1;
  const breachedCount = Math.max(0, Math.round(holdHorizonsBreached));

  const updatedLps: LimitedPartner[] = [];
  const redemptionRequests: LpRedemptionRequest[] = [];
  const summaryNotes: string[] = [];

  for (const lp of lps) {
    const archetype = mapLpTypeToArchetype(lp.type);
    const profile = LP_ARCHETYPE_PROFILES[archetype];
    const triggerReasons: string[] = [];

    let satisfactionDelta = 0;
    let riskDelta = 0;
    let patienceDelta = 0;

    // 1. Return performance relative to archetype risk tolerance.
    if (cycleReturnPct <= profile.severeDrawdownThresholdPct) {
      satisfactionDelta -= 18;
      riskDelta += 26;
      patienceDelta -= 1;
      triggerReasons.push(
        `Severe drawdown (${round2(cycleReturnPct)}% vs. ${profile.severeDrawdownThresholdPct}% tolerance).`
      );
    } else if (cycleReturnPct <= profile.badQuarterThresholdPct) {
      satisfactionDelta -= 10;
      riskDelta += 14;
      patienceDelta -= 1;
      triggerReasons.push(
        `Underperformed quarterly comfort floor (${round2(cycleReturnPct)}%).`
      );
    } else if (cycleReturnPct >= 4) {
      satisfactionDelta += archetype === 'HNI' ? 8 : 5;
      riskDelta -= 8;
      if (lp.patienceCycles < profile.basePatienceCycles) {
        patienceDelta += 1;
      }
    } else {
      satisfactionDelta += 1;
      riskDelta -= 2;
    }

    // 2. Governance & clean-book integrity (weighted most heavily by Institutions).
    if (cleanBookScore < 65) {
      const govHit = Math.round(14 * profile.governanceWeight);
      satisfactionDelta -= govHit;
      riskDelta += Math.round(18 * profile.governanceWeight);
      triggerReasons.push(
        `Clean-book integrity dipped below institutional comfort (${round2(cleanBookScore)}/100).`
      );
    } else if (cleanBookScore >= 82) {
      satisfactionDelta += Math.round(3 * profile.governanceWeight);
      riskDelta -= Math.round(5 * profile.governanceWeight);
    }

    // 3. LP reporting quality.
    if (lpReportingScore < 55) {
      const reportHit = Math.round(12 * profile.reportingSensitivity);
      satisfactionDelta -= reportHit;
      riskDelta += Math.round(16 * profile.reportingSensitivity);
      triggerReasons.push(`Poor LP reporting transparency (${round2(lpReportingScore)}/100).`);
    } else if (lpReportingScore < 70) {
      satisfactionDelta -= Math.round(4 * profile.reportingSensitivity);
      riskDelta += Math.round(6 * profile.reportingSensitivity);
    } else if (lpReportingScore >= 85) {
      satisfactionDelta += Math.round(3 * profile.reportingSensitivity);
      riskDelta -= Math.round(4 * profile.reportingSensitivity);
    }

    // 4. Breached hold horizons erode patience directly.
    if (breachedCount > 0) {
      const breachHit = Math.round(breachedCount * 6 * profile.governanceWeight);
      satisfactionDelta -= breachHit;
      riskDelta += Math.round(breachedCount * 8 * profile.governanceWeight);
      patienceDelta -= 1;
      triggerReasons.push(
        `${breachedCount} turnaround hold horizon${breachedCount > 1 ? 's' : ''} breached without re-underwriting.`
      );
    }

    // 5. Reputation cushion softens panic slightly.
    if (reputation >= 80) {
      riskDelta -= 4;
    } else if (reputation < 40) {
      riskDelta += 8;
      satisfactionDelta -= 4;
      triggerReasons.push(`Weak firm reputation (${round2(reputation)}/100) raises LP anxiety.`);
    }

    const nextSatisfaction = Math.round(clamp(lp.satisfaction + satisfactionDelta, 5, 100));
    const nextRisk = Math.round(clamp(lp.redemptionRiskPct + riskDelta, 2, 100));
    const nextPatience = Math.max(0, Math.min(profile.basePatienceCycles + 1, lp.patienceCycles + patienceDelta));

    const updatedLp: LimitedPartner = {
      ...lp,
      satisfaction: nextSatisfaction,
      redemptionRiskPct: nextRisk,
      patienceCycles: nextPatience,
      lastComment:
        triggerReasons.length > 0
          ? triggerReasons[0]
          : nextSatisfaction >= 80
            ? 'Pleased with disciplined reporting and risk-adjusted execution.'
            : 'Monitoring portfolio adherence to mandate terms.',
    };
    updatedLps.push(updatedLp);

    // Fire a redemption request if risk crosses threshold or patience is exhausted alongside triggers.
    const shouldTriggerRedemption =
      triggerReasons.length > 0 &&
      (nextRisk >= 52 || (nextPatience === 0 && nextSatisfaction < 60) || nextSatisfaction < 42);

    if (shouldTriggerRedemption && lp.committedCapitalCr > 0) {
      const baseRedemptionPct = clamp(
        ((nextRisk - 30) * 0.65 + (65 - nextSatisfaction) * 0.45) * profile.redemptionMultiplier,
        10,
        85
      );
      const requestedPct = round2(baseRedemptionPct);
      const requestedAmountCr = round2((lp.committedCapitalCr * requestedPct) / 100);
      const severity: LpRedemptionRequest['severity'] =
        requestedPct >= 55 ? 'CRITICAL' : requestedPct >= 35 ? 'HIGH' : requestedPct >= 20 ? 'MEDIUM' : 'LOW';

      const gatePenalty = Math.round(
        profile.gateReputationPenalty * (severity === 'CRITICAL' ? 1.35 : severity === 'HIGH' ? 1.15 : 1.0)
      );

      redemptionRequests.push({
        requestId: `RED-C${currentCycle}-${lp.lpId}`,
        lpId: lp.lpId,
        lpName: lp.name,
        archetype,
        committedCapitalCr: lp.committedCapitalCr,
        requestedPct,
        requestedAmountCr,
        severity,
        triggerReasons,
        liquidationOption: {
          capitalOutflowCr: requestedAmountCr,
          remainingCommitmentCr: round2(Math.max(0, lp.committedCapitalCr - requestedAmountCr)),
          reputationDelta: -1,
          note: `Honor ₹${requestedAmountCr} Cr redemption from cash/portfolio exits; preserves gate-free track record.`,
        },
        gateOption: {
          canGate: true,
          lockCycles: archetype === 'HNI' ? 1 : 2,
          reputationPenalty: gatePenalty,
          satisfactionPenalty: 14,
          note: `Invoke Redemption Gate to freeze ₹${requestedAmountCr} Cr for ${archetype === 'HNI' ? 1 : 2} cycle(s); costs -${gatePenalty} reputation.`,
        },
      });
    }
  }

  const totalRequestedRedemptionCr = round2(
    redemptionRequests.reduce((sum, req) => sum + req.requestedAmountCr, 0)
  );
  const totalReputationPenaltyIfAllGated = redemptionRequests.reduce(
    (sum, req) => sum + req.gateOption.reputationPenalty,
    0
  );
  const averageSatisfactionAfter =
    updatedLps.length > 0
      ? round2(updatedLps.reduce((sum, lp) => sum + lp.satisfaction, 0) / updatedLps.length)
      : 0;

  if (redemptionRequests.length === 0) {
    summaryNotes.push('No LP redemption notices triggered this cycle.');
  } else {
    summaryNotes.push(
      `${redemptionRequests.length} redemption request(s) totaling ₹${totalRequestedRedemptionCr} Cr. Choose to liquidate or invoke a Redemption Gate at a reputational cost.`
    );
  }

  return {
    updatedLps,
    redemptionRequests,
    totalRequestedRedemptionCr,
    totalReputationPenaltyIfAllGated,
    averageSatisfactionAfter,
    summaryNotes,
  };
}

/**
 * Applies a player's choice on an active LP redemption request:
 * either liquidate the requested capital or invoke a Redemption Gate.
 */
export function resolveRedemptionDecision(
  lp: LimitedPartner,
  request: LpRedemptionRequest,
  decision: 'LIQUIDATE' | 'INVOKE_GATE'
): RedemptionDecisionResult {
  if (decision === 'LIQUIDATE') {
    const updatedLp: LimitedPartner = {
      ...lp,
      committedCapitalCr: request.liquidationOption.remainingCommitmentCr,
      redemptionRiskPct: Math.max(8, Math.round(lp.redemptionRiskPct * 0.65)),
      lastComment: `Redemption of ₹${request.requestedAmountCr} Cr honoured on time.`,
    };
    return {
      updatedLp,
      capitalOutflowCr: request.liquidationOption.capitalOutflowCr,
      reputationDelta: request.liquidationOption.reputationDelta,
      gateInvoked: false,
      gateLockCycles: 0,
      note: request.liquidationOption.note,
    };
  }

  const updatedLp: LimitedPartner = {
    ...lp,
    satisfaction: Math.max(5, lp.satisfaction - request.gateOption.satisfactionPenalty),
    redemptionRiskPct: Math.min(100, lp.redemptionRiskPct + 12),
    patienceCycles: Math.max(0, lp.patienceCycles - 1),
    lastComment: `Redemption Gate invoked (${request.gateOption.lockCycles} cycle lock). Trust strained.`,
  };
  return {
    updatedLp,
    capitalOutflowCr: 0,
    reputationDelta: -request.gateOption.reputationPenalty,
    gateInvoked: true,
    gateLockCycles: request.gateOption.lockCycles,
    note: request.gateOption.note,
  };
}

// ---------------------------------------------------------------------------
// 3. Fundraising: Pitch New LP Capital
// ---------------------------------------------------------------------------

function buildLpPoolName(archetype: LpArchetype, rng: () => number): string {
  const familyNames = [
    'Godavari Family Office',
    'Chambal Promoters Trust',
    'Konkan Legacy Capital',
    'Indus Private Office',
  ];
  const hniNames = [
    'Coromandel HNI Circle',
    'Nilgiri Wealth Syndicate',
    'Pali Hill Co-Invest Pool',
    'Surya Private Wealth Club',
  ];
  const instNames = [
    'Dakshin Pension Trust',
    'Bharati Institutional Endowment',
    'Pragati Life Capital Pool',
    'Aravalli Sovereign Mandate',
  ];
  const bucket =
    archetype === 'FAMILY_OFFICE' ? familyNames : archetype === 'HNI' ? hniNames : instNames;
  return bucket[Math.floor(rng() * bucket.length)] ?? bucket[0];
}

function buildSideLetterOffer(
  archetype: LpArchetype,
  readinessScore: number,
  rng: () => number
): LpSideLetterOffer {
  if (archetype === 'INSTITUTION') {
    return {
      id: `SL-INST-${Math.floor(rng() * 10000)}`,
      label: 'Institutional Fee-for-Lockup Side Letter',
      mgmtFeeDiscountBps: readinessScore >= 80 ? 25 : 40,
      perfFeeDiscountBps: 250,
      lockUpCycles: 6,
      coInvestPriority: true,
      governanceCovenant: 'Quarterly primary-source audit trail + mandatory hold-memo disclosure.',
      description: `Accept a ${readinessScore >= 80 ? 25 : 40} bps management fee discount and 2.5% carry concession in exchange for a 6-cycle institutional lock-up.`,
    };
  }
  if (archetype === 'FAMILY_OFFICE') {
    return {
      id: `SL-FO-${Math.floor(rng() * 10000)}`,
      label: 'Co-Invest & Lock-Up Side Letter',
      mgmtFeeDiscountBps: 25,
      perfFeeDiscountBps: 0,
      lockUpCycles: 4,
      coInvestPriority: true,
      governanceCovenant: 'First look on direct co-investment tranches above ₹15 Cr.',
      description: 'Trade 25 bps off management fees and co-invest rights for a 4-cycle stable capital lock-up.',
    };
  }
  return {
    id: `SL-HNI-${Math.floor(rng() * 10000)}`,
    label: 'Extended Lock-Up Discount',
    mgmtFeeDiscountBps: 30,
    perfFeeDiscountBps: 100,
    lockUpCycles: 3,
    coInvestPriority: false,
    governanceCovenant: 'Monthly NAV flash note and immediate fraud-alert disclosure.',
    description: 'Offer 30 bps lower management fee to lock volatile HNI money for 3 cycles.',
  };
}

/**
 * Evaluates a fundraising pitch for new LP capital.
 * Approval is driven primarily by `cleanBookScore` (40%) and `reputation` (30%),
 * plus `pitchQualityScore` (20%) and documented report quality (10%) —
 * discounting undocumented lucky returns.
 */
export function pitchNewLpCapital(
  state: PlayerDeskState,
  pitchQualityScore: number,
  options: PitchNewLpOptions = {}
): PitchNewLpResult {
  const rng = createScopedRng(state.randomSeed, 'LP_PITCH', state.currentCycle);
  const clampedPitch = clamp(pitchQualityScore, 0, 100);
  const tierCfg = FIRM_TIER_CONFIG[state.careerState.firmTier];

  const archetype: LpArchetype =
    options.targetArchetype ??
    (state.careerState.firmTier === 'T4_GLOBAL' || state.careerState.firmTier === 'T3_LARGE_DOMESTIC'
      ? 'INSTITUTION'
      : rng() < 0.55
        ? 'FAMILY_OFFICE'
        : 'HNI');

  if (
    typeof state.lpFundraisingBlockedUntilCycle === 'number' &&
    state.currentCycle <= state.lpFundraisingBlockedUntilCycle
  ) {
    return {
      approved: false,
      archetype,
      readinessScore: 0,
      thresholdRequired: archetype === 'INSTITUTION' ? 72 : archetype === 'FAMILY_OFFICE' ? 58 : 48,
      scoreBreakdown: {
        cleanBookContribution: 0,
        reputationContribution: 0,
        pitchQualityContribution: 0,
        documentedTrackRecordContribution: 0,
        luckDiscountPenalty: 0,
      },
      luckDiscountApplied: false,
      offeredCommitmentCr: 0,
      effectiveMgmtFeeDiscountBps: 0,
      effectivePerfFeeDiscountBps: 0,
      lockUpCycles: 0,
      reputationDelta: 0,
      feedback: [
        `LP fundraising is frozen through Cycle #${state.lpFundraisingBlockedUntilCycle} following personal bankruptcy.`,
      ],
    };
  }

  // Documented track record favors approved, scored memos over lucky undocumented returns.
  const scoredReports = state.bookOfReports.filter(
    (r) => r.status === 'APPROVED' || typeof r.score === 'number'
  );
  const avgReportScore =
    scoredReports.length > 0
      ? scoredReports.reduce((sum, r) => sum + (r.score ?? 70), 0) / scoredReports.length
      : 45;
  const coverageRatio = Math.min(
    1,
    scoredReports.length / Math.max(1, state.portfolio.length || 1)
  );
  const documentedTrackRecordScore = round2(avgReportScore * (0.45 + coverageRatio * 0.55));

  // Detect undocumented lucky returns (strong headline gains with weak book or thin documentation).
  const avgHeadlineReturn =
    state.firmPnlHistory.length > 0
      ? state.firmPnlHistory.reduce((sum, h) => sum + h.portfolioReturnPct, 0) /
        state.firmPnlHistory.length
      : 0;
  const missedTasksCount =
    (state.missedTasksThisCycle ?? 0) +
    state.taskQueue.filter((t) => t.status === 'MISSED').length;
  const computedCleanBookScore = round2(
    computeCleanBookScore(
      state.bookOfReports,
      state.ethicalLog,
      state.careerState.warningsCount,
      missedTasksCount
    ).score
  );

  const undocumentedLuckDetected =
    avgHeadlineReturn >= 8 && (coverageRatio < 0.5 || computedCleanBookScore < 70);
  const luckDiscountPenalty = undocumentedLuckDetected ? 12 : 0;

  const cleanBookContribution = round2(computedCleanBookScore * 0.4);
  const reputationContribution = round2(state.reputation * 0.3);
  const pitchQualityContribution = round2(clampedPitch * 0.2);
  const documentedTrackRecordContribution = round2(documentedTrackRecordScore * 0.1);

  const readinessScore = round2(
    clamp(
      cleanBookContribution +
        reputationContribution +
        pitchQualityContribution +
        documentedTrackRecordContribution -
        luckDiscountPenalty,
      0,
      100
    )
  );

  const thresholdRequired =
    archetype === 'INSTITUTION' ? 72 : archetype === 'FAMILY_OFFICE' ? 58 : 48;

  const feedback: string[] = [];
  if (computedCleanBookScore < 70) {
    feedback.push(
      `Clean-book score (${computedCleanBookScore}/100) is holding back LP confidence — compliance and audit trails matter more than raw returns.`
    );
  }
  if (undocumentedLuckDetected) {
    feedback.push(
      'LPs applied a luck discount: strong headline returns lacked sufficient filed research memos and clean-book documentation.'
    );
  }

  const approved = readinessScore >= thresholdRequired;
  const sideLetterOffer =
    readinessScore >= thresholdRequired - 10
      ? buildSideLetterOffer(archetype, readinessScore, rng)
      : undefined;

  if (!approved) {
    feedback.push(
      `Pitch declined (${readinessScore}/${thresholdRequired} readiness required for ${LP_ARCHETYPE_PROFILES[archetype].label}).`
    );
    if (sideLetterOffer) {
      feedback.push(
        `Hint: improve clean-book integrity or pitch discipline; an optional side letter (${sideLetterOffer.label}) is within reach.`
      );
    }
    return {
      approved: false,
      archetype,
      readinessScore,
      thresholdRequired,
      scoreBreakdown: {
        cleanBookContribution,
        reputationContribution,
        pitchQualityContribution,
        documentedTrackRecordContribution,
        luckDiscountPenalty,
      },
      luckDiscountApplied: undocumentedLuckDetected,
      offeredCommitmentCr: 0,
      effectiveMgmtFeeDiscountBps: 0,
      effectivePerfFeeDiscountBps: 0,
      lockUpCycles: 0,
      sideLetterOffer,
      reputationDelta: clampedPitch < 40 ? -2 : 0,
      feedback,
    };
  }

  const baseTicketCr =
    archetype === 'INSTITUTION'
      ? 35 * tierCfg.capitalBaseMultiplier
      : archetype === 'FAMILY_OFFICE'
        ? 18 * tierCfg.capitalBaseMultiplier
        : 10 * tierCfg.capitalBaseMultiplier;

  const qualityMultiplier = 0.75 + ((readinessScore - thresholdRequired) / 50) * 0.9;
  const sideLetterAccepted = Boolean(options.acceptSideLetter && sideLetterOffer);
  const sideLetterSizeBoost = sideLetterAccepted ? 1.2 : 1.0;

  const rawOfferCr = round2(baseTicketCr * qualityMultiplier * sideLetterSizeBoost);
  const offeredCommitmentCr = options.requestedAmountCr
    ? round2(Math.min(options.requestedAmountCr, rawOfferCr * 1.15))
    : rawOfferCr;

  const mandateStyles: LpMandateStyle[] =
    archetype === 'INSTITUTION'
      ? ['CAPITAL_PRESERVATION', 'ESG_GOVERNANCE', 'VALUE_LONG_TERM']
      : archetype === 'FAMILY_OFFICE'
        ? ['VALUE_LONG_TERM', 'INCOME_YIELD']
        : ['GROWTH_AGGRESSIVE', 'VALUE_LONG_TERM'];
  const pickedMandate =
    mandateStyles[Math.floor(rng() * mandateStyles.length)] ?? 'VALUE_LONG_TERM';

  const lpType: LimitedPartner['type'] =
    archetype === 'FAMILY_OFFICE'
      ? 'FAMILY_OFFICE'
      : archetype === 'HNI'
        ? 'HNI_POOL'
        : rng() < 0.5
          ? 'PENSION'
          : 'ENDOWMENT';

  const newLp: LimitedPartner = {
    lpId: `LP-${state.lps.length + 1}-C${state.currentCycle}`,
    name: buildLpPoolName(archetype, rng),
    type: lpType,
    committedCapitalCr: offeredCommitmentCr,
    mandateStyle: pickedMandate,
    satisfaction: Math.round(clamp(74 + (readinessScore - thresholdRequired) * 0.4, 70, 95)),
    redemptionRiskPct: sideLetterAccepted ? 5 : 10,
    patienceCycles: sideLetterAccepted && sideLetterOffer
      ? sideLetterOffer.lockUpCycles
      : LP_ARCHETYPE_PROFILES[archetype].basePatienceCycles,
    redLines: sideLetterAccepted && sideLetterOffer
      ? [sideLetterOffer.governanceCovenant]
      : ['Maintain clean-book score above 72 and file memos prior to large bets'],
    lastComment: sideLetterAccepted && sideLetterOffer
      ? `Committed under ${sideLetterOffer.label} (${sideLetterOffer.lockUpCycles}-cycle lock-up).`
      : 'Committed following strong governance and reputation review.',
  };

  feedback.push(
    `Secured ₹${offeredCommitmentCr} Cr commitment from ${newLp.name} (${LP_ARCHETYPE_PROFILES[archetype].label}).`
  );
  if (sideLetterAccepted && sideLetterOffer) {
    feedback.push(
      `Side letter active: -${sideLetterOffer.mgmtFeeDiscountBps} bps mgmt fee for a ${sideLetterOffer.lockUpCycles}-cycle lock-up (+20% ticket boost).`
    );
  }

  return {
    approved: true,
    archetype,
    readinessScore,
    thresholdRequired,
    scoreBreakdown: {
      cleanBookContribution,
      reputationContribution,
      pitchQualityContribution,
      documentedTrackRecordContribution,
      luckDiscountPenalty,
    },
    luckDiscountApplied: undocumentedLuckDetected,
    offeredCommitmentCr,
    effectiveMgmtFeeDiscountBps: sideLetterAccepted && sideLetterOffer ? sideLetterOffer.mgmtFeeDiscountBps : 0,
    effectivePerfFeeDiscountBps: sideLetterAccepted && sideLetterOffer ? sideLetterOffer.perfFeeDiscountBps : 0,
    lockUpCycles: sideLetterAccepted && sideLetterOffer ? sideLetterOffer.lockUpCycles : LP_ARCHETYPE_PROFILES[archetype].basePatienceCycles,
    sideLetterOffer,
    newLp,
    reputationDelta: archetype === 'INSTITUTION' ? 4 : 2,
    feedback,
  };
}
