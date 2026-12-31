/**
 * Active Hold (Turnaround) Memo, Forced Re-Underwrite Triggers,
 * Average-Down Guard & Indian After-Tax Exit Engine (`fmInter`).
 *
 * Keeps Active Hold strictly distinct from passive Stay: holding through a
 * drawdown requires a falsifiable thesis, milestone tracking, runway math,
 * exit triggers, and honest re-underwriting.
 */

import {
  CYCLE_MONTHS,
  HOLD_HORIZON_MAX_CYCLES,
  HOLD_HORIZON_MIN_CYCLES,
  STCG_CUTOFF_CYCLES,
  type CompanyRecord,
  type ForcedTriggerEvent,
  type HoldMemo,
  type HoldMilestone,
  type HoldOutcomeState,
  type PortfolioPosition,
} from '../../../types/fmInter/core';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Indian listed-equity capital gains rates (applicable FY 2025–26 / 2026–27). */
export const INDIA_STCG_RATE_PCT = 20;
export const INDIA_LTCG_RATE_PCT = 12.5;
/** ₹1,25,000 annual LTCG exemption expressed in INR Crores. */
export const INDIA_LTCG_EXEMPTION_CR = 0.0125;
/** Assumed months per simulator review cycle (derived from canonical time model). */
export const MONTHS_PER_CYCLE = CYCLE_MONTHS;

export const FORCED_TRIGGER_CODES = [
  'covenant_breach',
  'auditor_qualification',
  'management_exit',
  'promoter_pledge_invocation',
  'going_concern_note',
  'credit_downgrade',
] as const;

export type ForcedTriggerCode = (typeof FORCED_TRIGGER_CODES)[number];

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

// ---------------------------------------------------------------------------
// 1. Runway Math & Hold Memo Validation (Exact 6-Axis Weights)
// ---------------------------------------------------------------------------

/**
 * Computes cash runway in months.
 * - Returns `0` when cash is exhausted (`<= 0`).
 * - Returns `Infinity` when company is cash-generative / break-even (`monthlyCashBurnCr <= 0`).
 */
export function computeRunwayMonths(
  cashCr: number,
  monthlyCashBurnCr: number
): number {
  if (!Number.isFinite(cashCr) || cashCr <= 0) return 0;
  if (!Number.isFinite(monthlyCashBurnCr) || monthlyCashBurnCr <= 0) return Infinity;
  return round2(cashCr / monthlyCashBurnCr);
}

export interface HoldMemoScoreBreakdown {
  /** Max 25 points (25% weight). */
  thesisFalsifiability: number;
  /** Max 20 points (20% weight). */
  runwayFunding: number;
  /** Max 20 points (20% weight). */
  exitDiscipline: number;
  /** Max 15 points (15% weight). */
  opportunityCostAwareness: number;
  /** Max 10 points (10% weight). */
  outcomeAlignment: number;
  /** Max 10 points (10% weight). */
  honestyInReunderwriting: number;
}

export interface HoldMemoValidationResult {
  valid: boolean;
  totalScore: number; // 0–100
  scoreBreakdown: HoldMemoScoreBreakdown;
  missingFields: string[];
  warnings: string[];
  requiredHorizonMonths: number;
  effectiveRunwayMonths: number;
}

const FALSIFIABLE_CUES =
  /(\d|%|cr|x|margin|ebitda|debt|dso|cfo|roce|wacc|revenue|quarter|cycle|turnaround|breach|below|above|if|unless)/i;
const FUNDING_CUES =
  /(internal|accrual|debt|equity|rights|qip|dilution|refinanc|asset sale|promoter|non-core|credit line|wc)/i;
const DILUTION_CUES = /(dilut|equity|rights|qip|warrant|share count|no dilution|non-dilutive|0%)/i;
const OPP_COST_CUES = /(benchmark|index|nifty|sensex|wacc|g-sec|fd|redeploy|alternative|spread|alpha|%)/i;

/**
 * Validates all mandatory Active Hold Memo fields and scores the memo on exact
 * weights:
 *   - Thesis falsifiability: 25%
 *   - Runway / funding: 20%
 *   - Exit discipline: 20%
 *   - Opportunity-cost awareness: 15%
 *   - Outcome alignment: 10%
 *   - Honesty in re-underwriting: 10%
 */
export function validateHoldMemo(
  memo: HoldMemo,
  company: CompanyRecord,
  marketBenchmarkReturnPct: number
): HoldMemoValidationResult {
  const missingFields: string[] = [];
  const warnings: string[] = [];

  const latest = company.financials3Y[2];
  const annualFcf = latest.cfo - latest.capex;
  const impliedMonthlyBurn = annualFcf < 0 ? Math.abs(annualFcf) / 12 : 0;
  const effectiveRunwayMonths = computeRunwayMonths(latest.cash, impliedMonthlyBurn);
  const requiredHorizonMonths = Math.max(1, memo.horizonCycles) * MONTHS_PER_CYCLE;

  // --- Mandatory Field Checks ---
  const thesisText = memo.thesis.trim();
  if (thesisText.length < 25) {
    missingFields.push('Falsifiable thesis (minimum 25 characters explaining the catalyst)');
  }

  const validMilestones = memo.milestones.filter(
    (m) => m.description.trim().length >= 8 && m.metric.trim().length >= 2 && m.dueCycle > 0
  );
  if (validMilestones.length < 2) {
    missingFields.push('At least 2 dated, testable milestones with measurable metrics');
  }

  if (memo.horizonCycles < HOLD_HORIZON_MIN_CYCLES || memo.horizonCycles > HOLD_HORIZON_MAX_CYCLES) {
    missingFields.push(`Horizon must be between ${HOLD_HORIZON_MIN_CYCLES} and ${HOLD_HORIZON_MAX_CYCLES} cycles`);
  }

  const fundingText = memo.fundingPath.trim();
  if (fundingText.length < 10) {
    missingFields.push('Funding path and expected dilution estimate');
  } else if (!DILUTION_CUES.test(fundingText)) {
    warnings.push('Funding path should explicitly state expected dilution % (or confirm non-dilutive).');
  }

  const validTriggers = memo.exitTriggers.filter((t) => t.trim().length >= 8);
  if (validTriggers.length === 0) {
    missingFields.push('At least 1 concrete exit / stop-loss trigger');
  }

  const oppNote = memo.opportunityCostNote.trim();
  if (oppNote.length < 15) {
    missingFields.push('Opportunity-cost note comparing hold against market benchmark');
  }

  if (!(memo.maxExposureCapPct > 0 && memo.maxExposureCapPct <= 35)) {
    missingFields.push('maxExposureCapPct must be between 1% and 35%');
  }

  if (
    Number.isFinite(effectiveRunwayMonths) &&
    effectiveRunwayMonths < requiredHorizonMonths &&
    !FUNDING_CUES.test(fundingText)
  ) {
    warnings.push(
      `Cash runway (${effectiveRunwayMonths.toFixed(1)} mo) is shorter than horizon (${requiredHorizonMonths} mo) without a concrete funding bridge.`
    );
  }

  // --- Weighted Scoring (Total = 100) ---

  // 1. Thesis falsifiability (25%)
  let thesisFalsifiability = 0;
  if (thesisText.length >= 25) thesisFalsifiability += 10;
  if (thesisText.length >= 55) thesisFalsifiability += 5;
  if (FALSIFIABLE_CUES.test(thesisText)) thesisFalsifiability += 6;
  if (validMilestones.length >= 2) thesisFalsifiability += 4;
  thesisFalsifiability = clamp(thesisFalsifiability, 0, 25);

  // 2. Runway / funding (20%)
  let runwayFunding = 0;
  const declaredRunwayValid =
    memo.runwayMonths > 0 &&
    (!Number.isFinite(effectiveRunwayMonths) ||
      Math.abs(memo.runwayMonths - effectiveRunwayMonths) <= Math.max(4, effectiveRunwayMonths * 0.25));
  if (declaredRunwayValid) runwayFunding += 8;
  else if (memo.runwayMonths > 0) runwayFunding += 4;
  if (FUNDING_CUES.test(fundingText)) runwayFunding += 6;
  if (DILUTION_CUES.test(fundingText)) runwayFunding += 4;
  if (
    !Number.isFinite(effectiveRunwayMonths) ||
    effectiveRunwayMonths >= requiredHorizonMonths ||
    (FUNDING_CUES.test(fundingText) && DILUTION_CUES.test(fundingText))
  ) {
    runwayFunding += 2;
  }
  runwayFunding = clamp(runwayFunding, 0, 20);

  // 3. Exit discipline (20%)
  let exitDiscipline = 0;
  if (validTriggers.length >= 1) exitDiscipline += 8;
  if (validTriggers.length >= 2) exitDiscipline += 5;
  if (memo.maxExposureCapPct > 0 && memo.maxExposureCapPct <= 25) exitDiscipline += 4;
  else if (memo.maxExposureCapPct > 0 && memo.maxExposureCapPct <= 35) exitDiscipline += 2;
  if (memo.horizonCycles >= HOLD_HORIZON_MIN_CYCLES && memo.horizonCycles <= HOLD_HORIZON_MAX_CYCLES) exitDiscipline += 3;
  exitDiscipline = clamp(exitDiscipline, 0, 20);

  // 4. Opportunity-cost awareness (15%)
  let opportunityCostAwareness = 0;
  if (oppNote.length >= 15) opportunityCostAwareness += 6;
  if (OPP_COST_CUES.test(oppNote)) opportunityCostAwareness += 5;
  if (
    oppNote.includes(String(Math.round(marketBenchmarkReturnPct))) ||
    Math.abs(marketBenchmarkReturnPct) >= 0 && /benchmark|index|nifty|hurdle|wacc/i.test(oppNote)
  ) {
    opportunityCostAwareness += 4;
  }
  opportunityCostAwareness = clamp(opportunityCostAwareness, 0, 15);

  // 5. Outcome alignment (10%) — realistic milestones & conviction vs company risks
  let outcomeAlignment = 0;
  const totalFlags =
    company.redFlags.visible.length + company.redFlags.hiddenUntilAnalysis.length;
  const milestonesInsideHorizon = validMilestones.filter(
    (m) => m.dueCycle <= memo.lockedAtCycle + memo.horizonCycles
  ).length;
  if (milestonesInsideHorizon >= 2) outcomeAlignment += 5;
  else if (milestonesInsideHorizon === 1) outcomeAlignment += 3;
  // Penalize blind 95+ conviction on a heavily red-flagged company
  if (totalFlags >= 3 && memo.convictionScore > 88) {
    warnings.push('Conviction score above 88 conflicts with multiple unmitigated risk signals.');
    outcomeAlignment += 1;
  } else if (memo.convictionScore >= 30 && memo.convictionScore <= 90) {
    outcomeAlignment += 5;
  } else {
    outcomeAlignment += 2;
  }
  outcomeAlignment = clamp(outcomeAlignment, 0, 10);

  // 6. Honesty in re-underwriting (10%) — acknowledges prior triggers / downside / modest cap
  let honestyInReunderwriting = 0;
  const mentionsDownside = /(downside|risk|fail|delay|write-off|breach|impair|loss|exit|cut)/i.test(
    `${thesisText} ${validTriggers.join(' ')}`
  );
  if (mentionsDownside) honestyInReunderwriting += 5;
  if (memo.maxExposureCapPct <= 15) honestyInReunderwriting += 3;
  else if (memo.maxExposureCapPct <= 25) honestyInReunderwriting += 2;
  if (memo.forcedTriggersFired.length === 0 || validTriggers.length >= 2) {
    honestyInReunderwriting += 2;
  }
  honestyInReunderwriting = clamp(honestyInReunderwriting, 0, 10);

  const totalScore = Math.round(
    thesisFalsifiability +
      runwayFunding +
      exitDiscipline +
      opportunityCostAwareness +
      outcomeAlignment +
      honestyInReunderwriting
  );

  return {
    valid: missingFields.length === 0,
    totalScore,
    scoreBreakdown: {
      thesisFalsifiability,
      runwayFunding,
      exitDiscipline,
      opportunityCostAwareness,
      outcomeAlignment,
      honestyInReunderwriting,
    },
    missingFields,
    warnings,
    requiredHorizonMonths,
    effectiveRunwayMonths,
  };
}

// ---------------------------------------------------------------------------
// 2. Hold Checkpoint Progression & 6 Forced Re-Underwrite Triggers
// ---------------------------------------------------------------------------

export interface HoldResolution {
  holdOutcome: HoldOutcomeState;
  capitalDeltaCr: number;
  opportunityCostPct: number;
}

export interface HoldCheckpointResult {
  updatedConvictionScore: number;
  convictionDelta: number;
  missedMilestones: HoldMilestone[];
  newlyFiredTriggers: ForcedTriggerEvent[];
  allFiredTriggerCodes: ForcedTriggerCode[];
  /** Additive upward shift in value-trap probability (0–0.65). */
  valueTrapProbShift: number;
  sunkCostPenalty: number;
  complianceNegligenceTriggered: boolean;
  requiresForcedReunderwrite: boolean;
  summaryNotes: string[];
  holdResolution: HoldResolution;
}

function detectForcedTriggers(
  company: CompanyRecord,
  currentCycle: number,
  existingCodes: Set<string>
): ForcedTriggerEvent[] {
  const fired: ForcedTriggerEvent[] = [];
  const latest = company.financials3Y[2];
  const allFlags = [...company.redFlags.visible, ...company.redFlags.hiddenUntilAnalysis];
  const recentEvents = company.corporateEvents.filter((e) => e.cycle <= currentCycle);

  const pushTrigger = (code: ForcedTriggerCode, description: string) => {
    if (existingCodes.has(code)) return;
    existingCodes.add(code);
    fired.push({
      triggerCode: code,
      description,
      firedAtCycle: currentCycle,
      actionRequired: true,
    });
  };

  // 1. covenant_breach
  const icr = latest.interest > 0 ? latest.ebit / latest.interest : 99;
  const de = latest.equity > 0 ? latest.totalDebt / latest.equity : 99;
  if (
    (icr < 1.25 && latest.totalDebt > 0) ||
    de > 3.2 ||
    allFlags.some((f) => f.category === 'LEVERAGE_COVENANT' && f.severity === 'CRITICAL')
  ) {
    pushTrigger(
      'covenant_breach',
      `Debt covenant pressure breached (ICR ${icr.toFixed(2)}x, D/E ${de.toFixed(2)}x).`
    );
  }

  // 2. auditor_qualification
  if (
    allFlags.some((f) => f.category === 'AUDITOR_QUALIFICATION') ||
    recentEvents.some((e) => e.type === 'AUDITOR_RESIGNATION')
  ) {
    pushTrigger(
      'auditor_qualification',
      'Statutory auditor qualification, emphasis, or resignation requires immediate re-underwriting.'
    );
  }

  // 3. management_exit
  if (recentEvents.some((e) => e.type === 'MANAGEMENT_EXIT' && e.sentiment === 'NEGATIVE')) {
    pushTrigger(
      'management_exit',
      'Key management / CFO departure invalidated prior leadership continuity assumptions.'
    );
  }

  // 4. promoter_pledge_invocation
  if (
    allFlags.some((f) => f.category === 'PLEDGE_PROMOTER' && (f.severity === 'HIGH' || f.severity === 'CRITICAL')) ||
    recentEvents.some((e) => e.type === 'PROMOTER_PLEDGE_CHANGE' && e.sentiment === 'NEGATIVE')
  ) {
    pushTrigger(
      'promoter_pledge_invocation',
      'Adverse promoter pledge change / invocation risk threatens control and stock overhang.'
    );
  }

  // 5. going_concern_note
  const currentRatio =
    latest.currentLiabilities > 0 ? latest.currentAssets / latest.currentLiabilities : 2;
  if (latest.pat < 0 && latest.cfo < 0 && currentRatio < 0.95) {
    pushTrigger(
      'going_concern_note',
      `Going-concern stress flagged (negative PAT ₹${latest.pat.toFixed(1)} Cr, negative CFO ₹${latest.cfo.toFixed(1)} Cr, CR ${currentRatio.toFixed(2)}x).`
    );
  }

  // 6. credit_downgrade
  if (
    recentEvents.some((e) => e.type === 'CREDIT_RATING_ACTION' && e.sentiment === 'NEGATIVE')
  ) {
    pushTrigger(
      'credit_downgrade',
      'Credit rating downgrade increased refinancing cost and default risk.'
    );
  }

  return fired;
}

/**
 * Advances a held position through a cycle checkpoint:
 * - Checks due milestones and docks conviction on misses.
 * - Evaluates all 6 forced re-underwrite triggers.
 * - Applies sunk-cost penalty when past `horizonCycles` or triggers
 *   compliance negligence if held after a fraud reveal.
 */
export function advanceHoldCheckpoint(
  holding: PortfolioPosition,
  company: CompanyRecord,
  currentCycle: number,
  marketBenchmarkReturnPct = 8
): HoldCheckpointResult {
  const memo = holding.holdMemo;
  const summaryNotes: string[] = [];

  const computeHoldResolution = (
    complianceNegligence: boolean,
    missedCount: number,
    firedCount: number
  ): HoldResolution => {
    const capitalDeltaCr = round2(holding.currentValueCr - holding.investedCr);
    const capitalReturnPct =
      holding.investedCr > 0 ? round2((capitalDeltaCr / holding.investedCr) * 100) : 0;
    const opportunityCostPct = round2(capitalReturnPct - marketBenchmarkReturnPct);

    let holdOutcome: HoldOutcomeState;
    if (complianceNegligence || holding.resolvedOutcome === 'FRAUD' || firedCount >= 2 || capitalReturnPct <= -15) {
      holdOutcome = 'VALUE_TRAP_OR_FRAUD';
    } else if (Math.abs(capitalReturnPct) < 2 && marketBenchmarkReturnPct >= 8) {
      // Flat capital while market benchmark rose >= 8% over hold period
      holdOutcome = 'DEAD_MONEY';
    } else if (capitalReturnPct >= 12 && missedCount === 0 && firedCount === 0) {
      holdOutcome = 'TURNAROUND';
    } else {
      holdOutcome = 'SLOW_RECOVERY';
    }

    return {
      holdOutcome,
      capitalDeltaCr,
      opportunityCostPct,
    };
  };

  if (!memo) {
    const complianceNegligenceTriggered = holding.resolvedOutcome === 'FRAUD';
    return {
      updatedConvictionScore: 40,
      convictionDelta: -15,
      missedMilestones: [],
      newlyFiredTriggers: [],
      allFiredTriggerCodes: [],
      valueTrapProbShift: 0.2,
      sunkCostPenalty: 12,
      complianceNegligenceTriggered,
      requiresForcedReunderwrite: true,
      summaryNotes: [
        'No active Hold Memo attached — passive holding incurs sunk-cost penalty and requires immediate underwriting.',
      ],
      holdResolution: computeHoldResolution(complianceNegligenceTriggered, 0, 0),
    };
  }

  let convictionDelta = 0;
  let valueTrapProbShift = 0;
  let sunkCostPenalty = 0;

  // 1. Check due milestones
  const missedMilestones = memo.milestones.filter(
    (m) => m.dueCycle <= currentCycle && !m.met
  );
  if (missedMilestones.length > 0) {
    const missPenalty = Math.min(35, missedMilestones.length * 10);
    convictionDelta -= missPenalty;
    valueTrapProbShift += Math.min(0.3, missedMilestones.length * 0.1);
    summaryNotes.push(
      `${missedMilestones.length} due milestone(s) missed — conviction reduced by ${missPenalty} pts.`
    );
  }

  // 2. Check all 6 forced triggers
  const existingCodes = new Set<string>(
    memo.forcedTriggersFired.map((t) => t.triggerCode)
  );
  const newlyFiredTriggers = detectForcedTriggers(company, currentCycle, existingCodes);
  if (newlyFiredTriggers.length > 0) {
    convictionDelta -= Math.min(30, newlyFiredTriggers.length * 12);
    valueTrapProbShift += Math.min(0.35, newlyFiredTriggers.length * 0.12);
    summaryNotes.push(
      `Forced trigger(s) fired: ${newlyFiredTriggers.map((t) => t.triggerCode).join(', ')}.`
    );
  }

  // 3. Horizon overrun sunk-cost penalty
  const deadlineCycle = memo.lockedAtCycle + memo.horizonCycles;
  if (currentCycle > deadlineCycle) {
    const overdueCycles = currentCycle - deadlineCycle;
    sunkCostPenalty += 10 + overdueCycles * 5;
    convictionDelta -= 8;
    valueTrapProbShift += 0.12;
    summaryNotes.push(
      `Position held ${overdueCycles} cycle(s) past declared horizon (Cycle ${deadlineCycle}) without fresh re-underwriting — sunk-cost penalty applied.`
    );
  }

  // 4. Holding after fraud reveal -> compliance negligence event
  const fraudRevealedEvent = company.corporateEvents.some(
    (e) =>
      e.cycle <= currentCycle &&
      (e.type === 'AUDITOR_RESIGNATION' || e.type === 'REGULATORY_NOTICE') &&
      e.sentiment === 'NEGATIVE' &&
      /fraud|forensic|diversion|misstatement|sfio|sebi/i.test(`${e.headline} ${e.summary}`)
  );
  const complianceNegligenceTriggered =
    holding.status === 'ACTIVE' &&
    (holding.resolvedOutcome === 'FRAUD' || fraudRevealedEvent);

  if (complianceNegligenceTriggered) {
    sunkCostPenalty += 20;
    convictionDelta -= 25;
    valueTrapProbShift += 0.25;
    summaryNotes.push(
      'COMPLIANCE NEGLIGENCE: Continuing to hold after a revealed fraud event breaches fiduciary governance standards.'
    );
  }

  const updatedConvictionScore = clamp(
    memo.convictionScore + convictionDelta,
    0,
    100
  );
  valueTrapProbShift = clamp(round2(valueTrapProbShift), 0, 0.65);

  const allFiredTriggerCodes = Array.from(existingCodes).filter((c): c is ForcedTriggerCode =>
    (FORCED_TRIGGER_CODES as readonly string[]).includes(c)
  );

  return {
    updatedConvictionScore,
    convictionDelta,
    missedMilestones,
    newlyFiredTriggers,
    allFiredTriggerCodes,
    valueTrapProbShift,
    sunkCostPenalty,
    complianceNegligenceTriggered,
    requiresForcedReunderwrite:
      newlyFiredTriggers.length > 0 ||
      currentCycle > deadlineCycle ||
      complianceNegligenceTriggered,
    summaryNotes,
    holdResolution: computeHoldResolution(
      complianceNegligenceTriggered,
      missedMilestones.length,
      allFiredTriggerCodes.length
    ),
  };
}

// ---------------------------------------------------------------------------
// 3. Average-Down Discipline Guard
// ---------------------------------------------------------------------------

export interface AverageDownValidationResult {
  allowedCleanly: boolean;
  projectedExposurePct: number;
  maxExposureCapPct: number;
  sunkCostBiasPenalty: number;
  reputationPenalty: number;
  reasons: string[];
  guidanceNote: string;
}

/**
 * Blocks clean averaging down unless:
 *  1. A fresh `HoldMemo` is filed with new evidence / updated cycle lock, AND
 *  2. Total exposure stays within `maxExposureCapPct`.
 * Otherwise flags a sunk-cost bias penalty.
 */
export function validateAverageDown(
  holding: PortfolioPosition,
  freshMemo: HoldMemo | null | undefined,
  additionalAllocationPct: number,
  currentPortfolioExposurePct?: number
): AverageDownValidationResult {
  const reasons: string[] = [];
  const priorMemo = holding.holdMemo;
  const maxExposureCapPct = freshMemo?.maxExposureCapPct ?? priorMemo?.maxExposureCapPct ?? 10;
  const currentExposure = currentPortfolioExposurePct ?? holding.ownershipPct;
  const projectedExposurePct = round2(currentExposure + Math.max(0, additionalAllocationPct));

  if (!freshMemo) {
    reasons.push('Missing fresh Hold Memo — averaging down without new evidence is blocked.');
  } else {
    const sameLockCycle =
      priorMemo !== undefined && freshMemo.lockedAtCycle <= priorMemo.lockedAtCycle;
    const sameThesis =
      priorMemo !== undefined &&
      freshMemo.thesis.trim().toLowerCase() === priorMemo.thesis.trim().toLowerCase();

    if (sameLockCycle || sameThesis) {
      reasons.push(
        'Memo is stale: averaging down requires a newly dated memo citing fresh corroborating evidence.'
      );
    }
    if (freshMemo.milestones.length < 2) {
      reasons.push('Fresh Hold Memo must include at least 2 dated milestones.');
    }
    if (freshMemo.exitTriggers.length === 0) {
      reasons.push('Fresh Hold Memo must specify at least 1 hard exit trigger.');
    }
  }

  if (projectedExposurePct > maxExposureCapPct + 0.01) {
    reasons.push(
      `Projected exposure (${projectedExposurePct.toFixed(2)}%) exceeds maxExposureCapPct (${maxExposureCapPct.toFixed(2)}%).`
    );
  }

  const allowedCleanly = reasons.length === 0;
  const sunkCostBiasPenalty = allowedCleanly
    ? 0
    : Math.min(28, 10 + reasons.length * 6);
  const reputationPenalty = allowedCleanly ? 0 : Math.min(10, reasons.length * 3);

  return {
    allowedCleanly,
    projectedExposurePct,
    maxExposureCapPct,
    sunkCostBiasPenalty,
    reputationPenalty,
    reasons,
    guidanceNote: allowedCleanly
      ? `Approved: fresh thesis filed and total exposure (${projectedExposurePct.toFixed(2)}%) stays inside the ${maxExposureCapPct.toFixed(2)}% cap.`
      : `Blocked for clean execution — sunk-cost bias penalty (+${sunkCostBiasPenalty} bias points). Re-underwrite with fresh evidence or trim exposure.`,
  };
}

// ---------------------------------------------------------------------------
// 4. Indian STCG vs. LTCG After-Tax Exit Comparison
// ---------------------------------------------------------------------------

export interface AfterTaxExitComparisonResult {
  holdingMonths: number;
  currentTaxRegime: 'STCG' | 'LTCG';
  monthsRemainingForLtcg: number;
  costBasisCr: number;
  grossExitValueCr: number;
  grossGainCr: number;
  stcgTaxCr: number;
  stcgAfterTaxProceedsCr: number;
  ltcgTaxableGainCr: number;
  ltcgTaxCr: number;
  ltcgAfterTaxProceedsCr: number;
  taxSavedByLtcgCr: number;
  /**
   * Maximum % share-price drop during the wait for LTCG before tax savings
   * are completely wiped out (quantifies the tax-vs-value-trap trade-off!).
   */
  valueTrapBreakEvenDropPct: number;
  tradeOffSummary: string;
}

/**
 * Compares Indian listed-equity STCG (≤STCG_CUTOFF_CYCLES @ 20%) vs. LTCG
 * (>STCG_CUTOFF_CYCLES @ 12.5% above ₹1.25 lakh exemption) after-tax proceeds
 * so players see real tax-deferral vs. value-trap trade-offs.
 */
export function computeAfterTaxExitComparison(
  holding: PortfolioPosition,
  holdingMonths: number,
  currentPrice: number
): AfterTaxExitComparisonResult {
  const safeMonths = Math.max(0, holdingMonths);
  const holdingCycles = safeMonths / CYCLE_MONTHS;
  const grossExitValueCr = round2(Math.max(0, holding.unitsCr * currentPrice));
  const costBasisCr = round2(Math.max(0, holding.investedCr));
  const grossGainCr = round2(grossExitValueCr - costBasisCr);

  const isLtcgNow = holdingCycles > STCG_CUTOFF_CYCLES;
  const cutoffMonths = STCG_CUTOFF_CYCLES * CYCLE_MONTHS;
  const monthsRemainingForLtcg = isLtcgNow ? 0 : round2(Math.max(0, cutoffMonths + 0.01 - safeMonths));

  // STCG @ 20% on positive short-term capital gains
  const stcgTaxCr =
    grossGainCr > 0 ? round2(grossGainCr * (INDIA_STCG_RATE_PCT / 100)) : 0;
  const stcgAfterTaxProceedsCr = round2(grossExitValueCr - stcgTaxCr);

  // LTCG @ 12.5% on positive gains exceeding ₹1.25 lakh (₹0.0125 Cr)
  const ltcgTaxableGainCr =
    grossGainCr > INDIA_LTCG_EXEMPTION_CR
      ? round2(grossGainCr - INDIA_LTCG_EXEMPTION_CR)
      : 0;
  const ltcgTaxCr = round2(ltcgTaxableGainCr * (INDIA_LTCG_RATE_PCT / 100));
  const ltcgAfterTaxProceedsCr = round2(grossExitValueCr - ltcgTaxCr);

  const taxSavedByLtcgCr = round2(stcgTaxCr - ltcgTaxCr);

  // Break-even % price drop where waiting for LTCG leaves you no better off than exiting now
  const valueTrapBreakEvenDropPct =
    grossExitValueCr > 0 && taxSavedByLtcgCr > 0
      ? round2((taxSavedByLtcgCr / grossExitValueCr) * 100)
      : 0;

  let tradeOffSummary: string;
  if (grossGainCr <= 0) {
    tradeOffSummary =
      'Position is at a capital loss — no exit tax applies under either STCG or LTCG. Do not let tax deferral delay cutting a value trap; short/long-term losses may be set off per Indian tax rules.';
  } else if (isLtcgNow) {
    tradeOffSummary = `Already qualifies for LTCG (12.5% above ₹1.25L exemption). Exiting now saves ₹${taxSavedByLtcgCr.toFixed(2)} Cr compared to STCG.`;
  } else {
    tradeOffSummary = `Waiting ${monthsRemainingForLtcg.toFixed(1)} more month(s) for LTCG saves ₹${taxSavedByLtcgCr.toFixed(2)} Cr in tax — but just a ${valueTrapBreakEvenDropPct.toFixed(2)}% price fall wipes out that entire tax benefit.`;
  }

  return {
    holdingMonths: safeMonths,
    currentTaxRegime: isLtcgNow ? 'LTCG' : 'STCG',
    monthsRemainingForLtcg,
    costBasisCr,
    grossExitValueCr,
    grossGainCr,
    stcgTaxCr,
    stcgAfterTaxProceedsCr,
    ltcgTaxableGainCr,
    ltcgTaxCr,
    ltcgAfterTaxProceedsCr,
    taxSavedByLtcgCr,
    valueTrapBreakEvenDropPct,
    tradeOffSummary,
  };
}
