/**
 * Ethics, Behavioural Bias Tracker & Cycle Post-Mortem Report (`fmInter`).
 *
 * Implements:
 *   1. Ethical Dilemma Interrupt Modal — directly powered by `ETHICAL_DILEMMAS`
 *      and `resolveEthicalChoice` from `careerAndEthicsEngine.ts`, with transparent
 *      post-choice compliance, reputation, clean-book, PP & partner-track impacts.
 *   2. Behavioural Bias Tracker — detects Anchoring / Sunk-Cost (averaging down
 *      without Hold Memo), Disposition Effect (selling winners early while holding
 *      losers), Post-Loss Bias (mandatory explicit acknowledgement after a fraud
 *      blowup), and Missed Opportunity Cost on passed super-returns.
 *   3. Cycle Post-Mortem Report — separates Process Quality vs. Outcome Luck in a
 *      4-quadrant matrix and surfaces recurring analytical blind spots.
 *
 * Zero hidden answer-key fields are accessed or rendered.
 */

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  EyeOff,
  Scale,
  ShieldAlert,
  ShieldCheck,
  TrendingDown,
  X,
} from 'lucide-react';
import type {
  AnalyticalReport,
  BehaviouralBiasTracker,
  EthicalLogEntry,
  MissedOpportunityRecord,
  PortfolioPosition,
} from '../../types/fmInter/core';
import {
  ETHICAL_DILEMMAS,
  detectBehaviouralBiases,
  resolveEthicalChoice,
  type BiasTrigger,
  type EthicalChoiceResolution,
  type EthicalDilemma,
} from './engine/careerAndEthicsEngine';
import type { CohortRanking } from './engine/peerRankingEngine';

// ---------------------------------------------------------------------------
// Public Types & Pure Diagnostic Engines
// ---------------------------------------------------------------------------

export type PostMortemQuadrantId =
  | 'GOOD_PROCESS_GOOD_OUTCOME'
  | 'GOOD_PROCESS_BAD_OUTCOME'
  | 'BAD_PROCESS_GOOD_OUTCOME'
  | 'BAD_PROCESS_BAD_OUTCOME';

export interface PostMortemEntry {
  positionId: string;
  companyId: string;
  ticker: string;
  companyName: string;
  quadrant: PostMortemQuadrantId;
  processGood: boolean;
  outcomeGood: boolean;
  processScore: number; // 0–100
  totalPnlCr: number;
  outcomeLabel: string;
  processReasons: string[];
}

export interface PostMortemSummary {
  entries: PostMortemEntry[];
  quadrants: Record<PostMortemQuadrantId, PostMortemEntry[]>;
  processQualityRatePct: number;
  blindSpots: string[];
}

export interface BiasDiagnosticSummary {
  anchoringSunkCostFlagged: boolean;
  unmemoedAverageDownCount: number;
  dispositionEffectFlagged: boolean;
  earlyWinnerExits: number;
  underwaterBagHolds: number;
  fraudBlowupsRequiringAck: PortfolioPosition[];
  totalForegoneOpportunityCr: number;
  missedSuperReturns: MissedOpportunityRecord[];
}

export interface EthicsAndPostMortemProps {
  currentCycle: number;
  portfolio: PortfolioPosition[];
  reports: AnalyticalReport[];
  biases: BehaviouralBiasTracker;
  ethicalLog: EthicalLogEntry[];
  missedOpportunities: MissedOpportunityRecord[];
  activeDilemmaId?: string | null;
  acknowledgedFraudIds?: string[];
  cohortRanking?: CohortRanking | null;
  playerReputation?: number;
  playerCleanBook?: number;
  onResolveDilemma?: (resolution: EthicalChoiceResolution) => void;
  onAcknowledgeFraudLoss?: (positionId: string, reflectionNote: string) => void;
}

const fmtInr = (n: number, d = 2): string =>
  `₹${Number.isFinite(n) ? n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }) : '—'}`;

export function computeBiasDiagnostics(
  portfolio: PortfolioPosition[],
  biases: BehaviouralBiasTracker,
  missedOpportunities: MissedOpportunityRecord[],
  acknowledgedFraudIds: readonly string[] = []
): BiasDiagnosticSummary {
  const ackSet = new Set(acknowledgedFraudIds);

  let unmemoedAverageDownCount = 0;
  let earlyWinnerExits = 0;
  let underwaterBagHolds = 0;
  const fraudBlowupsRequiringAck: PortfolioPosition[] = [];

  for (const pos of portfolio) {
    const avgDownActions = pos.actionHistory.filter((a) => a.action === 'AVERAGE_DOWN');
    if (avgDownActions.length > 0 && !pos.holdMemo) {
      unmemoedAverageDownCount += avgDownActions.length;
    }

    const holdingCycles = Math.max(
      0,
      (pos.resolvedAtCycle ?? pos.lastActionCycle) - pos.entryCycle
    );
    if (pos.status === 'EXITED' && pos.realisedPnlCr > 0 && holdingCycles <= 2) {
      earlyWinnerExits += 1;
    }
    if (pos.status === 'ACTIVE' && pos.unrealisedPnlCr < -Math.max(0.5, pos.investedCr * 0.15)) {
      underwaterBagHolds += 1;
    }

    if (pos.resolvedOutcome === 'FRAUD' && !ackSet.has(pos.positionId)) {
      fraudBlowupsRequiringAck.push(pos);
    }
  }

  const missedSuperReturns = missedOpportunities.filter(
    (m) => m.reason === 'PASSED_ON_WINNER' || m.realisedBenchmarkGainPct >= 20
  );
  const totalForegoneOpportunityCr = Math.round(
    missedOpportunities.reduce((sum, m) => sum + Math.max(0, m.estimatedForegonePnlCr), 0) * 100
  ) / 100;

  return {
    anchoringSunkCostFlagged:
      unmemoedAverageDownCount > 0 ||
      biases.sunkCostFallacy >= 30 ||
      biases.anchoring >= 35,
    unmemoedAverageDownCount,
    dispositionEffectFlagged:
      (earlyWinnerExits > 0 && underwaterBagHolds > 0) || biases.lossAversion >= 35,
    earlyWinnerExits,
    underwaterBagHolds,
    fraudBlowupsRequiringAck,
    totalForegoneOpportunityCr,
    missedSuperReturns,
  };
}

export function computePostMortemMatrix(
  portfolio: PortfolioPosition[],
  reports: AnalyticalReport[],
  _currentCycle: number
): PostMortemSummary {
  const reportsByCompany = new Map<string, AnalyticalReport[]>();
  for (const r of reports) {
    if (!r.companyId) continue;
    const arr = reportsByCompany.get(r.companyId) ?? [];
    arr.push(r);
    reportsByCompany.set(r.companyId, arr);
  }

  const quadrants: Record<PostMortemQuadrantId, PostMortemEntry[]> = {
    GOOD_PROCESS_GOOD_OUTCOME: [],
    GOOD_PROCESS_BAD_OUTCOME: [],
    BAD_PROCESS_GOOD_OUTCOME: [],
    BAD_PROCESS_BAD_OUTCOME: [],
  };
  const entries: PostMortemEntry[] = [];

  let fraudTotal = 0;
  let fraudMissedFlags = 0;
  let lossTotal = 0;
  let lossNoReconciliation = 0;
  let unmemoedDistressedCount = 0;

  for (const pos of portfolio) {
    const companyReports = reportsByCompany.get(pos.companyId) ?? [];
    const hasApprovedReport = companyReports.some(
      (r) => r.status === 'APPROVED' || (r.score ?? 0) >= 70
    );
    const hasFlagCoverage = pos.discoveredRedFlagIds.length > 0;
    const hasRecon = pos.reconciledDiscrepancyIds.length > 0;
    const hasAvgDownNoMemo =
      pos.actionHistory.some((a) => a.action === 'AVERAGE_DOWN') && !pos.holdMemo;

    let score = 20;
    const reasons: string[] = [];
    if (pos.diligenceCompleted) {
      score += 30;
      reasons.push('Primary diligence filed');
    } else {
      reasons.push('Skipped primary diligence');
    }
    if (hasFlagCoverage) {
      score += 20;
      reasons.push(`${pos.discoveredRedFlagIds.length} red flag(s) documented`);
    }
    if (hasRecon) {
      score += 15;
      reasons.push(`${pos.reconciledDiscrepancyIds.length} discrepancy reconciliation(s)`);
    }
    if (hasApprovedReport) {
      score += 15;
      reasons.push('Approved report in Book');
    }
    if (pos.holdMemo) {
      score += 10;
      reasons.push('Locked Hold Memo');
    }
    if (hasAvgDownNoMemo) {
      score -= 25;
      reasons.push('Averaged down without Hold Memo');
    }
    score = Math.max(0, Math.min(100, score));

    const totalPnlCr =
      Math.round((pos.realisedPnlCr + pos.unrealisedPnlCr + pos.dividendsReceivedCr) * 100) / 100;
    const outcomeGood =
      pos.resolvedOutcome === 'SUPER_RETURN' ||
      pos.resolvedOutcome === 'EXPECTED_RETURN' ||
      (pos.resolvedOutcome === undefined && totalPnlCr >= 0);
    const processGood = score >= 60;

    const quadrant: PostMortemQuadrantId = processGood
      ? outcomeGood
        ? 'GOOD_PROCESS_GOOD_OUTCOME'
        : 'GOOD_PROCESS_BAD_OUTCOME'
      : outcomeGood
      ? 'BAD_PROCESS_GOOD_OUTCOME'
      : 'BAD_PROCESS_BAD_OUTCOME';

    const entry: PostMortemEntry = {
      positionId: pos.positionId,
      companyId: pos.companyId,
      ticker: pos.ticker,
      companyName: pos.companyName,
      quadrant,
      processGood,
      outcomeGood,
      processScore: score,
      totalPnlCr,
      outcomeLabel: pos.resolvedOutcome ?? (totalPnlCr >= 0 ? 'POSITIVE_MTM' : 'NEGATIVE_MTM'),
      processReasons: reasons,
    };

    entries.push(entry);
    quadrants[quadrant].push(entry);

    if (pos.resolvedOutcome === 'FRAUD') {
      fraudTotal += 1;
      if (!hasFlagCoverage || !pos.diligenceCompleted) fraudMissedFlags += 1;
    }
    if (!outcomeGood) {
      lossTotal += 1;
      if (!hasRecon) lossNoReconciliation += 1;
      if (!pos.holdMemo && pos.unrealisedPnlCr < 0) unmemoedDistressedCount += 1;
    }
  }

  const blindSpots: string[] = [];
  if (fraudTotal > 0 && fraudMissedFlags > 0) {
    blindSpots.push(
      `You ignored receivables/red-flag screening in ${fraudMissedFlags} of ${fraudTotal} fraud blowup case(s).`
    );
  }
  if (lossTotal > 0 && lossNoReconciliation >= Math.ceil(lossTotal * 0.5)) {
    blindSpots.push(
      `Unreconciled filing discrepancies appeared in ${lossNoReconciliation} of ${lossTotal} below-expected or losing position(s).`
    );
  }
  if (unmemoedDistressedCount > 0) {
    blindSpots.push(
      `${unmemoedDistressedCount} underwater holding(s) stayed active without a locked Hold Memo or exit trigger.`
    );
  }
  if (quadrants.BAD_PROCESS_GOOD_OUTCOME.length > 0) {
    blindSpots.push(
      `${quadrants.BAD_PROCESS_GOOD_OUTCOME.length} winning position(s) came from weak process ("dumb luck") — do not extrapolate those shortcuts.`
    );
  }
  if (blindSpots.length === 0 && entries.length > 0) {
    blindSpots.push(
      'No recurring blind spots detected in current cycle history. Keep maintaining primary-source reconciliations.'
    );
  }

  const processQualityRatePct =
    entries.length > 0
      ? Math.round((entries.filter((e) => e.processGood).length / entries.length) * 100)
      : 100;

  return { entries, quadrants, processQualityRatePct, blindSpots };
}

// ---------------------------------------------------------------------------
// Standalone Interrupt Modal Component
// ---------------------------------------------------------------------------

export interface EthicalDilemmaModalProps {
  dilemma: EthicalDilemma;
  currentCycle: number;
  onResolve: (resolution: EthicalChoiceResolution) => void;
  onClose?: () => void;
}

export const EthicalDilemmaModal: React.FC<EthicalDilemmaModalProps> = ({
  dilemma,
  currentCycle,
  onResolve,
  onClose,
}) => {
  const [resolution, setResolution] = useState<EthicalChoiceResolution | null>(null);

  const handlePick = (choiceId: string) => {
    const res = resolveEthicalChoice(dilemma.id, choiceId, currentCycle);
    setResolution(res);
    onResolve(res);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ethical-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
    >
      <div className="w-full max-w-2xl rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              Compliance Interrupt · {dilemma.category.replace(/_/g, ' ')}
            </p>
            <h3 id="ethical-modal-title" className="font-editorial text-xl font-semibold mt-0.5">
              {dilemma.title}
            </h3>
          </div>
          {resolution && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ethical dilemma modal"
              className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {dilemma.scenario}
          </p>
          <p className="text-xs text-amber-900 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-md px-3.5 py-2">
            <strong>Stakes:</strong> {dilemma.stakesNote}
          </p>

          {!resolution ? (
            <div className="space-y-2.5 pt-1">
              {dilemma.choices.map((ch) => (
                <button
                  key={ch.choiceId}
                  type="button"
                  onClick={() => handlePick(ch.choiceId)}
                  className="w-full text-left p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-amber-700 dark:hover:border-amber-500 transition-colors cursor-pointer"
                >
                  <div className="text-sm font-semibold">{ch.label}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {ch.description}
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4 pt-1">
              <div
                className={`p-4 rounded-lg border text-sm space-y-2 ${
                  resolution.compliant
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/25'
                    : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/25'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {resolution.compliant ? (
                    <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-rose-700 dark:text-rose-400" />
                  )}
                  <span>
                    {resolution.compliant ? 'Compliant Decision Recorded' : 'Ethics Breach Recorded'}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200">
                  {resolution.consequenceNote}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs tabular-nums">
                  <div>
                    <span className="block text-[11px] font-sans text-slate-500">Reputation</span>
                    <strong>
                      {resolution.reputationDelta >= 0 ? '+' : ''}
                      {resolution.reputationDelta}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[11px] font-sans text-slate-500">Clean Book</span>
                    <strong>
                      {resolution.cleanBookDelta >= 0 ? '+' : ''}
                      {resolution.cleanBookDelta}
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[11px] font-sans text-slate-500">Promotion Pts</span>
                    <strong>
                      {resolution.ppAdjustment >= 0 ? '+' : ''}
                      {resolution.ppAdjustment} PP
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[11px] font-sans text-slate-500">Partner Track</span>
                    <strong className={resolution.blocksPartnerTrack ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}>
                      {resolution.blocksPartnerTrack ? 'BLOCKED' : 'ELIGIBLE'}
                    </strong>
                  </div>
                </div>
              </div>
              {onClose && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    Return to Desk
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

type SectionTab = 'POST_MORTEM' | 'BIASES' | 'ETHICS';

const tabClass = (active: boolean) =>
  `px-3.5 py-2 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
    active
      ? 'border-amber-700 text-amber-900 dark:border-amber-500 dark:text-amber-300'
      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
  }`;

const QUADRANT_META: Record<
  PostMortemQuadrantId,
  { title: string; subtitle: string; accent: string }
> = {
  GOOD_PROCESS_GOOD_OUTCOME: {
    title: 'Good Process · Good Outcome',
    subtitle: 'Repeatable Skill — keep executing this checklist',
    accent: 'border-emerald-300 dark:border-emerald-800',
  },
  GOOD_PROCESS_BAD_OUTCOME: {
    title: 'Good Process · Bad Outcome',
    subtitle: 'Unfavourable Variance — review thesis, do not abandon discipline',
    accent: 'border-sky-300 dark:border-sky-800',
  },
  BAD_PROCESS_GOOD_OUTCOME: {
    title: 'Bad Process · Good Outcome',
    subtitle: 'Dangerous Luck — unverified shortcuts rewarded temporarily',
    accent: 'border-amber-300 dark:border-amber-800',
  },
  BAD_PROCESS_BAD_OUTCOME: {
    title: 'Bad Process · Bad Outcome',
    subtitle: 'Preventable Mistake — fix analytical blind spot immediately',
    accent: 'border-rose-300 dark:border-rose-800',
  },
};

export const EthicsAndPostMortem: React.FC<EthicsAndPostMortemProps> = ({
  currentCycle,
  portfolio,
  reports,
  biases,
  ethicalLog,
  missedOpportunities,
  activeDilemmaId = null,
  acknowledgedFraudIds = [],
  cohortRanking,
  playerReputation,
  playerCleanBook,
  onResolveDilemma,
  onAcknowledgeFraudLoss,
}) => {
  const [activeTab, setActiveTab] = useState<SectionTab>('POST_MORTEM');
  const [openDilemmaId, setOpenDilemmaId] = useState<string | null>(activeDilemmaId);
  const [localAckIds, setLocalAckIds] = useState<string[]>(acknowledgedFraudIds);
  const [localLog, setLocalLog] = useState<EthicalLogEntry[]>([]);
  const [reflectionNotes, setReflectionNotes] = useState<Record<string, string>>({});

  const combinedAckIds = useMemo(
    () => Array.from(new Set([...acknowledgedFraudIds, ...localAckIds])),
    [acknowledgedFraudIds, localAckIds]
  );

  const combinedLog = useMemo(
    () => [...localLog, ...ethicalLog],
    [localLog, ethicalLog]
  );

  const biasSummary = useMemo(
    () => computeBiasDiagnostics(portfolio, biases, missedOpportunities, combinedAckIds),
    [portfolio, biases, missedOpportunities, combinedAckIds]
  );

  const postMortem = useMemo(
    () => computePostMortemMatrix(portfolio, reports, currentCycle),
    [portfolio, reports, currentCycle]
  );

  const biasTriggersByQuadrant = useMemo(() => {
    const mockState = {
      currentCycle,
      portfolio,
      bookOfReports: reports,
      behaviouralBiases: biases,
      missedOpportunities,
      ethicalLog,
    } as Parameters<typeof detectBehaviouralBiases>[0];
    const detected = detectBehaviouralBiases(mockState);
    const map: Record<PostMortemQuadrantId, BiasTrigger[]> = {
      GOOD_PROCESS_GOOD_OUTCOME: [],
      GOOD_PROCESS_BAD_OUTCOME: [],
      BAD_PROCESS_GOOD_OUTCOME: [],
      BAD_PROCESS_BAD_OUTCOME: [],
    };
    const seen = new Set<string>();
    const pushUnique = (q: PostMortemQuadrantId, trigger: BiasTrigger) => {
      const k = `${q}:${trigger.cycle}:${trigger.type}:${trigger.companyId}:${trigger.evidence}`;
      if (seen.has(k)) return;
      seen.add(k);
      map[q].push(trigger);
    };

    const routeTrigger = (trigger: BiasTrigger) => {
      if (trigger.type === 'ANCHORING_SUNK_COST' || trigger.type === 'POST_LOSS_BIAS') {
        pushUnique('BAD_PROCESS_BAD_OUTCOME', trigger);
      } else if (trigger.type === 'DISPOSITION_EFFECT') {
        pushUnique('BAD_PROCESS_GOOD_OUTCOME', trigger);
      } else {
        const hadStrongReport = reports.some(
          (r) => r.companyId === trigger.companyId && (r.score ?? 0) >= 70
        );
        pushUnique(
          hadStrongReport ? 'GOOD_PROCESS_BAD_OUTCOME' : 'BAD_PROCESS_GOOD_OUTCOME',
          trigger
        );
      }
    };

    for (const t of detected) routeTrigger(t);
    for (const inc of biases.incidents) {
      const type: BiasTrigger['type'] =
        inc.bias === 'SUNK_COST_FALLACY' || inc.bias === 'ANCHORING'
          ? 'ANCHORING_SUNK_COST'
          : inc.bias === 'LOSS_AVERSION'
            ? 'DISPOSITION_EFFECT'
            : inc.bias === 'RECENCY_BIAS'
              ? 'POST_LOSS_BIAS'
              : 'MISSED_OPPORTUNITY';
      routeTrigger({
        cycle: inc.cycle,
        type,
        companyId: inc.companyId ?? 'DESK',
        evidence: inc.detail,
      });
    }
    return map;
  }, [currentCycle, portfolio, reports, biases, missedOpportunities, ethicalLog]);

  const activeDilemma = useMemo(
    () => ETHICAL_DILEMMAS.find((d) => d.id === openDilemmaId) ?? null,
    [openDilemmaId]
  );

  const handleDilemmaResolved = (res: EthicalChoiceResolution) => {
    setLocalLog((prev) => [res.logEntry, ...prev]);
    onResolveDilemma?.(res);
  };

  const handleAckFraud = (positionId: string) => {
    const note = (reflectionNotes[positionId] ?? '').trim();
    if (note.length < 10) return;
    setLocalAckIds((prev) => [...prev, positionId]);
    onAcknowledgeFraudLoss?.(positionId, note);
  };

  const biasMeterItems: Array<{ label: string; score: number }> = [
    { label: 'Anchoring', score: biases.anchoring },
    { label: 'Sunk-Cost Fallacy', score: biases.sunkCostFallacy },
    { label: 'Confirmation Bias', score: biases.confirmationBias },
    { label: 'Overconfidence', score: biases.overconfidence },
    { label: 'Loss Aversion', score: biases.lossAversion },
    { label: 'Herd Mentality', score: biases.herdMentality },
    { label: 'Recency Bias', score: biases.recencyBias },
    { label: 'Narrative Fallacy', score: biases.narrativeFallacy },
  ];

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
            Governance &amp; Self-Review
          </p>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight mt-0.5">
            Ethics, Biases &amp; Post-Mortem
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-400">
          <span>
            Cycle <strong className="font-mono text-slate-900 dark:text-slate-100">#{currentCycle}</strong>
          </span>
          <span>
            Process Score{' '}
            <strong className="font-mono text-slate-900 dark:text-slate-100">
              {postMortem.processQualityRatePct}%
            </strong>
          </span>
          <span>
            Fraud Reviews Pending{' '}
            <strong className="font-mono text-rose-700 dark:text-rose-400">
              {biasSummary.fraudBlowupsRequiringAck.length}
            </strong>
          </span>
          <span>
            Ethics Entries{' '}
            <strong className="font-mono text-slate-900 dark:text-slate-100">
              {combinedLog.length}
            </strong>
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('POST_MORTEM')}
          className={tabClass(activeTab === 'POST_MORTEM')}
        >
          Cycle Post-Mortem Matrix
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('BIASES')}
          className={tabClass(activeTab === 'BIASES')}
        >
          Behavioural Bias Tracker ({biasSummary.fraudBlowupsRequiringAck.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ETHICS')}
          className={tabClass(activeTab === 'ETHICS')}
        >
          Ethical Dilemmas &amp; Log ({combinedLog.length})
        </button>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* 1. CYCLE POST-MORTEM REPORT */}
        {activeTab === 'POST_MORTEM' && (
          <div className="space-y-6">
            {/* Blind Spots */}
            <div className="p-4 rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/20 space-y-2">
              <div className="text-xs uppercase tracking-[0.12em] font-semibold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                <EyeOff className="w-3.5 h-3.5" />
                Recurring Analytical Blind Spots
              </div>
              {postMortem.blindSpots.length === 0 ? (
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Close or evaluate holdings to populate recurring blind-spot diagnostics.
                </p>
              ) : (
                <ul className="space-y-1 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5">
                  {postMortem.blindSpots.map((bs) => (
                    <li key={bs}>{bs}</li>
                  ))}
                </ul>
              )}
            </div>

            {cohortRanking && (
              <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-[0.1em] text-slate-600 dark:text-slate-300">
                    Peer Cohort Comparison
                  </span>
                  <span className="font-mono font-semibold text-amber-800 dark:text-amber-400">
                    Rank #{cohortRanking.rank} / {cohortRanking.total} (top {cohortRanking.percentile}%)
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {[
                    {
                      label: 'Reputation',
                      player: Math.round(playerReputation ?? 0),
                      peer: Math.round(cohortRanking.peerAvgReputation),
                      max: 100,
                    },
                    {
                      label: 'Clean Book',
                      player: Math.round(playerCleanBook ?? 0),
                      peer: Math.round(cohortRanking.peerAvgCleanBook),
                      max: 100,
                    },
                    {
                      label: 'Promotion Points',
                      player: cohortRanking.playerPP,
                      peer: cohortRanking.peerAvgPP,
                      max: Math.max(100, cohortRanking.playerPP, cohortRanking.peerAvgPP),
                    },
                  ].map((m) => (
                    <div key={m.label} className="space-y-1.5">
                      <div className="flex justify-between tabular-nums">
                        <span className="font-medium">{m.label}</span>
                        <span className="font-mono text-[11px] text-slate-500">
                          You {m.player} vs Avg {m.peer}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-amber-600 dark:bg-amber-500"
                            style={{ width: `${Math.min(100, (m.player / m.max) * 100)}%` }}
                          />
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-slate-500 dark:bg-slate-400"
                            style={{ width: `${Math.min(100, (m.peer / m.max) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4-Quadrant Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(Object.keys(QUADRANT_META) as PostMortemQuadrantId[]).map((qId) => {
                const meta = QUADRANT_META[qId];
                const rows = postMortem.quadrants[qId];
                const qTriggers = biasTriggersByQuadrant[qId];
                return (
                  <div
                    key={qId}
                    className={`p-4 rounded-lg border ${meta.accent} bg-slate-50/40 dark:bg-slate-900/30 space-y-3`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold">{meta.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {meta.subtitle}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums">
                        {rows.length}
                      </span>
                    </div>

                    {rows.length === 0 && qTriggers.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">No positions or bias triggers in this quadrant.</p>
                    ) : (
                      <div className="divide-y divide-slate-200 dark:divide-slate-800">
                        {rows.map((item) => (
                          <div key={item.positionId} className="py-2 text-xs space-y-0.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono font-semibold">
                                {item.ticker} · Process {item.processScore}/100
                              </span>
                              <span
                                className={`font-mono tabular-nums font-semibold ${
                                  item.totalPnlCr >= 0
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-rose-700 dark:text-rose-400'
                                }`}
                              >
                                {item.totalPnlCr >= 0 ? '+' : ''}
                                {fmtInr(item.totalPnlCr, 1)} Cr
                              </span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400">
                              {item.processReasons.join(' · ')}
                            </p>
                          </div>
                        ))}
                        {qTriggers.map((tr, idx) => (
                          <div
                            key={`${tr.type}-${tr.companyId}-${tr.cycle}-${idx}`}
                            className="py-2 text-xs space-y-0.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono font-semibold text-amber-800 dark:text-amber-400">
                                {tr.type} · {tr.companyId}
                              </span>
                              <span className="font-mono text-[11px] text-slate-500">
                                C{tr.cycle}
                              </span>
                            </div>
                            <p className="text-slate-700 dark:text-slate-300">{tr.evidence}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. BEHAVIOURAL BIAS TRACKER */}
        {activeTab === 'BIASES' && (
          <div className="space-y-6">
            {/* Post-Loss Fraud Acknowledgement Gate */}
            {biasSummary.fraudBlowupsRequiringAck.length > 0 && (
              <div className="p-4 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/25 space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-rose-800 dark:text-rose-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Post-Loss Bias Check Required After Fraud Blowup
                </div>
                <div className="space-y-3">
                  {biasSummary.fraudBlowupsRequiringAck.map((pos) => {
                    const note = reflectionNotes[pos.positionId] ?? '';
                    return (
                      <div key={pos.positionId} className="space-y-2 border-t border-rose-200 dark:border-rose-900 pt-2.5 first:border-t-0 first:pt-0">
                        <p className="text-xs text-rose-900 dark:text-rose-200">
                          <strong>{pos.ticker}</strong> resolved as <strong>FRAUD</strong> (PnL{' '}
                          {fmtInr(pos.realisedPnlCr + pos.unrealisedPnlCr, 1)} Cr). Write a brief
                          root-cause acknowledgement before escalating risk limits or averaging into
                          new ideas.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={note}
                            onChange={(e) =>
                              setReflectionNotes((prev) => ({
                                ...prev,
                                [pos.positionId]: e.target.value,
                              }))
                            }
                            placeholder="What primary filing signal did you miss? (min 10 chars)"
                            className="flex-1 rounded-md border border-rose-300 dark:border-rose-800 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            disabled={note.trim().length < 10}
                            onClick={() => handleAckFraud(pos.positionId)}
                            className="px-3.5 py-1.5 rounded-md bg-rose-700 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer shrink-0"
                          >
                            Acknowledge &amp; Log
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key Behavioural Detectors */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold flex items-center gap-1.5">
                  <Brain className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  Anchoring / Sunk-Cost
                </div>
                <p className="font-mono text-lg font-semibold tabular-nums">
                  {biasSummary.unmemoedAverageDownCount} unmemoed add(s)
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {biasSummary.anchoringSunkCostFlagged
                    ? 'Elevated risk: require a fresh Hold Memo before committing additional capital to losers.'
                    : 'Controlled: no un-underwritten averaging down detected.'}
                </p>
              </div>

              <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  Disposition Effect
                </div>
                <p className="font-mono text-lg font-semibold tabular-nums">
                  {biasSummary.earlyWinnerExits} early win · {biasSummary.underwaterBagHolds} held loss
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {biasSummary.dispositionEffectFlagged
                    ? 'Warning: trimming compounders too early while clinging to underwater value traps.'
                    : 'Balanced exit discipline across winners and losers.'}
                </p>
              </div>

              <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                  Missed Opportunity Cost
                </div>
                <p className="font-mono text-lg font-semibold tabular-nums">
                  {fmtInr(biasSummary.totalForegoneOpportunityCr, 1)} Cr
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Across {biasSummary.missedSuperReturns.length} passed super-return idea(s) and{' '}
                  {missedOpportunities.length} total log entries.
                </p>
              </div>
            </div>

            {/* 8-Bias Score Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              {biasMeterItems.map((b) => {
                const clamped = Math.max(0, Math.min(100, Math.round(b.score)));
                return (
                  <div key={b.label} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400">{b.label}</span>
                      <span className="font-mono font-semibold tabular-nums">{clamped}/100</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          clamped >= 60
                            ? 'bg-rose-600'
                            : clamped >= 35
                            ? 'bg-amber-600'
                            : 'bg-emerald-600'
                        }`}
                        style={{ width: `${clamped}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Missed Super-Returns Table */}
            {missedOpportunities.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-[0.12em] font-semibold text-slate-500 dark:text-slate-400">
                  Passed Super-Returns &amp; Foregone Value
                </h3>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                  {missedOpportunities.map((m) => (
                    <div
                      key={m.id}
                      className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-mono font-semibold">{m.ticker}</span> ·{' '}
                        <span>{m.companyName}</span>
                        <span className="block text-slate-500 dark:text-slate-400">{m.lesson}</span>
                      </div>
                      <div className="text-right font-mono tabular-nums">
                        <div className="font-semibold text-amber-800 dark:text-amber-400">
                          +{m.realisedBenchmarkGainPct.toFixed(1)}% missed
                        </div>
                        <div className="text-slate-500">
                          {fmtInr(m.estimatedForegonePnlCr, 1)} Cr foregone
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. ETHICAL DILEMMAS & LOG */}
        {activeTab === 'ETHICS' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs uppercase tracking-[0.12em] font-semibold text-slate-500 dark:text-slate-400 mb-3">
                Scenario Bank (Launch Interrupt Modal)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {ETHICAL_DILEMMAS.map((d) => {
                  const alreadyLogged = combinedLog.some((e) => e.promptSummary === d.title);
                  return (
                    <div
                      key={d.id}
                      className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <p className="text-[11px] font-mono text-amber-800 dark:text-amber-400">
                          {d.category.replace(/_/g, ' ')}
                        </p>
                        <h4 className="text-sm font-semibold mt-0.5">{d.title}</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-3">
                          {d.scenario}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpenDilemmaId(d.id)}
                        className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-amber-700 cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        {alreadyLogged ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Review Again
                          </>
                        ) : (
                          'Open Interrupt Modal'
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-xs uppercase tracking-[0.12em] font-semibold text-slate-500 dark:text-slate-400">
                Permanent Ethics &amp; Compliance Register
              </h3>
              {combinedLog.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No ethical decisions logged yet.</p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {combinedLog.map((entry) => (
                    <div key={entry.id} className="py-3 text-xs space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold flex items-center gap-1.5">
                          {entry.compliant ? (
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                          )}
                          {entry.promptSummary}
                        </span>
                        <span className="font-mono text-slate-500 tabular-nums">
                          Cycle #{entry.cycle} · Rep {entry.reputationDelta >= 0 ? '+' : ''}
                          {entry.reputationDelta} · Clean Book {entry.cleanBookDelta >= 0 ? '+' : ''}
                          {entry.cleanBookDelta}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        Decision: <strong>{entry.decisionTaken}</strong> — {entry.consequenceNote}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {activeDilemma && (
        <EthicalDilemmaModal
          dilemma={activeDilemma}
          currentCycle={currentCycle}
          onResolve={handleDilemmaResolved}
          onClose={() => setOpenDilemmaId(null)}
        />
      )}
    </section>
  );
};

export default EthicsAndPostMortem;
