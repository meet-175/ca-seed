/**
 * Firm P&L, Borrowing/Margin Monitor & LP / Investor Relations Dashboard (`fmInter`).
 *
 * Includes:
 *   1. Desk / Firm P&L Statement — management fees, performance fees, research/data
 *      spend, team salaries, compliance costs, borrowing interest, net profit, and
 *      Capital Adequacy gauge powered by `computeCycleFirmPnl`.
 *   2. Borrowing & Margin-Call Monitor — draw/repay credit line, floating interest
 *      rate linked to RBI repo + Reputation/spread, and margin-call cushion.
 *   3. LP & Investor Relations Panel — active LPs, redemption requests (liquidate
 *      vs. invoke gate), Quarterly LP Letter composer, pitch new capital with a
 *      Side-Letter Trade-Off Modal, and portable Book of Reports browser with export.
 *
 * Zero hidden answer-key fields are accessed or rendered.
 */

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  Download,
  Landmark,
  Mail,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import type {
  DeliverableType,
  LimitedPartner,
  PlayerDeskState,
} from '../../types/fmInter/core';
import { exportBookSummary } from './engine/careerStore';
import {
  ACTION_SLOT_COSTS,
  DEFAULT_ACTION_SLOTS_PER_CYCLE,
} from './engine/careerStore';
import {
  computeCycleFirmPnl,
  pitchNewLpCapital,
  processLpBehaviour,
  resolveRedemptionDecision,
  type LpArchetype,
  type LpRedemptionRequest,
  type PitchNewLpResult,
  type RedemptionDecisionResult,
} from './engine/firmPnlAndLpEngine';

// ---------------------------------------------------------------------------
// Public Types
// ---------------------------------------------------------------------------

export interface FirmAndLpDashboardProps {
  deskState: PlayerDeskState;
  cycleReturnPct?: number;
  channelChecksCount?: number;
  onAdjustBorrowing?: (deltaCr: number) => void;
  onResolveRedemption?: (result: RedemptionDecisionResult, request: LpRedemptionRequest) => void;
  onSubmitLpLetter?: (letterText: string, qualityScore: number) => void;
  onAddNewLp?: (result: PitchNewLpResult) => void;
  onConsumeActionSlot?: (actionKey: keyof typeof ACTION_SLOT_COSTS) => boolean;
}

const fmtCr = (n: number, d = 2): string =>
  `₹${Number.isFinite(n) ? n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }) : '0.00'} Cr`;

const fmtPct = (n: number, d = 2): string =>
  `${Number.isFinite(n) ? n.toFixed(d) : '0.00'}%`;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const FirmAndLpDashboard: React.FC<FirmAndLpDashboardProps> = ({
  deskState,
  cycleReturnPct = 3.2,
  channelChecksCount = 0,
  onAdjustBorrowing,
  onResolveRedemption,
  onSubmitLpLetter,
  onAddNewLp,
  onConsumeActionSlot,
}) => {
  const [statusNote, setStatusNote] = useState<string | null>(null);

  // Borrowing controls
  const [borrowStepCr, setBorrowStepCr] = useState(5);

  // LP Letter composer
  const [lpLetterDraft, setLpLetterDraft] = useState('');
  const [lpLetterSentCycle, setLpLetterSentCycle] = useState<number | null>(null);

  // New LP Pitch & Side-Letter Modal
  const [pitchArchetype, setPitchArchetype] = useState<LpArchetype>('INSTITUTION');
  const [pitchAmountCr, setPitchAmountCr] = useState(25);
  const [pitchResult, setPitchResult] = useState<PitchNewLpResult | null>(null);
  const [showSideLetterModal, setShowSideLetterModal] = useState(false);

  // Local LP redemption resolution tracking
  const [resolvedRedemptionIds, setResolvedRedemptionIds] = useState<Record<string, string>>({});

  // Book of Reports filter
  const [reportFilterType, setReportFilterType] = useState<DeliverableType | 'ALL'>('ALL');
  const [reportQuery, setReportQuery] = useState('');

  // --- Engine computations ---
  const firmPnl = useMemo(
    () =>
      computeCycleFirmPnl(deskState, {
        cycleReturnPct,
        channelChecksCount,
      }),
    [deskState, cycleReturnPct, channelChecksCount]
  );

  const lpBehaviour = useMemo(() => {
    const breachedHolds = deskState.portfolio.filter(
      (p) =>
        p.status === 'ACTIVE' &&
        p.holdMemo &&
        deskState.currentCycle > p.holdMemo.lockedAtCycle + p.holdMemo.horizonCycles
    ).length;
    return processLpBehaviour(
      deskState.lps,
      cycleReturnPct,
      deskState.reputation,
      deskState.cleanBookScore,
      breachedHolds,
      { lpReportingScore: lpLetterSentCycle === deskState.currentCycle ? 92 : 76 }
    );
  }, [deskState, cycleReturnPct, lpLetterSentCycle]);

  const availableLineCr = Math.max(0, deskState.borrowingLineCr - deskState.borrowedAmountCr);
  const marginCushionPct = useMemo(() => {
    if (deskState.borrowedAmountCr <= 0) return 100;
    const equityRatio =
      (firmPnl.equityNavCr / Math.max(1, firmPnl.equityNavCr + deskState.borrowedAmountCr)) * 100;
    return Math.round(Math.max(0, equityRatio - 25) * 10) / 10; // cushion above 25% maintenance floor
  }, [deskState.borrowedAmountCr, firmPnl.equityNavCr]);

  const repRateDiscountBps = Math.max(0, Math.round((deskState.reputation - 50) * 2.5));

  const filteredReports = useMemo(() => {
    const q = reportQuery.trim().toLowerCase();
    return deskState.bookOfReports.filter((r) => {
      if (reportFilterType !== 'ALL' && r.deliverableType !== reportFilterType) return false;
      if (q) {
        const hay = `${r.title} ${r.thesisSummary} ${r.deliverableType} ${r.companyId ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [deskState.bookOfReports, reportFilterType, reportQuery]);

  // --- Handlers ---
  const handleDraw = () => {
    const amt = Math.min(availableLineCr, Math.max(0, borrowStepCr));
    if (amt <= 0) {
      setStatusNote('No available borrowing headroom left on the credit line.');
      return;
    }
    onAdjustBorrowing?.(amt);
    setStatusNote(`Drew ${fmtCr(amt, 1)} from credit line at ${fmtPct(deskState.borrowingCostPct)}.`);
  };

  const handleRepay = () => {
    const amt = Math.min(deskState.borrowedAmountCr, Math.max(0, borrowStepCr));
    if (amt <= 0) {
      setStatusNote('No outstanding debt balance to repay.');
      return;
    }
    onAdjustBorrowing?.(-amt);
    setStatusNote(`Repaid ${fmtCr(amt, 1)} toward credit line.`);
  };

  const handleRedemptionAction = (
    req: LpRedemptionRequest,
    decision: 'LIQUIDATE' | 'INVOKE_GATE'
  ) => {
    const lp: LimitedPartner | undefined = deskState.lps.find((x) => x.lpId === req.lpId);
    if (!lp) return;
    const res = resolveRedemptionDecision(lp, req, decision);
    setResolvedRedemptionIds((prev) => ({ ...prev, [req.requestId]: decision }));
    setStatusNote(res.note);
    onResolveRedemption?.(res, req);
  };

  const canSendLpLetter = deskState.actionSlotsRemaining >= ACTION_SLOT_COSTS.LP_LETTER;
  const canPitchLp = deskState.actionSlotsRemaining >= ACTION_SLOT_COSTS.LP_PITCH;

  const handleSendLpLetter = () => {
    const text = lpLetterDraft.trim();
    if (text.length < 30) {
      setStatusNote('Draft at least 30 characters explaining performance, risk, and outlook.');
      return;
    }
    if (onConsumeActionSlot && !onConsumeActionSlot('LP_LETTER')) {
      setStatusNote(
        `Need ${ACTION_SLOT_COSTS.LP_LETTER} action slot to issue LP letter (${deskState.actionSlotsRemaining}/${DEFAULT_ACTION_SLOTS_PER_CYCLE} remaining).`
      );
      return;
    }
    const score = Math.min(98, Math.round(62 + Math.min(28, text.length / 8) + deskState.cleanBookScore * 0.08));
    setLpLetterSentCycle(deskState.currentCycle);
    onSubmitLpLetter?.(text, score);
    setStatusNote(`Quarterly LP Letter issued for Cycle #${deskState.currentCycle} (Clarity Score: ${score}/100 · −${ACTION_SLOT_COSTS.LP_LETTER} slot).`);
  };

  const handlePitchCapital = () => {
    if (onConsumeActionSlot && !onConsumeActionSlot('LP_PITCH')) {
      setStatusNote(
        `Need ${ACTION_SLOT_COSTS.LP_PITCH} action slots to pitch new LP capital (${deskState.actionSlotsRemaining}/${DEFAULT_ACTION_SLOTS_PER_CYCLE} remaining).`
      );
      return;
    }
    const pitchScore = Math.round(
      Math.min(98, 55 + deskState.reputation * 0.25 + (lpLetterSentCycle === deskState.currentCycle ? 12 : 0))
    );
    const res = pitchNewLpCapital(deskState, pitchScore, {
      targetArchetype: pitchArchetype,
      requestedAmountCr: pitchAmountCr,
      acceptSideLetter: false,
    });
    setPitchResult(res);
    if (res.sideLetterOffer) {
      setShowSideLetterModal(true);
    } else if (res.approved) {
      onAddNewLp?.(res);
      setStatusNote(`New ${pitchArchetype} commitment approved: ${fmtCr(res.offeredCommitmentCr, 1)} (−${ACTION_SLOT_COSTS.LP_PITCH} slots).`);
    } else {
      setStatusNote(`Pitch deferred — readiness score ${res.readinessScore}/${res.thresholdRequired} (−${ACTION_SLOT_COSTS.LP_PITCH} slots).`);
    }
  };

  const handleSideLetterChoice = (accept: boolean) => {
    if (!pitchResult) return;
    const finalRes = accept
      ? pitchNewLpCapital(deskState, Math.round(55 + deskState.reputation * 0.25 + 10), {
          targetArchetype: pitchArchetype,
          requestedAmountCr: pitchAmountCr,
          acceptSideLetter: true,
        })
      : { ...pitchResult, approved: false };
    setShowSideLetterModal(false);
    setPitchResult(finalRes);
    if (accept && finalRes.approved) {
      onAddNewLp?.(finalRes);
      setStatusNote(
        `Accepted side letter (${finalRes.sideLetterOffer?.label}) for ${fmtCr(finalRes.offeredCommitmentCr, 1)}.`
      );
    } else {
      setStatusNote('Declined side-letter concessions. Fee schedule preserved.');
    }
  };

  const handleExportBook = () => {
    const summary = exportBookSummary(deskState);
    const blob = new Blob([JSON.stringify(summary, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fm-inter-book-${deskState.careerState.firmName.toLowerCase().replace(/\s+/g, '-')}-c${deskState.currentCycle}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusNote('Exported portable Book of Reports summary (JSON).');
  };

  const carPct = firmPnl.capitalAdequacy.capitalAdequacyRatioPct;
  const carColor =
    firmPnl.capitalAdequacy.status === 'HEALTHY'
      ? 'bg-emerald-600'
      : firmPnl.capitalAdequacy.status === 'WARNING'
      ? 'bg-amber-600'
      : 'bg-rose-600';

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
            Firm Economics &amp; Fiduciary Governance
          </p>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight mt-0.5">
            Firm P&amp;L, Credit Line &amp; LP Relations
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-400">
          <span>
            AUM <strong className="font-mono text-slate-900 dark:text-slate-100">{fmtCr(firmPnl.aumCr, 1)}</strong>
          </span>
          <span>
            Net P&amp;L{' '}
            <strong
              className={`font-mono ${
                firmPnl.netOperatingPnlCr >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {firmPnl.netOperatingPnlCr >= 0 ? '+' : ''}
              {fmtCr(firmPnl.netOperatingPnlCr)}
            </strong>
          </span>
          <span>
            CAR <strong className="font-mono text-slate-900 dark:text-slate-100">{carPct.toFixed(1)}%</strong>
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
        {/* 1. FIRM P&L + CAPITAL ADEQUACY & 2. BORROWING MONITOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* P&L Statement */}
          <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-semibold">Desk / Firm P&amp;L (Cycle #{firmPnl.cycle})</h3>
              <span className="font-mono text-[11px] text-slate-500">
                Status: <strong>{firmPnl.capitalAdequacy.status}</strong>
              </span>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs font-mono tabular-nums">
              {[
                ['Management Fees', firmPnl.revenue.managementFeeCr, 'pos'],
                ['Performance Fees (above hurdle)', firmPnl.revenue.performanceFeeCr, 'pos'],
                ['Advisory / Mandate Fees', firmPnl.revenue.advisoryFeesCr, 'pos'],
                ['Research & Channel Checks', -firmPnl.costs.researchCostCr, 'neg'],
                [`Team Salaries (${firmPnl.costs.hiredAnalystsL3Plus} L3+ analysts)`, -firmPnl.costs.teamSalariesCr, 'neg'],
                ['Compliance & Audit Costs', -firmPnl.costs.complianceCostCr, 'neg'],
                ['Borrowing Interest Expense', -firmPnl.costs.borrowingInterestCr, 'neg'],
                ['Fixed Desk Overhead', -firmPnl.costs.fixedOverheadCr, 'neg'],
              ].map(([label, val, sign]) => (
                <div key={String(label)} className="px-4 py-2 flex items-center justify-between gap-2">
                  <span className="font-sans text-slate-700 dark:text-slate-300">{label}</span>
                  <span className={sign === 'pos' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'}>
                    {Number(val) >= 0 ? '+' : ''}
                    {fmtCr(Number(val))}
                  </span>
                </div>
              ))}
              <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/40 flex items-center justify-between font-semibold text-sm">
                <span className="font-sans">Net Operating Profit / (Loss)</span>
                <span
                  className={
                    firmPnl.netOperatingPnlCr >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }
                >
                  {firmPnl.netOperatingPnlCr >= 0 ? '+' : ''}
                  {fmtCr(firmPnl.netOperatingPnlCr)}
                </span>
              </div>
            </div>

            {/* Capital Adequacy Gauge */}
            <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex justify-between text-xs tabular-nums">
                <span className="font-semibold">Capital Adequacy Ratio (CAR)</span>
                <span className="font-mono font-semibold">
                  {carPct.toFixed(1)}% (Buffer: {fmtCr(firmPnl.capitalAdequacy.actualBufferCr, 1)})
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all ${carColor}`}
                  style={{ width: `${Math.min(100, Math.max(4, carPct * 2.5))}%` }}
                />
              </div>
              {firmPnl.capitalAdequacy.alerts.length > 0 && (
                <div className="space-y-1 text-[11px] text-rose-700 dark:text-rose-400">
                  {firmPnl.capitalAdequacy.alerts.map((a) => (
                    <p key={a} className="flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      {a}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Borrowing & Margin-Call Monitor */}
          <div className="lg:col-span-5 p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Landmark className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              Borrowing &amp; Margin-Call Monitor
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
              <div>
                <span className="block font-sans text-[11px] text-slate-500">Drawn Debt</span>
                <strong className="text-base">{fmtCr(deskState.borrowedAmountCr, 1)}</strong>
              </div>
              <div>
                <span className="block font-sans text-[11px] text-slate-500">Credit Line Limit</span>
                <strong className="text-base">{fmtCr(deskState.borrowingLineCr, 1)}</strong>
              </div>
              <div>
                <span className="block font-sans text-[11px] text-slate-500">Floating Rate</span>
                <strong className="text-sm text-amber-800 dark:text-amber-400">
                  {fmtPct(deskState.borrowingCostPct)}
                </strong>
              </div>
              <div>
                <span className="block font-sans text-[11px] text-slate-500">Margin Cushion</span>
                <strong
                  className={`text-sm ${
                    marginCushionPct < 15
                      ? 'text-rose-700 dark:text-rose-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {marginCushionPct.toFixed(1)}%
                </strong>
              </div>
            </div>

            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Pricing: RBI Repo <strong>{deskState.macroRegime.repoRatePct.toFixed(2)}%</strong> +
              credit spread {deskState.macroRegime.creditSpreadBps} bps − Reputation discount{' '}
              <strong>{repRateDiscountBps} bps</strong>. Margin call triggers below 25% equity ratio.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <input
                type="number"
                min={1}
                step={1}
                value={borrowStepCr}
                onChange={(e) => setBorrowStepCr(Number(e.target.value))}
                aria-label="Borrowing adjustment amount in crore"
                className="w-24 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-mono"
              />
              <button
                type="button"
                onClick={handleDraw}
                className="px-3 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold cursor-pointer"
              >
                Draw Line
              </button>
              <button
                type="button"
                onClick={handleRepay}
                className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Repay Debt
              </button>
              <span className="text-[11px] font-mono text-slate-500 ml-auto">
                Avail: {fmtCr(availableLineCr, 1)}
              </span>
            </div>
          </div>
        </div>

        {/* 3. LP & INVESTOR RELATIONS */}
        <div className="space-y-5 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              Limited Partners &amp; Investor Relations ({deskState.lps.length})
            </h3>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Avg Satisfaction: <strong>{lpBehaviour.averageSatisfactionAfter.toFixed(0)}/100</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {deskState.lps.map((lp) => (
              <div
                key={lp.lpId}
                className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold">{lp.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {lp.type.replace(/_/g, ' ')} · {lp.mandateStyle.replace(/_/g, ' ')}
                    </div>
                  </div>
                  <span className="font-mono font-semibold tabular-nums">
                    {fmtCr(lp.committedCapitalCr, 1)}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400">
                  <span>Satisfaction: {lp.satisfaction}/100</span>
                  <span className={lp.redemptionRiskPct >= 40 ? 'text-rose-700 dark:text-rose-400 font-semibold' : ''}>
                    Redemp. Risk: {lp.redemptionRiskPct}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Redemption Requests */}
          {lpBehaviour.redemptionRequests.length > 0 && (
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" /> Pending LP Redemption Requests
              </div>
              {lpBehaviour.redemptionRequests.map((req) => {
                const picked = resolvedRedemptionIds[req.requestId];
                return (
                  <div
                    key={req.requestId}
                    className="p-3.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/20 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-semibold">
                        {req.lpName} requests {fmtCr(req.requestedAmountCr, 1)} ({req.requestedPct}%)
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">
                        {req.triggerReasons.join(' · ')}
                      </p>
                    </div>
                    {picked ? (
                      <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {picked}
                      </span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleRedemptionAction(req, 'LIQUIDATE')}
                          className="px-3 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white font-semibold cursor-pointer"
                        >
                          Liquidate
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRedemptionAction(req, 'INVOKE_GATE')}
                          className="px-3 py-1.5 rounded-md border border-rose-400 dark:border-rose-700 font-semibold cursor-pointer"
                        >
                          Invoke Gate
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Quarterly LP Letter + Pitch New Capital */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-semibold flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                Quarterly LP Letter (Cycle #{deskState.currentCycle})
              </div>
              <textarea
                rows={3}
                value={lpLetterDraft}
                onChange={(e) => setLpLetterDraft(e.target.value)}
                placeholder="Explain attribution, risk adjustments, cash buffer, and next-cycle priorities honestly..."
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={handleSendLpLetter}
                disabled={!canSendLpLetter}
                className="px-4 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {lpLetterSentCycle === deskState.currentCycle
                  ? `Update & Re-send Letter (${ACTION_SLOT_COSTS.LP_LETTER} slot)`
                  : `Issue LP Letter (${ACTION_SLOT_COSTS.LP_LETTER} slot)`}
              </button>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-semibold">Pitch New LP Capital</div>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-[11px] text-slate-500">
                  Target Archetype
                  <select
                    value={pitchArchetype}
                    onChange={(e) => setPitchArchetype(e.target.value as LpArchetype)}
                    className="w-full mt-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs"
                  >
                    <option value="FAMILY_OFFICE">Family Office</option>
                    <option value="HNI">HNI Pool</option>
                    <option value="INSTITUTION">Institution</option>
                  </select>
                </label>
                <label className="text-[11px] text-slate-500">
                  Ask Amount (Cr)
                  <input
                    type="number"
                    min={5}
                    step={5}
                    value={pitchAmountCr}
                    onChange={(e) => setPitchAmountCr(Number(e.target.value))}
                    className="w-full mt-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-mono"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={handlePitchCapital}
                disabled={!canPitchLp}
                className="px-4 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Run Fundraising Pitch ({ACTION_SLOT_COSTS.LP_PITCH} slots)
              </button>
              {pitchResult && (
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Readiness {pitchResult.readinessScore}/{pitchResult.thresholdRequired} ·{' '}
                  {pitchResult.feedback[0]}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 4. PORTABLE BOOK OF REPORTS */}
        <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <BookMarked className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              Permanent Book of Reports ({deskState.bookOfReports.length})
            </h3>
            <button
              type="button"
              onClick={handleExportBook}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-amber-700 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export JSON
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={reportQuery}
              onChange={(e) => setReportQuery(e.target.value)}
              placeholder="Search filed reports..."
              className="flex-1 min-w-[200px] rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs"
            />
            <select
              value={reportFilterType}
              onChange={(e) => setReportFilterType(e.target.value as DeliverableType | 'ALL')}
              className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs"
            >
              <option value="ALL">All Deliverable Types</option>
              <option value="EQUITY_VALUATION">Equity Valuation</option>
              <option value="CREDIT_RESEARCH">Credit Research</option>
              <option value="MACRO_ANALYSIS">Macro Brief</option>
              <option value="MA_PITCHBOOK">M&amp;A Pitchbook</option>
              <option value="REGULATORY_FILING">Regulatory Filings</option>
            </select>
          </div>

          {filteredReports.length === 0 ? (
            <p className="text-xs text-slate-500 italic">No reports filed in this filter yet.</p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {filteredReports.map((r) => (
                <div key={r.reportId} className="py-3 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <div>
                    <div className="font-semibold">{r.title}</div>
                    <div className="text-[11px] text-slate-500">
                      {r.deliverableType.replace(/_/g, ' ')} · Cycle #{r.createdAtCycle} · Stance: {r.stance}
                    </div>
                  </div>
                  <div className="font-mono tabular-nums text-right">
                    <strong>{r.score !== undefined ? `${r.score}/100` : r.status}</strong>
                    {r.reputationDelta !== undefined && (
                      <span className="block text-[10px] text-slate-500">
                        Rep {r.reputationDelta >= 0 ? '+' : ''}
                        {r.reputationDelta}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Side-Letter Trade-Off Modal */}
      {showSideLetterModal && pitchResult?.sideLetterOffer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Side-Letter Trade-Off Modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-editorial text-lg font-semibold">Side-Letter Trade-Off</h3>
              <button
                type="button"
                onClick={() => handleSideLetterChoice(false)}
                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <p className="font-semibold text-sm">{pitchResult.sideLetterOffer.label}</p>
              <p className="text-slate-600 dark:text-slate-400">
                {pitchResult.sideLetterOffer.description}
              </p>
              <div className="grid grid-cols-2 gap-3 font-mono tabular-nums pt-2">
                <div>
                  <span className="block font-sans text-slate-500">Mgmt Fee Discount</span>
                  <strong>−{pitchResult.sideLetterOffer.mgmtFeeDiscountBps} bps</strong>
                </div>
                <div>
                  <span className="block font-sans text-slate-500">Perf Fee Discount</span>
                  <strong>−{pitchResult.sideLetterOffer.perfFeeDiscountBps} bps</strong>
                </div>
                <div>
                  <span className="block font-sans text-slate-500">Lock-Up Cycles</span>
                  <strong>{pitchResult.sideLetterOffer.lockUpCycles} cycles</strong>
                </div>
                <div>
                  <span className="block font-sans text-slate-500">Co-Invest Priority</span>
                  <strong>{pitchResult.sideLetterOffer.coInvestPriority ? 'Yes' : 'No'}</strong>
                </div>
              </div>
              <p className="text-[11px] text-amber-800 dark:text-amber-300 pt-1">
                Covenant: {pitchResult.sideLetterOffer.governanceCovenant}
              </p>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => handleSideLetterChoice(false)}
                  className="px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 font-semibold cursor-pointer"
                >
                  Decline Concessions
                </button>
                <button
                  type="button"
                  onClick={() => handleSideLetterChoice(true)}
                  className="px-4 py-2 rounded-md bg-slate-900 dark:bg-amber-600 text-white font-semibold cursor-pointer"
                >
                  Accept Side Letter &amp; Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FirmAndLpDashboard;
