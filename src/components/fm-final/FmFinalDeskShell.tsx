/**
 * CA Final AFM Advisory Desk Shell (`FmFinalDeskShell.tsx`).
 *
 * Provides:
 *   - Top executive HUD (cycle, action slots, active/completed counts, last-cycle
 *     firm P&L, reputation, clean book score, macro regime, career badge)
 *   - Persistent regulatory warning & urgent deadline (<= 1 cycle) banners
 *   - Single-line primary tabs:
 *       Mandates | Clients | Team | Firm P&L | Career | Book of Mandates
 *   - Integrated client relationship list & client brief history
 *   - Integrated calculation studio, deliverable wizard & challenge modal hand-offs
 *
 * Canonical Time Model: 1 cycle = 1 quarter (4 cycles/year).
 * Decoupling Note: Purely within `fmFinal`; zero edits to or imports from CA Inter FM files.
 */

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  IndianRupee,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  ADVISORY_FIRM_TIER_LABELS,
  CYCLES_PER_YEAR,
  DEADLINE_WARNING_CYCLES,
  type AdvisoryDeskState,
  type ChallengePlayerResponse,
  type MacroRegime,
  type Mandate,
  type MandateMemo,
  type MandateStatus,
} from '../../types/fmFinal/core';
import { generateMandatePipeline, getMandateById } from '../../data/fmFinal/mandateRegistry';
import { createNewAdvisoryCareer } from './engine/advisoryCareerStore';
import { ADVISORY_PRIVILEGE_TABLE, applyFirmSwitch, evaluateAdvisoryCycleReview } from './engine/advisoryCareerEngine';
import {
  computeCycleFirmPnl,
  evaluateFirmCapitalHealth,
  updateClientRelationshipsForCycle,
} from './engine/firmAndClientEngine';
import { runFullAdvisoryCycle, type CyclePostMortemReport } from './engine/cyclePipelineEngine';
import {
  CLIENT_TYPE_LABELS,
  MANDATE_STATUS_LABELS,
  MANDATE_TYPE_LABELS,
  MandateBoardView,
  formatClientSizeBand,
  getMandateRegulatoryFlags,
  isCalculationFiledForMandate,
  submitMandateAction,
  type MandateActionFeedback,
} from './MandateBoardView';
import DerivativesForexStudio from './studios/DerivativesForexStudio';
import ValuationStudio from './studios/ValuationStudio';
import MAStudio from './studios/MAStudio';
import RiskInternationalStudio from './studios/RiskInternationalStudio';
import { DeliverableStudioRouter, type DeliverableBuildResult } from './DeliverableStudios';

// ---------------------------------------------------------------------------
// 1. Types & Helpers
// ---------------------------------------------------------------------------

export type DeskTab = 'mandates' | 'clients' | 'team' | 'pnl' | 'career' | 'book';

const MACRO_REGIME_LABELS: Readonly<Record<MacroRegime, string>> = {
  BULL: 'Bull Market',
  BEAR: 'Bear Market',
  SIDEWAYS: 'Sideways Range',
  GOLDILOCKS_EXPANSION: 'Goldilocks Expansion',
  RATE_HIKE_TIGHTENING: 'Rate-Hike Tightening',
  FX_STRESS_VOLATILE: 'FX Stress / Volatile',
  LIQUIDITY_CRUNCH: 'Liquidity Crunch',
  CREDIT_RECOVERY: 'Credit Recovery',
  STAGFLATION_PRESSURE: 'Stagflation Pressure',
};

const DEFAULT_ACTION_SLOTS_PER_CYCLE = 6;

function formatCr(amount: number, showSign = false): string {
  const abs = Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (amount < 0) return `−₹${abs} Cr`;
  if (showSign && amount > 0) return `+₹${abs} Cr`;
  return `₹${abs} Cr`;
}

function buildDefaultDeskState(): AdvisoryDeskState {
  const base = createNewAdvisoryCareer({
    startLevel: 3,
    firmTier: 'T2_MID_DOMESTIC_IB',
    firmName: 'Mehta & Rao Advisory Partners',
    hasPriorCareerOverride: true,
  });
  const pipeline = generateMandatePipeline(base, 6);
  const seedClients = Array.from(
    new Map(pipeline.map((m) => [m.client.clientId, m.client])).values()
  );
  return {
    ...base,
    mandatePipeline: pipeline,
    clients: base.clients.length > 0 ? base.clients : seedClients,
  };
}

function routeCalcStudioKind(
  mandate: Mandate
): 'derivatives' | 'valuation' | 'ma' | 'risk_intl' {
  if (
    mandate.type === 'DERIVATIVES_STRATEGY' ||
    mandate.type === 'HEDGE_FOREX' ||
    mandate.type === 'HEDGE_INTEREST_RATE' ||
    mandate.chapterTag === 9 ||
    mandate.chapterTag === 10 ||
    mandate.chapterTag === 12
  ) {
    return 'derivatives';
  }
  if (mandate.type === 'M_A_STRUCTURE' || mandate.chapterTag === 14) {
    return 'ma';
  }
  if (
    mandate.type === 'VALUATION_MANDATE' ||
    mandate.type === 'STARTUP_FINANCE' ||
    mandate.chapterTag === 5 ||
    mandate.chapterTag === 13 ||
    mandate.chapterTag === 15
  ) {
    return 'valuation';
  }
  return 'risk_intl';
}

function markCalculationFiled(
  state: AdvisoryDeskState,
  mandateId: string,
  slotsSpent = 0
): AdvisoryDeskState {
  const prev = Array.isArray(state.caInterExtensionHooks.calculationChainFiledIds)
    ? (state.caInterExtensionHooks.calculationChainFiledIds as string[])
    : [];
  const nextIds = Array.from(new Set([...prev, mandateId]));
  const nextActive = state.activeMandates.map((m) =>
    m.mandateId === mandateId && (m.status === 'INTAKE' || m.status === 'DATA_ROOM_OPEN')
      ? { ...m, status: 'CALCULATED' as MandateStatus }
      : m
  );
  return {
    ...state,
    actionSlotsRemaining: Math.max(0, state.actionSlotsRemaining - slotsSpent),
    activeMandates: nextActive,
    caInterExtensionHooks: {
      ...state.caInterExtensionHooks,
      calculationChainFiledIds: nextIds,
    },
  };
}

function appendMemoToDeskState(state: AdvisoryDeskState, memo: MandateMemo): AdvisoryDeskState {
  const exists = state.bookOfMandates.some((m) => m.memoId === memo.memoId);
  const nextBook = exists ? state.bookOfMandates : [...state.bookOfMandates, memo];
  const nextActive = state.activeMandates.map((m) =>
    m.mandateId === memo.mandateId
      ? {
          ...m,
          processQualityScore: Math.max(m.processQualityScore, memo.rubricBreakdown.calculationAccuracy * 4),
          recommendationQualityScore: memo.qualityScore,
          clientSatisfactionDelta: memo.clientSatisfactionImpact,
        }
      : m
  );
  return {
    ...state,
    bookOfMandates: nextBook,
    activeMandates: nextActive,
  };
}

// ---------------------------------------------------------------------------
// 2. Props
// ---------------------------------------------------------------------------

export interface FmFinalDeskShellProps {
  /** Controlled state (optional). If omitted, shell manages internal state. */
  state?: AdvisoryDeskState;
  /** Initial state used when running uncontrolled. */
  initialState?: AdvisoryDeskState;
  /** Fired whenever the desk state changes. */
  onStateChange?: (nextState: AdvisoryDeskState) => void;
  /** Optional resolver for mandates outside the current pipeline. */
  resolveMandate?: (mandateId: string) => Mandate | undefined;
  /** Optional initial active tab. */
  initialTab?: DeskTab;
  /** Optional callback to override default cycle advancement. */
  onAdvanceCycle?: () => void;
  /** Optional navigation callback back to the studio hub. */
  onBack?: () => void;
}

// ---------------------------------------------------------------------------
// 3. Sub-Panels: Clients, Team, Firm P&L, Career, Book of Mandates
// ---------------------------------------------------------------------------

function ClientsPanel({ state }: { state: AdvisoryDeskState }) {
  const relSummary = useMemo(() => updateClientRelationshipsForCycle(state), [state]);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(
    state.clients[0]?.clientId ?? null
  );

  const clientRows = useMemo(() => {
    const recById = new Map(relSummary.records.map((r) => [r.clientId, r]));
    return state.clients.map((client) => {
      const rec = recById.get(client.clientId);
      const completed = state.completedMandates.filter((m) => m.clientId === client.clientId);
      const active = state.activeMandates.filter((m) => m.clientId === client.clientId);
      const pipeline = state.mandatePipeline.filter((m) => m.client.clientId === client.clientId);
      const feePaidCr = completed.reduce((acc, m) => acc + m.feeEarnedCr, 0);

      const briefHistory: Array<{
        mandateId: string;
        title: string;
        status: string;
        cycleLabel: string;
        narrative: string;
      }> = [];

      for (const m of pipeline) {
        briefHistory.push({
          mandateId: m.mandateId,
          title: MANDATE_TYPE_LABELS[m.type],
          status: 'Pipeline',
          cycleLabel: `Due C${m.deadlineCycle}`,
          narrative: m.brief.narrativeText,
        });
      }
      for (const a of active) {
        const full = getMandateById(a.mandateId);
        briefHistory.push({
          mandateId: a.mandateId,
          title: full ? MANDATE_TYPE_LABELS[full.type] : `Mandate (Ch. ${a.chapterTag})`,
          status: MANDATE_STATUS_LABELS[a.status],
          cycleLabel: `Entered C${a.enteredCycle}`,
          narrative: full?.brief.narrativeText ?? 'Active engagement on desk.',
        });
      }
      for (const c of completed) {
        const full = getMandateById(c.mandateId);
        briefHistory.push({
          mandateId: c.mandateId,
          title: full ? MANDATE_TYPE_LABELS[full.type] : `Mandate (Ch. ${c.chapterTag})`,
          status: 'Completed',
          cycleLabel: c.resolvedCycle ? `Resolved C${c.resolvedCycle}` : `Entered C${c.enteredCycle}`,
          narrative:
            full?.brief.narrativeText ??
            `Completed mandate. Fee earned: ${formatCr(c.feeEarnedCr)}.`,
        });
      }

      return {
        client,
        rec,
        mandatesDone: Math.max(client.previousMandatesCompleted, completed.length),
        activeCount: active.length,
        feePaidCr,
        briefHistory,
      };
    });
  }, [state, relSummary]);

  const activeClientRow =
    clientRows.find((r) => r.client.clientId === selectedClientId) ?? clientRows[0] ?? null;

  if (clientRows.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
        <Building2 className="mx-auto h-8 w-8 text-slate-400" />
        <h3 className="mt-3 text-sm font-semibold text-slate-900">No active client relationships yet</h3>
        <p className="mt-1 text-xs text-slate-600">
          Accept a mandate from the Mandate Board to build your desk&apos;s client book and retainer pool.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Client List Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Active Clients</h2>
            <p className="text-xs text-slate-600 tabular-nums">
              {clientRows.length} client{clientRows.length === 1 ? '' : 's'} · Estimated book value{' '}
              <span className="font-mono font-semibold text-slate-900">
                {formatCr(relSummary.totalClientBookValueCr)}
              </span>
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-4 py-2.5 font-semibold">Client</th>
                <th className="px-3 py-2.5 text-right font-semibold">Loyalty</th>
                <th className="px-3 py-2.5 text-right font-semibold">Mandates</th>
                <th className="px-3 py-2.5 text-right font-semibold">Fee Paid</th>
                <th className="px-4 py-2.5 text-right font-semibold">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clientRows.map(({ client, rec, mandatesDone, feePaidCr }) => {
                const isSelected = activeClientRow?.client.clientId === client.clientId;
                const trend = rec?.satisfactionTrend ?? 'STABLE';
                return (
                  <tr
                    key={client.clientId}
                    onClick={() => setSelectedClientId(client.clientId)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{client.name}</div>
                      <div className="text-slate-500">
                        {CLIENT_TYPE_LABELS[client.clientType]} · {client.sector}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-900">
                      {client.loyaltyScore}/100
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-900">
                      {mandatesDone}
                    </td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-900">
                      {formatCr(feePaidCr)}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          trend === 'IMPROVING'
                            ? 'text-emerald-700'
                            : trend === 'DECLINING'
                              ? 'text-rose-700'
                              : 'text-slate-600'
                        }`}
                      >
                        {trend === 'IMPROVING' && <TrendingUp className="h-3.5 w-3.5" />}
                        {trend === 'DECLINING' && <TrendingDown className="h-3.5 w-3.5" />}
                        {trend === 'IMPROVING'
                          ? 'Improving'
                          : trend === 'DECLINING'
                            ? 'Declining'
                            : 'Stable'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Client Relationship & Brief History */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
        {activeClientRow ? (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <div className="text-xs text-slate-500">
                {CLIENT_TYPE_LABELS[activeClientRow.client.clientType]} · {activeClientRow.client.sector}
              </div>
              <h3 className="mt-0.5 text-base font-bold text-slate-900">
                {activeClientRow.client.name}
              </h3>
              <div className="mt-2 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded bg-slate-50 p-2.5">
                  <div className="text-slate-500">Wallet Share</div>
                  <div className="font-mono font-semibold text-slate-900 tabular-nums">
                    {activeClientRow.rec?.walletSharePct ?? 35}%
                  </div>
                </div>
                <div className="rounded bg-slate-50 p-2.5">
                  <div className="text-slate-500">Annual Retainer</div>
                  <div className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatCr(activeClientRow.rec?.annualRetainerCr ?? 0)}
                  </div>
                </div>
                <div className="rounded bg-slate-50 p-2.5">
                  <div className="text-slate-500">Tenure</div>
                  <div className="font-mono font-semibold text-slate-900 tabular-nums">
                    {activeClientRow.client.relationshipAgeCycles} cycles
                  </div>
                </div>
                <div className="rounded bg-slate-50 p-2.5">
                  <div className="text-slate-500">Turnover Band</div>
                  <div className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatClientSizeBand(activeClientRow.client.size)}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-semibold text-slate-800">
                Client Brief History ({activeClientRow.briefHistory.length})
              </h4>
              {activeClientRow.briefHistory.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No historical briefs recorded yet for this client.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {activeClientRow.briefHistory.map((b) => (
                    <div key={`${b.mandateId}-${b.status}`} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-slate-900">{b.mandateId}</span>
                        <span className="text-slate-600">
                          {b.status} · {b.cycleLabel}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-slate-800">{b.title}</div>
                      <p className="mt-1 line-clamp-3 text-xs text-slate-600">{b.narrative}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function TeamPanel({ state }: { state: AdvisoryDeskState }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Advisory Team</h2>
          <p className="text-xs text-slate-600 tabular-nums">
            {state.team.length} analyst{state.team.length === 1 ? '' : 's'} staffed · Culture score{' '}
            <span className="font-mono font-semibold text-slate-900">{state.firmCultureScore}/100</span>
          </p>
        </div>
        <div className="font-mono text-xs text-slate-700 tabular-nums">
          Total payroll: {formatCr(state.team.reduce((a, t) => a + t.salaryCrPerCycle, 0))} / cycle
        </div>
      </div>

      {state.team.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <Users className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 text-sm font-semibold text-slate-900">No analysts assigned yet</h3>
          <p className="mt-1 text-xs text-slate-600">
            Staffing authority unlocks at L3 Manager (hiring and firing unlocks at L6 Department Head).
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-4 py-2.5 font-semibold">Analyst</th>
                <th className="px-3 py-2.5 font-semibold">Specialty</th>
                <th className="px-3 py-2.5 text-right font-semibold">Skill</th>
                <th className="px-3 py-2.5 text-right font-semibold">Reliability</th>
                <th className="px-3 py-2.5 text-right font-semibold">Loyalty</th>
                <th className="px-3 py-2.5 text-right font-semibold">Cost / Cycle</th>
                <th className="px-4 py-2.5 text-right font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.team.map((analyst) => (
                <tr key={analyst.analystId} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{analyst.name}</div>
                    <div className="font-mono text-slate-500">L{analyst.level}</div>
                  </td>
                  <td className="px-3 py-3 text-slate-700">{analyst.sectorSpecialty}</td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-900">{analyst.skillScore}</td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-900">{analyst.reliabilityScore}</td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-900">{analyst.loyaltyScore}</td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-900">
                    {formatCr(analyst.salaryCrPerCycle)}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">{analyst.status.replace(/_/g, ' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function FirmPnlPanel({ state }: { state: AdvisoryDeskState }) {
  const preview = useMemo(() => computeCycleFirmPnl(state), [state]);
  const health = useMemo(() => evaluateFirmCapitalHealth(state), [state]);
  const rows = state.firmEconomicsHistory.length > 0 ? [...state.firmEconomicsHistory].reverse() : [preview.entry];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Current Est. Net P&L</div>
          <div
            className={`mt-1 font-mono text-lg font-bold tabular-nums ${
              preview.entry.netPnlCr >= 0 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {formatCr(preview.entry.netPnlCr, true)}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
            Gross {formatCr(preview.entry.grossFeeCr)}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Retainer Pool (Annual / 4)</div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
            {formatCr(preview.entry.retainerFeeCr)}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
            {formatCr(preview.annualRetainerPoolCr)} annualized
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Capital Adequacy</div>
          <div
            className={`mt-1 font-mono text-lg font-bold tabular-nums ${
              health.capitalAdequacyPct < 25 ? 'text-rose-700' : 'text-slate-900'
            }`}
          >
            {health.capitalAdequacyPct.toFixed(1)}%
          </div>
          <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
            Equity {formatCr(health.equityCr)}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Delayed AR (Collection Lag)</div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
            {formatCr(preview.delayedReceivablesCr)}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
            {preview.collectionLagDays}d avg lag
          </div>
        </div>
      </div>

      {health.firmStrainWarning && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-900">
          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-700" />
          Firm strain warning: {health.consecutiveNegativePnlCycles} consecutive negative P&L cycles.
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3">
          <h3 className="text-sm font-bold text-slate-900">
            Cycle Economics History {state.firmEconomicsHistory.length === 0 ? '(Live Projection)' : ''}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="px-4 py-2.5 font-semibold">Cycle</th>
                <th className="px-3 py-2.5 text-right font-semibold">Retainer</th>
                <th className="px-3 py-2.5 text-right font-semibold">Success</th>
                <th className="px-3 py-2.5 text-right font-semibold">Hourly</th>
                <th className="px-3 py-2.5 text-right font-semibold">Splits</th>
                <th className="px-3 py-2.5 text-right font-semibold">Costs</th>
                <th className="px-3 py-2.5 text-right font-semibold">Write-offs</th>
                <th className="px-4 py-2.5 text-right font-semibold">Net P&L</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.cycle} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-mono font-semibold text-slate-900">C{r.cycle}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-800">{formatCr(r.retainerFeeCr)}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-800">{formatCr(r.successFeeCr)}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-800">{formatCr(r.hourlyFeeCr)}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-600">{formatCr(r.referralSplitCr)}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-600">
                    {formatCr(r.salaryCostCr + r.researchCostCr + r.complianceCostCr)}
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-rose-700">{formatCr(r.writeOffCr)}</td>
                  <td
                    className={`px-4 py-2.5 text-right font-mono font-bold tabular-nums ${
                      r.netPnlCr >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {formatCr(r.netPnlCr, true)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function CareerPanel({ state }: { state: AdvisoryDeskState }) {
  const priv = ADVISORY_PRIVILEGE_TABLE[state.career.level];
  const comp = state.career.compensation;
  const reviewPreview = useMemo(() => evaluateAdvisoryCycleReview(state), [state]);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs text-slate-500">{ADVISORY_FIRM_TIER_LABELS[state.career.firm]}</div>
          <h2 className="mt-0.5 text-lg font-bold text-slate-900">
            L{state.career.level} · {state.career.title}
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Tenure</div>
              <div className="font-mono font-semibold text-slate-900 tabular-nums">{state.career.tenureCycles} cycles</div>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Promotion Points</div>
              <div className="font-mono font-semibold text-slate-900 tabular-nums">{state.career.promotionPoints} PP</div>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Reputation</div>
              <div className="font-mono font-semibold text-slate-900 tabular-nums">{state.career.reputation}/100</div>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Clean Book</div>
              <div className="font-mono font-semibold text-slate-900 tabular-nums">{state.career.cleanBookScore}/100</div>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Warnings</div>
              <div className="font-mono font-semibold text-slate-900 tabular-nums">{state.career.warnings} / 3</div>
            </div>
            <div className="rounded bg-slate-50 p-2.5">
              <div className="text-slate-500">Partner Sponsorship</div>
              <div className="font-semibold text-slate-900">
                {state.career.sponsorshipPledged ? 'Pledged' : 'Not pledged'}
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <div className="mb-1.5 text-xs font-semibold text-slate-800">Compensation Snapshot</div>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-700">
              <span>Base / cycle</span>
              <span className="text-right font-mono tabular-nums font-medium">{formatCr(comp.baseSalaryCrPerCycle)}</span>
              <span>Carry share</span>
              <span className="text-right font-mono tabular-nums font-medium">{comp.carrySharePct.toFixed(2)}%</span>
              <span>Non-compete</span>
              <span className="text-right font-mono tabular-nums font-medium">
                {comp.nonCompeteRemainingCycles > 0 ? `${comp.nonCompeteRemainingCycles} cycles` : 'None'}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-bold text-slate-900">Current Level Privileges</h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Reports to {priv.reportsTo} · Client calls: {priv.clientCallsPerMandate} · Signing:{' '}
            {priv.signingAuthority.replace(/_/g, ' ')}
          </p>
          <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
            {priv.privileges.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Promotion Gates */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
        <h3 className="text-sm font-bold text-slate-900">Next Promotion Gates</h3>
        <p className="mt-0.5 text-xs text-slate-600">
          Live evaluation toward L{Math.min(8, state.career.level + 1)} (next cycle review).
        </p>
        <div className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
          {reviewPreview.gates.map((g) => (
            <div key={g.gate} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs">
              <div>
                <div className="font-semibold text-slate-900">{g.gate.replace(/_/g, ' ')}</div>
                <div className="text-slate-500">Required: {g.required}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-slate-800 tabular-nums">{g.actual}</span>
                <span
                  className={`font-semibold ${g.passed ? 'text-emerald-700' : 'text-amber-700'}`}
                >
                  {g.passed ? 'Met' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BookOfMandatesPanel({ state }: { state: AdvisoryDeskState }) {
  if (state.bookOfMandates.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
        <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
        <h3 className="mt-3 text-sm font-semibold text-slate-900">Book of Mandates is empty</h3>
        <p className="mt-1 text-xs text-slate-600">
          Open a mandate, complete its calculation studio, and file a signed MandateMemo in Deliverable Studios to build your portable deal book.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {state.bookOfMandates.map((memo) => (
        <article key={memo.memoId} className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-mono font-semibold text-slate-900">{memo.memoId}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{memo.mandateId}</span>
                <span aria-hidden="true">·</span>
                <span>Cycle {memo.cycle}</span>
              </div>
              <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                {memo.type.replace(/_/g, ' ')}
              </h3>
            </div>
            <div className="text-right">
              <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                {memo.qualityScore}/100
              </div>
              <div className="text-xs text-slate-500 tabular-nums">
                Sat. impact {memo.clientSatisfactionImpact >= 0 ? '+' : ''}
                {memo.clientSatisfactionImpact}
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-5">
            {[
              ['Calc Acc', memo.rubricBreakdown.calculationAccuracy, 25],
              ['Method', memo.rubricBreakdown.methodAppropriateness, 20],
              ['Client Fit', memo.rubricBreakdown.clientFit, 20],
              ['Recomm.', memo.rubricBreakdown.recommendation, 20],
              ['Docs', memo.rubricBreakdown.documentation, 15],
            ].map(([label, score, max]) => (
              <div key={String(label)} className="rounded bg-slate-50 px-2.5 py-2 text-xs">
                <div className="text-slate-500">{label}</div>
                <div className="font-mono font-semibold text-slate-900 tabular-nums">
                  {score}/{max}
                </div>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Main FmFinalDeskShell Component
// ---------------------------------------------------------------------------

export function FmFinalDeskShell({
  state: controlledState,
  initialState,
  onStateChange,
  resolveMandate,
  initialTab = 'mandates',
  onAdvanceCycle,
  onBack,
}: FmFinalDeskShellProps) {
  const [internalState, setInternalState] = useState<AdvisoryDeskState>(
    () => initialState ?? buildDefaultDeskState()
  );
  const state = controlledState ?? internalState;

  const [activeTab, setActiveTab] = useState<DeskTab>(initialTab);
  const [shellToast, setShellToast] = useState<MandateActionFeedback | null>(null);
  const [externalMandateId, setExternalMandateId] = useState<string | null>(null);
  const [postMortemReport, setPostMortemReport] = useState<CyclePostMortemReport | null>(null);
  const [studioMode, setStudioMode] = useState<
    | null
    | { kind: 'calc'; mandate: Mandate }
    | { kind: 'deliverable'; mandate: Mandate }
    | { kind: 'challenge'; mandate: Mandate }
  >(null);
  const [challengeReply, setChallengeReply] = useState<ChallengePlayerResponse>('DEFEND');
  const [challengeNote, setChallengeNote] = useState('');

  const commitState = (next: AdvisoryDeskState, feedback?: MandateActionFeedback) => {
    if (!controlledState) {
      setInternalState(next);
    }
    onStateChange?.(next);
    if (feedback) setShellToast(feedback);
  };

  // Persistent regulatory warning detection
  const regulatoryAlerts = useMemo(() => {
    const logWarnings = state.regulatoryLog.filter(
      (e) =>
        (e.severity === 'WARNING' || e.severity === 'BREACH') &&
        e.resolution !== 'DECLINED'
    );
    const flaggedMandates = [
      ...state.mandatePipeline,
      ...state.activeMandates
        .map((a) => resolveMandate?.(a.mandateId) ?? getMandateById(a.mandateId))
        .filter((m): m is Mandate => Boolean(m)),
    ].filter((m) => getMandateRegulatoryFlags(m).length > 0);
    const uniqueMandates = Array.from(
      new Map(flaggedMandates.map((m) => [m.mandateId, m])).values()
    );
    return {
      logCount: logWarnings.length,
      hasBreach: logWarnings.some((e) => e.severity === 'BREACH'),
      flaggedMandates: uniqueMandates,
      hasAny: logWarnings.length > 0 || uniqueMandates.length > 0,
    };
  }, [state.regulatoryLog, state.mandatePipeline, state.activeMandates, resolveMandate]);

  // Persistent deadline <= 1 cycle warning detection
  const urgentActiveMandates = useMemo(() => {
    return state.activeMandates
      .filter((a) => a.status !== 'SUBMITTED' && a.status !== 'RESOLVED' && a.status !== 'DROPPED')
      .map((entry) => {
        const full =
          resolveMandate?.(entry.mandateId) ??
          state.mandatePipeline.find((m) => m.mandateId === entry.mandateId) ??
          getMandateById(entry.mandateId);
        const dueIn = full ? Math.max(0, full.deadlineCycle - state.currentCycle) : 99;
        return { entry, full, dueIn: full ? Math.min(full.dueInCycles, dueIn) : 99 };
      })
      .filter((x) => x.dueIn <= DEADLINE_WARNING_CYCLES);
  }, [state.activeMandates, state.mandatePipeline, state.currentCycle, resolveMandate]);

  const lastPnlEntry =
    state.firmEconomicsHistory.length > 0
      ? [...state.firmEconomicsHistory].sort((a, b) => b.cycle - a.cycle)[0]
      : null;

  const fyNumber = Math.floor((state.currentCycle - 1) / CYCLES_PER_YEAR) + 1;
  const qtrNumber = ((state.currentCycle - 1) % CYCLES_PER_YEAR) + 1;

  const handleDefaultAdvanceCycle = () => {
    if (onAdvanceCycle) {
      onAdvanceCycle();
      return;
    }
    const { nextState, postMortem } = runFullAdvisoryCycle(state, { resolveMandate });
    setPostMortemReport(postMortem);
    setStudioMode(null);
    const nextFy = Math.floor((postMortem.nextCycle - 1) / CYCLES_PER_YEAR) + 1;
    const nextQtr = ((postMortem.nextCycle - 1) % CYCLES_PER_YEAR) + 1;
    commitState(nextState, {
      ok: true,
      tone: 'emerald',
      message: `Closed Cycle ${postMortem.completedCycle}. Advanced to Cycle ${postMortem.nextCycle} (FY${nextFy} Q${nextQtr}). Action slots reset to ${DEFAULT_ACTION_SLOTS_PER_CYCLE}.`,
    });
  };

  const handleDeliverableFiled = (result: DeliverableBuildResult) => {
    const next = result.updatedState ?? appendMemoToDeskState(state, result.memo);
    commitState(next, {
      ok: true,
      tone: 'emerald',
      message: `Filed ${result.memo.memoId} (${result.memo.qualityScore}/100) to Book of Mandates.`,
    });
  };

  const handleCalcMemoFiled = (memo: MandateMemo) => {
    const withCalc = markCalculationFiled(state, memo.mandateId, 0);
    const withMemo = appendMemoToDeskState(withCalc, memo);
    commitState(withMemo, {
      ok: true,
      tone: 'emerald',
      message: `Calculation locked & memo ${memo.memoId} saved (${memo.qualityScore}/100).`,
    });
  };

  const handleChallengeSubmit = (mandate: Mandate) => {
    if (challengeNote.trim().length < 6) {
      setShellToast({ ok: false, tone: 'amber', message: 'Enter a brief defense or revision note.' });
      return;
    }
    const nextActive = state.activeMandates.map((m) =>
      m.mandateId === mandate.mandateId ? { ...m, status: 'REVIEWED' as MandateStatus } : m
    );
    commitState(
      {
        ...state,
        actionSlotsRemaining: Math.max(0, state.actionSlotsRemaining - 1),
        activeMandates: nextActive,
      },
      {
        ok: true,
        tone: 'emerald',
        message: `Responded (${challengeReply}) to challenge on ${mandate.mandateId} (−1 slot).`,
      }
    );
    setChallengeNote('');
    setStudioMode(null);
  };

  const tabs: Array<{ id: DeskTab; label: string; count?: number }> = [
    { id: 'mandates', label: 'Mandates', count: state.activeMandates.length + state.mandatePipeline.length },
    { id: 'clients', label: 'Clients', count: state.clients.length },
    { id: 'team', label: 'Team', count: state.team.length },
    { id: 'pnl', label: 'Firm P&L' },
    { id: 'career', label: 'Career' },
    { id: 'book', label: 'Book of Mandates', count: state.bookOfMandates.length },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Executive HUD */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Brand + Career Badge */}
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Studio
                </button>
              )}
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 shrink-0 text-slate-900" />
                <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
                  AFM Advisory Desk
                </span>
                <span className="inline-flex items-center rounded border border-amber-300 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-900 whitespace-nowrap shrink-0">
                  CA Final · Paper 2
                </span>
              </div>
              <span aria-hidden="true" className="text-slate-300">|</span>
              <div className="inline-flex items-center gap-1.5 rounded bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0">
                <span>L{state.career.level} {state.career.title}</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="font-medium text-slate-600">
                  {ADVISORY_FIRM_TIER_LABELS[state.career.firm].split('·')[0].trim()}
                </span>
              </div>
            </div>

            {/* Advance Cycle CTA */}
            <button
              type="button"
              onClick={handleDefaultAdvanceCycle}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" /> End Cycle
            </button>
          </div>

          {/* Structured HUD Metrics Row */}
          <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2 border-t border-slate-100 pt-3 sm:grid-cols-4 lg:grid-cols-8">
            <div>
              <div className="text-xs text-slate-500">Cycle</div>
              <div className="flex items-center gap-1 font-mono text-xs font-bold text-slate-900 tabular-nums whitespace-nowrap">
                <CalendarClock className="h-3.5 w-3.5 text-slate-500" />
                C{state.currentCycle} · FY{fyNumber} Q{qtrNumber}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Action Slots</div>
              <div
                className={`font-mono text-xs font-bold tabular-nums ${
                  state.actionSlotsRemaining <= 1 ? 'text-rose-700' : 'text-slate-900'
                }`}
              >
                {state.actionSlotsRemaining} remaining
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Active</div>
              <div className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                {state.activeMandates.length} mandate{state.activeMandates.length === 1 ? '' : 's'}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Completed</div>
              <div className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                {state.completedMandates.length}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Last Firm P&L</div>
              <div
                className={`inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums whitespace-nowrap ${
                  !lastPnlEntry
                    ? 'text-slate-600'
                    : lastPnlEntry.netPnlCr >= 0
                      ? 'text-emerald-700'
                      : 'text-rose-700'
                }`}
              >
                <IndianRupee className="h-3 w-3 shrink-0" />
                {lastPnlEntry ? formatCr(lastPnlEntry.netPnlCr, true).replace('₹', '') : 'No close yet'}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Reputation</div>
              <div className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                {state.career.reputation}/100
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Clean Book</div>
              <div
                className={`inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums ${
                  state.career.cleanBookScore >= 70 ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                {state.career.cleanBookScore}/100
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500">Macro Regime</div>
              <div className="truncate text-xs font-semibold text-slate-900" title={MACRO_REGIME_LABELS[state.macroRegime]}>
                {MACRO_REGIME_LABELS[state.macroRegime]}
              </div>
            </div>
          </div>

          {/* Primary Tabs */}
          <nav
            aria-label="Advisory desk sections"
            className="no-scrollbar mt-3 flex items-center gap-1 overflow-x-auto border-t border-slate-100 pt-1"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setStudioMode(null);
                  setActiveTab(tab.id);
                }}
                className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === tab.id && !studioMode
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span className="font-mono text-slate-400 tabular-nums">{tab.count}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Persistent Banners */}
      <div className="mx-auto max-w-[1440px] space-y-2 px-4 pt-3 sm:px-6">
        {regulatoryAlerts.hasAny && (
          <div
            role="alert"
            className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-xs ${
              regulatoryAlerts.hasBreach
                ? 'border-rose-200 bg-rose-50 text-rose-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <ShieldAlert className={`h-4 w-4 shrink-0 ${regulatoryAlerts.hasBreach ? 'text-rose-700' : 'text-amber-700'}`} />
              <span className="font-semibold">
                {regulatoryAlerts.hasBreach ? 'Active Regulatory Breach Warning:' : 'Regulatory Compliance Warning:'}
              </span>
              <span>
                {regulatoryAlerts.logCount > 0
                  ? `${regulatoryAlerts.logCount} open event(s) in compliance log`
                  : ''}
                {regulatoryAlerts.logCount > 0 && regulatoryAlerts.flaggedMandates.length > 0 ? ' · ' : ''}
                {regulatoryAlerts.flaggedMandates.length > 0
                  ? `${regulatoryAlerts.flaggedMandates.length} mandate(s) flagged (${regulatoryAlerts.flaggedMandates
                      .slice(0, 2)
                      .map((m) => m.mandateId)
                      .join(', ')})`
                  : ''}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setStudioMode(null);
                setActiveTab('mandates');
                if (regulatoryAlerts.flaggedMandates[0]) {
                  setExternalMandateId(regulatoryAlerts.flaggedMandates[0].mandateId);
                }
              }}
              className="rounded px-2.5 py-1 font-semibold underline hover:bg-black/5 whitespace-nowrap shrink-0"
            >
              Review Flagged
            </button>
          </div>
        )}

        {urgentActiveMandates.length > 0 && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-900"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-rose-700" />
              <span className="font-semibold">Deadline Urgent (≤ 1 cycle):</span>
              <span className="font-mono">
                {urgentActiveMandates
                  .map((u) => `${u.entry.mandateId} (${u.dueIn}c)`)
                  .join(' · ')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setStudioMode(null);
                setActiveTab('mandates');
                setExternalMandateId(urgentActiveMandates[0].entry.mandateId);
              }}
              className="rounded px-2.5 py-1 font-semibold underline hover:bg-black/5 whitespace-nowrap shrink-0"
            >
              Open Urgent Mandate
            </button>
          </div>
        )}

        {shellToast && (
          <div
            className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-2 text-xs font-medium ${
              shellToast.tone === 'emerald'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : shellToast.tone === 'rose'
                  ? 'border-rose-200 bg-rose-50 text-rose-900'
                  : shellToast.tone === 'amber'
                    ? 'border-amber-200 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-800'
            }`}
          >
            <span>{shellToast.message}</span>
            <button
              type="button"
              onClick={() => setShellToast(null)}
              aria-label="Dismiss status message"
              className="rounded p-1 hover:bg-black/5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
        {studioMode ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStudioMode(null)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Desk
              </button>
              <div className="text-xs text-slate-600">
                <span className="font-mono font-semibold text-slate-900">{studioMode.mandate.mandateId}</span>
                {' · '}
                <span>{studioMode.mandate.client.name}</span>
              </div>
            </div>

            {studioMode.kind === 'calc' && (() => {
              const kind = routeCalcStudioKind(studioMode.mandate);
              if (kind === 'derivatives') {
                return (
                  <DerivativesForexStudio
                    mandate={studioMode.mandate}
                    actionSlotsRemaining={state.actionSlotsRemaining}
                    onLockCalculationChain={() =>
                      commitState(markCalculationFiled(state, studioMode.mandate.mandateId, 1), {
                        ok: true,
                        tone: 'emerald',
                        message: `Calculation chain locked for ${studioMode.mandate.mandateId} (−1 slot).`,
                      })
                    }
                    onSubmitRecommendation={() =>
                      commitState(markCalculationFiled(state, studioMode.mandate.mandateId, 1), {
                        ok: true,
                        tone: 'emerald',
                        message: `Recommendation logged for ${studioMode.mandate.mandateId} (−1 slot).`,
                      })
                    }
                  />
                );
              }
              if (kind === 'ma') {
                return (
                  <MAStudio
                    mandate={studioMode.mandate}
                    currentCycle={state.currentCycle}
                    onFileDeliverable={handleCalcMemoFiled}
                  />
                );
              }
              if (kind === 'valuation') {
                return (
                  <ValuationStudio
                    mandate={studioMode.mandate}
                    currentCycle={state.currentCycle}
                    onFileDeliverable={handleCalcMemoFiled}
                  />
                );
              }
              return (
                <RiskInternationalStudio
                  mandate={studioMode.mandate}
                  currentCycle={state.currentCycle}
                  onFileDeliverable={handleCalcMemoFiled}
                />
              );
            })()}

            {studioMode.kind === 'deliverable' && (
              <DeliverableStudioRouter
                mandate={studioMode.mandate}
                calculationChainFiled={isCalculationFiledForMandate(state, studioMode.mandate.mandateId)}
                playerLevel={state.career.level}
                currentCycle={state.currentCycle}
                deskState={state}
                onDeliverableFiled={handleDeliverableFiled}
              />
            )}

            {studioMode.kind === 'challenge' && (
              <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-bold text-slate-900">Respond to Client / IC Challenge</h2>
                <p className="mt-1 text-xs text-slate-600">
                  Address questions on assumptions, downside risk, or competing bids for{' '}
                  <span className="font-mono font-semibold">{studioMode.mandate.mandateId}</span>.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(['DEFEND', 'REVISE', 'CLARIFY', 'CONCEDE'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setChallengeReply(opt)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        challengeReply === opt
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <textarea
                  value={challengeNote}
                  onChange={(e) => setChallengeNote(e.target.value)}
                  rows={4}
                  placeholder="Provide your analytical response referencing data-room assumptions and downside sensitivities..."
                  className="mt-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
                />

                <div className="mt-4 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setStudioMode(null)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={state.actionSlotsRemaining < 1}
                    onClick={() => handleChallengeSubmit(studioMode.mandate)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
                  >
                    Submit Response (1 slot)
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            {activeTab === 'mandates' && (
              <MandateBoardView
                state={state}
                resolveMandate={resolveMandate}
                externalSelectedMandateId={externalMandateId}
                onClearExternalSelection={() => setExternalMandateId(null)}
                onStateChange={(next, fb) => commitState(next, fb)}
                onOpenCalculation={(mandate) => setStudioMode({ kind: 'calc', mandate })}
                onFileDeliverable={(mandate) => setStudioMode({ kind: 'deliverable', mandate })}
                onRespondToChallenge={(mandate) => setStudioMode({ kind: 'challenge', mandate })}
                onSubmitMandate={(mandate) => {
                  const res = submitMandateAction(state, mandate);
                  commitState(res.nextState, res.feedback);
                }}
              />
            )}

            {activeTab === 'clients' && <ClientsPanel state={state} />}
            {activeTab === 'team' && <TeamPanel state={state} />}
            {activeTab === 'pnl' && <FirmPnlPanel state={state} />}
            {activeTab === 'career' && <CareerPanel state={state} />}
            {activeTab === 'book' && <BookOfMandatesPanel state={state} />}
          </>
        )}
      </main>

      {/* Cycle-End Post-Mortem Report Modal */}
      {postMortemReport && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pm-report-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Cycle {postMortemReport.completedCycle} Post-Mortem Report
                </div>
                <h2 id="pm-report-title" className="mt-0.5 text-lg font-bold text-slate-900">
                  Closed Cycle {postMortemReport.completedCycle} → Ready for Cycle {postMortemReport.nextCycle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPostMortemReport(null)}
                aria-label="Close post-mortem report"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto px-6 py-5 text-xs">
              {/* Top KPI Strip: Firm P&L + Career + Compensation */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-slate-500">Firm Net P&amp;L</div>
                  <div
                    className={`mt-1 font-mono text-base font-bold tabular-nums ${
                      postMortemReport.firmPnl.netPnlCr >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {formatCr(postMortemReport.firmPnl.netPnlCr, true)}
                  </div>
                  <div className="mt-0.5 text-slate-500 tabular-nums">
                    Capital Adequacy: {postMortemReport.capitalAdequacyPct.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-slate-500">Career Progress</div>
                  <div className="mt-1 font-mono text-base font-bold text-slate-900 tabular-nums">
                    +{postMortemReport.careerProgress.ppEarned} PP
                  </div>
                  <div className="mt-0.5 text-slate-500 tabular-nums">
                    L{postMortemReport.careerProgress.newLevel} · {postMortemReport.careerProgress.tenureCycles}c tenure
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-slate-500">Compensation</div>
                  <div className="mt-1 font-mono text-base font-bold text-slate-900 tabular-nums">
                    {formatCr(postMortemReport.compensation.salaryPaidCr + postMortemReport.compensation.vestedDeferredCr)}
                  </div>
                  <div className="mt-0.5 text-slate-500 tabular-nums">
                    {postMortemReport.compensation.isYearEnd
                      ? `Year-end bonus ${formatCr(postMortemReport.compensation.bonusAwardedCr)}`
                      : 'Quarterly base & vesting'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-slate-500">Team Culture</div>
                  <div className="mt-1 font-mono text-base font-bold text-slate-900 tabular-nums">
                    {postMortemReport.teamSummary.cultureScore}/100
                  </div>
                  <div className="mt-0.5 truncate text-slate-500">
                    {postMortemReport.teamSummary.staffingStatus}
                  </div>
                </div>
              </div>

              {/* 1. Mandates Completed */}
              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                  1. Mandates Completed ({postMortemReport.mandatesCompleted.length})
                </h3>
                {postMortemReport.mandatesCompleted.length === 0 ? (
                  <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
                    No active mandates reached settlement this cycle.
                  </p>
                ) : (
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3 py-2 font-semibold">Mandate</th>
                          <th className="px-3 py-2 font-semibold">Outcome</th>
                          <th className="px-3 py-2 text-right font-semibold">Process</th>
                          <th className="px-3 py-2 text-right font-semibold">Rec.</th>
                          <th className="px-3 py-2 text-right font-semibold">Client Sat.</th>
                          <th className="px-3 py-2 text-right font-semibold">Fee</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {postMortemReport.mandatesCompleted.map((m) => (
                          <tr key={m.mandateId}>
                            <td className="px-3 py-2 font-mono font-semibold text-slate-900">{m.mandateId}</td>
                            <td className="px-3 py-2 text-slate-700">{m.outcome.replace(/_/g, ' ')}</td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums">{m.processQuality}</td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums">{m.recommendationQuality}</td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums">
                              {m.clientSatisfaction >= 0 ? `+${m.clientSatisfaction}` : m.clientSatisfaction}
                            </td>
                            <td className="px-3 py-2 text-right font-mono font-semibold tabular-nums">{formatCr(m.fee)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* 2. Regulatory & 3. Failure Events */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <section>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                    2. Regulatory Events ({postMortemReport.regulatoryEvents.length})
                  </h3>
                  {postMortemReport.regulatoryEvents.length === 0 ? (
                    <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-900">
                      Clean cycle — no new regulatory compliance events.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {postMortemReport.regulatoryEvents.map((ev, i) => (
                        <li key={`${ev.type}-${i}`} className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-amber-950">
                          <div className="font-semibold">
                            {ev.type.replace(/_/g, ' ')} · {ev.severity} ({ev.resolution})
                          </div>
                          <div className="mt-0.5 text-amber-900">{ev.consequence}</div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                    3. Failure Events ({postMortemReport.failureEvents.length})
                  </h3>
                  {postMortemReport.failureEvents.length === 0 ? (
                    <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-900">
                      No client loss, key-person, market-crash, or burnout shocks triggered.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {postMortemReport.failureEvents.map((ev, i) => (
                        <li key={`${ev.type}-${i}`} className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-rose-950">
                          <div className="font-semibold">{ev.type.replace(/_/g, ' ')}</div>
                          <div className="mt-0.5">{ev.effect}</div>
                          <div className="mt-0.5 text-rose-800">Recovery: {ev.recovery}</div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>

              {/* 4. Firm P&L Summary */}
              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                  4. Firm P&amp;L Summary
                </h3>
                <div className="grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-6">
                  <div>
                    <div className="text-slate-500">Retainer</div>
                    <div className="font-mono font-semibold tabular-nums">{formatCr(postMortemReport.firmPnl.retainerFeeCr)}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Success Fees</div>
                    <div className="font-mono font-semibold tabular-nums">{formatCr(postMortemReport.firmPnl.successFeeCr)}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Hourly</div>
                    <div className="font-mono font-semibold tabular-nums">{formatCr(postMortemReport.firmPnl.hourlyFeeCr)}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Referral Splits</div>
                    <div className="font-mono font-semibold tabular-nums">{formatCr(postMortemReport.firmPnl.referralSplitCr)}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Operating Costs</div>
                    <div className="font-mono font-semibold tabular-nums">
                      {formatCr(
                        postMortemReport.firmPnl.salaryCostCr +
                          postMortemReport.firmPnl.researchCostCr +
                          postMortemReport.firmPnl.complianceCostCr
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Write-offs</div>
                    <div className="font-mono font-semibold text-rose-700 tabular-nums">{formatCr(postMortemReport.firmPnl.writeOffCr)}</div>
                  </div>
                </div>
                {postMortemReport.firmStrainWarning && (
                  <p className="mt-2 font-medium text-rose-700">
                    Warning: Firm capital adequacy is under strain. Prioritize fee-paying retainers and clean execution.
                  </p>
                )}
              </section>

              {/* 5. Career Progress */}
              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                  5. Career Progress
                </h3>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      L{postMortemReport.careerProgress.previousLevel} → L{postMortemReport.careerProgress.newLevel}
                      {postMortemReport.careerProgress.promoted
                        ? ' (Promoted!)'
                        : postMortemReport.careerProgress.demoted
                          ? ' (Demoted)'
                          : ''}
                    </span>
                    <span className="font-mono text-slate-700 tabular-nums">
                      Total PP: {postMortemReport.careerProgress.totalPp} · Promotion Eligible:{' '}
                      {postMortemReport.careerProgress.promotionEligible ? 'Yes' : 'Not yet'}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1 text-slate-600">
                    {postMortemReport.careerProgress.notes.map((n, i) => (
                      <li key={i}>• {n}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 6. Client Relationship Changes */}
              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                  6. Client Relationship Changes ({postMortemReport.clientChanges.length})
                </h3>
                {postMortemReport.clientChanges.length === 0 ? (
                  <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
                    No client relationship scores shifted this cycle.
                  </p>
                ) : (
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3 py-1.5 font-semibold">Client</th>
                          <th className="px-3 py-1.5 text-right font-semibold">Change</th>
                          <th className="px-3 py-1.5 text-right font-semibold">New Satisfaction</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {postMortemReport.clientChanges.slice(0, 8).map((c) => (
                          <tr key={c.clientId}>
                            <td className="px-3 py-1.5 font-medium text-slate-900">
                              {c.name} <span className="font-mono text-slate-400">({c.clientId})</span>
                            </td>
                            <td
                              className={`px-3 py-1.5 text-right font-mono tabular-nums ${
                                c.change > 0 ? 'text-emerald-700' : c.change < 0 ? 'text-rose-700' : 'text-slate-600'
                              }`}
                            >
                              {c.change > 0 ? `+${c.change}` : c.change}
                            </td>
                            <td className="px-3 py-1.5 text-right font-mono tabular-nums">{c.newSatisfaction}/100</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {(postMortemReport.referralsGenerated.length > 0 || postMortemReport.callbacksUnlocked.length > 0) && (
                  <p className="mt-1.5 text-emerald-800">
                    Referrals: {postMortemReport.referralsGenerated.join(', ') || 'None'} · Repeat callbacks:{' '}
                    {postMortemReport.callbacksUnlocked.join(', ') || 'None'}
                  </p>
                )}
              </section>

              {/* 7. Bias & Ethics Reflections */}
              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                  7. Bias &amp; Ethics Reflections
                </h3>
                {postMortemReport.ethicsReflections.length === 0 ? (
                  <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">
                    No ethical dilemmas triggered this cycle. Maintain conflict screening and documentation discipline.
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {postMortemReport.ethicsReflections.map((r, i) => (
                      <li
                        key={`${r.dilemmaId}-${i}`}
                        className={`rounded-lg border px-3 py-2 ${
                          r.isSeriousBreach
                            ? 'border-rose-200 bg-rose-50 text-rose-950'
                            : 'border-slate-200 bg-slate-50 text-slate-800'
                        }`}
                      >
                        <span className="font-mono font-semibold">{r.dilemmaId}</span> ({r.choice}, C{r.cycle}): {r.note}
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* 8. Next Cycle Forecast & Optional Firm-Switch Offers */}
              <section>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700">
                  8. Next Cycle Forecast (Cycle {postMortemReport.nextCycle})
                </h3>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5">
                  <div className="font-medium text-slate-900">{postMortemReport.nextCycleForecast.pipelineSummary}</div>
                  {postMortemReport.nextCycleForecast.deadlineWarnings.length > 0 ? (
                    <div className="text-rose-700 font-medium">
                      Deadline warnings: {postMortemReport.nextCycleForecast.deadlineWarnings.join(' · ')}
                    </div>
                  ) : (
                    <div className="text-slate-600">No urgent deadlines (≤ 1 cycle) on entry to Cycle {postMortemReport.nextCycle}.</div>
                  )}
                </div>

                {postMortemReport.firmSwitchOffers.length > 0 && (
                  <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3">
                    <div className="mb-2 font-semibold text-slate-900">Firm-Switch Offers Available</div>
                    <div className="flex flex-wrap gap-2">
                      {postMortemReport.firmSwitchOffers.map((offer) => (
                        <button
                          key={offer.targetTier}
                          type="button"
                          onClick={() => {
                            const switched = applyFirmSwitch(state, offer.targetTier);
                            setPostMortemReport(null);
                            commitState(switched.nextState, {
                              ok: true,
                              tone: 'emerald',
                              message: `Moved to ${offer.targetLabel} at L${switched.evaluation.toLevel}.`,
                            });
                          }}
                          className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-900 hover:text-white"
                        >
                          Switch to {offer.targetLabel.split('·')[0].trim()} (L{offer.evaluation.toLevel})
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3">
              <button
                type="button"
                onClick={() => setPostMortemReport(null)}
                className="rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Continue to Cycle {postMortemReport.nextCycle}
              </button>
            </div>
          </div>
        </div>
      )}
      <footer className="mt-8 border-t border-slate-200/80 bg-slate-50 px-4 py-2.5 text-center text-[11px] leading-relaxed text-slate-600">
        Educational Simulation Only: All companies, market prices, ratios, and corporate actions shown here are fictional training data and do not constitute SEBI-registered investment advice or research recommendations.
      </footer>
    </div>
  );
}

export default FmFinalDeskShell;
