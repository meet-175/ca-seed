/**
 * Full 12-Step Ordered Cycle Pipeline & Post-Mortem Report Engine
 * for the CA Final AFM Advisory Desk Simulator (`fmFinal`).
 *
 * Execution Order:
 *   1. Accrue base salary, bonus (if year-end), and deferred vesting
 *   2. Advance firm economics (retainer, costs, capital adequacy check)
 *   3. Resolve all due active mandates (friction events, adversarial challenges, senior review)
 *   4. Process regulatory events (delayed compliance/ethical discovery)
 *   5. Process failure modes (client loss, key person, market crash, burnout)
 *   6. Update team dynamics (culture, review outcomes)
 *   7. Process pending client mandates (repeat business, referrals)
 *   8. Generate new mandate pipeline for next cycle
 *   9. Run promotion / demotion / warning check
 *  10. Surface firm-switch offers (if eligible)
 *  11. Advance cycle number & reset action slots to 6
 *  12. Return structured Post-Mortem Report
 *
 * Canonical Time Model: 1 cycle = 1 quarter (4 cycles/year).
 * Decoupling Note: Purely within `fmFinal`; zero edits to or imports from CA Inter FM files.
 */

import {
  CYCLES_PER_YEAR,
  DEADLINE_WARNING_CYCLES,
  type AdvisoryDeskState,
  type AdvisoryFirmTier,
  type AdvisoryPortfolioMandate,
  type FailureEvent,
  type FirmEconomicsCycle,
  type Mandate,
  type MandateOutcomeState,
  type RegulatoryConstraintEvent,
} from '../../../types/fmFinal/core';
import { generateMandatePipeline, getMandateById } from '../../../data/fmFinal/mandateRegistry';
import {
  accrueBonus,
  accrueSalary,
  createEmptyCompensationLedger,
  type CompensationLedger,
} from './compensationEngine';
import {
  computeCycleFirmPnl,
  evaluateFirmCapitalHealth,
  updateClientRelationshipsForCycle,
  checkClientCallbacks,
} from './firmAndClientEngine';
import {
  generateAdversarialChallenge,
  resolveMandateOutcome,
  seniorPartnerReview,
} from './mandateOutcomeEngine';
import {
  autoResolveExpiredFrictionEvents,
  rollDealFrictionEvents,
} from './dealFrictionEngine';
import {
  aggregateEthicsScore,
  processDelayedEthicalDiscoveries,
  type EthicalLogEntry,
} from './ethicsEngine';
import {
  applyFailureEvent,
  checkFailureTriggers,
  type MandateOutcomeSignal,
} from './failureModeEngine';
import { trackTeamPerformance, updateFirmCulture } from './teamDynamicsEngine';
import {
  evaluateAdvisoryCycleReview,
  evaluateFirmSwitch,
  type FirmSwitchEvaluation,
} from './advisoryCareerEngine';
import { ADVISORY_FIRM_TIER_LABELS } from '../../../types/fmFinal/core';

// ---------------------------------------------------------------------------
// 1. Post-Mortem Report Contracts
// ---------------------------------------------------------------------------

export interface PostMortemCompletedMandateRow {
  mandateId: string;
  outcome: MandateOutcomeState;
  processQuality: number;
  recommendationQuality: number;
  clientSatisfaction: number;
  fee: number;
}

export interface PostMortemRegulatoryRow {
  type: RegulatoryConstraintEvent['type'];
  severity: RegulatoryConstraintEvent['severity'];
  resolution: RegulatoryConstraintEvent['resolution'];
  consequence: string;
}

export interface PostMortemFailureRow {
  type: FailureEvent['type'];
  effect: string;
  recovery: string;
}

export interface PostMortemClientDeltaRow {
  clientId: string;
  name: string;
  change: number;
  newSatisfaction: number;
}

export interface PostMortemEthicsReflection {
  dilemmaId: string;
  choice: string;
  cycle: number;
  note: string;
  isSeriousBreach: boolean;
}

export interface PostMortemFirmSwitchOffer {
  targetTier: AdvisoryFirmTier;
  targetLabel: string;
  evaluation: FirmSwitchEvaluation;
}

export interface CyclePostMortemReport {
  completedCycle: number;
  nextCycle: number;
  compensation: {
    salaryPaidCr: number;
    vestedDeferredCr: number;
    bonusAwardedCr: number;
    deferredBonusAddedCr: number;
    isYearEnd: boolean;
  };
  mandatesCompleted: PostMortemCompletedMandateRow[];
  regulatoryEvents: PostMortemRegulatoryRow[];
  failureEvents: PostMortemFailureRow[];
  firmPnl: FirmEconomicsCycle;
  capitalAdequacyPct: number;
  firmStrainWarning: boolean;
  careerProgress: {
    previousLevel: number;
    newLevel: number;
    promoted: boolean;
    demoted: boolean;
    warningsAdded: number;
    totalWarnings: number;
    ppEarned: number;
    totalPp: number;
    tenureCycles: number;
    promotionEligible: boolean;
    notes: string[];
  };
  clientChanges: PostMortemClientDeltaRow[];
  referralsGenerated: string[];
  callbacksUnlocked: string[];
  ethicsReflections: PostMortemEthicsReflection[];
  teamSummary: {
    cultureScore: number;
    staffingStatus: string;
    note: string;
  };
  firmSwitchOffers: PostMortemFirmSwitchOffer[];
  nextCycleForecast: {
    pipelineCount: number;
    pipelineSummary: string;
    deadlineWarnings: string[];
  };
}

export interface CyclePipelineResult {
  nextState: AdvisoryDeskState;
  postMortem: CyclePostMortemReport;
}

// ---------------------------------------------------------------------------
// 2. Internal State Helpers
// ---------------------------------------------------------------------------

function readLedger(state: AdvisoryDeskState): CompensationLedger {
  const raw = state.caInterExtensionHooks.compensationLedger;
  if (raw && typeof raw === 'object' && 'deferredTranches' in raw) {
    return raw as CompensationLedger;
  }
  return createEmptyCompensationLedger();
}

function readEthicalLog(state: AdvisoryDeskState): EthicalLogEntry[] {
  const raw = state.caInterExtensionHooks.ethicalLog;
  return Array.isArray(raw) ? (raw as EthicalLogEntry[]) : [];
}

function resolveFullMandate(state: AdvisoryDeskState, entry: AdvisoryPortfolioMandate): Mandate | undefined {
  return (
    state.mandatePipeline.find((m) => m.mandateId === entry.mandateId) ??
    getMandateById(entry.mandateId)
  );
}

const ALL_FIRM_TIERS: readonly AdvisoryFirmTier[] = [
  'T1_BOUTIQUE_ADVISORY',
  'T2_MID_DOMESTIC_IB',
  'T3_LARGE_DOMESTIC_IB',
  'T4_GLOBAL_BIG4_CORP_FIN',
  'T5_RISK_CONSULTING',
  'T6_CFO_ADVISORY',
];

// ---------------------------------------------------------------------------
// 3. Full 12-Step Cycle Execution
// ---------------------------------------------------------------------------

export function runFullAdvisoryCycle(
  inputState: AdvisoryDeskState,
  options: {
    resolveMandate?: (mandateId: string) => Mandate | undefined;
    pipelineCount?: number;
  } = {}
): CyclePipelineResult {
  const closingCycle = inputState.currentCycle;
  const previousLevel = inputState.career.level;
  const previousRep = inputState.career.reputation;
  let state: AdvisoryDeskState = { ...inputState };
  const clientLoyaltyBefore = new Map(state.clients.map((c) => [c.clientId, c.loyaltyScore]));

  // ── Step 1: Accrue base salary, bonus (if year-end), deferred vesting ────
  const ledger0 = readLedger(state);
  const salaryRes = accrueSalary(state.career.compensation, closingCycle, ledger0);
  const recentAvgQuality =
    state.completedMandates.length > 0
      ? state.completedMandates.slice(-4).reduce((a, m) => a + m.processQualityScore, 0) /
        Math.min(4, state.completedMandates.length)
      : state.activeMandates.length > 0
        ? state.activeMandates.reduce((a, m) => a + Math.max(50, m.processQualityScore), 0) /
          state.activeMandates.length
        : 65;

  const bonusRes = accrueBonus(
    salaryRes.updatedCompensation,
    closingCycle,
    {
      firmPnlPerformanceScore:
        state.firmEconomicsHistory.length > 0
          ? state.firmEconomicsHistory[state.firmEconomicsHistory.length - 1].netPnlCr >= 0
            ? 75
            : 35
          : 65,
      mandateQualityScore: recentAvgQuality,
      cleanBookScore: state.career.cleanBookScore,
      reputationChange: state.career.reputation - 50,
      activeWarnings: state.career.warnings,
    },
    salaryRes.updatedLedger
  );

  state = {
    ...state,
    career: {
      ...state.career,
      compensation: bonusRes.updatedCompensation,
    },
  };
  let compLedger = bonusRes.updatedLedger;

  // ── Step 3 (pre-booked into Step 2 P&L or resolved first then P&L finalized)
  // Per spec order: run initial firm economics checkpoint (Step 2), resolve due
  // mandates (Step 3), and record final cycle P&L reflecting resolved fees.
  const prePnl = computeCycleFirmPnl(state);
  state = prePnl.nextState;

  // ── Step 3: Resolve all due active mandates ──────────────────────────────
  const completedRows: PostMortemCompletedMandateRow[] = [];
  const outcomeSignals: MandateOutcomeSignal[] = [];
  const newlyRegEvents: RegulatoryConstraintEvent[] = [];
  const newlyCompletedEntries: AdvisoryPortfolioMandate[] = [];
  const remainingActiveEntries: AdvisoryPortfolioMandate[] = [];
  let newFrictionLog = [...state.dealFrictionLog];
  let repDeltaFromMandates = 0;

  for (const entry of state.activeMandates) {
    const full = options.resolveMandate?.(entry.mandateId) ?? resolveFullMandate(state, entry);
    const isDue =
      entry.status === 'SUBMITTED' ||
      (full ? closingCycle >= full.deadlineCycle : closingCycle >= entry.enteredCycle + 2);

    if (!isDue) {
      remainingActiveEntries.push(entry);
      continue;
    }

    if (!full) {
      const settled: AdvisoryPortfolioMandate = {
        ...entry,
        status: 'RESOLVED',
        resolvedCycle: closingCycle,
      };
      newlyCompletedEntries.push(settled);
      completedRows.push({
        mandateId: entry.mandateId,
        outcome: 'CLOSED_ACCEPTABLE',
        processQuality: entry.processQualityScore,
        recommendationQuality: entry.recommendationQualityScore,
        clientSatisfaction: entry.clientSatisfactionDelta,
        fee: entry.feeEarnedCr,
      });
      continue;
    }

    // Roll & auto-resolve any friction events on M&A / complex mandates
    const rolled = rollDealFrictionEvents(full, closingCycle, state.randomSeed);
    if (rolled.length > 0) {
      newFrictionLog = [...newFrictionLog, ...rolled];
    }
    const mandateFriction = newFrictionLog.filter((f) => f.mandateId === full.mandateId);
    const otherFriction = newFrictionLog.filter((f) => f.mandateId !== full.mandateId);
    const autoFr = autoResolveExpiredFrictionEvents(
      mandateFriction.map((f) => ({
        ...f,
        responseDeadlineCycle:
          'responseDeadlineCycle' in f && typeof f.responseDeadlineCycle === 'number'
            ? f.responseDeadlineCycle
            : full.deadlineCycle,
        findingKeywords:
          'findingKeywords' in f && Array.isArray(f.findingKeywords)
            ? f.findingKeywords
            : [],
      })),
      full,
      closingCycle
    );
    newFrictionLog = [...otherFriction, ...autoFr.events];

    // Ensure an adversarial challenge record exists conceptually for quality check
    const challenge = generateAdversarialChallenge(
      full,
      full.hiddenCorrectRecommendation,
      closingCycle
    );
    const baseProc = Math.max(40, entry.processQualityScore || (entry.status === 'SUBMITTED' ? 78 : 52));
    const baseRec = Math.max(40, entry.recommendationQualityScore || (entry.status === 'SUBMITTED' ? 76 : 50));

    const hasFlag =
      full.regulatoryConstraints.conflictOfInterest ||
      full.regulatoryConstraints.independenceIssue ||
      full.regulatoryConstraints.chineseWall;

    const review = seniorPartnerReview(full, baseProc, baseRec, false);
    const resolved = resolveMandateOutcome(
      state.randomSeed,
      full,
      review.effectiveProcessScore,
      review.effectiveRecommendationScore,
      state.regulatoryLog,
      newFrictionLog.filter((f) => f.mandateId === full.mandateId),
      state.macroRegime,
      closingCycle
    );

    if (resolved.regulatoryEvent) {
      newlyRegEvents.push(resolved.regulatoryEvent);
    } else if (hasFlag && entry.status === 'SUBMITTED') {
      newlyRegEvents.push({
        eventId: `REG-REV-${full.mandateId}-C${closingCycle}`,
        cycle: closingCycle,
        mandateId: full.mandateId,
        type: full.regulatoryConstraints.independenceIssue
          ? 'INDEPENDENCE'
          : full.regulatoryConstraints.chineseWall
            ? 'CHINESE_WALL'
            : 'CONFLICT',
        severity: 'WARNING',
        resolution: 'DISCLOSED',
        consequence: { reputationDelta: 0, complianceLogDelta: 1, feeDelta: 0 },
      });
    }

    const doneEntry: AdvisoryPortfolioMandate = {
      ...entry,
      status: 'RESOLVED',
      resolvedCycle: closingCycle,
      processQualityScore: review.effectiveProcessScore,
      recommendationQualityScore: review.effectiveRecommendationScore,
      clientSatisfactionDelta: resolved.clientSatisfactionDelta,
      feeEarnedCr: resolved.feeEarnedCr,
      feePendingCr: resolved.feePendingCr,
      feeWriteOffCr: resolved.feeWriteOffCr,
      seniorReviewOutcome: review.outcome,
    };

    newlyCompletedEntries.push(doneEntry);
    repDeltaFromMandates += resolved.reputationDelta;

    completedRows.push({
      mandateId: full.mandateId,
      outcome: resolved.outcome,
      processQuality: review.effectiveProcessScore,
      recommendationQuality: review.effectiveRecommendationScore,
      clientSatisfaction: resolved.clientSatisfactionDelta,
      fee: resolved.feeEarnedCr,
    });

    outcomeSignals.push({
      mandateId: full.mandateId,
      clientId: full.client.clientId,
      outcome: resolved.outcome,
      processQualityScore: review.effectiveProcessScore,
      feePendingCr: resolved.feePendingCr,
    });

    // Mark challenge touched (keeps deterministic parity with P3)
    void challenge;
  }

  state = {
    ...state,
    activeMandates: remainingActiveEntries,
    completedMandates: [...state.completedMandates, ...newlyCompletedEntries],
    dealFrictionLog: newFrictionLog,
    regulatoryLog: [...state.regulatoryLog, ...newlyRegEvents],
    career: {
      ...state.career,
      reputation: Math.max(0, Math.min(100, state.career.reputation + repDeltaFromMandates)),
    },
  };

  // Recompute Step 2 firm economics with resolved fees & capital health check
  const pnlRes = computeCycleFirmPnl(state);
  state = pnlRes.nextState;
  const capitalHealth = evaluateFirmCapitalHealth(state);
  state = capitalHealth.nextState;

  // ── Step 4: Process regulatory & delayed ethical discoveries ─────────────
  const ethicalLog0 = readEthicalLog(state);
  const delayedRes = processDelayedEthicalDiscoveries(ethicalLog0, closingCycle);
  const ethicsAgg = aggregateEthicsScore(
    delayedRes.updatedLog,
    closingCycle,
    state.career.cleanBookScore
  );

  state = {
    ...state,
    career: {
      ...state.career,
      reputation: Math.max(
        0,
        Math.min(100, state.career.reputation + delayedRes.totalDelayedReputationDelta)
      ),
      cleanBookScore: ethicalLog0.length > 0 ? ethicsAgg.cleanBookScore : state.career.cleanBookScore,
    },
  };

  // ── Step 5: Process failure modes ────────────────────────────────────────
  const triggerOut = checkFailureTriggers(state, closingCycle, {
    mandateOutcomes: outcomeSignals,
    ethicalLog: delayedRes.updatedLog,
    consecutiveFullSlotCycles: state.actionSlotsRemaining === 0 ? 3 : 0,
  });

  const combinedFailures: FailureEvent[] = [
    ...delayedRes.emittedFailureEvents,
    ...triggerOut.events,
    ...(capitalHealth.firmFailureEvent ? [capitalHealth.firmFailureEvent] : []),
  ];

  const failureRows: PostMortemFailureRow[] = [];
  for (const ev of combinedFailures) {
    const applied = applyFailureEvent(ev, state, { compensationLedger: compLedger });
    compLedger = applied.updatedCompensationLedger;
    state = applied.updatedState;
    failureRows.push({
      type: ev.type,
      effect: ev.immediateEffect,
      recovery: ev.recoveryPath,
    });
  }

  // ── Step 6: Update team dynamics (culture & review outcomes) ─────────────
  const hadCleanCycle =
    newlyCompletedEntries.length > 0 &&
    newlyCompletedEntries.every((m) => m.seniorReviewOutcome === 'ACCEPTED');
  const hadOverride = newlyCompletedEntries.some((m) => m.seniorReviewOutcome === 'OVERRIDDEN');
  const cultureEvent = hadCleanCycle
    ? 'PARTNER_FAIR_REVIEW'
    : hadOverride
      ? 'PARTNER_ARBITRARY_OVERRIDE'
      : 'POLICY_UPGRADE';
  const cultureUpdate = updateFirmCulture(state.firmCultureScore, cultureEvent);
  const teamPerf = trackTeamPerformance(state);

  state = {
    ...state,
    firmCultureScore: cultureUpdate.cultureScore,
  };

  // ── Step 7: Process client relationships (repeat business & referrals) ───
  const relUpdate = updateClientRelationshipsForCycle(state);
  const callbacks = checkClientCallbacks(state);
  const clientChanges: PostMortemClientDeltaRow[] = relUpdate.records.map((r) => {
    const before = clientLoyaltyBefore.get(r.clientId) ?? r.loyaltyScore;
    return {
      clientId: r.clientId,
      name: r.name,
      change: r.loyaltyScore - before,
      newSatisfaction: r.loyaltyScore,
    };
  });

  state = {
    ...state,
    clients: [...relUpdate.retainedClients],
  };

  // ── Step 9: Run promotion / demotion / warning check (on closing cycle) ──
  const reviewRes = evaluateAdvisoryCycleReview(state);
  state = reviewRes.nextState;

  // ── Step 10: Surface eligible firm-switch offers ─────────────────────────
  const firmSwitchOffers: PostMortemFirmSwitchOffer[] = ALL_FIRM_TIERS.filter(
    (t) => t !== state.career.firm
  )
    .map((targetTier) => ({
      targetTier,
      targetLabel: ADVISORY_FIRM_TIER_LABELS[targetTier],
      evaluation: evaluateFirmSwitch(state, targetTier),
    }))
    .filter((o) => o.evaluation.allowedImmediately || state.career.tenureCycles >= 2)
    .slice(0, 3);

  // ── Step 11: Advance cycle number & reset action slots to 6 ──────────────
  const nextCycle = closingCycle + 1;
  state = {
    ...state,
    currentCycle: nextCycle,
    actionSlotsRemaining: 6,
    caInterExtensionHooks: {
      ...state.caInterExtensionHooks,
      compensationLedger: compLedger,
      ethicalLog: delayedRes.updatedLog,
    },
  };

  // ── Step 8: Generate new mandate pipeline for next cycle ─────────────────
  const targetPipelineSize = options.pipelineCount ?? 6;
  const newPipeline = generateMandatePipeline(state, targetPipelineSize);
  state = {
    ...state,
    mandatePipeline: newPipeline,
  };

  // Compute forecast deadline warnings
  const deadlineWarnings = state.activeMandates
    .map((a) => {
      const m = resolveFullMandate(state, a);
      const dueIn = m ? Math.max(0, m.deadlineCycle - nextCycle) : 99;
      return dueIn <= DEADLINE_WARNING_CYCLES
        ? `${a.mandateId} due in ${dueIn} cycle${dueIn === 1 ? '' : 's'}`
        : null;
    })
    .filter((x): x is string => Boolean(x));

  const chapterCounts = new Map<number, number>();
  for (const m of newPipeline) {
    chapterCounts.set(m.chapterTag, (chapterCounts.get(m.chapterTag) ?? 0) + 1);
  }
  const chaptersText = Array.from(chapterCounts.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([ch, n]) => `Ch.${ch} (${n})`)
    .join(', ');

  const regulatoryRows: PostMortemRegulatoryRow[] = newlyRegEvents.map((ev) => ({
    type: ev.type,
    severity: ev.severity,
    resolution: ev.resolution,
    consequence: `Rep ${ev.consequence.reputationDelta >= 0 ? '+' : ''}${ev.consequence.reputationDelta}, Fee ${ev.consequence.feeDelta >= 0 ? '+' : ''}₹${ev.consequence.feeDelta} Cr`,
  }));

  const ethicsReflections: PostMortemEthicsReflection[] = triggerOut.updatedEthicalLog
    .slice(-5)
    .map((e) => ({
      dilemmaId: e.dilemmaId,
      choice: e.choice,
      cycle: e.cycle,
      note: e.delayedDiscovery?.fired
        ? `Delayed consequence triggered: ${e.delayedDiscovery.narrative}`
        : e.isSeriousBreach
          ? `Serious breach logged (partner track blocked ${e.partnerTrackBlockCycles} cycles).`
          : 'Documented under firm clean-book governance.',
      isSeriousBreach: e.isSeriousBreach,
    }));

  const postMortem: CyclePostMortemReport = {
    completedCycle: closingCycle,
    nextCycle,
    compensation: {
      salaryPaidCr: salaryRes.salaryPaidCr,
      vestedDeferredCr: salaryRes.vestedDeferredCr,
      bonusAwardedCr: bonusRes.bonusAwardedCr,
      deferredBonusAddedCr: bonusRes.deferredNowCr,
      isYearEnd: bonusRes.isYearEnd || closingCycle % CYCLES_PER_YEAR === 0,
    },
    mandatesCompleted: completedRows,
    regulatoryEvents: regulatoryRows,
    failureEvents: failureRows,
    firmPnl: pnlRes.entry,
    capitalAdequacyPct: capitalHealth.capitalAdequacyPct,
    firmStrainWarning: capitalHealth.firmStrainWarning,
    careerProgress: {
      previousLevel,
      newLevel: state.career.level,
      promoted: reviewRes.promoted,
      demoted: reviewRes.demoted,
      warningsAdded: reviewRes.warningsAdded,
      totalWarnings: state.career.warnings,
      ppEarned: reviewRes.ppAwarded,
      totalPp: state.career.promotionPoints,
      tenureCycles: state.career.tenureCycles,
      promotionEligible: reviewRes.promotionEligible,
      notes: [
        ...reviewRes.notes,
        `Reputation delta this cycle: ${state.career.reputation - previousRep >= 0 ? '+' : ''}${state.career.reputation - previousRep}`,
      ],
    },
    clientChanges,
    referralsGenerated: relUpdate.referralsGenerated.map((r) => r.fromClientName),
    callbacksUnlocked: callbacks.map((c) => `${c.clientName} (prior ${c.priorMandateId})`),
    ethicsReflections,
    teamSummary: {
      cultureScore: state.firmCultureScore,
      staffingStatus: teamPerf.deskStaffingStatus,
      note: cultureUpdate.note,
    },
    firmSwitchOffers,
    nextCycleForecast: {
      pipelineCount: newPipeline.length,
      pipelineSummary: `${newPipeline.length} new mandates across ${chaptersText || 'diverse AFM chapters'}.`,
      deadlineWarnings,
    },
  };

  return { nextState: state, postMortem };
}
