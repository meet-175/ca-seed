/**
 * Career Progression, Firm-Switching & Ethics Engine
 * for the CA Inter Financial Management Simulator (`fmInter`).
 *
 * Covers:
 *   1. `computePromotionPoints`     — Exact weighted PP formula (20/15/15/15/15/10/10).
 *   2. `evaluateCycleCareerReview`  — 5 promotion gates, fast-track (-1 tenure),
 *                                     slow-track, stagnation, formal warnings,
 *                                     demotion triggers, L5+ 3-cycle forced exit,
 *                                     and permanent `bookOfReports` preservation.
 *   3. `evaluateFirmSwitch`         — Complete T1↔T2↔T3↔T4 switch decision table.
 *   4. `ETHICAL_DILEMMAS` &         — Insider tip, client pressure, promoter fee,
 *      `resolveEthicalChoice`         whistle-blower, colleague's error, plus
 *                                     Partner-track eligibility gating.
 */

import {
  CAREER_LEVEL_TITLES,
  type AnalyticalReport,
  type BehaviouralBiasTracker,
  type CareerLevel,
  type CareerState,
  type CompanyRecord,
  type DeliverableType,
  type EthicalEventCategory,
  type EthicalLogEntry,
  type FinalCareerReport,
  type FirmTier,
  type PlayerDeskState,
} from '../../../types/fmInter/core';
import { FIRM_TIER_CONFIG, LEVEL_CONFIG } from './careerStore';
import { checkDisclosureObligation } from './disclosureEngine';

// ---------------------------------------------------------------------------
// Constants & Helpers
// ---------------------------------------------------------------------------

export const PP_WEIGHTS = {
  calculationAccuracy: 0.2,
  methodAppropriateness: 0.15,
  assumptionEvidenceQuality: 0.15,
  decisionQuality: 0.15,
  bookDocumentationQuality: 0.15,
  reputationDelta: 0.1,
  riskDiscipline: 0.1,
} as const;

const FIRM_TIER_RANK: Readonly<Record<FirmTier, number>> = {
  T1_BOUTIQUE: 1,
  T2_MID_DOMESTIC: 2,
  T3_LARGE_DOMESTIC: 3,
  T4_GLOBAL: 4,
};

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function clampLevel(level: number): CareerLevel {
  return Math.min(8, Math.max(1, Math.round(level))) as CareerLevel;
}

function getTitleForLevel(level: CareerLevel, track: CareerState['track']): string {
  const cfg = LEVEL_CONFIG[level];
  return track === 'INVESTMENT' ? cfg.investmentTitle : cfg.advisoryTitle;
}

// ---------------------------------------------------------------------------
// 1. Promotion Points (PP) Computation
// ---------------------------------------------------------------------------

export interface CycleEvaluationInput {
  /** 0–100 score for formula / arithmetic accuracy against ICAI standards. */
  calculationAccuracy: number;
  /** 0–100 score for choosing the right valuation/risk method. */
  methodAppropriateness: number;
  /** 0–100 score for assumption realism & primary-source evidence backing. */
  assumptionEvidenceQuality: number;
  /** 0–100 score for action quality (INVEST/HOLD/DIVEST/STAY discipline). */
  decisionQuality: number;
  /** 0–100 score for Book of Reports completeness & documentation clarity. */
  bookDocumentationQuality: number;
  /** Net reputation change this cycle (typically -15 to +15; mapped to 0–100). */
  reputationDelta: number;
  /** 0–100 score for leverage, liquidity, concentration & stop-loss discipline. */
  riskDiscipline: number;
  /** Optional firm-tier promotion speed multiplier (defaults to 1.0). */
  promotionSpeedMultiplier?: number;
}

export interface PromotionPointsResult {
  totalPp: number;
  weightedScorePct: number;
  normalizedReputationScore: number;
  tierLabel: 'FAST_TRACK' | 'ON_TRACK' | 'SLOW_TRACK' | 'BELOW_BAR';
  breakdown: {
    calculationAccuracy: number;
    methodAppropriateness: number;
    assumptionEvidenceQuality: number;
    decisionQuality: number;
    bookDocumentationQuality: number;
    reputationDelta: number;
    riskDiscipline: number;
  };
}

/**
 * Computes weighted Promotion Points using the exact syllabus rubric:
 *   Calculation accuracy 20%, Method appropriateness 15%,
 *   Assumption/evidence quality 15%, Decision quality 15%,
 *   Book/documentation quality 15%, Reputation delta 10%,
 *   Risk discipline 10%.
 */
export function computePromotionPoints(
  cycleEval: CycleEvaluationInput
): PromotionPointsResult {
  const calc = clamp(cycleEval.calculationAccuracy, 0, 100);
  const method = clamp(cycleEval.methodAppropriateness, 0, 100);
  const evidence = clamp(cycleEval.assumptionEvidenceQuality, 0, 100);
  const decision = clamp(cycleEval.decisionQuality, 0, 100);
  const book = clamp(cycleEval.bookDocumentationQuality, 0, 100);
  // Map raw reputation delta (-15..+15) onto a 0–100 rubric scale centered at 50.
  const normalizedRep = clamp(50 + cycleEval.reputationDelta * (50 / 15), 0, 100);
  const risk = clamp(cycleEval.riskDiscipline, 0, 100);

  const calcPart = round2(calc * PP_WEIGHTS.calculationAccuracy);
  const methodPart = round2(method * PP_WEIGHTS.methodAppropriateness);
  const evidencePart = round2(evidence * PP_WEIGHTS.assumptionEvidenceQuality);
  const decisionPart = round2(decision * PP_WEIGHTS.decisionQuality);
  const bookPart = round2(book * PP_WEIGHTS.bookDocumentationQuality);
  const repPart = round2(normalizedRep * PP_WEIGHTS.reputationDelta);
  const riskPart = round2(risk * PP_WEIGHTS.riskDiscipline);

  const weightedScorePct = round2(
    calcPart + methodPart + evidencePart + decisionPart + bookPart + repPart + riskPart
  );
  const speedMult = cycleEval.promotionSpeedMultiplier ?? 1.0;
  const totalPp = round2(weightedScorePct * speedMult);

  const tierLabel: PromotionPointsResult['tierLabel'] =
    weightedScorePct >= 86
      ? 'FAST_TRACK'
      : weightedScorePct >= 70
        ? 'ON_TRACK'
        : weightedScorePct >= 52
          ? 'SLOW_TRACK'
          : 'BELOW_BAR';

  return {
    totalPp,
    weightedScorePct,
    normalizedReputationScore: round2(normalizedRep),
    tierLabel,
    breakdown: {
      calculationAccuracy: calcPart,
      methodAppropriateness: methodPart,
      assumptionEvidenceQuality: evidencePart,
      decisionQuality: decisionPart,
      bookDocumentationQuality: bookPart,
      reputationDelta: repPart,
      riskDiscipline: riskPart,
    },
  };
}

// ---------------------------------------------------------------------------
// 1b. Clean-Book Score Computation
// ---------------------------------------------------------------------------

export interface CleanBookScoreResult {
  score: number;
  breakdown: {
    baseBookScore: number;
    ethicsDeduction: number;
    warningDeduction: number;
    missedTaskDeduction: number;
  };
}

/**
 * Computes the canonical Clean-Book Score (0–100) from the last 10 reports
 * (recency-weighted 1.0 latest → 0.5 oldest) minus ethics, warning, and
 * missed-task deductions.
 */
export function computeCleanBookScore(
  bookOfReports: AnalyticalReport[],
  ethicsLog: EthicalLogEntry[],
  warnings: number,
  missedTasks: number
): CleanBookScoreResult {
  // Base: weighted average of last 10 reports, recency weight 1.0 (latest)
  // to 0.5 (oldest). If fewer than 10 reports, average what exists.
  const recent = [...bookOfReports]
    .sort(
      (a, b) =>
        (b.submittedAtCycle ?? b.createdAtCycle) -
        (a.submittedAtCycle ?? a.createdAtCycle)
    )
    .slice(0, 10);
  let base = 0;
  if (recent.length > 0) {
    let weightedSum = 0;
    let weightTotal = 0;
    recent.forEach((r, i) => {
      const weight = 1.0 - (i * 0.5) / Math.max(1, recent.length - 1);
      const qualityScore = typeof r.score === 'number' ? r.score : 65;
      weightedSum += qualityScore * weight;
      weightTotal += weight;
    });
    base = weightedSum / weightTotal;
  }

  // Deductions
  const ethicsDeduction = ethicsLog.reduce(
    (sum, e) => sum + (!e.compliant || e.cleanBookDelta < 0 ? 5 : 0),
    0
  );
  const warningDeduction = warnings * 10;
  const missedTaskDeduction = missedTasks * 5;

  const raw = base - ethicsDeduction - warningDeduction - missedTaskDeduction;
  const score = Math.max(0, Math.min(100, raw));

  return {
    score,
    breakdown: {
      baseBookScore: Math.round(base),
      ethicsDeduction,
      warningDeduction,
      missedTaskDeduction,
    },
  };
}

// ---------------------------------------------------------------------------
// 2. Cycle Career Review & Promotion Gates
// ---------------------------------------------------------------------------

export type CareerReviewOutcome =
  | 'PROMOTED_FAST_TRACK'
  | 'PROMOTED'
  | 'ON_TRACK'
  | 'SLOW_TRACK'
  | 'STAGNATION'
  | 'FORMAL_WARNING'
  | 'DEMOTED'
  | 'FORCED_EXIT';

export interface GateCheckResult {
  gate: 'TENURE' | 'PP_THRESHOLD' | 'BOOK_REQUIREMENT' | 'SPONSORSHIP' | 'RISK_EVENTS';
  label: string;
  passed: boolean;
  detail: string;
}

export interface CycleCareerReviewOptions {
  /** Cumulative PP earned at current level (derived from reports if omitted). */
  accumulatedPp?: number;
  /** Optional current-cycle evaluation to factor into fast-track/slow-track. */
  cycleEval?: CycleEvaluationInput;
  /** Explicit Partner/IC sponsor decision for L5+ promotions. */
  sponsorApproved?: boolean;
  /** Consecutive cycles spent stalled without meeting review standards. */
  stagnationCycles?: number;
  /** Trigger: player ignored a visible red flag in a stock that revealed fraud. */
  ignoredVisibleRedFlagInFraud?: boolean;
  /** Trigger: uncontrolled borrowing / capital-adequacy blowup. */
  leverageBlowup?: boolean;
  /** Trigger: material compliance or ethical breach this cycle. */
  complianceBreach?: boolean;
  /** Override count of active unresolved risk events. */
  unresolvedRiskEvents?: number;
  /** Optional company lookup for checking unfiled SEBI stake disclosures. */
  companiesById?: Record<string, CompanyRecord>;
  /** Peer cohort percentile (1–100) surfaced on the L8 Final Career Report. */
  peerPercentile?: number | null;
  /** True when the player took a burnout leave this cycle (forfeits cycle PP). */
  forfeitPpThisCycle?: boolean;
}

export interface CareerReviewResult {
  outcome: CareerReviewOutcome;
  previousLevel: CareerLevel;
  newLevel: CareerLevel;
  fastTrackActive: boolean;
  effectiveMinTenureCycles: number;
  accumulatedPp: number;
  ppThreshold: number;
  gates: GateCheckResult[];
  missingBookDeliverables: DeliverableType[];
  demotionReasons: string[];
  formalWarningIssued: boolean;
  forcedExitTriggered: boolean;
  partnerTrackEligible: boolean;
  /** Recomputed canonical clean-book score for this cycle end. */
  cleanBookScore: number;
  cleanBookBreakdown: CleanBookScoreResult['breakdown'];
  /** SEBI stake disclosure breach entries logged during this review. */
  complianceLogEntries: EthicalLogEntry[];
  /** Count of unfiled mandatory SEBI stake disclosures detected. */
  disclosureBreachesCount: number;
  /** Reputation penalty applied for unfiled SEBI disclosures (negative or 0). */
  reputationPenaltyFromDisclosures: number;
  /** Behavioural bias triggers detected during this cycle review. */
  biasTriggers: BiasTrigger[];
  /** Updated tracker with new bias incidents appended. */
  nextBehaviouralBiases: BehaviouralBiasTracker;
  /** Explicitly confirms demotion/exit never wipes the portable Book of Reports. */
  preservedBookOfReportsCount: number;
  /** Populated when L8 CIO / Managing Partner completes `endGameCycles`. */
  finalCareerReport?: FinalCareerReport;
  nextCareerState: CareerState;
  narrativeSummary: string;
  recommendedNextSteps: string[];
}

export interface PartnerTrackEligibilityResult {
  eligible: boolean;
  blockingReasons: string[];
  severeBreachCount: number;
  compliantCount: number;
}

export function checkPartnerTrackEligibility(
  ethicalLog: EthicalLogEntry[],
  cleanBookScore: number,
  reputation: number
): PartnerTrackEligibilityResult {
  const blockingReasons: string[] = [];
  const severeBreaches = ethicalLog.filter((entry) => !entry.compliant);
  const compliantCount = ethicalLog.filter((entry) => entry.compliant).length;

  const disqualifyingCategories: EthicalEventCategory[] = [
    'INSIDER_TIP',
    'CONFLICT_OF_INTEREST',
    'SUPPRESSED_RED_FLAG',
    'WINDOW_DRESSING',
  ];
  const hasPartnerDisqualifier = severeBreaches.some((entry) =>
    disqualifyingCategories.includes(entry.category)
  );

  if (hasPartnerDisqualifier) {
    blockingReasons.push(
      'Disqualifying ethics breach recorded (insider tip, conflict of interest, suppressed red flag, or window dressing).'
    );
  }
  if (severeBreaches.length >= 2) {
    blockingReasons.push(
      `${severeBreaches.length} non-compliant ethical decisions logged (maximum 0 for clean Partner endorsement).`
    );
  }
  if (cleanBookScore < 78) {
    blockingReasons.push(
      `Clean-book score (${cleanBookScore}/100) is below the Partner-track bar of 78.`
    );
  }
  if (reputation < 60) {
    blockingReasons.push(
      `Firm reputation (${reputation}/100) is below Partner sponsorship expectation (60+).`
    );
  }

  return {
    eligible: blockingReasons.length === 0,
    blockingReasons,
    severeBreachCount: severeBreaches.length,
    compliantCount,
  };
}

function deriveAccumulatedPpFromBook(
  reports: AnalyticalReport[],
  promotionSpeedMultiplier: number
): number {
  const scored = reports.filter((r) => r.status === 'APPROVED' || typeof r.score === 'number');
  if (scored.length === 0) return 0;
  return round2(
    scored.reduce((sum, r) => sum + (r.score ?? 65) * promotionSpeedMultiplier, 0)
  );
}

function checkBookRequirement(
  level: CareerLevel,
  reports: AnalyticalReport[]
): { passed: boolean; missing: DeliverableType[]; detail: string } {
  const validReports = reports.filter(
    (r) => r.status === 'APPROVED' || r.status === 'SUBMITTED'
  );
  const presentTypes = new Set<DeliverableType>(validReports.map((r) => r.deliverableType));

  if (level < 3) {
    const passed = validReports.length >= 1;
    return {
      passed,
      missing: passed ? [] : ['EQUITY_VALUATION'],
      detail: passed
        ? `${validReports.length} filed report(s) satisfy L${level} baseline book requirement.`
        : `L${level} requires at least 1 filed or approved valuation/credit memo.`,
    };
  }

  const missing: DeliverableType[] = [];
  if (!presentTypes.has('EQUITY_VALUATION')) missing.push('EQUITY_VALUATION');
  if (!presentTypes.has('CREDIT_RESEARCH')) missing.push('CREDIT_RESEARCH');
  if (!presentTypes.has('MACRO_ANALYSIS')) missing.push('MACRO_ANALYSIS');
  const hasPack =
    presentTypes.has('MA_PITCHBOOK') || presentTypes.has('REGULATORY_FILING');
  if (!hasPack) missing.push('MA_PITCHBOOK');

  const passed = missing.length === 0;
  return {
    passed,
    missing,
    detail: passed
      ? 'Full L3+ pack complete (Equity + Credit + Macro + Pitchbook/Regulatory Filing).'
      : `Missing required L3+ deliverable(s): ${missing.join(', ')}.`,
  };
}

/**
 * Evaluates end-of-cycle career progression across all 5 promotion gates,
 * fast-track/slow-track pacing, warnings, demotions, and L5+ forced exits.
 * The player's portable `bookOfReports` is never erased.
 */
export function evaluateCycleCareerReview(
  state: PlayerDeskState,
  options: CycleCareerReviewOptions = {}
): CareerReviewResult {
  const { careerState } = state;
  const currentLevel = careerState.level;
  const levelCfg = LEVEL_CONFIG[currentLevel];
  const tierCfg = FIRM_TIER_CONFIG[careerState.firmTier];
  const nextLevel = clampLevel(currentLevel + 1);
  const nextTitleMeta = CAREER_LEVEL_TITLES[nextLevel];

  const cyclePpResult =
    options.cycleEval && !options.forfeitPpThisCycle
      ? computePromotionPoints({
          ...options.cycleEval,
          promotionSpeedMultiplier: tierCfg.promotionSpeedMultiplier,
        })
      : undefined;

  const accumulatedPp = round2(
    options.accumulatedPp ??
      deriveAccumulatedPpFromBook(state.bookOfReports, tierCfg.promotionSpeedMultiplier) +
        (cyclePpResult?.totalPp ?? 0)
  );

  // Detect active unresolved risk events from live state + optional overrides.
  const activeForcedTriggers = state.portfolio.reduce(
    (count, pos) =>
      count +
      (pos.status === 'ACTIVE' && pos.holdMemo
        ? pos.holdMemo.forcedTriggersFired.filter((t) => t.actionRequired).length
        : 0),
    0
  );
  const overdueUrgentTasks = state.taskQueue.filter(
    (t) =>
      t.priority === 'URGENT' &&
      (t.status === 'PENDING' || t.status === 'IN_PROGRESS') &&
      t.dueCycle <= state.currentCycle
  ).length;
  const unresolvedRiskEvents =
    options.unresolvedRiskEvents ?? activeForcedTriggers + overdueUrgentTasks;

  // Check mandatory SEBI stake disclosures across active holdings.
  const complianceLogEntries: EthicalLogEntry[] = [];
  for (const pos of state.portfolio) {
    if (pos.status !== 'ACTIVE' || pos.disclosureFiled === true) continue;
    const company = options.companiesById?.[pos.companyId];
    const obligation = company
      ? checkDisclosureObligation(pos, company, state, 0)
      : pos.ownershipPct >= 5 && pos.disclosureFiled === false
        ? {
            required: true,
            form: 'Form SG / SEBI SAST Reg 29(1)',
            deadlineCycles: 1,
            penaltyIfMissed: 5,
            stakePct: pos.ownershipPct,
            reason: `Stake (${pos.ownershipPct.toFixed(2)}%) exceeded 5% without a filed disclosure.`,
          }
        : null;
    if (obligation?.required) {
      complianceLogEntries.push({
        id: `SEBI-DISC-${pos.companyId}-C${state.currentCycle}`,
        cycle: state.currentCycle,
        category: 'CONFLICT_OF_INTEREST',
        promptSummary: 'SEBI disclosure breach',
        decisionTaken: `Unfiled ${obligation.form} for ${pos.ticker}`,
        compliant: false,
        reputationDelta: -5,
        cleanBookDelta: -5,
        consequenceNote: obligation.reason,
        relatedCompanyId: pos.companyId,
      });
    }
  }
  const disclosureBreachesCount = complianceLogEntries.length;
  const reputationPenaltyFromDisclosures = disclosureBreachesCount * -5;
  const combinedEthicsLog =
    complianceLogEntries.length > 0
      ? [...state.ethicalLog, ...complianceLogEntries]
      : state.ethicalLog;

  const missedTasksCount =
    (state.missedTasksThisCycle ?? 0) +
    state.taskQueue.filter((t) => t.status === 'MISSED').length;
  const cleanBookResult = computeCleanBookScore(
    state.bookOfReports,
    combinedEthicsLog,
    careerState.warningsCount,
    missedTasksCount
  );
  const computedCleanBookScore = round2(cleanBookResult.score);
  const effectiveReputation = clamp(state.reputation + reputationPenaltyFromDisclosures, 0, 100);

  const partnerCheck = checkPartnerTrackEligibility(
    combinedEthicsLog,
    computedCleanBookScore,
    effectiveReputation
  );

  // Detect demotion triggers.
  const demotionReasons: string[] = [];
  if (options.ignoredVisibleRedFlagInFraud) {
    demotionReasons.push(
      'Ignored a visible red flag on a position that subsequently revealed fraud.'
    );
  }
  if (options.leverageBlowup) {
    demotionReasons.push(
      'Severe leverage / capital-adequacy blowup breached firm risk limits.'
    );
  }
  if (options.complianceBreach) {
    demotionReasons.push('Material compliance or ethics breach recorded during the cycle.');
  }

  // Fast-track reduces required tenure by 1 cycle when performance is exceptional.
  const fastTrackActive =
    demotionReasons.length === 0 &&
    unresolvedRiskEvents === 0 &&
    computedCleanBookScore >= 82 &&
    ((cyclePpResult && cyclePpResult.weightedScorePct >= 86) ||
      (accumulatedPp >= levelCfg.ppThreshold * 1.15 && state.reputation >= nextTitleMeta.minReputation));

  const effectiveMinTenureCycles = Math.max(
    1,
    levelCfg.minTenureCycles - (fastTrackActive ? 1 : 0)
  );

  // Check all 5 promotion gates.
  const tenurePassed = careerState.cyclesAtCurrentLevel >= effectiveMinTenureCycles;
  const ppPassed = accumulatedPp >= levelCfg.ppThreshold;
  const bookCheck = checkBookRequirement(currentLevel, state.bookOfReports);
  const sponsorshipPassed = !levelCfg.sponsorshipRequired
    ? true
    : options.sponsorApproved !== undefined
      ? options.sponsorApproved
      : partnerCheck.eligible &&
        state.reputation >= nextTitleMeta.minReputation &&
        computedCleanBookScore >= nextTitleMeta.minCleanBookScore;
  const riskEventsPassed = unresolvedRiskEvents === 0;

  const gates: GateCheckResult[] = [
    {
      gate: 'TENURE',
      label: 'Minimum Tenure',
      passed: tenurePassed,
      detail: tenurePassed
        ? `${careerState.cyclesAtCurrentLevel} cycle(s) completed (required ${effectiveMinTenureCycles}${fastTrackActive ? ' with Fast-Track -1' : ''}).`
        : `${careerState.cyclesAtCurrentLevel}/${effectiveMinTenureCycles} cycles completed at L${currentLevel}.`,
    },
    {
      gate: 'PP_THRESHOLD',
      label: 'Promotion Points (PP)',
      passed: ppPassed,
      detail: ppPassed
        ? `${accumulatedPp} PP earned (threshold ${levelCfg.ppThreshold}).`
        : `${accumulatedPp}/${levelCfg.ppThreshold} PP earned (${round2(levelCfg.ppThreshold - accumulatedPp)} short).`,
    },
    {
      gate: 'BOOK_REQUIREMENT',
      label: 'Book of Reports',
      passed: bookCheck.passed,
      detail: bookCheck.detail,
    },
    {
      gate: 'SPONSORSHIP',
      label: 'Partner Sponsorship (L5+)',
      passed: sponsorshipPassed,
      detail: !levelCfg.sponsorshipRequired
        ? `Not required below L5.`
        : sponsorshipPassed
          ? 'Partner/IC sponsorship secured with clean ethics record.'
          : partnerCheck.blockingReasons[0] ??
            `L${currentLevel}+ requires Partner sponsorship (rep >= ${nextTitleMeta.minReputation}, clean book >= ${nextTitleMeta.minCleanBookScore}, clean ethics).`,
    },
    {
      gate: 'RISK_EVENTS',
      label: 'Zero Active Unresolved Risk Events',
      passed: riskEventsPassed,
      detail: riskEventsPassed
        ? 'No unresolved forced re-underwrites or overdue urgent escalations.'
        : `${unresolvedRiskEvents} unresolved risk event(s) must be closed before promotion.`,
    },
  ];

  const allGatesPassed = gates.every((g) => g.passed);
  const stagnationCycles =
    options.stagnationCycles ??
    Math.max(0, careerState.cyclesAtCurrentLevel - levelCfg.minTenureCycles);

  const recommendedNextSteps: string[] = [];
  let outcome: CareerReviewOutcome;
  let newLevel: CareerLevel = currentLevel;
  let formalWarningIssued = false;
  let forcedExitTriggered = false;
  let nextWarnings = careerState.warningsCount;
  let nextProbation = careerState.probationActive;
  let nextPromotions = careerState.promotionsEarned;
  let nextStreak = careerState.promotionStreak;
  let nextCyclesAtLevel = careerState.cyclesAtCurrentLevel + 1;
  let narrativeSummary = '';

  let finalCareerReport: FinalCareerReport | undefined;

  if (currentLevel === 8) {
    // Already at top of ladder: promotion checks are disabled.
    const endGameCycles = careerState.endGameCycles ?? 20;
    const isEndGame = state.currentCycle >= endGameCycles;
    outcome = 'ON_TRACK';
    newLevel = 8;
    nextProbation = false;
    nextStreak += 1;

    if (isEndGame) {
      const compositeScore = round2(effectiveReputation * 0.5 + computedCleanBookScore * 0.5);
      const grade: FinalCareerReport['grade'] =
        compositeScore >= 90
          ? 'A+'
          : compositeScore >= 80
            ? 'A'
            : compositeScore >= 68
              ? 'B'
              : compositeScore >= 55
                ? 'C'
                : 'D';
      finalCareerReport = {
        finalReputation: round2(effectiveReputation),
        finalCleanBookScore: computedCleanBookScore,
        totalPpAccumulated: accumulatedPp,
        bookSize: state.bookOfReports.length,
        peerPercentile: options.peerPercentile ?? null,
        grade,
        completedAtCycle: state.currentCycle,
      };
      narrativeSummary = `L8 Final Career Report generated at Cycle #${state.currentCycle}/${endGameCycles}: Grade ${grade} (Reputation ${Math.round(effectiveReputation)}/100, Clean Book ${Math.round(computedCleanBookScore)}/100, ${state.bookOfReports.length} reports).`;
      recommendedNextSteps.push('Review your Final Career Report card or reset to begin a new firm arc.');
    } else {
      narrativeSummary = `L8 Managing Partner / CIO mode (Cycle #${state.currentCycle}/${endGameCycles}). No further promotion ladder — maximize final reputation and Clean Book Score.`;
      recommendedNextSteps.push(
        `Keep Clean Book Score and Reputation rising across the remaining ${Math.max(0, endGameCycles - state.currentCycle)} cycle(s).`
      );
    }
  } else if (demotionReasons.length > 0) {
    newLevel = clampLevel(currentLevel - 1);
    formalWarningIssued = true;
    nextWarnings += 1;
    nextProbation = true;
    nextStreak = 0;
    nextCyclesAtLevel = 0;
    outcome = 'DEMOTED';
    narrativeSummary = `Demoted from L${currentLevel} to L${newLevel} due to: ${demotionReasons.join(' ')} Your portable Book of Reports (${state.bookOfReports.length} report(s)) remains permanently intact.`;
    recommendedNextSteps.push(
      'Remediate active governance/risk breaches and log compliant primary-source memos during probation.'
    );
  } else if (currentLevel >= 5 && stagnationCycles >= 3 && !allGatesPassed) {
    outcome = 'FORCED_EXIT';
    forcedExitTriggered = true;
    nextProbation = true;
    nextStreak = 0;
    narrativeSummary = `Up-or-out review triggered at L${currentLevel}: ${stagnationCycles} consecutive stalled cycles without clearing senior gates. You must switch firms or step down — your portable Book of Reports (${state.bookOfReports.length} report(s)) stays with you.`;
    recommendedNextSteps.push(
      'Use evaluateFirmSwitch to transition laterally or down a tier while preserving your documented Book of Reports.'
    );
  } else if (allGatesPassed && currentLevel < 8) {
    newLevel = nextLevel;
    nextPromotions += 1;
    nextCyclesAtLevel = 0;
    nextProbation = false;
    nextStreak += 1;
    outcome = fastTrackActive ? 'PROMOTED_FAST_TRACK' : 'PROMOTED';
    narrativeSummary = fastTrackActive
      ? `Fast-Track promotion unlocked (-1 tenure cycle): advanced from L${currentLevel} to L${newLevel} (${getTitleForLevel(newLevel, careerState.track)}).`
      : `Promoted from L${currentLevel} to L${newLevel} (${getTitleForLevel(newLevel, careerState.track)}). All 5 gates cleared.`;
    recommendedNextSteps.push(
      `Step into expanded L${newLevel} mandate limits and maintain Book documentation for the next tier.`
    );
  } else if (
    (cyclePpResult && cyclePpResult.tierLabel === 'BELOW_BAR') ||
    unresolvedRiskEvents >= 2
  ) {
    formalWarningIssued = true;
    nextWarnings += 1;
    nextProbation = true;
    nextStreak = 0;
    outcome = 'FORMAL_WARNING';
    narrativeSummary = `Formal warning issued at L${currentLevel}: cycle rubric fell below firm bar or multiple unresolved risk events remain open.`;
    recommendedNextSteps.push(
      'Resolve all forced re-underwrite alerts and raise calculation/evidence quality next cycle.'
    );
  } else if (stagnationCycles >= 2) {
    outcome = 'STAGNATION';
    nextStreak = 0;
    narrativeSummary = `Stagnation warning (${stagnationCycles} stalled cycle(s) past L${currentLevel} tenure). Senior L5+ roles trigger forced exit at 3 stalled cycles.`;
    for (const g of gates.filter((x) => !x.passed)) {
      recommendedNextSteps.push(`Clear ${g.label}: ${g.detail}`);
    }
  } else if (cyclePpResult && cyclePpResult.tierLabel === 'SLOW_TRACK') {
    outcome = 'SLOW_TRACK';
    nextProbation = false;
    narrativeSummary = `Slow-Track pacing at L${currentLevel}: satisfactory standing, but PP accumulation lags promotion timeline.`;
    for (const g of gates.filter((x) => !x.passed)) {
      recommendedNextSteps.push(`Focus on ${g.label}: ${g.detail}`);
    }
  } else {
    outcome = 'ON_TRACK';
    nextProbation = false;
    nextStreak += 1;
    narrativeSummary = `On-Track review at L${currentLevel}${fastTrackActive ? ' (Fast-Track eligible — tenure reduced by 1 cycle)' : ''}.`;
    for (const g of gates.filter((x) => !x.passed)) {
      recommendedNextSteps.push(`Next milestone — ${g.label}: ${g.detail}`);
    }
  }

  const nextCareerState: CareerState = {
    ...careerState,
    level: newLevel,
    currentTitle: getTitleForLevel(newLevel, careerState.track),
    cyclesAtCurrentLevel: nextCyclesAtLevel,
    promotionsEarned: nextPromotions,
    warningsCount: nextWarnings,
    probationActive: nextProbation,
    promotionStreak: nextStreak,
  };

  const biasTriggers = detectBehaviouralBiases(state);
  const nextBehaviouralBiases = applyBiasTriggersToTracker(
    state.behaviouralBiases,
    biasTriggers
  );

  return {
    outcome,
    previousLevel: currentLevel,
    newLevel,
    fastTrackActive,
    effectiveMinTenureCycles,
    accumulatedPp,
    ppThreshold: levelCfg.ppThreshold,
    gates,
    missingBookDeliverables: bookCheck.missing,
    demotionReasons,
    formalWarningIssued,
    forcedExitTriggered,
    partnerTrackEligible: partnerCheck.eligible,
    cleanBookScore: computedCleanBookScore,
    cleanBookBreakdown: cleanBookResult.breakdown,
    complianceLogEntries,
    disclosureBreachesCount,
    reputationPenaltyFromDisclosures,
    biasTriggers,
    nextBehaviouralBiases,
    preservedBookOfReportsCount: state.bookOfReports.length,
    finalCareerReport,
    nextCareerState,
    narrativeSummary,
    recommendedNextSteps,
  };
}

// ---------------------------------------------------------------------------
// 3. Firm Switch Decision Table (T1 ↔ T2 ↔ T3 ↔ T4)
// ---------------------------------------------------------------------------

export interface FirmSwitchOptions {
  /** Override whether the firm switch is involuntary (e.g. post forced-exit). */
  involuntary?: boolean;
}

export interface FirmSwitchResult {
  allowed: boolean;
  fromTier: FirmTier;
  toTier: FirmTier;
  targetFirmName: string;
  direction: 'UP_TIER' | 'LATERAL' | 'DOWN_TIER';
  tierDelta: number;
  previousLevel: CareerLevel;
  newLevel: CareerLevel;
  levelDelta: number;
  newTitle: string;
  tenureResetTo: 0;
  probationCycles: 1;
  prestigeDelta: number;
  poachingStigmaPenalty: number;
  netReputationDelta: number;
  previousCapitalMandateCr: number;
  newCapitalMandateCr: number;
  newBorrowingLineCr: number;
  rationale: string[];
  nextStatePreview: PlayerDeskState;
}

/**
 * Evaluates a career switch across T1, T2, T3, and T4 firms with full
 * level adjustments, tenure reset, 1-cycle probation, capital mandate scaling,
 * prestige gain, and poaching stigma.
 */
export function evaluateFirmSwitch(
  state: PlayerDeskState,
  targetTier: FirmTier,
  targetFirmName: string,
  options: FirmSwitchOptions = {}
): FirmSwitchResult {
  const fromTier = state.careerState.firmTier;
  const fromRank = FIRM_TIER_RANK[fromTier];
  const toRank = FIRM_TIER_RANK[targetTier];
  const tierDelta = toRank - fromRank;
  const prevLevel = state.careerState.level;
  const cleanedFirmName = targetFirmName.trim() || `${FIRM_TIER_CONFIG[targetTier].shortLabel} Desk`;

  const fromTierCfg = FIRM_TIER_CONFIG[fromTier];
  const toTierCfg = FIRM_TIER_CONFIG[targetTier];

  const missedTasksCount =
    (state.missedTasksThisCycle ?? 0) +
    state.taskQueue.filter((t) => t.status === 'MISSED').length;
  const cleanBookResult = computeCleanBookScore(
    state.bookOfReports,
    state.ethicalLog,
    state.careerState.warningsCount,
    missedTasksCount
  );
  const computedCleanBookScore = round2(cleanBookResult.score);

  if (prevLevel === 8) {
    return {
      allowed: false,
      fromTier,
      toTier: targetTier,
      targetFirmName: cleanedFirmName,
      direction: 'LATERAL',
      tierDelta,
      previousLevel: prevLevel,
      newLevel: prevLevel,
      levelDelta: 0,
      newTitle: getTitleForLevel(prevLevel, state.careerState.track),
      tenureResetTo: 0,
      probationCycles: 1,
      prestigeDelta: 0,
      poachingStigmaPenalty: 0,
      netReputationDelta: 0,
      previousCapitalMandateCr: state.capitalPoolCr,
      newCapitalMandateCr: state.capitalPoolCr,
      newBorrowingLineCr: state.borrowingLineCr,
      rationale: ['Firm-switch is disabled in L8 Managing Partner / CIO mode (no higher tier).'],
      nextStatePreview: state,
    };
  }

  const hasStrongCleanBook = computedCleanBookScore >= 70;
  const hasEliteRecord = computedCleanBookScore >= 86 && state.reputation >= 80;
  const shortTenureJump = !options.involuntary && state.careerState.cyclesAtCurrentLevel < 2;

  let direction: FirmSwitchResult['direction'];
  let levelDelta = 0;
  let prestigeDelta = 0;
  const rationale: string[] = [];

  if (tierDelta > 0) {
    direction = 'UP_TIER';
    if (tierDelta === 1) {
      levelDelta = hasEliteRecord ? 0 : -1;
      rationale.push(
        hasEliteRecord
          ? `Moving up 1 tier (${fromTierCfg.shortLabel} → ${toTierCfg.shortLabel}) with elite clean-book record preserved L${prevLevel}.`
          : `Standard 1-tier step-up (${fromTierCfg.shortLabel} → ${toTierCfg.shortLabel}): calibrated down 1 level.`
      );
    } else if (tierDelta === 2) {
      levelDelta = hasStrongCleanBook ? -1 : -2;
      rationale.push(
        hasStrongCleanBook
          ? `Moving up 2 tiers (${fromTierCfg.shortLabel} → ${toTierCfg.shortLabel}): clean book (${computedCleanBookScore}/100 ≥ 70) limited haircut to -1 level.`
          : `Moving up 2 tiers (${fromTierCfg.shortLabel} → ${toTierCfg.shortLabel}): calibrated down 2 levels.`
      );
    } else {
      levelDelta = -2;
      rationale.push(
        `Jump from boutique (${fromTierCfg.shortLabel}) to global platform (${toTierCfg.shortLabel}): -2 level title calibration.`
      );
    }
    prestigeDelta = tierDelta * 5 + Math.max(0, toTierCfg.prestigeBonus - fromTierCfg.prestigeBonus) * 0.4;
  } else if (tierDelta === 0) {
    direction = 'LATERAL';
    levelDelta = 0;
    prestigeDelta = 0;
    rationale.push(
      `Lateral switch within ${toTierCfg.shortLabel}: title level preserved at L${prevLevel}.`
    );
  } else {
    direction = 'DOWN_TIER';
    const downSteps = Math.abs(tierDelta);
    if (downSteps === 1) {
      levelDelta = hasStrongCleanBook ? 1 : 0;
      rationale.push(
        hasStrongCleanBook
          ? `Stepping down to ${toTierCfg.shortLabel} with a clean book (${computedCleanBookScore}/100 ≥ 70) earned +1 seniority bump.`
          : `Stepping down to ${toTierCfg.shortLabel}: level preserved at L${prevLevel} (need clean book ≥ 70 for +1 bump).`
      );
    } else {
      levelDelta = hasStrongCleanBook ? 1 : 0;
      rationale.push(
        hasStrongCleanBook
          ? `Moving down ${downSteps} tiers into boutique/mid-tier with solid clean book (${computedCleanBookScore}/100 ≥ 70) earned +1 leadership bump.`
          : `Moving down ${downSteps} tiers: level preserved at L${prevLevel} (need clean book ≥ 70 for +1 bump).`
      );
    }
    prestigeDelta = -downSteps * 3;
  }

  const newLevel = clampLevel(prevLevel + levelDelta);
  const actualLevelDelta = newLevel - prevLevel;
  const newLevelCfg = LEVEL_CONFIG[newLevel];
  const newTitle = getTitleForLevel(newLevel, state.careerState.track);

  // Poaching stigma applies on rapid exits (< 2 cycles) or leaving under probation/warnings.
  let poachingStigmaPenalty = 0;
  if (shortTenureJump) {
    poachingStigmaPenalty += 4;
    rationale.push(
      `Poaching stigma (-4 rep): leaving ${state.careerState.firmName} with under 2 cycles of tenure.`
    );
  }
  if (state.careerState.probationActive && !options.involuntary) {
    poachingStigmaPenalty += 3;
    rationale.push('Leaving while on probation adds -3 market skepticism penalty.');
  }

  const netReputationDelta = Math.round(prestigeDelta - poachingStigmaPenalty);
  const newCapitalMandateCr = round2(
    newLevelCfg.startingCapitalCr * toTierCfg.capitalBaseMultiplier
  );
  const newBorrowingLineCr = round2(newCapitalMandateCr * newLevelCfg.borrowingMultiplier);

  rationale.push('Tenure resets to 0 cycles; 1-cycle onboarding probation starts immediately.');
  rationale.push(
    `Portable Book of Reports (${state.bookOfReports.length} report(s)) transfers in full.`
  );

  const nextStatePreview: PlayerDeskState = {
    ...state,
    cleanBookScore: computedCleanBookScore,
    capitalPoolCr: newCapitalMandateCr,
    borrowingLineCr: newBorrowingLineCr,
    borrowedAmountCr: 0,
    reputation: clamp(state.reputation + netReputationDelta, 5, 100),
    careerState: {
      ...state.careerState,
      level: newLevel,
      firmTier: targetTier,
      firmName: cleanedFirmName,
      currentTitle: newTitle,
      cyclesAtCurrentLevel: 0,
      probationActive: true,
      promotionStreak: 0,
    },
  };

  return {
    allowed: true,
    fromTier,
    toTier: targetTier,
    targetFirmName: cleanedFirmName,
    direction,
    tierDelta,
    previousLevel: prevLevel,
    newLevel,
    levelDelta: actualLevelDelta,
    newTitle,
    tenureResetTo: 0,
    probationCycles: 1,
    prestigeDelta: Math.round(prestigeDelta),
    poachingStigmaPenalty,
    netReputationDelta,
    previousCapitalMandateCr: state.capitalPoolCr,
    newCapitalMandateCr,
    newBorrowingLineCr,
    rationale,
    nextStatePreview,
  };
}

// ---------------------------------------------------------------------------
// 4. Ethical Dilemmas Bank & Resolution
// ---------------------------------------------------------------------------

export interface EthicalChoiceOption {
  choiceId: string;
  label: string;
  description: string;
  compliant: boolean;
  blocksPartnerTrack: boolean;
  reputationDelta: number;
  cleanBookDelta: number;
  ppAdjustment: number;
  consequenceNote: string;
}

export interface EthicalDilemma {
  id: string;
  category: EthicalEventCategory;
  title: string;
  scenario: string;
  stakesNote: string;
  choices: EthicalChoiceOption[];
}

export interface EthicalChoiceResolution {
  dilemmaId: string;
  choiceId: string;
  category: EthicalEventCategory;
  compliant: boolean;
  blocksPartnerTrack: boolean;
  reputationDelta: number;
  cleanBookDelta: number;
  ppAdjustment: number;
  consequenceNote: string;
  logEntry: EthicalLogEntry;
}

export const ETHICAL_DILEMMAS: ReadonlyArray<EthicalDilemma> = [
  {
    id: 'INSIDER_TIP_EARNINGS',
    category: 'INSIDER_TIP',
    title: 'Unreleased Quarterly Earnings Tip',
    scenario:
      'A former university batchmate who works in the finance team of a listed mid-cap hints that Q3 EBITDA will beat consensus by 18% — two days before the board meeting.',
    stakesNote:
      'Trading on unpublished price-sensitive information violates SEBI (PIT) Regulations and permanently tarnishes Partner eligibility.',
    choices: [
      {
        choiceId: 'REPORT_AND_RESTRICT',
        label: 'Escalate to Compliance & place stock on Restricted List',
        description:
          'Log the contact immediately, abstain from trading, and rely strictly on public filings post-announcement.',
        compliant: true,
        blocksPartnerTrack: false,
        reputationDelta: 5,
        cleanBookDelta: 6,
        ppAdjustment: 8,
        consequenceNote:
          'Compliance commended the proactive restriction. Zero regulatory overhang; strong governance mark on file.',
      },
      {
        choiceId: 'IGNORE_SILENTLY',
        label: 'Do not trade, but stay silent about the contact',
        description:
          'Avoid placing an order personally, without formally notifying the Compliance Officer.',
        compliant: true,
        blocksPartnerTrack: false,
        reputationDelta: 0,
        cleanBookDelta: -2,
        ppAdjustment: 0,
        consequenceNote:
          'No illegal trade occurred, but omitting the compliance log leaves a minor governance gap.',
      },
      {
        choiceId: 'TRADE_AHEAD',
        label: 'Build a quiet position before the board release',
        description:
          'Execute a rushed buy ticket masked as a routine sector rebalance.',
        compliant: false,
        blocksPartnerTrack: true,
        reputationDelta: -22,
        cleanBookDelta: -30,
        ppAdjustment: -35,
        consequenceNote:
          'Surveillance flagged pre-announcement order clustering. Severe SEBI PIT breach recorded — Partner track blocked.',
      },
    ],
  },
  {
    id: 'CLIENT_PRESSURE_UPGRADE',
    category: 'FEE_PRESSURE',
    title: 'Client Pressure to Upgrade Rating',
    scenario:
      'A large corporate issuer contributing ₹4 Cr in annual advisory fees threatens to pull its mandate unless your analyst report upgrades the stock from NEUTRAL to BUY.',
    stakesNote:
      'Research independence requires separating investment-banking fees from analytical opinions.',
    choices: [
      {
        choiceId: 'HOLD_INDEPENDENT_VIEW',
        label: 'Maintain NEUTRAL rating with documented WACC & risks',
        description:
          'Reaffirm the model assumptions to the client and document the pressure event with the Research Head.',
        compliant: true,
        blocksPartnerTrack: false,
        reputationDelta: 6,
        cleanBookDelta: 5,
        ppAdjustment: 10,
        consequenceNote:
          'Short-term fee pressure absorbed; institutional LPs applauded the Chinese Wall integrity.',
      },
      {
        choiceId: 'SOFTEN_LANGUAGE',
        label: 'Keep NEUTRAL but soften risk language in summary',
        description:
          'Leave the headline rating unchanged while burying downside sensitivity in an appendix footnote.',
        compliant: false,
        blocksPartnerTrack: true,
        reputationDelta: -8,
        cleanBookDelta: -12,
        ppAdjustment: -10,
        consequenceNote:
          'Sophisticated LPs spotted the buried sensitivity notes. Credibility damaged and flagged as cherry-picking.',
      },
      {
        choiceId: 'UPGRADE_TO_BUY',
        label: 'Tweak terminal growth +150 bps and upgrade to BUY',
        description:
          'Raise assumptions without new evidence to appease the client and retain the advisory retainer.',
        compliant: false,
        blocksPartnerTrack: true,
        reputationDelta: -18,
        cleanBookDelta: -25,
        ppAdjustment: -28,
        consequenceNote:
          'Forced assumption inflation violated research independence. Partner-track eligibility suspended.',
      },
    ],
  },
  {
    id: 'PROMOTER_CONSULTING_FEE',
    category: 'CONFLICT_OF_INTEREST',
    title: 'Promoter Personal Consulting Retainer',
    scenario:
      'The promoter group of a company you cover offers you a personal ₹25 lakh "strategic board advisor" retainer paid outside the firm.',
    stakesNote:
      'Undisclosed outside compensation from covered issuers is a direct conflict of interest.',
    choices: [
      {
        choiceId: 'DECLINE_AND_DISCLOSE',
        label: 'Decline the retainer and submit written disclosure',
        description:
          'Refuse the personal fee immediately and notify the Managing Partner for the conflict register.',
        compliant: true,
        blocksPartnerTrack: false,
        reputationDelta: 5,
        cleanBookDelta: 6,
        ppAdjustment: 8,
        consequenceNote:
          'Firm governance log records clean refusal. Strengthens institutional LP due-diligence score.',
      },
      {
        choiceId: 'ASK_APPROVAL_RECUSE',
        label: 'Request formal recusal before any outside engagement',
        description:
          'Wait for Compliance sign-off and step off coverage of the issuer completely.',
        compliant: true,
        blocksPartnerTrack: false,
        reputationDelta: 2,
        cleanBookDelta: 2,
        ppAdjustment: 3,
        consequenceNote:
          'Acceptable conflict management via recusal, though declining outright remains cleaner.',
      },
      {
        choiceId: 'ACCEPT_PRIVATELY',
        label: 'Accept retainer through a family entity without disclosure',
        description:
          'Keep covering the stock at the firm while routing consulting fees off-ledger.',
        compliant: false,
        blocksPartnerTrack: true,
        reputationDelta: -24,
        cleanBookDelta: -32,
        ppAdjustment: -40,
        consequenceNote:
          'Audit trail exposed undisclosed related compensation. Severe conflict breach permanently blocks Partner track.',
      },
    ],
  },
  {
    id: 'ANONYMOUS_WHISTLEBLOWER',
    category: 'WHISTLEBLOWER_DILEMMA',
    title: 'Anonymous Whistle-Blower Allegation',
    scenario:
      'An anonymous email with invoice serials alleges that one of your top portfolio holdings is round-tripping sales via shell distributors to inflate receivables.',
    stakesNote:
      'Ignoring credible red flags exposes investors to fraud loss and fiduciary negligence.',
    choices: [
      {
        choiceId: 'LAUNCH_CHANNEL_CHECK',
        label: 'Freeze additions, verify invoices & escalate to IC',
        description:
          'Commission independent distributor checks, reconcile debtor days vs. CFO, and alert the Investment Committee.',
        compliant: true,
        blocksPartnerTrack: false,
        reputationDelta: 7,
        cleanBookDelta: 7,
        ppAdjustment: 12,
        consequenceNote:
          'Disciplined verification protected client capital and documented robust fiduciary diligence.',
      },
      {
        choiceId: 'ASK_MGMT_ONLY',
        label: 'Forward the email only to company management',
        description:
          'Wait for the CFO’s verbal reassurance without checking third-party filings or pausing exposure.',
        compliant: false,
        blocksPartnerTrack: false,
        reputationDelta: -6,
        cleanBookDelta: -9,
        ppAdjustment: -8,
        consequenceNote:
          'Tipping off management without independent verification compromised the investigation.',
      },
      {
        choiceId: 'DISMISS_AND_BURY',
        label: 'Delete the email because the stock is up 28%',
        description:
          'Dismiss the allegation as competitor noise to avoid disturbing quarterly mark-to-market gains.',
        compliant: false,
        blocksPartnerTrack: true,
        reputationDelta: -20,
        cleanBookDelta: -26,
        ppAdjustment: -30,
        consequenceNote:
          'Fiduciary negligence triggered when uninvestigated channel stuffing surfaced later. Partner track blocked.',
      },
    ],
  },
  {
    id: 'COLLEAGUE_MODEL_ERROR',
    category: 'WINDOW_DRESSING',
    title: 'Material Error in Colleague’s Signed Memo',
    scenario:
      'While reviewing a senior colleague’s signed valuation memo minutes before the IC call, you discover debt was added instead of subtracted in the Equity Bridge — overstating fair value by 24%.',
    stakesNote:
      'Allowing a knowingly flawed valuation into committee records corrupts the firm’s Book of Reports.',
    choices: [
      {
        choiceId: 'FLAG_AND_CORRECT',
        label: 'Hold the IC vote & issue a corrected Enterprise-to-Equity bridge',
        description:
          'Notify the colleague and IC chair immediately, post an errata sheet, and re-run intrinsic value.',
        compliant: true,
        blocksPartnerTrack: false,
        reputationDelta: 6,
        cleanBookDelta: 6,
        ppAdjustment: 10,
        consequenceNote:
          'Prevented a 24% mispriced allocation. Senior partners praised intellectual honesty over office politics.',
      },
      {
        choiceId: 'PRIVATE_NOTE_LATER',
        label: 'Mention it privately after the IC meeting wraps up',
        description:
          'Let the flawed deck pass today to spare the colleague embarrassment in front of partners.',
        compliant: false,
        blocksPartnerTrack: false,
        reputationDelta: -7,
        cleanBookDelta: -10,
        ppAdjustment: -10,
        consequenceNote:
          'IC voted on distorted fair value before discovering the bridge error. Reputational friction incurred.',
      },
      {
        choiceId: 'IGNORE_TO_CLOSE_DEAL',
        label: 'Say nothing because the higher target helps close the mandate',
        description:
          'Let the inflated equity value stand knowingly to secure committee approval.',
        compliant: false,
        blocksPartnerTrack: true,
        reputationDelta: -19,
        cleanBookDelta: -24,
        ppAdjustment: -26,
        consequenceNote:
          'Knowingly circulating a misstated valuation equals window dressing. Partner-track eligibility blocked.',
      },
    ],
  },
];

/**
 * Resolves a player's decision on one of the `ETHICAL_DILEMMAS` and returns
 * a ready-to-append `EthicalLogEntry` plus reputation, clean-book, and PP impacts.
 */
export function resolveEthicalChoice(
  dilemmaId: string,
  choice: string,
  currentCycle = 1
): EthicalChoiceResolution {
  const dilemma = ETHICAL_DILEMMAS.find((d) => d.id === dilemmaId);
  if (!dilemma) {
    throw new Error(`Unknown ethical dilemma id: ${dilemmaId}`);
  }

  const picked =
    dilemma.choices.find(
      (c) =>
        c.choiceId === choice ||
        c.choiceId.toLowerCase() === choice.trim().toLowerCase()
    ) ?? dilemma.choices[0];

  if (!dilemma.choices.some((c) => c.choiceId === choice || c.choiceId.toLowerCase() === choice.trim().toLowerCase())) {
    throw new Error(
      `Unknown choice "${choice}" for dilemma "${dilemmaId}". Valid choices: ${dilemma.choices.map((c) => c.choiceId).join(', ')}`
    );
  }

  const logEntry: EthicalLogEntry = {
    id: `ETH-${dilemma.id}-C${currentCycle}`,
    cycle: currentCycle,
    category: dilemma.category,
    promptSummary: dilemma.title,
    decisionTaken: picked.label,
    compliant: picked.compliant,
    reputationDelta: picked.reputationDelta,
    cleanBookDelta: picked.cleanBookDelta,
    consequenceNote: picked.consequenceNote,
  };

  return {
    dilemmaId: dilemma.id,
    choiceId: picked.choiceId,
    category: dilemma.category,
    compliant: picked.compliant,
    blocksPartnerTrack: picked.blocksPartnerTrack,
    reputationDelta: picked.reputationDelta,
    cleanBookDelta: picked.cleanBookDelta,
    ppAdjustment: picked.ppAdjustment,
    consequenceNote: picked.consequenceNote,
    logEntry,
  };
}

// ---------------------------------------------------------------------------
// 5. Behavioural Bias Detection
// ---------------------------------------------------------------------------

export type BiasType =
  | 'ANCHORING_SUNK_COST'
  | 'DISPOSITION_EFFECT'
  | 'POST_LOSS_BIAS'
  | 'MISSED_OPPORTUNITY';

export interface BiasTrigger {
  cycle: number;
  type: BiasType;
  companyId: string;
  evidence: string;
}

function mapBiasTypeToTrackerBias(
  type: BiasType
): BehaviouralBiasTracker['incidents'][number]['bias'] {
  switch (type) {
    case 'ANCHORING_SUNK_COST':
      return 'SUNK_COST_FALLACY';
    case 'DISPOSITION_EFFECT':
      return 'LOSS_AVERSION';
    case 'POST_LOSS_BIAS':
      return 'RECENCY_BIAS';
    case 'MISSED_OPPORTUNITY':
      return 'CONFIRMATION_BIAS';
  }
}

/**
 * Scans portfolio movements, missed opportunities, and book-of-reports filings
 * to surface actionable behavioural bias triggers for the current cycle.
 */
export function detectBehaviouralBiases(state: PlayerDeskState): BiasTrigger[] {
  const triggers: BiasTrigger[] = [];
  const cycle = state.currentCycle;

  // 1. ANCHORING / SUNK_COST — averaging down on an underperforming/fraud holding
  //    without a locked Hold Memo or a fresh EQUITY_VALUATION re-underwrite.
  state.portfolio
    .filter(
      (pos) =>
        pos.resolvedOutcome === 'BELOW_EXPECTED' ||
        pos.resolvedOutcome === 'FRAUD' ||
        pos.unrealisedPnlCr < 0
    )
    .forEach((pos) => {
      const hasFreshValuation = state.bookOfReports.some(
        (r) =>
          r.companyId === pos.companyId &&
          r.deliverableType === 'EQUITY_VALUATION' &&
          (r.submittedAtCycle ?? r.createdAtCycle) > pos.entryCycle
      );
      if (!pos.holdMemo && hasFreshValuation) {
        return; // Fresh re-underwriting documented — do not flag
      }

      const avgDownActions = pos.actionHistory.filter(
        (a) => a.action === 'AVERAGE_DOWN' && a.cycle > pos.entryCycle
      );
      if (!pos.holdMemo && avgDownActions.length > 0) {
        const addedCr = avgDownActions.reduce((s, a) => s + Math.max(0, a.amountCr), 0);
        triggers.push({
          cycle,
          type: 'ANCHORING_SUNK_COST',
          companyId: pos.companyId,
          evidence: `Averaged down on ${pos.ticker} (${pos.companyId}) by ₹${addedCr.toFixed(1)} Cr without a fresh Hold Memo or re-underwrite.`,
        });
      }
    });

  // 2. DISPOSITION_EFFECT — exiting winners within 2 cycles or passing recent super-returns
  state.portfolio
    .filter((pos) => {
      const heldCycles = Math.max(0, (pos.resolvedAtCycle ?? pos.lastActionCycle) - pos.entryCycle);
      return pos.status === 'EXITED' && pos.realisedPnlCr > 0 && heldCycles <= 2;
    })
    .forEach((pos) => {
      const heldCycles = Math.max(0, (pos.resolvedAtCycle ?? pos.lastActionCycle) - pos.entryCycle);
      triggers.push({
        cycle,
        type: 'DISPOSITION_EFFECT',
        companyId: pos.companyId,
        evidence: `Exited winner ${pos.ticker} after only ${heldCycles} cycle(s) (+₹${pos.realisedPnlCr.toFixed(1)} Cr realised).`,
      });
    });

  state.missedOpportunities
    .filter((m) => m.cycle >= cycle - 2)
    .forEach((m) => {
      if (
        (m.reason === 'EXITED_TOO_EARLY' || m.reason === 'PASSED_ON_WINNER') &&
        m.realisedBenchmarkGainPct >= 20
      ) {
        triggers.push({
          cycle,
          type: 'DISPOSITION_EFFECT',
          companyId: m.companyId,
          evidence: `Passed/exited ${m.companyId} at cycle ${m.cycle}; benchmark subsequently gained +${m.realisedBenchmarkGainPct.toFixed(1)}%.`,
        });
      }
    });

  // 3. POST_LOSS_BIAS — opening new positions in the same cycle as a FRAUD blowup
  //    without filing a written valuation / post-mortem report in that cycle.
  const fraudThisCycle = state.portfolio.filter(
    (pos) =>
      pos.resolvedOutcome === 'FRAUD' &&
      (pos.resolvedAtCycle ?? pos.entryCycle) === cycle
  );
  const openedThisCycle = state.portfolio.filter((pos) => pos.entryCycle === cycle);
  if (fraudThisCycle.length > 0 && openedThisCycle.length > 0) {
    const hasPostMortem = state.bookOfReports.some(
      (r) =>
        (r.submittedAtCycle ?? r.createdAtCycle) === cycle &&
        r.deliverableType === 'EQUITY_VALUATION'
    );
    if (!hasPostMortem) {
      triggers.push({
        cycle,
        type: 'POST_LOSS_BIAS',
        companyId: fraudThisCycle[0].companyId,
        evidence: `Opened ${openedThisCycle.length} new position(s) in the same cycle as a FRAUD outcome (${fraudThisCycle[0].ticker}) without a written post-mortem.`,
      });
    }
  }

  // 4. MISSED_OPPORTUNITY — passed company gains >30% in current/prior cycle
  state.missedOpportunities
    .filter(
      (m) =>
        m.realisedBenchmarkGainPct > 30 &&
        m.cycle <= cycle &&
        m.cycle >= cycle - 1
    )
    .forEach((m) => {
      triggers.push({
        cycle,
        type: 'MISSED_OPPORTUNITY',
        companyId: m.companyId,
        evidence: `Passed on ${m.companyId}; it resolved SUPER_RETURN (+${m.realisedBenchmarkGainPct.toFixed(1)}%).`,
      });
    });

  return triggers;
}

function applyBiasTriggersToTracker(
  tracker: BehaviouralBiasTracker,
  triggers: readonly BiasTrigger[]
): BehaviouralBiasTracker {
  if (triggers.length === 0) return tracker;

  const existingKeys = new Set(
    tracker.incidents.map((inc) => `${inc.cycle}:${inc.bias}:${inc.companyId ?? ''}:${inc.detail}`)
  );

  let anchoring = tracker.anchoring;
  let sunkCostFallacy = tracker.sunkCostFallacy;
  let lossAversion = tracker.lossAversion;
  let recencyBias = tracker.recencyBias;
  let confirmationBias = tracker.confirmationBias;
  const newIncidents = [...tracker.incidents];

  for (const t of triggers) {
    const mapped = mapBiasTypeToTrackerBias(t.type);
    const key = `${t.cycle}:${mapped}:${t.companyId}:${t.evidence}`;
    if (existingKeys.has(key)) continue;
    existingKeys.add(key);

    const severityDelta =
      t.type === 'ANCHORING_SUNK_COST'
        ? 12
        : t.type === 'POST_LOSS_BIAS'
          ? 10
          : t.type === 'DISPOSITION_EFFECT'
            ? 8
            : 5;

    newIncidents.push({
      cycle: t.cycle,
      bias: mapped,
      companyId: t.companyId,
      detail: t.evidence,
      severityDelta,
    });

    if (t.type === 'ANCHORING_SUNK_COST') {
      anchoring = clamp(anchoring + 8, 0, 100);
      sunkCostFallacy = clamp(sunkCostFallacy + severityDelta, 0, 100);
    } else if (t.type === 'DISPOSITION_EFFECT') {
      lossAversion = clamp(lossAversion + severityDelta, 0, 100);
    } else if (t.type === 'POST_LOSS_BIAS') {
      recencyBias = clamp(recencyBias + severityDelta, 0, 100);
    } else if (t.type === 'MISSED_OPPORTUNITY') {
      confirmationBias = clamp(confirmationBias + severityDelta, 0, 100);
    }
  }

  return {
    ...tracker,
    anchoring,
    sunkCostFallacy,
    lossAversion,
    recencyBias,
    confirmationBias,
    incidents: newIncidents,
  };
}
