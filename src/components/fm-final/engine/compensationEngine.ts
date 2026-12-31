/**
 * Compensation, Bonus Deferral, Clawback, Carry, Co-Investment, Sign-On &
 * Non-Compete Engine for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Canonical Time Model:
 *   - 1 cycle = 1 quarter (3 calendar months; 4 cycles per financial year).
 *   - Year-end bonus cycles are 4, 8, 12, ... (`cycle % CYCLES_PER_YEAR === 0`).
 *   - Non-compete of 6–12 months equals 2–4 quarterly cycles.
 *
 * Decoupling Note:
 *   - Zero modifications to or imports from CA Inter FM (`src/types/fmInter/*`
 *     or `src/components/fm-inter/*`).
 */

import {
  CYCLE_MONTHS,
  CYCLES_PER_YEAR,
  type AdvisoryCareerLevel,
  type AdvisoryFirmTier,
  type CompensationStructure,
} from '../../../types/fmFinal/core';

// ---------------------------------------------------------------------------
// 1. Constants & Level Configuration (L1–L8)
// ---------------------------------------------------------------------------

export const MIN_DEFERRAL_PCT = 0.3 as const;
export const MAX_DEFERRAL_PCT = 0.5 as const;
export const DEFERRAL_VEST_CYCLES = 3 as const;
export const CO_INVESTMENT_LOCK_CYCLES = 3 as const;
export const SIGN_ON_FORFEIT_CYCLES = 2 as const;
export const MIN_NON_COMPETE_CYCLES = 2 as const; // 6 months
export const MAX_NON_COMPETE_CYCLES = 4 as const; // 12 months
export const MIN_BONUS_MULTIPLIER = 0.0 as const;
export const MAX_BONUS_MULTIPLIER = 1.5 as const;

export interface CompensationLevelConfig {
  level: AdvisoryCareerLevel;
  baseSalaryCrPerCycle: number;
  bonusPotentialPct: number;
  carrySharePctMin: number;
  carrySharePctMax: number;
  defaultCarrySharePct: number;
  coInvestmentRequired: boolean;
  coInvestmentPctMin: number;
  coInvestmentPctMax: number;
}

export const BASE_COMPENSATION_BY_LEVEL: Readonly<
  Record<AdvisoryCareerLevel, CompensationLevelConfig>
> = {
  1: {
    level: 1,
    baseSalaryCrPerCycle: 4,
    bonusPotentialPct: 0.5,
    carrySharePctMin: 0,
    carrySharePctMax: 0,
    defaultCarrySharePct: 0,
    coInvestmentRequired: false,
    coInvestmentPctMin: 0,
    coInvestmentPctMax: 0,
  },
  2: {
    level: 2,
    baseSalaryCrPerCycle: 6,
    bonusPotentialPct: 0.5,
    carrySharePctMin: 0,
    carrySharePctMax: 0,
    defaultCarrySharePct: 0,
    coInvestmentRequired: false,
    coInvestmentPctMin: 0,
    coInvestmentPctMax: 0,
  },
  3: {
    level: 3,
    baseSalaryCrPerCycle: 9,
    bonusPotentialPct: 0.5,
    carrySharePctMin: 0,
    carrySharePctMax: 0,
    defaultCarrySharePct: 0,
    coInvestmentRequired: false,
    coInvestmentPctMin: 0,
    coInvestmentPctMax: 0,
  },
  4: {
    level: 4,
    baseSalaryCrPerCycle: 14,
    bonusPotentialPct: 1.0,
    carrySharePctMin: 0,
    carrySharePctMax: 0,
    defaultCarrySharePct: 0,
    coInvestmentRequired: false,
    coInvestmentPctMin: 0,
    coInvestmentPctMax: 0,
  },
  5: {
    level: 5,
    baseSalaryCrPerCycle: 22,
    bonusPotentialPct: 1.0,
    carrySharePctMin: 0,
    carrySharePctMax: 0,
    defaultCarrySharePct: 0,
    coInvestmentRequired: false,
    coInvestmentPctMin: 0,
    coInvestmentPctMax: 0,
  },
  6: {
    level: 6,
    baseSalaryCrPerCycle: 35,
    bonusPotentialPct: 1.5,
    carrySharePctMin: 0,
    carrySharePctMax: 0,
    defaultCarrySharePct: 0,
    coInvestmentRequired: false,
    coInvestmentPctMin: 0,
    coInvestmentPctMax: 0,
  },
  7: {
    level: 7,
    baseSalaryCrPerCycle: 55,
    bonusPotentialPct: 1.5,
    carrySharePctMin: 5,
    carrySharePctMax: 15,
    defaultCarrySharePct: 10,
    coInvestmentRequired: true,
    coInvestmentPctMin: 15,
    coInvestmentPctMax: 25,
  },
  8: {
    level: 8,
    baseSalaryCrPerCycle: 80,
    bonusPotentialPct: 1.5,
    carrySharePctMin: 10,
    carrySharePctMax: 20,
    defaultCarrySharePct: 15,
    coInvestmentRequired: true,
    coInvestmentPctMin: 15,
    coInvestmentPctMax: 25,
  },
};

// ---------------------------------------------------------------------------
// 2. Supporting Ledger & Event Contracts
// ---------------------------------------------------------------------------

export interface DeferredBonusTranche {
  trancheId: string;
  awardedAtCycle: number;
  vestAtCycle: number;
  originalAmountCr: number;
  remainingAmountCr: number;
  clawedBackAmountCr: number;
  vested: boolean;
}

export interface CarryPayoutTranche {
  trancheId: string;
  mandateId: string;
  closingCycle: number;
  payoutCycle: number;
  amountCr: number;
  status: 'SCHEDULED' | 'PAID' | 'FORFEITED';
}

export interface CoInvestmentPosition {
  committedCr: number;
  committedAtCycle: number;
  unlockCycle: number;
  currentValueCr: number;
  cumulativePnlCr: number;
}

export interface CompensationLedger {
  deferredTranches: DeferredBonusTranche[];
  carryTranches: CarryPayoutTranche[];
  coInvestment: CoInvestmentPosition | null;
  cumulativeCashEarnedCr: number;
  cumulativeClawbackCr: number;
  cumulativeSignOnForfeitCr: number;
}

export type ClawbackTriggerType =
  | 'MANDATE_FAILURE'
  | 'COMPLIANCE_BREACH'
  | 'FAIRNESS_OPINION_CHALLENGED';

export interface ClawbackEventInput {
  eventId: string;
  cycle: number;
  triggerType: ClawbackTriggerType;
  mandateId?: string;
  /** Fraction of eligible deferred balance clawed back (0–1). Defaults by triggerType. */
  severityPct?: number;
  reason: string;
}

export interface BonusPerformanceInputs {
  /** Firm P&L performance normalized score (0–100; 50 = target budget). */
  firmPnlPerformanceScore: number;
  /** Average individual mandate quality score (0–100). */
  mandateQualityScore: number;
  /** Clean-book compliance score (0–100). */
  cleanBookScore: number;
  /** Net reputation change over the year (typically -20 to +20). */
  reputationChange: number;
  /** Count of active compliance warnings. */
  activeWarnings: number;
  /** Optional explicit deferral fraction clamped to [0.30, 0.50]. */
  deferralPct?: number;
}

export interface LateralMoveInput {
  cycle: number;
  fromFirm: AdvisoryFirmTier;
  toFirm: AdvisoryFirmTier;
  isLateralHire: boolean;
  /** Sign-on percentage of annual base (0.05–0.20). */
  signOnPctOfAnnualBase?: number;
  /** Non-compete window in calendar months (6–12 → 2–4 cycles). */
  nonCompeteMonths?: number;
}

// ---------------------------------------------------------------------------
// 3. Helpers
// ---------------------------------------------------------------------------

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

export function createInitialCompensation(
  level: AdvisoryCareerLevel,
  overrides: Partial<CompensationStructure> = {}
): CompensationStructure {
  const cfg = BASE_COMPENSATION_BY_LEVEL[level];
  return {
    baseSalaryCrPerCycle: cfg.baseSalaryCrPerCycle,
    bonusPotentialPct: cfg.bonusPotentialPct,
    bonusAwardedCr: 0,
    deferredBonusCr: 0,
    deferredClawbackCr: 0,
    carrySharePct: cfg.defaultCarrySharePct,
    coInvestmentCr: 0,
    signOnBonusCr: 0,
    signOnForfeitRemainingCycles: 0,
    nonCompeteRemainingCycles: 0,
    ...overrides,
  };
}

export function createEmptyCompensationLedger(): CompensationLedger {
  return {
    deferredTranches: [],
    carryTranches: [],
    coInvestment: null,
    cumulativeCashEarnedCr: 0,
    cumulativeClawbackCr: 0,
    cumulativeSignOnForfeitCr: 0,
  };
}

// ---------------------------------------------------------------------------
// 4. Salary Accrual & Cycle Tick
// ---------------------------------------------------------------------------

export interface SalaryAccrualResult {
  cycle: number;
  salaryPaidCr: number;
  vestedDeferredCr: number;
  updatedCompensation: CompensationStructure;
  updatedLedger: CompensationLedger;
}

/**
 * Accrues one cycle's base salary, vests any deferred bonus tranches that have
 * matured (`vestAtCycle <= cycle`), and ticks down forfeit/non-compete timers.
 */
export function accrueSalary(
  compensation: CompensationStructure,
  cycle: number,
  ledger: CompensationLedger = createEmptyCompensationLedger()
): SalaryAccrualResult {
  const salaryPaidCr = round2(Math.max(0, compensation.baseSalaryCrPerCycle));

  let vestedDeferredCr = 0;
  const nextDeferredTranches = ledger.deferredTranches.map((t) => {
    if (!t.vested && t.remainingAmountCr > 0 && cycle >= t.vestAtCycle) {
      vestedDeferredCr += t.remainingAmountCr;
      return { ...t, vested: true };
    }
    return t;
  });
  vestedDeferredCr = round2(vestedDeferredCr);

  const nextDeferredBalance = round2(
    Math.max(0, compensation.deferredBonusCr - vestedDeferredCr)
  );

  const updatedCompensation: CompensationStructure = {
    ...compensation,
    deferredBonusCr: nextDeferredBalance,
    signOnForfeitRemainingCycles: Math.max(0, compensation.signOnForfeitRemainingCycles - 1),
    nonCompeteRemainingCycles: Math.max(0, compensation.nonCompeteRemainingCycles - 1),
  };

  const updatedLedger: CompensationLedger = {
    ...ledger,
    deferredTranches: nextDeferredTranches,
    cumulativeCashEarnedCr: round2(ledger.cumulativeCashEarnedCr + salaryPaidCr + vestedDeferredCr),
  };

  return {
    cycle,
    salaryPaidCr,
    vestedDeferredCr,
    updatedCompensation,
    updatedLedger,
  };
}

// ---------------------------------------------------------------------------
// 5. Annual Bonus Calculation (`accrueBonus`)
// ---------------------------------------------------------------------------

export interface BonusAccrualResult {
  cycle: number;
  isYearEnd: boolean;
  baseSalaryAnnualCr: number;
  bonusPotentialPct: number;
  performanceMultiplier: number;
  bonusAwardedCr: number;
  cashPaidNowCr: number;
  deferredNowCr: number;
  deferralPctApplied: number;
  vestAtCycle: number | null;
  updatedCompensation: CompensationStructure;
  updatedLedger: CompensationLedger;
}

export function computePerformanceMultiplier(inputs: BonusPerformanceInputs): number {
  const pnlComponent = clamp(inputs.firmPnlPerformanceScore, 0, 100) / 100; // 0..1
  const qualityComponent = clamp(inputs.mandateQualityScore, 0, 100) / 100; // 0..1
  const cleanBookComponent = clamp(inputs.cleanBookScore, 0, 100) / 100; // 0..1
  const repComponent = clamp(inputs.reputationChange / 20, -0.35, 0.35);
  const warningPenalty = Math.max(0, inputs.activeWarnings) * 0.25;

  // Weighted base: 0..1.5 scale before warning penalty
  const raw =
    (pnlComponent * 0.4 + qualityComponent * 0.35 + cleanBookComponent * 0.25) * 1.45 +
    repComponent -
    warningPenalty;

  return round2(clamp(raw, MIN_BONUS_MULTIPLIER, MAX_BONUS_MULTIPLIER));
}

export function accrueBonus(
  compensation: CompensationStructure,
  cycle: number,
  inputs: BonusPerformanceInputs,
  ledger: CompensationLedger = createEmptyCompensationLedger()
): BonusAccrualResult {
  const isYearEnd = cycle > 0 && cycle % CYCLES_PER_YEAR === 0;
  const baseSalaryAnnualCr = round2(compensation.baseSalaryCrPerCycle * CYCLES_PER_YEAR);

  if (!isYearEnd) {
    return {
      cycle,
      isYearEnd: false,
      baseSalaryAnnualCr,
      bonusPotentialPct: compensation.bonusPotentialPct,
      performanceMultiplier: 0,
      bonusAwardedCr: 0,
      cashPaidNowCr: 0,
      deferredNowCr: 0,
      deferralPctApplied: 0,
      vestAtCycle: null,
      updatedCompensation: { ...compensation },
      updatedLedger: ledger,
    };
  }

  const performanceMultiplier = computePerformanceMultiplier(inputs);
  const bonusAwardedCr = round2(
    baseSalaryAnnualCr * compensation.bonusPotentialPct * performanceMultiplier
  );

  // Default deferral: 40% (always strictly within 30%–50%)
  const deferralPctApplied = round2(
    clamp(inputs.deferralPct ?? 0.4, MIN_DEFERRAL_PCT, MAX_DEFERRAL_PCT)
  );
  const deferredNowCr = round2(bonusAwardedCr * deferralPctApplied);
  const cashPaidNowCr = round2(bonusAwardedCr - deferredNowCr);
  const vestAtCycle = cycle + DEFERRAL_VEST_CYCLES;

  const newTranches =
    deferredNowCr > 0
      ? [
          ...ledger.deferredTranches,
          {
            trancheId: `DEF-Y${cycle / CYCLES_PER_YEAR}-C${cycle}`,
            awardedAtCycle: cycle,
            vestAtCycle,
            originalAmountCr: deferredNowCr,
            remainingAmountCr: deferredNowCr,
            clawedBackAmountCr: 0,
            vested: false,
          },
        ]
      : ledger.deferredTranches;

  const updatedCompensation: CompensationStructure = {
    ...compensation,
    bonusAwardedCr,
    deferredBonusCr: round2(compensation.deferredBonusCr + deferredNowCr),
  };

  const updatedLedger: CompensationLedger = {
    ...ledger,
    deferredTranches: newTranches,
    cumulativeCashEarnedCr: round2(ledger.cumulativeCashEarnedCr + cashPaidNowCr),
  };

  return {
    cycle,
    isYearEnd: true,
    baseSalaryAnnualCr,
    bonusPotentialPct: compensation.bonusPotentialPct,
    performanceMultiplier,
    bonusAwardedCr,
    cashPaidNowCr,
    deferredNowCr,
    deferralPctApplied,
    vestAtCycle: deferredNowCr > 0 ? vestAtCycle : null,
    updatedCompensation,
    updatedLedger,
  };
}

// ---------------------------------------------------------------------------
// 6. Deferred Clawback (`fireDeferredClawback`)
// ---------------------------------------------------------------------------

export interface ClawbackResult {
  event: ClawbackEventInput;
  clawedBackCr: number;
  remainingDeferredCr: number;
  updatedCompensation: CompensationStructure;
  updatedLedger: CompensationLedger;
  consequenceNote: string;
}

const DEFAULT_CLAWBACK_SEVERITY: Readonly<Record<ClawbackTriggerType, number>> = {
  MANDATE_FAILURE: 0.5,
  COMPLIANCE_BREACH: 0.75,
  FAIRNESS_OPINION_CHALLENGED: 1.0,
};

export function fireDeferredClawback(
  compensation: CompensationStructure,
  event: ClawbackEventInput,
  ledger: CompensationLedger = createEmptyCompensationLedger()
): ClawbackResult {
  const severity = clamp(
    event.severityPct ?? DEFAULT_CLAWBACK_SEVERITY[event.triggerType],
    0,
    1
  );

  // Eligible deferred tranches: unvested and awarded within last 3 cycles
  const eligibleTotal = ledger.deferredTranches.reduce((sum, t) => {
    const withinWindow = event.cycle <= t.awardedAtCycle + DEFERRAL_VEST_CYCLES;
    return !t.vested && t.remainingAmountCr > 0 && withinWindow
      ? sum + t.remainingAmountCr
      : sum;
  }, 0);

  let targetClawback =
    eligibleTotal > 0
      ? round2(eligibleTotal * severity)
      : round2(compensation.deferredBonusCr * severity);

  targetClawback = Math.min(targetClawback, compensation.deferredBonusCr);
  let remainingToDeduct = targetClawback;

  const updatedTranches = ledger.deferredTranches.map((t) => {
    const withinWindow = event.cycle <= t.awardedAtCycle + DEFERRAL_VEST_CYCLES;
    if (remainingToDeduct <= 0 || t.vested || t.remainingAmountCr <= 0 || !withinWindow) {
      return t;
    }
    const take = round2(Math.min(t.remainingAmountCr, remainingToDeduct));
    remainingToDeduct = round2(remainingToDeduct - take);
    return {
      ...t,
      remainingAmountCr: round2(t.remainingAmountCr - take),
      clawedBackAmountCr: round2(t.clawedBackAmountCr + take),
    };
  });

  const clawedBackCr = round2(targetClawback);
  const remainingDeferredCr = round2(Math.max(0, compensation.deferredBonusCr - clawedBackCr));

  const updatedCompensation: CompensationStructure = {
    ...compensation,
    deferredBonusCr: remainingDeferredCr,
    deferredClawbackCr: round2(compensation.deferredClawbackCr + clawedBackCr),
  };

  const updatedLedger: CompensationLedger = {
    ...ledger,
    deferredTranches: updatedTranches,
    cumulativeClawbackCr: round2(ledger.cumulativeClawbackCr + clawedBackCr),
  };

  const consequenceNote =
    clawedBackCr > 0
      ? `Deferred bonus clawback fired (${event.triggerType}): ₹${clawedBackCr.toFixed(2)} Cr deducted. ${event.reason}`
      : `Clawback event logged (${event.triggerType}), no unvested deferred balance remaining in the 3-cycle window.`;

  return {
    event,
    clawedBackCr,
    remainingDeferredCr,
    updatedCompensation,
    updatedLedger,
    consequenceNote,
  };
}

// ---------------------------------------------------------------------------
// 7. Carry / Profit Share & Co-Investment (L7+)
// ---------------------------------------------------------------------------

export function commitCoInvestment(
  compensation: CompensationStructure,
  level: AdvisoryCareerLevel,
  netWorthCr: number,
  currentCycle: number,
  pctOfNetWorth = 20,
  ledger: CompensationLedger = createEmptyCompensationLedger()
): {
  committedCr: number;
  unlockCycle: number;
  updatedCompensation: CompensationStructure;
  updatedLedger: CompensationLedger;
} {
  const cfg = BASE_COMPENSATION_BY_LEVEL[level];
  if (!cfg.coInvestmentRequired || netWorthCr <= 0) {
    return {
      committedCr: 0,
      unlockCycle: currentCycle,
      updatedCompensation: { ...compensation },
      updatedLedger: ledger,
    };
  }

  const pct = clamp(pctOfNetWorth, cfg.coInvestmentPctMin, cfg.coInvestmentPctMax);
  const committedCr = round2((netWorthCr * pct) / 100);
  const unlockCycle = currentCycle + CO_INVESTMENT_LOCK_CYCLES;

  const updatedCompensation: CompensationStructure = {
    ...compensation,
    coInvestmentCr: committedCr,
  };

  const updatedLedger: CompensationLedger = {
    ...ledger,
    coInvestment: {
      committedCr,
      committedAtCycle: currentCycle,
      unlockCycle,
      currentValueCr: committedCr,
      cumulativePnlCr: 0,
    },
  };

  return {
    committedCr,
    unlockCycle,
    updatedCompensation,
    updatedLedger,
  };
}

export function evaluateCoInvestmentMarkToMarket(
  ledger: CompensationLedger,
  fundReturnPct: number,
  currentCycle: number
): {
  canWithdraw: boolean;
  personalBalanceSheetDeltaCr: number;
  updatedLedger: CompensationLedger;
} {
  if (!ledger.coInvestment) {
    return {
      canWithdraw: true,
      personalBalanceSheetDeltaCr: 0,
      updatedLedger: ledger,
    };
  }
  const pos = ledger.coInvestment;
  const delta = round2(pos.currentValueCr * (fundReturnPct / 100));
  const nextVal = round2(Math.max(0, pos.currentValueCr + delta));
  const updatedLedger: CompensationLedger = {
    ...ledger,
    coInvestment: {
      ...pos,
      currentValueCr: nextVal,
      cumulativePnlCr: round2(pos.cumulativePnlCr + delta),
    },
  };
  return {
    canWithdraw: currentCycle >= pos.unlockCycle,
    personalBalanceSheetDeltaCr: delta,
    updatedLedger,
  };
}

export function scheduleCarryPayout(
  compensation: CompensationStructure,
  level: AdvisoryCareerLevel,
  mandateId: string,
  dealProfitCr: number,
  closingCycle: number,
  payoutCyclesCount: 2 | 3 = 3,
  ledger: CompensationLedger = createEmptyCompensationLedger()
): {
  eligible: boolean;
  totalCarryCr: number;
  reason: string;
  updatedLedger: CompensationLedger;
} {
  if (level < 7) {
    return {
      eligible: false,
      totalCarryCr: 0,
      reason: 'Carry/profit share unlocks at L7+.',
      updatedLedger: ledger,
    };
  }
  if (compensation.coInvestmentCr <= 0) {
    return {
      eligible: false,
      totalCarryCr: 0,
      reason: 'Carry payout requires active co-investment (15–25% of net worth).',
      updatedLedger: ledger,
    };
  }
  if (dealProfitCr <= 0) {
    return {
      eligible: false,
      totalCarryCr: 0,
      reason: 'No positive deal profit to share.',
      updatedLedger: ledger,
    };
  }

  const totalCarryCr = round2((dealProfitCr * compensation.carrySharePct) / 100);
  const perTranche = round2(totalCarryCr / payoutCyclesCount);
  const newTranches: CarryPayoutTranche[] = [];
  let allocated = 0;

  for (let i = 1; i <= payoutCyclesCount; i++) {
    const amt = i === payoutCyclesCount ? round2(totalCarryCr - allocated) : perTranche;
    allocated = round2(allocated + amt);
    newTranches.push({
      trancheId: `CARRY-${mandateId}-T${i}`,
      mandateId,
      closingCycle,
      payoutCycle: closingCycle + i,
      amountCr: amt,
      status: 'SCHEDULED',
    });
  }

  return {
    eligible: true,
    totalCarryCr,
    reason: `Scheduled ₹${totalCarryCr.toFixed(2)} Cr carry across ${payoutCyclesCount} cycles.`,
    updatedLedger: {
      ...ledger,
      carryTranches: [...ledger.carryTranches, ...newTranches],
    },
  };
}

export function settleCarryTranches(
  ledger: CompensationLedger,
  currentCycle: number,
  firmWoundDown = false
): {
  paidCr: number;
  forfeitedCr: number;
  updatedLedger: CompensationLedger;
} {
  let paidCr = 0;
  let forfeitedCr = 0;

  const carryTranches = ledger.carryTranches.map((t) => {
    if (t.status !== 'SCHEDULED') return t;
    if (firmWoundDown) {
      forfeitedCr = round2(forfeitedCr + t.amountCr);
      return { ...t, status: 'FORFEITED' as const };
    }
    if (currentCycle >= t.payoutCycle) {
      paidCr = round2(paidCr + t.amountCr);
      return { ...t, status: 'PAID' as const };
    }
    return t;
  });

  return {
    paidCr,
    forfeitedCr,
    updatedLedger: {
      ...ledger,
      carryTranches,
      cumulativeCashEarnedCr: round2(ledger.cumulativeCashEarnedCr + paidCr),
    },
  };
}

// ---------------------------------------------------------------------------
// 8. Sign-On Bonus & Non-Compete Enforcement
// ---------------------------------------------------------------------------

const DIRECT_COMPETITOR_MAP: Readonly<Record<AdvisoryFirmTier, readonly AdvisoryFirmTier[]>> = {
  T1_BOUTIQUE_ADVISORY: ['T1_BOUTIQUE_ADVISORY', 'T2_MID_DOMESTIC_IB'],
  T2_MID_DOMESTIC_IB: ['T2_MID_DOMESTIC_IB', 'T3_LARGE_DOMESTIC_IB', 'T1_BOUTIQUE_ADVISORY'],
  T3_LARGE_DOMESTIC_IB: ['T3_LARGE_DOMESTIC_IB', 'T4_GLOBAL_BIG4_CORP_FIN', 'T2_MID_DOMESTIC_IB'],
  T4_GLOBAL_BIG4_CORP_FIN: ['T4_GLOBAL_BIG4_CORP_FIN', 'T3_LARGE_DOMESTIC_IB'],
  T5_RISK_CONSULTING: ['T5_RISK_CONSULTING', 'T4_GLOBAL_BIG4_CORP_FIN'],
  T6_CFO_ADVISORY: ['T6_CFO_ADVISORY', 'T5_RISK_CONSULTING'],
};

export function processNonCompete(
  compensation: CompensationStructure,
  cycle: number,
  targetFirm: AdvisoryFirmTier,
  currentFirm?: AdvisoryFirmTier
): {
  allowed: boolean;
  isDirectCompetitor: boolean;
  remainingCycles: number;
  remainingMonths: number;
  reason: string;
} {
  const remainingCycles = Math.max(0, compensation.nonCompeteRemainingCycles);
  const remainingMonths = remainingCycles * CYCLE_MONTHS;
  const isDirectCompetitor = currentFirm
    ? DIRECT_COMPETITOR_MAP[currentFirm].includes(targetFirm)
    : false;

  if (remainingCycles > 0 && isDirectCompetitor) {
    return {
      allowed: false,
      isDirectCompetitor: true,
      remainingCycles,
      remainingMonths,
      reason: `Blocked by active non-compete at cycle ${cycle}: ${remainingMonths} months (${remainingCycles} cycles) remaining before moving to direct competitor ${targetFirm}.`,
    };
  }

  return {
    allowed: true,
    isDirectCompetitor,
    remainingCycles,
    remainingMonths,
    reason:
      remainingCycles > 0
        ? `Allowed: ${targetFirm} is outside direct competitor restriction.`
        : 'Allowed: no active non-compete restriction.',
  };
}

export function processSignOnBonus(
  compensation: CompensationStructure,
  move: LateralMoveInput,
  ledger: CompensationLedger = createEmptyCompensationLedger()
): {
  forfeitedPriorSignOnCr: number;
  newSignOnBonusCr: number;
  nonCompeteCyclesAssigned: number;
  updatedCompensation: CompensationStructure;
  updatedLedger: CompensationLedger;
} {
  // Leaving within 2 cycles forfeits prior sign-on bonus
  const forfeitedPriorSignOnCr =
    compensation.signOnForfeitRemainingCycles > 0
      ? round2(compensation.signOnBonusCr)
      : 0;

  const annualBaseCr = compensation.baseSalaryCrPerCycle * CYCLES_PER_YEAR;
  const signOnPct = clamp(move.signOnPctOfAnnualBase ?? 0.12, 0.05, 0.2);
  const newSignOnBonusCr = move.isLateralHire ? round2(annualBaseCr * signOnPct) : 0;

  const rawMonths = clamp(move.nonCompeteMonths ?? 9, 6, 12);
  const nonCompeteCyclesAssigned = clamp(
    Math.round(rawMonths / CYCLE_MONTHS),
    MIN_NON_COMPETE_CYCLES,
    MAX_NON_COMPETE_CYCLES
  );

  const updatedCompensation: CompensationStructure = {
    ...compensation,
    signOnBonusCr: newSignOnBonusCr,
    signOnForfeitRemainingCycles: newSignOnBonusCr > 0 ? SIGN_ON_FORFEIT_CYCLES : 0,
    nonCompeteRemainingCycles: nonCompeteCyclesAssigned,
  };

  const updatedLedger: CompensationLedger = {
    ...ledger,
    cumulativeCashEarnedCr: round2(
      Math.max(0, ledger.cumulativeCashEarnedCr + newSignOnBonusCr - forfeitedPriorSignOnCr)
    ),
    cumulativeSignOnForfeitCr: round2(ledger.cumulativeSignOnForfeitCr + forfeitedPriorSignOnCr),
  };

  return {
    forfeitedPriorSignOnCr,
    newSignOnBonusCr,
    nonCompeteCyclesAssigned,
    updatedCompensation,
    updatedLedger,
  };
}

// ---------------------------------------------------------------------------
// 9. Promotion-Linked Compensation Update
// ---------------------------------------------------------------------------

export function applyPromotionCompensation(
  compensation: CompensationStructure,
  newLevel: AdvisoryCareerLevel,
  ledger: CompensationLedger = createEmptyCompensationLedger()
): {
  vestedOnPromotionCr: number;
  updatedCompensation: CompensationStructure;
  updatedLedger: CompensationLedger;
} {
  const cfg = BASE_COMPENSATION_BY_LEVEL[newLevel];
  let vestedOnPromotionCr = 0;

  let nextDeferredTranches = ledger.deferredTranches;
  let nextDeferredBonusCr = compensation.deferredBonusCr;

  // Deferred bonus from prior level vests on promotion to L5+
  if (newLevel >= 5 && compensation.deferredBonusCr > 0) {
    vestedOnPromotionCr = round2(compensation.deferredBonusCr);
    nextDeferredBonusCr = 0;
    nextDeferredTranches = ledger.deferredTranches.map((t) =>
      !t.vested ? { ...t, vested: true } : t
    );
  }

  const updatedCompensation: CompensationStructure = {
    ...compensation,
    baseSalaryCrPerCycle: cfg.baseSalaryCrPerCycle,
    bonusPotentialPct: cfg.bonusPotentialPct,
    carrySharePct: Math.max(compensation.carrySharePct, cfg.defaultCarrySharePct),
    deferredBonusCr: nextDeferredBonusCr,
  };

  const updatedLedger: CompensationLedger = {
    ...ledger,
    deferredTranches: nextDeferredTranches,
    cumulativeCashEarnedCr: round2(ledger.cumulativeCashEarnedCr + vestedOnPromotionCr),
  };

  return {
    vestedOnPromotionCr,
    updatedCompensation,
    updatedLedger,
  };
}

// ---------------------------------------------------------------------------
// 10. Self-Test Harness (10-Year Simulation Across L1–L8)
// ---------------------------------------------------------------------------

export interface CompensationSelfTestResult {
  passed: boolean;
  yearsSimulated: number;
  cyclesSimulated: number;
  totalCashEarnedCr: number;
  totalClawbackCr: number;
  failures: string[];
}

export function selfTestCompensationEngine(): CompensationSelfTestResult {
  const failures: string[] = [];
  const totalCycles = 10 * CYCLES_PER_YEAR; // 40 cycles = 10 years
  let level: AdvisoryCareerLevel = 1;
  let comp = createInitialCompensation(level);
  let ledger = createEmptyCompensationLedger();

  const promotionSchedule: Record<number, AdvisoryCareerLevel> = {
    5: 2,
    10: 3,
    14: 4,
    18: 5,
    25: 6,
    30: 7,
    35: 8,
  };

  let clawbackVerified = false;
  let promotionVestVerified = false;
  let bonusCount = 0;

  for (let cycle = 1; cycle <= totalCycles; cycle++) {
    // Promotion schedule
    const promo = promotionSchedule[cycle];
    if (promo) {
      const beforeDef = comp.deferredBonusCr;
      const pRes = applyPromotionCompensation(comp, promo, ledger);
      comp = pRes.updatedCompensation;
      ledger = pRes.updatedLedger;
      if (comp.baseSalaryCrPerCycle !== BASE_COMPENSATION_BY_LEVEL[promo].baseSalaryCrPerCycle) {
        failures.push(`Base salary did not update immediately at promotion to L${promo}`);
      }
      if (promo === 5 && beforeDef > 0 && pRes.vestedOnPromotionCr === beforeDef) {
        promotionVestVerified = true;
      }
      level = promo;
      if (level >= 7) {
        const coRes = commitCoInvestment(comp, level, 1000, cycle, 20, ledger);
        comp = coRes.updatedCompensation;
        ledger = coRes.updatedLedger;
      }
    }

    // Accrue base salary & vesting
    const salRes = accrueSalary(comp, cycle, ledger);
    comp = salRes.updatedCompensation;
    ledger = salRes.updatedLedger;

    // Accrue annual bonus on year-end cycles (4, 8, 12, ...)
    const bonusRes = accrueBonus(
      comp,
      cycle,
      {
        firmPnlPerformanceScore: cycle === 28 ? 20 : 72,
        mandateQualityScore: 78,
        cleanBookScore: 82,
        reputationChange: 4,
        activeWarnings: cycle === 28 ? 3 : 0,
        deferralPct: 0.4,
      },
      ledger
    );
    comp = bonusRes.updatedCompensation;
    ledger = bonusRes.updatedLedger;
    if (cycle % CYCLES_PER_YEAR === 0) {
      bonusCount += 1;
      if (!bonusRes.isYearEnd) {
        failures.push(`Cycle ${cycle} should trigger year-end bonus`);
      }
    } else if (bonusRes.bonusAwardedCr !== 0) {
      failures.push(`Non-year-end cycle ${cycle} must not award annual bonus`);
    }

    // Trigger a clawback at cycle 17 right after year-4 bonus (cycle 16)
    if (cycle === 17 && comp.deferredBonusCr > 0) {
      const cb = fireDeferredClawback(
        comp,
        {
          eventId: 'CB-TEST-1',
          cycle,
          triggerType: 'COMPLIANCE_BREACH',
          mandateId: 'M-FAIL-1',
          reason: 'Material disclosure breach on valuation mandate.',
        },
        ledger
      );
      comp = cb.updatedCompensation;
      ledger = cb.updatedLedger;
      if (cb.clawedBackCr <= 0 || comp.deferredBonusCr < 0) {
        failures.push('Clawback failed to reduce deferred bonus cleanly');
      } else {
        clawbackVerified = true;
      }
    }

    // Schedule L7+ carry deal
    if (cycle === 31) {
      const carryRes = scheduleCarryPayout(comp, level, 'M-DEAL-L7', 200, cycle, 3, ledger);
      ledger = carryRes.updatedLedger;
      if (!carryRes.eligible || carryRes.totalCarryCr <= 0) {
        failures.push('L7 with co-investment should be eligible for carry');
      }
    }

    const settled = settleCarryTranches(ledger, cycle, false);
    ledger = settled.updatedLedger;

    if (!Number.isFinite(ledger.cumulativeCashEarnedCr) || ledger.cumulativeCashEarnedCr < 0) {
      failures.push(`Invalid cumulativeCashEarnedCr at cycle ${cycle}`);
    }
  }

  // Test sign-on forfeit + non-compete blocking
  const move1 = processSignOnBonus(
    createInitialCompensation(4),
    {
      cycle: 10,
      fromFirm: 'T2_MID_DOMESTIC_IB',
      toFirm: 'T3_LARGE_DOMESTIC_IB',
      isLateralHire: true,
      signOnPctOfAnnualBase: 0.15,
      nonCompeteMonths: 9,
    },
    createEmptyCompensationLedger()
  );
  const blocked = processNonCompete(
    move1.updatedCompensation,
    11,
    'T4_GLOBAL_BIG4_CORP_FIN',
    'T3_LARGE_DOMESTIC_IB'
  );
  if (blocked.allowed) {
    failures.push('Non-compete failed to block direct competitor move');
  }
  const earlyLeave = processSignOnBonus(
    move1.updatedCompensation,
    {
      cycle: 11,
      fromFirm: 'T3_LARGE_DOMESTIC_IB',
      toFirm: 'T6_CFO_ADVISORY',
      isLateralHire: false,
    },
    move1.updatedLedger
  );
  if (earlyLeave.forfeitedPriorSignOnCr !== move1.newSignOnBonusCr) {
    failures.push('Early exit within 2 cycles did not forfeit prior sign-on bonus');
  }

  // Test carry forfeiture on firm wind-down
  const woundLedger = scheduleCarryPayout(
    createInitialCompensation(7, { coInvestmentCr: 150 }),
    7,
    'M-WIND',
    100,
    5,
    3,
    createEmptyCompensationLedger()
  ).updatedLedger;
  const woundRes = settleCarryTranches(woundLedger, 6, true);
  if (woundRes.forfeitedCr <= 0 || woundRes.paidCr !== 0) {
    failures.push('Carry tranches did not forfeit on firm wind-down');
  }

  // Bounds / anti-infinite-money sanity check
  if (ledger.cumulativeCashEarnedCr > 10000) {
    failures.push(`Unrealistic 10-year earnings runaway: ${ledger.cumulativeCashEarnedCr}`);
  }
  if (bonusCount !== 10) {
    failures.push(`Expected 10 year-end bonuses, got ${bonusCount}`);
  }
  if (!clawbackVerified) {
    failures.push('Clawback verification did not fire');
  }
  if (!promotionVestVerified) {
    failures.push('Promotion-to-L5+ vesting check did not fire');
  }

  // Verify carry requires co-investment
  const noCoInvCarry = scheduleCarryPayout(
    createInitialCompensation(7, { coInvestmentCr: 0 }),
    7,
    'M-NOCO',
    100,
    5,
    3,
    createEmptyCompensationLedger()
  );
  if (noCoInvCarry.eligible) {
    failures.push('L7 without co-investment should not be eligible for carry');
  }

  return {
    passed: failures.length === 0,
    yearsSimulated: 10,
    cyclesSimulated: totalCycles,
    totalCashEarnedCr: ledger.cumulativeCashEarnedCr,
    totalClawbackCr: ledger.cumulativeClawbackCr,
    failures,
  };
}
