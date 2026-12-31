/**
 * Portfolio Risk, Patience & Correlation Dashboard (`fmInter`).
 *
 * Includes:
 *   1. Active Holdings Table — cost basis, current value, unrealised P&L, holding
 *      duration with STCG/LTCG indicator (12-month threshold), liquidity score,
 *      and quick action buttons (Stay, Hold Memo, Average Down, Divest, Merge,
 *      Dissolve, Alliance).
 *   2. Hold Patience & Milestone Tracker — locked Hold Memos, remaining patience
 *      cycles, conviction meter, upcoming milestones, and red alerts when any
 *      forced re-underwrite trigger fires.
 *   3. Portfolio Risk & Correlation Panel — factor-concentration bars (CYCLICAL,
 *      RATE_SENSITIVE, EXPORT, LEVERAGED, SMALL_CAP), cash-drag indicator, and
 *      interactive macro-shock drawdown simulator.
 *
 * Zero hidden answer-key fields are accessed or rendered.
 */

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import {
  STCG_CUTOFF_CYCLES,
  type CompanyRecord,
  type CorporateActionType,
  type FactorTag,
  type MacroRegime,
  type PortfolioPosition,
} from '../../types/fmInter/core';
import { MONTHS_PER_CYCLE } from './engine/holdMemoEngine';
import { computePortfolioRiskReport } from './engine/macroAndPortfolioEngine';

// ---------------------------------------------------------------------------
// Public Types & Helpers
// ---------------------------------------------------------------------------

export interface PortfolioRiskDashboardProps {
  portfolio: readonly PortfolioPosition[];
  companiesMap: Readonly<Record<string, CompanyRecord>>;
  currentCycle: number;
  capitalPoolCr: number;
  cashCr: number;
  macroRegime?: MacroRegime;
  onQuickAction?: (position: PortfolioPosition, action: CorporateActionType) => void;
}

type ShockScenarioId = 'BASE' | 'RATE_HIKE' | 'INR_FALL' | 'CREDIT_FREEZE' | 'RECESSION';

const SHOCK_SCENARIOS: ReadonlyArray<{
  id: ShockScenarioId;
  label: string;
  description: string;
  factorHitsPct: Record<FactorTag, number>;
}> = [
  {
    id: 'BASE',
    label: 'Engine Baseline Shock',
    description: 'Uses standard multi-factor stress drawdown from current regime.',
    factorHitsPct: {
      CYCLICAL: -18,
      RATE_SENSITIVE: -15,
      EXPORT: -12,
      LEVERAGED: -24,
      SMALL_CAP: -22,
      DEFENSIVE: -6,
    },
  },
  {
    id: 'RATE_HIKE',
    label: 'RBI Repo +150 bps',
    description: 'Sharp tightening compresses leveraged and rate-sensitive multiples.',
    factorHitsPct: {
      CYCLICAL: -12,
      RATE_SENSITIVE: -22,
      EXPORT: -5,
      LEVERAGED: -28,
      SMALL_CAP: -16,
      DEFENSIVE: -7,
    },
  },
  {
    id: 'INR_FALL',
    label: 'INR Depreciation −10%',
    description: 'Export earners hedge downside; import-heavy cyclicals and leveraged names dip.',
    factorHitsPct: {
      CYCLICAL: -11,
      RATE_SENSITIVE: -10,
      EXPORT: 6,
      LEVERAGED: -15,
      SMALL_CAP: -9,
      DEFENSIVE: -4,
    },
  },
  {
    id: 'CREDIT_FREEZE',
    label: 'Credit Spread +250 bps',
    description: 'Refinancing squeeze hits leveraged borrowers and illiquid small caps hardest.',
    factorHitsPct: {
      CYCLICAL: -20,
      RATE_SENSITIVE: -19,
      EXPORT: -10,
      LEVERAGED: -36,
      SMALL_CAP: -28,
      DEFENSIVE: -8,
    },
  },
  {
    id: 'RECESSION',
    label: 'Global Demand Recession',
    description: 'Broad earnings downgrade led by cyclicals and export books.',
    factorHitsPct: {
      CYCLICAL: -30,
      RATE_SENSITIVE: -16,
      EXPORT: -26,
      LEVERAGED: -32,
      SMALL_CAP: -27,
      DEFENSIVE: -9,
    },
  },
];

const QUICK_ACTIONS: ReadonlyArray<{ type: CorporateActionType; label: string }> = [
  { type: 'STAY', label: 'Stay' },
  { type: 'HOLD', label: 'Hold Memo' },
  { type: 'AVERAGE_DOWN', label: 'Avg Down' },
  { type: 'DIVEST', label: 'Divest' },
  { type: 'MERGE', label: 'Merge' },
  { type: 'DISSOLVE', label: 'Dissolve' },
  { type: 'STRATEGIC_ALLIANCE', label: 'Alliance' },
];

const TRACKED_FACTORS: readonly FactorTag[] = [
  'CYCLICAL',
  'RATE_SENSITIVE',
  'EXPORT',
  'LEVERAGED',
  'SMALL_CAP',
];

const fmtCr = (n: number, d = 1): string =>
  `₹${Number.isFinite(n) ? n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }) : '0.0'} Cr`;

export function simulateMacroShockDrawdown(
  activePositions: readonly PortfolioPosition[],
  companiesMap: Readonly<Record<string, CompanyRecord>>,
  totalNavCr: number,
  scenarioId: ShockScenarioId
): { estimatedLossCr: number; estimatedLossPct: number } {
  const scenario =
    SHOCK_SCENARIOS.find((s) => s.id === scenarioId) ?? SHOCK_SCENARIOS[0];
  if (activePositions.length === 0 || totalNavCr <= 0) {
    return { estimatedLossCr: 0, estimatedLossPct: 0 };
  }

  let totalDeltaCr = 0;
  for (const pos of activePositions) {
    const company = companiesMap[pos.companyId];
    const tags = company?.factorTags ?? ['CYCLICAL'];
    const avgHitPct =
      tags.reduce((sum, t) => sum + scenario.factorHitsPct[t], 0) / tags.length;
    totalDeltaCr += pos.currentValueCr * (avgHitPct / 100);
  }

  const lossCr = Math.round(totalDeltaCr * 100) / 100;
  const lossPct = Math.round((totalDeltaCr / totalNavCr) * 1000) / 10;
  return { estimatedLossCr: lossCr, estimatedLossPct: lossPct };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const PortfolioRiskDashboard: React.FC<PortfolioRiskDashboardProps> = ({
  portfolio,
  companiesMap,
  currentCycle,
  capitalPoolCr,
  cashCr,
  macroRegime,
  onQuickAction,
}) => {
  const [selectedShock, setSelectedShock] = useState<ShockScenarioId>('BASE');

  const activeHoldings = useMemo(
    () => portfolio.filter((p) => p.status === 'ACTIVE'),
    [portfolio]
  );

  const memoHoldings = useMemo(
    () => activeHoldings.filter((p) => Boolean(p.holdMemo)),
    [activeHoldings]
  );

  const riskReport = useMemo(
    () =>
      computePortfolioRiskReport(
        portfolio,
        companiesMap,
        capitalPoolCr,
        cashCr,
        macroRegime
      ),
    [portfolio, companiesMap, capitalPoolCr, cashCr, macroRegime]
  );

  const shockPreview = useMemo(
    () =>
      simulateMacroShockDrawdown(
        activeHoldings,
        companiesMap,
        riskReport.totalNavCr,
        selectedShock
      ),
    [activeHoldings, companiesMap, riskReport.totalNavCr, selectedShock]
  );

  const totalUnrealisedCr = useMemo(
    () => activeHoldings.reduce((sum, p) => sum + p.unrealisedPnlCr, 0),
    [activeHoldings]
  );

  const totalDividendsCr = useMemo(
    () => activeHoldings.reduce((sum, p) => sum + p.dividendsReceivedCr, 0),
    [activeHoldings]
  );

  const totalRealisedCr = useMemo(
    () => activeHoldings.reduce((sum, p) => sum + p.realisedPnlCr, 0),
    [activeHoldings]
  );

  const totalMarketImpactCr = useMemo(
    () => activeHoldings.reduce((sum, p) => sum + (p.marketImpactCostCr ?? 0), 0),
    [activeHoldings]
  );

  const totalReturnCr = totalUnrealisedCr + totalDividendsCr + totalRealisedCr;

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
            Book Monitoring &amp; Risk Limits
          </p>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight mt-0.5">
            Portfolio Risk &amp; Patience Dashboard
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-400">
          <span>
            NAV <strong className="font-mono text-slate-900 dark:text-slate-100">{fmtCr(riskReport.totalNavCr)}</strong>
          </span>
          <span>
            Invested <strong className="font-mono text-slate-900 dark:text-slate-100">{fmtCr(riskReport.investedValueCr)}</strong>
          </span>
          <span>
            Cash <strong className="font-mono text-slate-900 dark:text-slate-100">{fmtCr(riskReport.cashCr)} ({riskReport.cashPct.toFixed(1)}%)</strong>
          </span>
          <span>
            Unrealised P&amp;L{' '}
            <strong
              className={`font-mono ${
                totalUnrealisedCr >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {totalUnrealisedCr >= 0 ? '+' : ''}
              {fmtCr(totalUnrealisedCr)}
            </strong>
          </span>
          <span>
            Dividends{' '}
            <strong className="font-mono text-emerald-700 dark:text-emerald-400">
              {fmtCr(totalDividendsCr, 2)}
            </strong>
          </span>
          <span>
            Market impact cost{' '}
            <strong className="font-mono text-amber-800 dark:text-amber-400">
              {fmtCr(totalMarketImpactCr, 2)}
            </strong>
          </span>
          <span>
            Total Return{' '}
            <strong
              className={`font-mono ${
                totalReturnCr >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {totalReturnCr >= 0 ? '+' : ''}
              {fmtCr(totalReturnCr)}
            </strong>
          </span>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* 1. ACTIVE HOLDINGS TABLE */}
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold">
              Active Holdings ({activeHoldings.length})
            </h3>
            <span className="text-[11px] text-slate-500">
              LTCG applies after {STCG_CUTOFF_CYCLES} cycles (&gt;{STCG_CUTOFF_CYCLES}q) · STCG through {STCG_CUTOFF_CYCLES} cycles
            </span>
          </div>

          {activeHoldings.length === 0 ? (
            <div className="p-8 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-center text-sm text-slate-500">
              No active holdings in the book yet. Deploy capital from the Corporate Action Workbench to monitor risk and patience trackers.
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-[0.06em] text-slate-500">
                    <th className="py-2.5 pl-4 pr-3 font-semibold">Holding</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Cost Basis</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Current Val.</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Unrealised P&amp;L</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Dividends (cr)</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Market impact cost</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Duration / Tax</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Liquidity</th>
                    <th className="py-2.5 pl-3 pr-4 font-semibold text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activeHoldings.map((pos) => {
                    const company = companiesMap[pos.companyId];
                    const heldCycles = Math.max(0, currentCycle - pos.entryCycle);
                    const heldMonths = heldCycles * MONTHS_PER_CYCLE;
                    const isLtcg = heldCycles > STCG_CUTOFF_CYCLES;
                    const pnlPct =
                      pos.investedCr > 0 ? (pos.unrealisedPnlCr / pos.investedCr) * 100 : 0;
                    const rowTotalReturnCr =
                      pos.unrealisedPnlCr + pos.dividendsReceivedCr + pos.realisedPnlCr;
                    const isDeadMoney = pos.holdOutcome === 'DEAD_MONEY';
                    const oppCostDisplay =
                      typeof pos.opportunityCostPct === 'number'
                        ? Math.abs(pos.opportunityCostPct).toFixed(1)
                        : null;

                    return (
                      <tr key={pos.positionId} className="align-top">
                        <td className="py-3 pl-4 pr-3">
                          <div className="font-mono font-semibold text-amber-800 dark:text-amber-400">
                            {pos.ticker}
                          </div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-400">
                            {pos.companyName}
                          </div>
                          {pos.holdMemo && (
                            <div className="text-[10px] font-mono text-amber-700 dark:text-amber-400 flex items-center gap-1 mt-0.5">
                              <Lock className="w-3 h-3" /> Hold Memo Active
                            </div>
                          )}
                          {isDeadMoney && (
                            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-400 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700 text-[10px] font-mono font-semibold">
                              DEAD_MONEY
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums">
                          {fmtCr(pos.investedCr)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums">
                          {fmtCr(pos.currentValueCr)}
                        </td>
                        <td
                          className={`py-3 px-3 text-right font-mono tabular-nums font-semibold ${
                            pos.unrealisedPnlCr >= 0
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {pos.unrealisedPnlCr >= 0 ? '+' : ''}
                          {fmtCr(pos.unrealisedPnlCr)}
                          <span className="block text-[10px] font-normal">
                            ({pnlPct >= 0 ? '+' : ''}
                            {pnlPct.toFixed(1)}%)
                          </span>
                          {isDeadMoney && oppCostDisplay && (
                            <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 text-[10px] font-normal">
                              opportunity cost: −{oppCostDisplay}%
                            </span>
                          )}
                          <span className="block text-[10px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                            Total: {rowTotalReturnCr >= 0 ? '+' : ''}
                            {fmtCr(rowTotalReturnCr, 2)}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                          {fmtCr(pos.dividendsReceivedCr, 2)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-amber-800 dark:text-amber-400">
                          {fmtCr(pos.marketImpactCostCr ?? 0, 2)}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums">
                          <div>{heldCycles}c ({heldMonths}m)</div>
                          <span
                            className={`text-[10px] font-semibold ${
                              isLtcg
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {isLtcg ? 'LTCG 12.5%' : 'STCG 20%'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                          {company ? `${company.liquidityScore}/100` : '—'}
                        </td>
                        <td className="py-3 pl-3 pr-4">
                          <div className="flex flex-wrap justify-end gap-1 max-w-[280px] ml-auto">
                            {QUICK_ACTIONS.map((qa) => (
                              <button
                                key={qa.type}
                                type="button"
                                onClick={() => onQuickAction?.(pos, qa.type)}
                                className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[10px] font-semibold hover:border-amber-700 hover:text-amber-900 dark:hover:border-amber-500 dark:hover:text-amber-300 cursor-pointer whitespace-nowrap"
                              >
                                {qa.label}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* 2. HOLD PATIENCE & MILESTONE TRACKER */}
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold">
              Hold Patience &amp; Milestone Tracker ({memoHoldings.length})
            </h3>
            <span className="text-[11px] text-slate-500">
              Forced re-underwrite triggers override sunk-cost comfort
            </span>
          </div>

          {memoHoldings.length === 0 ? (
            <p className="text-xs text-slate-500 italic">
              No active holdings currently carry a locked turnaround Hold Memo.
            </p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {memoHoldings.map((pos) => {
                const memo = pos.holdMemo!;
                const remainingCycles = Math.max(
                  0,
                  memo.lockedAtCycle + memo.horizonCycles - currentCycle
                );
                const activeTriggers = memo.forcedTriggersFired.filter(
                  (t) => t.actionRequired
                );
                const hasAlert = activeTriggers.length > 0;

                return (
                  <div
                    key={pos.positionId}
                    className={`p-4 rounded-lg border space-y-3 ${
                      hasAlert
                        ? 'border-rose-400 dark:border-rose-700 bg-rose-50/40 dark:bg-rose-950/20'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                          {pos.ticker} · Max Cap {memo.maxExposureCapPct}%
                        </div>
                        <p className="text-xs text-slate-700 dark:text-slate-300 mt-0.5">
                          {memo.thesis}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold tabular-nums shrink-0">
                        <Clock className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                        {remainingCycles}c left
                      </span>
                    </div>

                    {/* Conviction Meter */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] tabular-nums">
                        <span className="text-slate-500">Conviction Score</span>
                        <span className="font-mono font-semibold">
                          {memo.convictionScore}/100 · Runway {Number.isFinite(memo.runwayMonths) ? `${memo.runwayMonths.toFixed(1)}m` : 'Self-funding'}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full ${
                            memo.convictionScore >= 70
                              ? 'bg-emerald-600'
                              : memo.convictionScore >= 45
                              ? 'bg-amber-600'
                              : 'bg-rose-600'
                          }`}
                          style={{ width: `${Math.max(0, Math.min(100, memo.convictionScore))}%` }}
                        />
                      </div>
                    </div>

                    {/* Forced Trigger Red Alert */}
                    {hasAlert && (
                      <div className="p-2.5 rounded-md border border-rose-300 dark:border-rose-800 bg-rose-100/70 dark:bg-rose-950/50 text-xs text-rose-900 dark:text-rose-200 space-y-1">
                        <div className="font-semibold flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4 shrink-0" />
                          Forced Re-Underwrite Trigger Fired!
                        </div>
                        {activeTriggers.map((t) => (
                          <p key={t.triggerCode} className="text-[11px]">
                            <span className="font-mono font-semibold">{t.triggerCode}</span> (Cycle #{t.firedAtCycle}): {t.description}
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Milestones */}
                    <div className="space-y-1.5 pt-1 border-t border-slate-200 dark:border-slate-800">
                      <div className="text-[10px] uppercase tracking-[0.08em] font-semibold text-slate-500">
                        Upcoming Milestones
                      </div>
                      {memo.milestones.map((m, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                            {m.met ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                              <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            )}
                            {m.description || m.metric}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                            Due C#{m.dueCycle}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. PORTFOLIO RISK & CORRELATION PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-slate-200 dark:border-slate-800">
          {/* Factor Concentration Bars */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold">Factor Concentration &amp; Correlation</h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                Diversification: <strong>{riskReport.diversificationScore}/100</strong>
              </span>
            </div>

            <div className="space-y-3">
              {TRACKED_FACTORS.map((factor) => {
                const weight = riskReport.factorConcentrationPct[factor] ?? 0;
                const overloaded = weight > 40;
                return (
                  <div key={factor} className="space-y-1">
                    <div className="flex justify-between text-xs tabular-nums">
                      <span className="font-mono font-medium">
                        {factor.replace(/_/g, ' ')}
                        {overloaded && (
                          <span className="text-rose-700 dark:text-rose-400 font-semibold ml-1.5">
                            · &gt;40% Limit
                          </span>
                        )}
                      </span>
                      <span className="font-mono font-semibold">{weight.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative">
                      <div
                        className={`h-full transition-all ${
                          overloaded
                            ? 'bg-rose-600'
                            : weight >= 28
                            ? 'bg-amber-600'
                            : 'bg-slate-700 dark:bg-amber-500'
                        }`}
                        style={{ width: `${Math.min(100, weight)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {riskReport.concentrationWarnings.length > 0 && (
              <div className="space-y-1.5 pt-1 text-xs text-amber-900 dark:text-amber-300">
                {riskReport.concentrationWarnings.map((w) => (
                  <p key={`${w.scope}-${w.key}`} className="flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    {w.message}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Cash Drag & Macro-Shock Simulator */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">Cash-Drag Indicator</span>
                <span className="font-mono tabular-nums font-semibold">
                  {riskReport.cashPct.toFixed(1)}% Cash
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Estimated bull-market return drag:{' '}
                <strong className="font-mono text-slate-900 dark:text-slate-100">
                  {riskReport.cashDragPct.toFixed(2)}%
                </strong>
                {riskReport.cashPct > 25
                  ? ' — elevated uninvested buffer slows compounding vs. benchmark.'
                  : ' — dry powder sits within normal institutional band.'}
              </p>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-semibold">Macro-Shock Drawdown Simulator</div>
              <select
                value={selectedShock}
                onChange={(e) => setSelectedShock(e.target.value as ShockScenarioId)}
                aria-label="Select macro shock scenario"
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
              >
                {SHOCK_SCENARIOS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {SHOCK_SCENARIOS.find((s) => s.id === selectedShock)?.description}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1 font-mono tabular-nums text-xs">
                <div>
                  <span className="block font-sans text-[10px] text-slate-500">
                    Simulated Impact (%)
                  </span>
                  <strong
                    className={`text-base ${
                      shockPreview.estimatedLossPct < 0
                        ? 'text-rose-700 dark:text-rose-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {shockPreview.estimatedLossPct >= 0 ? '+' : ''}
                    {shockPreview.estimatedLossPct.toFixed(1)}%
                  </strong>
                </div>
                <div>
                  <span className="block font-sans text-[10px] text-slate-500">
                    Simulated Impact (₹ Cr)
                  </span>
                  <strong
                    className={`text-base ${
                      shockPreview.estimatedLossCr < 0
                        ? 'text-rose-700 dark:text-rose-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {shockPreview.estimatedLossCr >= 0 ? '+' : ''}
                    {fmtCr(shockPreview.estimatedLossCr)}
                  </strong>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200 dark:border-slate-800 font-mono tabular-nums">
                Engine baseline shock: {riskReport.estimatedShockDrawdownPct.toFixed(1)}% (
                {fmtCr(riskReport.estimatedShockDrawdownCr)})
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioRiskDashboard;
