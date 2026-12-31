import React, { useMemo } from 'react';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, BarChart3, ShieldAlert, ShieldCheck, TrendingUp } from 'lucide-react';
import type { FirmCareerState } from '../types/careerHub';
import type {
  ClauseCheckerCategory,
  ClauseCompletionResult,
} from '../types/clauseChecker';
import type { RiskControlResult } from '../data/workbenches/riskControlData';
import type { SavedGameSlot } from '../utils/saveManager';

export interface AuditAnalyticsSectionProps {
  firmCareer: FirmCareerState;
  savedGames: SavedGameSlot[];
  clauseResults?: Partial<Record<ClauseCheckerCategory, ClauseCompletionResult>>;
  sa330Result?: RiskControlResult | null;
  onStartPrimary?: () => void;
}

interface CompletedTrendPoint {
  id: string;
  label: string;
  fullName: string;
  category: string;
  compliancePct: number;
  riskScore: number | null;
  timestamp: number;
  dateLabel: string;
  passed: boolean;
}

interface RiskBucket {
  band: string;
  range: string;
  count: number;
  color: string;
  cases: string[];
}

function formatShortDate(ts: number): string {
  if (!Number.isFinite(ts) || ts <= 0) return 'Run';
  try {
    return new Date(ts).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Run';
  }
}

function truncateLabel(name: string, max = 14): string {
  return name.length > max ? `${name.slice(0, max - 1)}…` : name;
}

export const AuditAnalyticsSection: React.FC<AuditAnalyticsSectionProps> = ({
  firmCareer,
  savedGames,
  clauseResults,
  sa330Result,
  onStartPrimary,
}) => {
  const { trendData, riskBuckets, avgCompliance, totalCompleted, avgRisk } = useMemo(() => {
    const points: CompletedTrendPoint[] = [];
    const riskItems: { name: string; risk: number }[] = [];

    // 1. Specialized / Final / Inter / Fieldwork completed clients
    for (const r of Object.values(firmCareer.completedClients)) {
      if (!r) continue;
      const pct = r.maxScore > 0 ? Math.round((r.score / r.maxScore) * 100) : 0;
      const risk = Math.max(0, Math.min(100, Math.round(r.localAuditRisk)));
      const ts = new Date(r.completedAt).getTime();
      points.push({
        id: `client-${r.clientId}`,
        label: truncateLabel(r.clientName, 12),
        fullName: r.clientName,
        category: r.auditType,
        compliancePct: Math.max(0, Math.min(100, pct)),
        riskScore: risk,
        timestamp: Number.isFinite(ts) ? ts : 0,
        dateLabel: formatShortDate(ts),
        passed: r.passed,
      });
      riskItems.push({ name: r.clientName, risk });
    }

    // 2. Clause checker results (CARO, Ethics, Company Audit)
    const clauseLabelMap: Record<ClauseCheckerCategory, string> = {
      caro: 'CARO 2020 Checker',
      ethics: 'Ethics Checker',
      company: 'Company Audit Checker',
    };
    if (clauseResults) {
      for (const [cat, r] of Object.entries(clauseResults) as Array<
        [ClauseCheckerCategory, ClauseCompletionResult | undefined]
      >) {
        if (!r || r.maxScore <= 0) continue;
        const pct = Math.round((r.score / r.maxScore) * 100);
        const ts = r.completedAt ? new Date(r.completedAt).getTime() : 0;
        points.push({
          id: `clause-${cat}`,
          label: truncateLabel(clauseLabelMap[cat], 12),
          fullName: clauseLabelMap[cat],
          category: 'Clause Checker',
          compliancePct: Math.max(0, Math.min(100, pct)),
          riskScore: null,
          timestamp: Number.isFinite(ts) ? ts : 0,
          dateLabel: formatShortDate(ts),
          passed: pct >= 50,
        });
      }
    }

    // 3. SA 330 Control Room result
    if (sa330Result) {
      const ts = new Date(sa330Result.completedAt).getTime();
      points.push({
        id: 'sa330-control-room',
        label: 'SA 330 Room',
        fullName: 'SA 330 — The Control Room',
        category: 'Control Testing',
        compliancePct: Math.max(0, Math.min(100, Math.round(sa330Result.percentage))),
        riskScore: null,
        timestamp: Number.isFinite(ts) ? ts : 0,
        dateLabel: formatShortDate(ts),
        passed: sa330Result.passed,
      });
    }

    // 4. Completed Audit Desk save slots
    for (const slot of savedGames) {
      if (slot.phase !== 'won' && slot.phase !== 'failed' && slot.phase !== 'declined-gate') {
        continue;
      }
      const ts = new Date(slot.savedAt).getTime();
      const derivedRisk = Math.max(0, Math.min(100, Math.round(100 - slot.compliance)));
      points.push({
        id: `desk-${slot.id}`,
        label: truncateLabel(slot.slotName, 12),
        fullName: slot.slotName,
        category: 'Audit Desk',
        compliancePct: Math.max(0, Math.min(100, Math.round(slot.compliance))),
        riskScore: derivedRisk,
        timestamp: Number.isFinite(ts) ? ts : 0,
        dateLabel: formatShortDate(ts),
        passed: slot.phase === 'won' || slot.phase === 'declined-gate',
      });
      riskItems.push({ name: slot.slotName, risk: derivedRisk });
    }

    points.sort((a, b) => a.timestamp - b.timestamp);

    const buckets: RiskBucket[] = [
      { band: 'Low', range: '0–24', count: 0, color: '#059669', cases: [] },
      { band: 'Watch', range: '25–49', count: 0, color: '#D97706', cases: [] },
      { band: 'Elevated', range: '50–74', count: 0, color: '#EA580C', cases: [] },
      { band: 'Critical', range: '75–100', count: 0, color: '#E11D48', cases: [] },
    ];

    for (const item of riskItems) {
      if (item.risk < 25) {
        buckets[0].count += 1;
        buckets[0].cases.push(item.name);
      } else if (item.risk < 50) {
        buckets[1].count += 1;
        buckets[1].cases.push(item.name);
      } else if (item.risk < 75) {
        buckets[2].count += 1;
        buckets[2].cases.push(item.name);
      } else {
        buckets[3].count += 1;
        buckets[3].cases.push(item.name);
      }
    }

    const avgComp =
      points.length > 0
        ? Math.round(points.reduce((sum, p) => sum + p.compliancePct, 0) / points.length)
        : 0;
    const meanRisk =
      riskItems.length > 0
        ? Math.round(riskItems.reduce((sum, r) => sum + r.risk, 0) / riskItems.length)
        : firmCareer.globalAuditRisk;

    return {
      trendData: points,
      riskBuckets: buckets,
      avgCompliance: avgComp,
      totalCompleted: points.length,
      avgRisk: meanRisk,
    };
  }, [firmCareer.completedClients, firmCareer.globalAuditRisk, savedGames, clauseResults, sa330Result]);

  const standingTone =
    firmCareer.globalAuditRisk >= 75
      ? 'text-rose-700'
      : firmCareer.globalAuditRisk >= 50
        ? 'text-orange-700'
        : firmCareer.globalAuditRisk >= 25
          ? 'text-amber-700'
          : 'text-emerald-700';

  const hasRiskSamples = riskBuckets.some((b) => b.count > 0);

  return (
    <section
      aria-label="Audit analytics and compliance trends"
      className="space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-3">
        <div>
          <p className="text-[11px] font-mono font-semibold text-[#0F766E] uppercase tracking-wider">
            Engagement Analytics
          </p>
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F2942]">
            Risk Distribution &amp; Compliance Trends
          </h3>
        </div>
        <p className="text-xs text-slate-500 font-mono tabular-nums">
          Live snapshot from {totalCompleted} completed simulation{totalCompleted === 1 ? '' : 's'}
        </p>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-mono uppercase">Completed Cases</span>
            <Activity className="w-3.5 h-3.5 text-[#0F2942]" aria-hidden="true" />
          </div>
          <p className="font-editorial text-2xl font-semibold text-[#0F2942] tabular-nums">
            {totalCompleted}
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-mono uppercase">Avg Compliance</span>
            <TrendingUp className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
          </div>
          <p className="font-editorial text-2xl font-semibold text-[#0F766E] tabular-nums">
            {totalCompleted > 0 ? `${avgCompliance}%` : '—'}
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-mono uppercase">Avg Case Risk</span>
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
          </div>
          <p className="font-editorial text-2xl font-semibold text-[#0F2942] tabular-nums">
            {hasRiskSamples ? `${avgRisk}/100` : `${firmCareer.globalAuditRisk}/100`}
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-mono uppercase">Firm Standing</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
          </div>
          <p className={`text-sm sm:text-base font-semibold pt-1 leading-tight ${standingTone}`}>
            {firmCareer.standing}
          </p>
        </div>
      </div>

      {/* Charts or Honest Empty State */}
      {totalCompleted === 0 ? (
        <div className="rounded-xl bg-white border border-dashed border-slate-300 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0F2942]">
              <BarChart3 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>No completed simulations recorded yet</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Complete any Audit Desk file, Clause Checker, SA 330 Control Room, or specialized client engagement to plot your real risk score distribution and compliance trendline here.
            </p>
          </div>
          {onStartPrimary && (
            <button
              type="button"
              onClick={onStartPrimary}
              className="px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Launch First Case
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Chart 1: Risk Score Distribution */}
          <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-3 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-[#0F2942]">
                  Risk Score Distribution
                </h4>
                <p className="text-[11px] text-slate-500">
                  Completed cases grouped by audit risk band (0–100)
                </p>
              </div>
              <span className="text-[11px] font-mono text-slate-500 tabular-nums shrink-0">
                Global {firmCareer.globalAuditRisk}/100
              </span>
            </div>

            {!hasRiskSamples ? (
              <div className="h-[240px] flex items-center justify-center text-xs text-slate-500 text-center px-4 border border-dashed border-slate-200 rounded-lg">
                Complete a client audit or Audit Desk engagement to populate risk buckets.
              </div>
            ) : (
              <div className="h-[240px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart
                    data={riskBuckets}
                    margin={{ top: 12, right: 12, left: -16, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis
                      dataKey="band"
                      tick={{ fontSize: 11, fill: '#475569' }}
                      axisLine={{ stroke: '#CBD5E1' }}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 11, fill: '#64748B' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: '#F1F5F9' }}
                      content={({ active, payload }) => {
                        if (!active || !payload?.length) return null;
                        const b = payload[0].payload as RiskBucket;
                        return (
                          <div className="rounded-lg bg-[#0F2942] text-white px-3 py-2 text-xs shadow-lg max-w-[240px] space-y-1">
                            <p className="font-semibold">
                              {b.band} Risk ({b.range})
                            </p>
                            <p className="font-mono text-slate-200 tabular-nums">
                              {b.count} case{b.count === 1 ? '' : 's'}
                            </p>
                            {b.cases.length > 0 && (
                              <p className="text-[11px] text-slate-300 leading-snug pt-0.5 border-t border-white/15">
                                {b.cases.slice(0, 4).join(', ')}
                                {b.cases.length > 4 ? ` +${b.cases.length - 4} more` : ''}
                              </p>
                            )}
                          </div>
                        );
                      }}
                    />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={56}>
                      {riskBuckets.map((entry) => (
                        <Cell key={entry.band} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Chart 2: Compliance & Risk Trends */}
          <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-3 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-[#0F2942]">
                  Compliance &amp; Score Trend
                </h4>
                <p className="text-[11px] text-slate-500">
                  Score % (teal) and local risk (rose) across completed runs
                </p>
              </div>
              <span className="text-[11px] font-mono text-[#0F766E] tabular-nums shrink-0">
                Pass ≥ 50%
              </span>
            </div>

            <div className="h-[240px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <ComposedChart
                  data={trendData}
                  margin={{ top: 12, right: 12, left: -16, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="complianceFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F766E" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#0F766E" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10, fill: '#475569' }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <ReferenceLine
                    y={50}
                    stroke="#94A3B8"
                    strokeDasharray="4 4"
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const p = payload[0].payload as CompletedTrendPoint;
                      return (
                        <div className="rounded-lg bg-[#0F2942] text-white px-3 py-2 text-xs shadow-lg max-w-[240px] space-y-1">
                          <p className="font-semibold leading-snug">{p.fullName}</p>
                          <p className="text-[10px] font-mono text-slate-300">
                            {p.category} · {p.dateLabel}
                          </p>
                          <div className="flex items-center justify-between gap-4 pt-1 border-t border-white/15 font-mono tabular-nums">
                            <span className="text-teal-300">Compliance {p.compliancePct}%</span>
                            {p.riskScore !== null && (
                              <span className="text-rose-300">Risk {p.riskScore}</span>
                            )}
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="compliancePct"
                    name="Compliance %"
                    stroke="#0F766E"
                    strokeWidth={2}
                    fill="url(#complianceFill)"
                    dot={{ r: 3.5, fill: '#0F766E', strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: '#0F2942' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="riskScore"
                    name="Audit Risk"
                    stroke="#E11D48"
                    strokeWidth={2}
                    strokeDasharray="4 3"
                    connectNulls
                    dot={{ r: 3, fill: '#E11D48', strokeWidth: 0 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AuditAnalyticsSection;
