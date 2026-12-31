/**
 * SEBI Takeover & Insider Trading Stake Disclosure Engine (`fmInter`).
 *
 * Models SEBI (SAST) Reg 29(1) initial disclosure (5%), Reg 29(2) continuous
 * disclosure (2% change while above 5%), and creeping acquisition rules (5% / FY).
 */

import type {
  CompanyRecord,
  PlayerDeskState,
  PortfolioPosition,
} from '../../../types/fmInter/core';

export const STAKE_THRESHOLDS = {
  INITIAL_DISCLOSURE_PCT: 5,
  CONTINUOUS_DISCLOSURE_PCT: 2,
  CREEPING_ACQUISITION_PCT: 5, // per financial year
} as const;

export interface DisclosureObligation {
  required: boolean;
  form: string;
  deadlineCycles: number;
  penaltyIfMissed: number;
  stakePct: number;
  reason: string;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Checks whether a holding or pending stake triggers a mandatory SEBI disclosure.
 * Note: both `allocationCr` and `company.marketCapCr` are in INR Crores, so
 * stake percentage is `(allocationCr / company.marketCapCr) * 100`.
 */
export function checkDisclosureObligation(
  holding: PortfolioPosition | Pick<PortfolioPosition, 'investedCr' | 'currentValueCr' | 'disclosureFiled' | 'fyStakeAddedPct' | 'actionHistory'> | null | undefined,
  company: CompanyRecord,
  _state: PlayerDeskState,
  proposedAdditionalCr = 0
): DisclosureObligation | null {
  if (!holding && proposedAdditionalCr <= 0) return null;
  const mcapCr = Math.max(1, company.marketCapCr);

  const priorAllocationCr = holding ? Math.max(holding.investedCr, holding.currentValueCr) : 0;
  const newAllocationCr = Math.max(0, priorAllocationCr + proposedAdditionalCr);
  const priorStakePct = round2((priorAllocationCr / mcapCr) * 100);
  const newStakePct = round2((newAllocationCr / mcapCr) * 100);
  const stakeDeltaPct = round2(Math.abs(newStakePct - priorStakePct));
  const fyAddedPct = round2((holding?.fyStakeAddedPct ?? 0) + (proposedAdditionalCr > 0 ? (proposedAdditionalCr / mcapCr) * 100 : 0));

  // 1. Creeping acquisition rule (>5% added in a single FY)
  if (fyAddedPct > STAKE_THRESHOLDS.CREEPING_ACQUISITION_PCT) {
    return {
      required: true,
      form: 'SEBI SAST Reg 3(2) / Creeping Acquisition Filing',
      deadlineCycles: 1,
      penaltyIfMissed: 5,
      stakePct: newStakePct,
      reason: `Cumulative FY stake addition (${fyAddedPct.toFixed(2)}%) exceeds the ${STAKE_THRESHOLDS.CREEPING_ACQUISITION_PCT}% creeping acquisition ceiling.`,
    };
  }

  // 2. Initial 5% threshold disclosure (Reg 29(1))
  if (
    newStakePct >= STAKE_THRESHOLDS.INITIAL_DISCLOSURE_PCT &&
    (priorStakePct < STAKE_THRESHOLDS.INITIAL_DISCLOSURE_PCT || !holding?.disclosureFiled)
  ) {
    return {
      required: true,
      form: 'Form SG / SEBI SAST Reg 29(1)',
      deadlineCycles: 1,
      penaltyIfMissed: 5,
      stakePct: newStakePct,
      reason: `Stake (${newStakePct.toFixed(2)}% of market cap) crossed the ${STAKE_THRESHOLDS.INITIAL_DISCLOSURE_PCT}% initial disclosure threshold.`,
    };
  }

  // 3. Continuous disclosure while >5% if stake changes by >2% (Reg 29(2))
  if (
    priorStakePct >= STAKE_THRESHOLDS.INITIAL_DISCLOSURE_PCT &&
    stakeDeltaPct >= STAKE_THRESHOLDS.CONTINUOUS_DISCLOSURE_PCT
  ) {
    return {
      required: true,
      form: 'SEBI SAST Reg 29(2) Continuous Disclosure',
      deadlineCycles: 1,
      penaltyIfMissed: 5,
      stakePct: newStakePct,
      reason: `Stake changed by ${stakeDeltaPct.toFixed(2)}% while holding ≥${STAKE_THRESHOLDS.INITIAL_DISCLOSURE_PCT}%.`,
    };
  }

  return null;
}
