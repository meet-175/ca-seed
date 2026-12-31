/**
 * Career Ladder, Team Delegation & Firm-Switch Negotiator (`fmInter`).
 *
 * Includes:
 *   1. L1–L8 Career Progression Ladder — current rung, Promotion Points (PP)
 *      breakdown across all 7 syllabus weights, tenure cycles, Book deliverable
 *      checklist, L5+ Sponsorship & Partner-Track eligibility, and warnings/
 *      stagnation alerts.
 *   2. Team Delegation Panel (L3+) — hire/fire analysts with skill & reliability
 *      profiles, delegate screening tasks with mandatory review-check toggle, and
 *      live Firm Culture score.
 *   3. Firm-Switch Negotiator (T1–T4) — exact trade-off table computed via
 *      `evaluateFirmSwitch` (level change, tenure reset, 1-cycle probation,
 *      capital mandate shift, poaching stigma, and Clean Book +1 lateral jump).
 *
 * Zero hidden answer-key fields are accessed or rendered.
 */

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRightLeft,
  CheckCircle2,
  Lock,
  ShieldCheck,
  UserMinus,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  CAREER_LEVEL_TITLES,
  FIRM_TIER_LABELS,
  type CareerLevel,
  type DeliverableType,
  type FirmTier,
  type PlayerDeskState,
  type TeamAnalyst,
} from '../../types/fmInter/core';
import { LEVEL_CONFIG } from './engine/careerStore';
import {
  PP_WEIGHTS,
  checkPartnerTrackEligibility,
  computeCleanBookScore,
  computePromotionPoints,
  evaluateFirmSwitch,
  type FirmSwitchResult,
} from './engine/careerAndEthicsEngine';
import { computeCohortRanking } from './engine/peerRankingEngine';

// ---------------------------------------------------------------------------
// Public Types & Static Candidate Pool
// ---------------------------------------------------------------------------

export interface AnalystProfile {
  id: string;
  name: string;
  specialty: string;
  skill: number; // 0–100
  reliability: number; // 0–100
  salaryCrPerCycle: number;
}

export interface DelegatedTaskItem {
  taskId: string;
  title: string;
  assigneeName: string;
  reviewCheckEnabled: boolean;
  outputQuality: number;
  errorProbabilityPct: number;
  slotCost: number;
  reviewSlotCost: number;
  status: 'IN_PROGRESS' | 'REVIEWED';
  riskNote: string;
}

export interface CareerAndFirmSwitchViewProps {
  deskState: PlayerDeskState;
  accumulatedPp?: number;
  sponsorEndorsed?: boolean;
  onSwitchFirm?: (nextState: PlayerDeskState, result: FirmSwitchResult) => void;
  onCultureChange?: (newCultureScore: number) => void;
  onTeamChange?: (nextTeam: TeamAnalyst[], nextCultureScore: number, slotCost: number) => boolean | void;
}

const LEVELS: readonly CareerLevel[] = [1, 2, 3, 4, 5, 6, 7, 8];
const FIRM_TIERS: readonly FirmTier[] = [
  'T1_BOUTIQUE',
  'T2_MID_DOMESTIC',
  'T3_LARGE_DOMESTIC',
  'T4_GLOBAL',
];

const TIER_OFFER_NAMES: Record<FirmTier, string> = {
  T1_BOUTIQUE: 'Deccan Alpha PMS',
  T2_MID_DOMESTIC: 'Vindhya Domestic AMC',
  T3_LARGE_DOMESTIC: 'Surya Institutional Partners',
  T4_GLOBAL: 'Meridian Global Capital',
};

const ANALYST_POOL: ReadonlyArray<TeamAnalyst> = [
  {
    analystId: 'AN-1',
    name: 'Meera Kulkarni',
    sectorSpecialty: 'Forensic Accounting & RPTs',
    skillScore: 86,
    reliabilityScore: 91,
    salaryCrPerCycle: 0.45,
    delegationCostPerTask: 1,
    hiredAtCycle: 1,
    status: 'ACTIVE',
    loyaltyScore: 80,
  },
  {
    analystId: 'AN-2',
    name: 'Rohan Deshmukh',
    sectorSpecialty: 'DCF & Peer Multiples',
    skillScore: 82,
    reliabilityScore: 76,
    salaryCrPerCycle: 0.38,
    delegationCostPerTask: 1,
    hiredAtCycle: 1,
    status: 'ACTIVE',
    loyaltyScore: 74,
  },
  {
    analystId: 'AN-3',
    name: 'Ananya Nair',
    sectorSpecialty: 'Credit & Working Capital',
    skillScore: 79,
    reliabilityScore: 88,
    salaryCrPerCycle: 0.36,
    delegationCostPerTask: 1,
    hiredAtCycle: 1,
    status: 'ACTIVE',
    loyaltyScore: 78,
  },
  {
    analystId: 'AN-4',
    name: 'Siddharth Iyer',
    sectorSpecialty: 'Macro & Sector Rotation',
    skillScore: 74,
    reliabilityScore: 70,
    salaryCrPerCycle: 0.3,
    delegationCostPerTask: 1,
    hiredAtCycle: 1,
    status: 'ACTIVE',
    loyaltyScore: 68,
  },
  {
    analystId: 'AN-5',
    name: 'Kabir Malhotra',
    sectorSpecialty: 'Fast Screening & Spreads',
    skillScore: 68,
    reliabilityScore: 62,
    salaryCrPerCycle: 0.24,
    delegationCostPerTask: 1,
    hiredAtCycle: 1,
    status: 'ACTIVE',
    loyaltyScore: 62,
  },
];

const SCREENING_TEMPLATES = [
  '3-Year Ratio & DuPont Spread',
  'Note 18 Related-Party & Footnote Audit',
  'Working Capital Operating Cycle Check',
  'Peer P/E & EV/EBITDA Comps Pull',
];

const REQUIRED_DELIVERABLES: ReadonlyArray<{ type: DeliverableType; label: string }> = [
  { type: 'EQUITY_VALUATION', label: 'Equity Valuation' },
  { type: 'CREDIT_RESEARCH', label: 'Credit Research' },
  { type: 'MACRO_ANALYSIS', label: 'Macro Brief' },
  { type: 'MA_PITCHBOOK', label: 'M&A Pitchbook' },
  { type: 'REGULATORY_FILING', label: 'Regulatory Filings' },
];

const fmtCr = (n: number, d = 1): string =>
  `₹${Number.isFinite(n) ? n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }) : '0.0'} Cr`;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const CareerAndFirmSwitchView: React.FC<CareerAndFirmSwitchViewProps> = ({
  deskState,
  accumulatedPp,
  sponsorEndorsed = false,
  onSwitchFirm,
  onCultureChange,
  onTeamChange,
}) => {
  const { careerState } = deskState;
  const currentLevelCfg = LEVEL_CONFIG[careerState.level];
  const canDelegate = careerState.level >= 3;
  const isL8EndGame = careerState.level === 8;

  const [statusNote, setStatusNote] = useState<string | null>(null);

  // Team Delegation State (synced from deskState.team when populated)
  const [localTeam, setLocalTeam] = useState<TeamAnalyst[]>(() =>
    deskState.team.length > 0
      ? deskState.team
      : canDelegate
        ? [{ ...ANALYST_POOL[0], hiredAtCycle: deskState.currentCycle }]
        : []
  );
  const team = deskState.team.length > 0 ? deskState.team : localTeam;
  const [taskTitle, setTaskTitle] = useState(SCREENING_TEMPLATES[0]);
  const [assigneeId, setAssigneeId] = useState<string>(team[0]?.analystId ?? 'AN-1');
  const [mandatoryReview, setMandatoryReview] = useState<boolean>(true);
  const [delegatedTasks, setDelegatedTasks] = useState<DelegatedTaskItem[]>([]);
  const [churnEvents, setChurnEvents] = useState(0);

  // Firm Switch Preview Offers
  const firmOffers = useMemo(
    () =>
      FIRM_TIERS.filter((t) => t !== careerState.firmTier).map((tier) => ({
        tier,
        firmName: TIER_OFFER_NAMES[tier],
        result: evaluateFirmSwitch(deskState, tier, TIER_OFFER_NAMES[tier]),
      })),
    [deskState, careerState.firmTier]
  );

  // Live PP Breakdown from real engine & desk metrics
  const avgReportScore = useMemo(() => {
    const scored = deskState.bookOfReports.filter((r) => typeof r.score === 'number');
    if (scored.length === 0) return 68;
    return Math.round(
      scored.reduce((s, r) => s + (r.score ?? 0), 0) / scored.length
    );
  }, [deskState.bookOfReports]);

  const ppResult = useMemo(
    () =>
      computePromotionPoints({
        calculationAccuracy: Math.min(100, avgReportScore + 2),
        methodAppropriateness: avgReportScore,
        assumptionEvidenceQuality: Math.min(100, deskState.cleanBookScore),
        decisionQuality: Math.min(100, Math.round(60 + deskState.reputation * 0.35)),
        bookDocumentationQuality: Math.min(
          100,
          Math.round(45 + deskState.bookOfReports.length * 9)
        ),
        reputationDelta: Math.round((deskState.reputation - 50) / 5),
        riskDiscipline: Math.min(100, Math.round(deskState.cleanBookScore * 0.95)),
      }),
    [avgReportScore, deskState.cleanBookScore, deskState.reputation, deskState.bookOfReports.length]
  );

  const partnerTrack = useMemo(
    () =>
      checkPartnerTrackEligibility(
        deskState.ethicalLog,
        deskState.cleanBookScore,
        deskState.reputation
      ),
    [deskState.ethicalLog, deskState.cleanBookScore, deskState.reputation]
  );

  const displayPp = accumulatedPp ?? Math.round(ppResult.totalPp * Math.max(1, careerState.cyclesAtCurrentLevel));
  const filedTypes = useMemo(
    () => new Set(deskState.bookOfReports.map((r) => r.deliverableType)),
    [deskState.bookOfReports]
  );

  const hiredAnalysts = team.filter((a) => a.status !== 'TERMINATED');
  const avgLoyalty =
    hiredAnalysts.length > 0
      ? hiredAnalysts.reduce((s, a) => s + a.loyaltyScore, 0) / hiredAnalysts.length
      : 70;

  // Firm Culture score (0–100) incorporating analyst loyaltyScore
  const unreviewedCount = delegatedTasks.filter((t) => !t.reviewCheckEnabled).length;
  const cultureScore = Math.max(
    15,
    Math.min(
      100,
      Math.round(
        52 +
          avgLoyalty * 0.25 +
          (deskState.cleanBookScore - 70) * 0.4 -
          unreviewedCount * 6 -
          churnEvents * 4 +
          delegatedTasks.filter((t) => t.reviewCheckEnabled).length * 2
      )
    )
  );

  const stagnationAlert =
    careerState.level < 8 &&
    careerState.cyclesAtCurrentLevel >= Math.max(4, currentLevelCfg.minTenureCycles + 2);

  // --- Handlers ---
  const handleHireToggle = (candidate: TeamAnalyst) => {
    const existing = hiredAnalysts.find((a) => a.analystId === candidate.analystId);
    if (existing) {
      const nextTeam = hiredAnalysts.filter((a) => a.analystId !== candidate.analystId);
      const nextCulture = Math.max(15, cultureScore - 4);
      setLocalTeam(nextTeam);
      setChurnEvents((c) => c + 1);
      onTeamChange?.(nextTeam, nextCulture, 0);
      onCultureChange?.(nextCulture);
      setStatusNote(`Released ${candidate.name}. Team turnover nudged Firm Culture down slightly.`);
    } else {
      if (hiredAnalysts.length >= currentLevelCfg.teamSlots) {
        setStatusNote(
          `Team capacity reached (${currentLevelCfg.teamSlots} slot(s) at L${careerState.level}). Release an analyst or earn a promotion first.`
        );
        return;
      }
      const hiredAnalyst: TeamAnalyst = {
        ...candidate,
        hiredAtCycle: deskState.currentCycle,
        status: 'ACTIVE',
      };
      const nextTeam = [...hiredAnalysts, hiredAnalyst];
      setLocalTeam(nextTeam);
      setAssigneeId(hiredAnalyst.analystId);
      onTeamChange?.(nextTeam, cultureScore, 0);
      setStatusNote(
        `Hired ${hiredAnalyst.name} (${fmtCr(hiredAnalyst.salaryCrPerCycle, 2)}/cycle · loyalty ${hiredAnalyst.loyaltyScore}).`
      );
    }
  };

  const handleDelegateTask = () => {
    const analyst =
      hiredAnalysts.find((a) => a.analystId === assigneeId) ?? hiredAnalysts[0];
    if (!analyst) {
      setStatusNote('Hire at least one analyst before delegating tasks.');
      return;
    }

    const reviewSlotCost = mandatoryReview ? (careerState.level >= 5 ? 0 : 1) : 0;
    const totalSlotCost = analyst.delegationCostPerTask + reviewSlotCost;
    if (deskState.actionSlotsRemaining < totalSlotCost) {
      setStatusNote(
        `Insufficient action slots: delegation needs ${totalSlotCost} slot(s) (${analyst.delegationCostPerTask} delegate${reviewSlotCost > 0 ? ` + ${reviewSlotCost} review` : ' + 0 review @ L5+'}), have ${deskState.actionSlotsRemaining}.`
      );
      return;
    }

    const randomFactor = 0.8 + Math.random() * 0.2;
    const baseQuality =
      analyst.skillScore * randomFactor * (analyst.reliabilityScore / 100);
    const reviewBonus = mandatoryReview ? Math.min(18, 8 + careerState.level) : 0;
    const outputQuality = Math.min(100, Math.round(baseQuality + reviewBonus));
    const burnoutErrorPenalty = deskState.burnoutFlag ? 20 : 0;
    const errorProbabilityPct = mandatoryReview
      ? 0
      : Math.min(100, Math.round(100 - analyst.reliabilityScore + burnoutErrorPenalty));

    const nextTeam = hiredAnalysts.map((a) =>
      a.analystId === analyst.analystId && mandatoryReview
        ? { ...a, loyaltyScore: Math.min(100, a.loyaltyScore + 2) }
        : a
    );
    const nextCulture = mandatoryReview
      ? Math.min(100, cultureScore + 2)
      : Math.max(15, cultureScore - 6);

    const ok = onTeamChange ? onTeamChange(nextTeam, nextCulture, totalSlotCost) : true;
    if (ok === false) return;

    setLocalTeam(nextTeam);
    onCultureChange?.(nextCulture);

    const item: DelegatedTaskItem = {
      taskId: `DLG-${Date.now().toString(36)}`,
      title: taskTitle,
      assigneeName: analyst.name,
      reviewCheckEnabled: mandatoryReview,
      outputQuality,
      errorProbabilityPct,
      slotCost: analyst.delegationCostPerTask,
      reviewSlotCost,
      status: mandatoryReview ? 'REVIEWED' : 'IN_PROGRESS',
      riskNote: mandatoryReview
        ? `Quality ${outputQuality}/100 (review bonus +${reviewBonus}) · ${analyst.name} loyalty +2 · review cost ${reviewSlotCost} slot(s).`
        : `Quality ${outputQuality}/100 · Unreviewed error probability: ${errorProbabilityPct}% ((100 − ${analyst.reliabilityScore})${burnoutErrorPenalty > 0 ? ' + 20% burnout' : ''}%).`,
    };
    setDelegatedTasks((prev) => [item, ...prev]);
    setStatusNote(
      mandatoryReview
        ? `Delegated "${taskTitle}" to ${analyst.name} (−${totalSlotCost} slot(s), quality ${outputQuality}/100, loyalty +2).`
        : `Delegated "${taskTitle}" without review (−${totalSlotCost} slot(s), error risk ${errorProbabilityPct}%).`
    );
  };

  const handleAcceptSwitch = (res: FirmSwitchResult) => {
    onSwitchFirm?.(res.nextStatePreview, res);
    setStatusNote(
      `Switched to ${res.targetFirmName} (${res.toTier.replace(/_/g, ' ')}) at L${res.newLevel}. Tenure reset to 0 · 1-cycle probation active.`
    );
  };

  const ppWeightRows: ReadonlyArray<{ label: string; weightPct: number; score: number }> = [
    { label: 'Calculation Accuracy', weightPct: PP_WEIGHTS.calculationAccuracy * 100, score: ppResult.breakdown.calculationAccuracy },
    { label: 'Method Appropriateness', weightPct: PP_WEIGHTS.methodAppropriateness * 100, score: ppResult.breakdown.methodAppropriateness },
    { label: 'Assumption & Evidence Quality', weightPct: PP_WEIGHTS.assumptionEvidenceQuality * 100, score: ppResult.breakdown.assumptionEvidenceQuality },
    { label: 'Decision Quality', weightPct: PP_WEIGHTS.decisionQuality * 100, score: ppResult.breakdown.decisionQuality },
    { label: 'Book / Documentation Quality', weightPct: PP_WEIGHTS.bookDocumentationQuality * 100, score: ppResult.breakdown.bookDocumentationQuality },
    { label: 'Reputation Delta', weightPct: PP_WEIGHTS.reputationDelta * 100, score: ppResult.breakdown.reputationDelta },
    { label: 'Risk Discipline', weightPct: PP_WEIGHTS.riskDiscipline * 100, score: ppResult.breakdown.riskDiscipline },
  ];

  const computedCleanBook = useMemo(
    () =>
      computeCleanBookScore(
        deskState.bookOfReports,
        deskState.ethicalLog,
        deskState.careerState.warningsCount,
        (deskState.missedTasksThisCycle ?? 0) +
          deskState.taskQueue.filter((t) => t.status === 'MISSED').length
      ),
    [
      deskState.bookOfReports,
      deskState.ethicalLog,
      deskState.careerState.warningsCount,
      deskState.missedTasksThisCycle,
      deskState.taskQueue,
    ]
  );
  const hasCleanBookJump = computedCleanBook.score >= 70;
  const cohortRanking = useMemo(() => computeCohortRanking(deskState, 100), [deskState]);

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
            Progression, Delegation &amp; Mobility
          </p>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight mt-0.5">
            Career Ladder &amp; Firm Switch Desk
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-400">
          <span>
            Rank <strong className="font-mono text-slate-900 dark:text-slate-100">L{careerState.level} · {careerState.currentTitle}</strong>
          </span>
          <span>
            Firm <strong className="text-slate-900 dark:text-slate-100">{careerState.firmName}</strong>
          </span>
          <span>
            Culture <strong className="font-mono text-slate-900 dark:text-slate-100">{cultureScore}/100</strong>
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 font-mono text-[11px] font-semibold text-amber-900 dark:text-amber-300">
            Rank #{cohortRanking.rank}/{cohortRanking.total} (top {cohortRanking.percentile}%)
          </span>
        </div>
      </div>

      {statusNote && (
        <div className="mx-6 mt-4 px-3.5 py-2 rounded-md border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-950 dark:text-amber-200 flex items-center justify-between gap-2">
          <span>{statusNote}</span>
          <button
            type="button"
            onClick={() => setStatusNote(null)}
            className="underline font-semibold cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="p-6 space-y-8">
        {/* 1. L1–L8 CAREER PROGRESSION LADDER */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">L1–L8 Career Progression Ladder</h3>
            <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
              PP: <strong>{displayPp} / {currentLevelCfg.ppThreshold}</strong> · Tenure:{' '}
              <strong>{careerState.cyclesAtCurrentLevel} / {currentLevelCfg.minTenureCycles}c</strong>
            </span>
          </div>

          {/* Warnings / Probation / Stagnation */}
          {(careerState.probationActive || careerState.warningsCount > 0 || stagnationAlert) && (
            <div className="p-3.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/25 text-xs text-rose-900 dark:text-rose-200 flex flex-wrap items-center gap-x-5 gap-y-1">
              {careerState.probationActive && (
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" /> Probation Active (1 cycle post-switch)
                </span>
              )}
              {careerState.warningsCount > 0 && (
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" /> Formal Warnings: {careerState.warningsCount}
                </span>
              )}
              {stagnationAlert && (
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" /> Stagnation Alert: {careerState.cyclesAtCurrentLevel} cycles at L{careerState.level}
                </span>
              )}
            </div>
          )}

          {/* 8-Rung Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {LEVELS.map((lvl) => {
              const meta = CAREER_LEVEL_TITLES[lvl];
              const cfg = LEVEL_CONFIG[lvl];
              const isCurrent = lvl === careerState.level;
              const isDone = lvl < careerState.level;
              const title =
                careerState.track === 'INVESTMENT'
                  ? meta.investmentTitle
                  : meta.advisoryCaTitle;
              return (
                <div
                  key={lvl}
                  className={`p-2.5 rounded-lg border text-xs space-y-1 ${
                    isCurrent
                      ? 'border-amber-700 bg-amber-50 dark:border-amber-500 dark:bg-amber-950/30'
                      : isDone
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/15'
                      : 'border-slate-200 dark:border-slate-800 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono font-semibold">
                    <span>L{lvl}</span>
                    {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    {cfg.sponsorshipRequired && !isDone && (
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                    )}
                  </div>
                  <div className="font-medium leading-tight text-[11px]">{title}</div>
                  <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                    {cfg.ppThreshold} PP · {cfg.minTenureCycles}c
                  </div>
                </div>
              );
            })}
          </div>

          {/* 7-Weight PP Breakdown + Book Checklist + Sponsorship */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">Promotion Points (PP) 7-Weight Breakdown</span>
                <span className="font-mono text-amber-800 dark:text-amber-400 font-semibold">
                  {ppResult.tierLabel.replace(/_/g, ' ')} · {ppResult.weightedScorePct.toFixed(1)}%
                </span>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {ppWeightRows.map((row) => (
                  <div key={row.label} className="py-1.5 flex items-center justify-between gap-2">
                    <span className="text-slate-700 dark:text-slate-300">
                      {row.label} <span className="text-slate-400 font-mono">({row.weightPct}%)</span>
                    </span>
                    <span className="font-mono font-semibold tabular-nums">
                      {row.score.toFixed(1)} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-xs font-semibold">Required Book Checklist</div>
                <div className="space-y-1.5 text-xs">
                  {REQUIRED_DELIVERABLES.map((d) => {
                    const ok = filedTypes.has(d.type);
                    return (
                      <div key={d.type} className="flex items-center justify-between">
                        <span>{d.label}</span>
                        <span
                          className={`font-mono text-[11px] font-semibold inline-flex items-center gap-1 ${
                            ok
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : null}
                          {ok ? 'Filed' : 'Pending'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                <div className="font-semibold">Sponsorship (L5+) &amp; Partner Track</div>
                <p className="text-slate-600 dark:text-slate-400">
                  IC Sponsor:{' '}
                  <strong>
                    {careerState.level >= 5
                      ? sponsorEndorsed
                        ? 'Endorsed'
                        : 'Pending Partner Sign-Off'
                      : 'Not required below L5'}
                  </strong>
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Partner Track:{' '}
                  <strong
                    className={
                      partnerTrack.eligible
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }
                  >
                    {partnerTrack.eligible ? 'Eligible' : 'Blocked'}
                  </strong>
                </p>
                {partnerTrack.blockingReasons.length > 0 && (
                  <p className="text-[11px] text-rose-700 dark:text-rose-400">
                    {partnerTrack.blockingReasons[0]}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2. TEAM DELEGATION PANEL (L3+) */}
        <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              Team Delegation Panel (L3+)
            </h3>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Slots: {hiredAnalysts.length}/{currentLevelCfg.teamSlots} · Culture: {cultureScore}/100
            </span>
          </div>

          {!canDelegate ? (
            <div className="p-4 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 flex items-center gap-2">
              <Lock className="w-4 h-4 shrink-0" />
              Team hiring and task delegation unlock at Career Level 3 (Senior Analyst / Assistant Manager).
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 space-y-2">
                {ANALYST_POOL.map((an) => {
                  const activeAn = hiredAnalysts.find((h) => h.analystId === an.analystId);
                  const hired = Boolean(activeAn);
                  const loyalty = activeAn?.loyaltyScore ?? an.loyaltyScore;
                  return (
                    <div
                      key={an.analystId}
                      className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-semibold">{an.name}</div>
                        <div className="text-[11px] text-slate-500">{an.sectorSpecialty}</div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums text-[11px]">
                        <span>Skill {an.skillScore}</span>
                        <span>Rel. {an.reliabilityScore}</span>
                        <span>Loyalty {loyalty}</span>
                        <span>{an.delegationCostPerTask} slot</span>
                        <span>{fmtCr(an.salaryCrPerCycle, 2)}/c</span>
                        <button
                          type="button"
                          onClick={() => handleHireToggle(an)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border font-sans text-xs font-semibold cursor-pointer ${
                            hired
                              ? 'border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400'
                              : 'border-slate-300 dark:border-slate-700 hover:border-amber-700'
                          }`}
                        >
                          {hired ? (
                            <>
                              <UserMinus className="w-3.5 h-3.5" /> Release
                            </>
                          ) : (
                            <>
                              <UserPlus className="w-3.5 h-3.5" /> Hire
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-5 p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                <div className="font-semibold">Delegate Screening Task</div>
                <select
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5"
                >
                  {SCREENING_TEMPLATES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <select
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                  className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5"
                >
                  {hiredAnalysts.map((a) => (
                    <option key={a.analystId} value={a.analystId}>
                      Assign: {a.name} (Skill {a.skillScore} · Rel. {a.reliabilityScore})
                    </option>
                  ))}
                </select>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mandatoryReview}
                    onChange={(e) => setMandatoryReview(e.target.checked)}
                    className="mt-0.5 accent-amber-700"
                  />
                  <span>
                    Review output before filing ({careerState.level >= 5 ? '0 slots at L5+' : '1 slot below L5'} · loyalty +2)
                  </span>
                </label>
                <button
                  type="button"
                  disabled={hiredAnalysts.length === 0}
                  onClick={handleDelegateTask}
                  className="px-4 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Delegate Task ({1 + (mandatoryReview && careerState.level < 5 ? 1 : 0)} slot{mandatoryReview && careerState.level < 5 ? 's' : ''})
                </button>

                {delegatedTasks.length > 0 && (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800 pt-2 border-t border-slate-200 dark:border-slate-800">
                    {delegatedTasks.slice(0, 3).map((dt) => (
                      <div key={dt.taskId} className="py-1.5 text-[11px]">
                        <div className="font-semibold">
                          {dt.title} → {dt.assigneeName}
                        </div>
                        <div className={dt.reviewCheckEnabled ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-800 dark:text-amber-400'}>
                          {dt.riskNote}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 3. FIRM-SWITCH NEGOTIATOR (T1–T4) */}
        <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              Firm-Switch Negotiator (T1–T4)
            </h3>
            <span
              className={`text-xs font-mono font-semibold ${
                hasCleanBookJump
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-500'
              }`}
            >
              Clean Book {Math.round(computedCleanBook.score)}%: {hasCleanBookJump ? '+1 Lateral Jump Eligible' : 'Need ≥70% for +1 Lateral Jump'}
            </span>
          </div>

          {isL8EndGame ? (
            <div className="p-4 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 text-xs text-amber-950 dark:text-amber-200 flex items-center gap-2">
              <Lock className="w-4 h-4 shrink-0" />
              Firm-switch is disabled in L8 Managing Partner / CIO mode (no higher tier). Complete your {careerState.endGameCycles ?? 20}-cycle firm arc to receive your Final Career Report.
            </div>
          ) : (
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-[0.06em] text-slate-500">
                  <th className="py-2.5 pl-4 pr-3 font-semibold">Offer / Tier</th>
                  <th className="py-2.5 px-3 font-semibold">Level Change</th>
                  <th className="py-2.5 px-3 font-semibold">Tenure / Probation</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Mandate Shift</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Rep Delta</th>
                  <th className="py-2.5 pl-3 pr-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {firmOffers.map(({ tier, firmName, result }) => (
                  <tr key={tier} className="align-top">
                    <td className="py-3 pl-4 pr-3">
                      <div className="font-semibold">{firmName}</div>
                      <div className="text-[11px] text-slate-500">
                        {FIRM_TIER_LABELS[tier].label} · {result.direction.replace(/_/g, ' ')}
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono tabular-nums">
                      <strong>
                        L{result.previousLevel} → L{result.newLevel}
                      </strong>
                      <span className="block text-[10px] text-slate-500">
                        ({result.levelDelta >= 0 ? '+' : ''}
                        {result.levelDelta} · {result.newTitle})
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono tabular-nums">
                      Reset to {result.tenureResetTo}c
                      <span className="block text-[10px] text-amber-800 dark:text-amber-400">
                        {result.probationCycles}-cycle probation
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      {fmtCr(result.previousCapitalMandateCr, 0)} →{' '}
                      <strong>{fmtCr(result.newCapitalMandateCr, 0)}</strong>
                    </td>
                    <td
                      className={`py-3 px-3 text-right font-mono tabular-nums font-semibold ${
                        result.netReputationDelta >= 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {result.netReputationDelta >= 0 ? '+' : ''}
                      {result.netReputationDelta}
                      {result.poachingStigmaPenalty > 0 && (
                        <span className="block text-[10px] font-normal text-rose-600">
                          −{result.poachingStigmaPenalty} stigma
                        </span>
                      )}
                    </td>
                    <td className="py-3 pl-3 pr-4 text-right">
                      <button
                        type="button"
                        disabled={!result.allowed}
                        onClick={() => handleAcceptSwitch(result)}
                        className="px-3 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer whitespace-nowrap"
                      >
                        Accept Offer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CareerAndFirmSwitchView;
