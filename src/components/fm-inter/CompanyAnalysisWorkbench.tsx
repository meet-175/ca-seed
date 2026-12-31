/**
 * Company Analysis Workbench (`fmInter`).
 *
 * Combines:
 *   1. 3-Source Financial Data Room Tabs (*Audited Financials*, *Management
 *      Presentation*, *Third-Party Screener*) with one-click "Flag Discrepancy
 *      / Red Flag" logging.
 *   2. Chained CA Inter FM Calculation Desk with interactive input cards for
 *      Ratios/DuPont, Cost of Capital (WACC), Leverages (DOL/DFL/DCL), Working
 *      Capital / Operating Cycle, Capex NPV/IRR, Dividend Policy (Walter/Gordon/
 *      SGR), and Equity Valuation Range — plus a toggleable Standard Exam Formula
 *      Reference Drawer (Syllabus Convention).
 *   3. Minimum Evidence Progress Bar showing the 3 core pillars (Valuation +
 *      Risk + Liquidity) turning green once filed to unlock the Corporate Action
 *      Workbench.
 *
 * Zero hidden answer-key fields are accessed or rendered.
 */

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flag,
  Lock,
  Unlock,
  X,
} from 'lucide-react';
import type {
  CompanyRecord,
  FinancialMetricKey,
  MacroRegime,
} from '../../types/fmInter/core';
import {
  ACTION_SLOT_COSTS,
  DEFAULT_ACTION_SLOTS_PER_CYCLE,
  type InfoQualityTier,
} from './engine/careerStore';
import {
  computeCostOfCapital,
  computeFinancialRatios,
  computeLeverages,
} from './engine/fmMathEngine';
import {
  computeCapexMetrics,
  computeDividendPolicy,
  computeEquityValuation,
  computeWorkingCapitalNeed,
} from './engine/valuationAndWcEngine';
import {
  checkMinimumEvidenceGate,
  getCompanyDataSources,
  type DataSourceView,
  type FiledEvidenceIndicator,
} from './engine/evidenceAndMessyDataEngine';

// ---------------------------------------------------------------------------
// Public Types
// ---------------------------------------------------------------------------

export interface CompanyAnalysisWorkbenchProps {
  company: CompanyRecord;
  infoTier?: InfoQualityTier;
  macroRegime?: MacroRegime;
  initialFiledEvidence?: readonly FiledEvidenceIndicator[];
  onEvidenceChange?: (evidence: FiledEvidenceIndicator[], unlocked: boolean) => void;
  onFlagDiscrepancy?: (metricKey: string, note: string) => void;
  onFlagRedFlag?: (flagId: string, headline: string) => void;
  onProceedToActions?: () => void;
  actionSlotsRemaining?: number;
  onConsumeActionSlot?: (actionKey: keyof typeof ACTION_SLOT_COSTS) => boolean;
}

type DataRoomTab = 'AUDITED' | 'MANAGEMENT' | 'SCREENER';

const ICAI_FORMULAS: ReadonlyArray<{ topic: string; items: Array<{ name: string; formula: string }> }> = [
  {
    topic: 'Ratios & DuPont (3-Factor)',
    items: [
      { name: 'Current Ratio', formula: 'Current Assets / Current Liabilities' },
      { name: 'DuPont ROE', formula: 'Net Margin × Asset Turnover × Equity Multiplier' },
      { name: 'ROCE', formula: 'EBIT / (Equity + Total Debt − Cash)' },
      { name: 'DSCR', formula: '(PAT + Depreciation + Interest) / (Interest + Principal)' },
    ],
  },
  {
    topic: 'Cost of Capital (WACC)',
    items: [
      { name: 'After-Tax Kd', formula: 'Kd × (1 − t) / (1 − Floatation %)' },
      { name: 'CAPM Ke', formula: 'Rf + β × (Rm − Rf)' },
      { name: 'WACC (Market Value)', formula: 'We·Ke + Wd·Kd(1−t) + Wp·Kp' },
      { name: 'EVA Spread', formula: 'ROCE − WACC' },
    ],
  },
  {
    topic: 'Leverages',
    items: [
      { name: 'DOL', formula: 'Contribution / EBIT = %ΔEBIT / %ΔSales' },
      { name: 'DFL', formula: 'EBIT / (EBIT − I − PD/(1−t))' },
      { name: 'DCL', formula: 'DOL × DFL = Contribution / EBT' },
    ],
  },
  {
    topic: 'Working Capital & Operating Cycle',
    items: [
      { name: 'Operating Cycle (GOC)', formula: 'RM Days + WIP Days + FG Days + Debtor Days' },
      { name: 'Cash Conversion Cycle', formula: 'GOC − Creditor (Payable) Days' },
      { name: 'WC Requirement', formula: 'Cash Cost × (CCC / 365)' },
    ],
  },
  {
    topic: 'Capital Budgeting (Capex)',
    items: [
      { name: 'NPV', formula: 'Σ [CFt / (1 + WACC)^t] − Initial Outlay' },
      { name: 'IRR', formula: 'Discount rate r where NPV(r) = 0' },
      { name: 'Profitability Index', formula: 'PV of Cash Inflows / Initial Outlay' },
    ],
  },
  {
    topic: 'Dividend Policy',
    items: [
      { name: 'Walter Model', formula: 'P = [D + (E − D) × (r / Ke)] / Ke' },
      { name: 'Gordon Model', formula: 'P = [E × (1 − b)] / (Ke − b·r)' },
      { name: 'SGR', formula: 'Retention Ratio (b) × ROE' },
    ],
  },
  {
    topic: 'Equity Valuation Range',
    items: [
      { name: 'Terminal Value', formula: 'FCFFn × (1 + g) / (WACC − g)' },
      { name: 'DCF Equity Value / Sh', formula: '(EV − Net Debt) / Diluted Shares' },
      { name: 'Margin of Safety', formula: '(Blended Fair Value − CMP) / Fair Value' },
    ],
  },
];

const fmtNum = (n: number | null | undefined, d = 2): string =>
  n !== null && n !== undefined && Number.isFinite(n)
    ? n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
    : '—';

const fmtCr = (n: number | null | undefined, d = 1): string =>
  n !== null && n !== undefined && Number.isFinite(n) ? `₹${fmtNum(n, d)} Cr` : '—';

const inputCls =
  'w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-mono tabular-nums focus:outline-none focus:border-amber-700';

const DATA_ROWS: ReadonlyArray<{ key: FinancialMetricKey; label: string }> = [
  { key: 'revenue', label: 'Revenue (₹ Cr)' },
  { key: 'ebitda', label: 'EBITDA (₹ Cr)' },
  { key: 'ebit', label: 'EBIT (₹ Cr)' },
  { key: 'interest', label: 'Interest (₹ Cr)' },
  { key: 'pat', label: 'PAT (₹ Cr)' },
  { key: 'cfo', label: 'Operating Cash Flow (₹ Cr)' },
  { key: 'capex', label: 'Capex (₹ Cr)' },
  { key: 'totalDebt', label: 'Total Debt (₹ Cr)' },
  { key: 'cash', label: 'Cash & Equivalents (₹ Cr)' },
  { key: 'equity', label: 'Book Equity (₹ Cr)' },
  { key: 'receivables', label: 'Receivables (₹ Cr)' },
  { key: 'inventory', label: 'Inventory (₹ Cr)' },
  { key: 'payables', label: 'Payables (₹ Cr)' },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const CompanyAnalysisWorkbench: React.FC<CompanyAnalysisWorkbenchProps> = ({
  company,
  infoTier = 'MGMT_CALLS',
  macroRegime,
  initialFiledEvidence = [],
  onEvidenceChange,
  onFlagDiscrepancy,
  onFlagRedFlag,
  onProceedToActions,
  actionSlotsRemaining = DEFAULT_ACTION_SLOTS_PER_CYCLE,
  onConsumeActionSlot,
}) => {
  const latest = company.financials3Y[2];
  const prev = company.financials3Y[1];

  const [dataTab, setDataTab] = useState<DataRoomTab>('AUDITED');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [flaggedKeys, setFlaggedKeys] = useState<Record<string, boolean>>({});
  const [filedEvidence, setFiledEvidence] = useState<FiledEvidenceIndicator[]>([
    ...initialFiledEvidence,
  ]);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const dataBundle = useMemo(
    () => getCompanyDataSources(company, infoTier),
    [company, infoTier]
  );

  const activeSourceView: DataSourceView =
    dataTab === 'AUDITED'
      ? dataBundle.auditedFinancials
      : dataTab === 'MANAGEMENT'
      ? dataBundle.managementPresentation
      : dataBundle.thirdPartyScreener;

  // --- Calculation Inputs (seeded directly from latest audited financials) ---
  const [taxRatePct, setTaxRatePct] = useState(25);
  const [riskFreePct, setRiskFreePct] = useState(macroRegime?.repoRatePct ?? 6.75);
  const [beta, setBeta] = useState(1.1);
  const [marketReturnPct, setMarketReturnPct] = useState(
    (macroRegime?.repoRatePct ?? 6.75) + (macroRegime?.equityRiskPremiumPct ?? 6.0)
  );
  const [preTaxKdPct, setPreTaxKdPct] = useState(9.5);
  const [floatationCostPct, setFloatationCostPct] = useState(1.0);

  const baseVarCost = Math.max(0, Math.round((latest.revenue - latest.ebitda) * 0.65 * 100) / 100);
  const baseFixCost = Math.max(0, Math.round((latest.revenue - latest.ebitda - baseVarCost) * 100) / 100);
  const [variableCost, setVariableCost] = useState(baseVarCost);
  const [fixedCost, setFixedCost] = useState(baseFixCost);

  const [wcGrowthPct, setWcGrowthPct] = useState(
    prev.revenue > 0 ? Math.round(((latest.revenue - prev.revenue) / prev.revenue) * 100) : 10
  );

  const [capexOutlay, setCapexOutlay] = useState(Math.round(company.capexProposal.outlayCr));
  const [capexCfInput, setCapexCfInput] = useState(
    company.capexProposal.annualIncrementalCashFlowsCr.map((n) => Math.round(n)).join(', ')
  );

  const [peerPe, setPeerPe] = useState(18);
  const [peerEvEbitda, setPeerEvEbitda] = useState(11);
  const [terminalGrowthPct, setTerminalGrowthPct] = useState(5);

  // --- Chained Engine Calculations ---
  const ratios = useMemo(() => computeFinancialRatios(latest), [latest]);

  const wacc = useMemo(
    () =>
      computeCostOfCapital({
        debtMarketVal: latest.totalDebt,
        equityMarketVal: Math.max(1, company.marketCapCr),
        prefMarketVal: 0,
        preTaxKdPct,
        taxRatePct,
        riskFreePct,
        beta,
        marketReturnPct,
        prefDivPct: 0,
        floatationCostPct,
        rocePct: ratios.rocePct ?? undefined,
      }),
    [latest.totalDebt, company.marketCapCr, preTaxKdPct, taxRatePct, riskFreePct, beta, marketReturnPct, floatationCostPct, ratios.rocePct]
  );

  const leverages = useMemo(
    () =>
      computeLeverages({
        sales: latest.revenue,
        variableCost,
        fixedCost,
        interest: latest.interest,
        prefDiv: 0,
        taxRatePct,
      }),
    [latest.revenue, latest.interest, variableCost, fixedCost, taxRatePct]
  );

  const wc = useMemo(
    () => computeWorkingCapitalNeed(latest, wcGrowthPct),
    [latest, wcGrowthPct]
  );

  const parsedCapexCfs = useMemo(() => {
    const nums = capexCfInput
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n));
    return nums.length > 0 ? nums : company.capexProposal.annualIncrementalCashFlowsCr;
  }, [capexCfInput, company.capexProposal.annualIncrementalCashFlowsCr]);

  const capex = useMemo(
    () => computeCapexMetrics(capexOutlay, parsedCapexCfs, wacc.waccMarketValue),
    [capexOutlay, parsedCapexCfs, wacc.waccMarketValue]
  );

  const latestEps = latest.sharesCr > 0 ? latest.pat / latest.sharesCr : 0;
  const latestDps = latest.sharesCr > 0 ? latest.dividendPaid / latest.sharesCr : 0;
  const dividend = useMemo(
    () =>
      computeDividendPolicy({
        eps: latestEps,
        dps: latestDps,
        roePct: ratios.roePct ?? company.dividendPolicy.roePct,
        kePct: wacc.keCapm,
        fcfCr: latest.cfo - latest.capex,
        sharesCr: latest.sharesCr,
        totalDividendPaidCr: latest.dividendPaid,
      }),
    [latestEps, latestDps, ratios.roePct, company.dividendPolicy.roePct, wacc.keCapm, latest.cfo, latest.capex, latest.sharesCr, latest.dividendPaid]
  );

  const baseFcff = Math.max(1, latest.ebit * (1 - taxRatePct / 100) + Math.max(0, latest.ebitda - latest.ebit) - latest.capex);
  const valuation = useMemo(
    () =>
      computeEquityValuation({
        fcffProjections: [
          baseFcff * 1.06,
          baseFcff * 1.12,
          baseFcff * 1.18,
          baseFcff * 1.24,
          baseFcff * 1.3,
        ],
        waccPct: wacc.waccMarketValue,
        terminalGrowthPct,
        netDebtCr: Math.max(0, latest.totalDebt - latest.cash),
        sharesCr: Math.max(0.01, latest.sharesCr),
        peerPe,
        peerEvEbitda,
        ebitdaCr: latest.ebitda,
        patCr: latest.pat,
        currentSharePrice: latest.sharePrice,
      }),
    [baseFcff, wacc.waccMarketValue, terminalGrowthPct, latest, peerPe, peerEvEbitda]
  );

  // --- Evidence Gate Tracking ---
  const gate = useMemo(() => checkMinimumEvidenceGate(filedEvidence), [filedEvidence]);

  const canRunCalc = actionSlotsRemaining >= ACTION_SLOT_COSTS.CALCULATION_CHAIN;
  const canFlagData = actionSlotsRemaining >= ACTION_SLOT_COSTS.SCREEN_OPEN_DATA_ROOM;

  const fileIndicator = (items: FiledEvidenceIndicator[], label: string) => {
    if (onConsumeActionSlot && !onConsumeActionSlot('CALCULATION_CHAIN')) {
      setStatusNote(
        `Insufficient action slots (need ${ACTION_SLOT_COSTS.CALCULATION_CHAIN}, have ${actionSlotsRemaining}). Advance cycle to refresh.`
      );
      return;
    }
    setFiledEvidence((prevList) => {
      const nextMap = new Map<string, FiledEvidenceIndicator>();
      for (const p of prevList) nextMap.set(p.key, p);
      for (const it of items) nextMap.set(it.key, it);
      const next = Array.from(nextMap.values());
      const res = checkMinimumEvidenceGate(next);
      onEvidenceChange?.(next, res.unlocked);
      return next;
    });
    setStatusNote(`Filed ${label} into Minimum Evidence Gate (−${ACTION_SLOT_COSTS.CALCULATION_CHAIN} slot).`);
  };

  const handleFlagMetric = (metricKey: string, note: string) => {
    if (onConsumeActionSlot && !onConsumeActionSlot('SCREEN_OPEN_DATA_ROOM')) {
      setStatusNote(
        `Insufficient action slots (need ${ACTION_SLOT_COSTS.SCREEN_OPEN_DATA_ROOM}, have ${actionSlotsRemaining}). Advance cycle to refresh.`
      );
      return;
    }
    setFlaggedKeys((prev) => ({ ...prev, [metricKey]: true }));
    onFlagDiscrepancy?.(metricKey, note);
    setStatusNote(`Flagged discrepancy on ${metricKey} (−${ACTION_SLOT_COSTS.SCREEN_OPEN_DATA_ROOM} slot).`);
  };

  const handleFlagVisibleRedFlag = (flagId: string, headline: string) => {
    if (onConsumeActionSlot && !onConsumeActionSlot('SCREEN_OPEN_DATA_ROOM')) {
      setStatusNote(
        `Insufficient action slots (need ${ACTION_SLOT_COSTS.SCREEN_OPEN_DATA_ROOM}, have ${actionSlotsRemaining}). Advance cycle to refresh.`
      );
      return;
    }
    setFlaggedKeys((prev) => ({ ...prev, [flagId]: true }));
    onFlagRedFlag?.(flagId, headline);
    setStatusNote(`Red flag logged: ${headline} (−${ACTION_SLOT_COSTS.SCREEN_OPEN_DATA_ROOM} slot).`);
  };

  const hasValuation = gate.satisfiedCategories.includes('VALUATION');
  const hasRisk = gate.satisfiedCategories.includes('RISK_LEVERAGE');
  const hasLiquidity = gate.satisfiedCategories.includes('LIQUIDITY_WC');
  const hasChain = gate.satisfiedCategories.includes('CALCULATION_CHAIN');
  const pillarCount = [hasValuation, hasRisk, hasLiquidity].filter(Boolean).length;

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden relative">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
            Primary Filing &amp; Calculation Workbench
          </p>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight mt-0.5">
            {company.ticker} — {company.name}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            {company.id} · {company.sector} · {company.capBucket} Cap · CMP ₹{fmtNum(latest.sharePrice, 1)} · MCap {fmtCr(company.marketCapCr, 0)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-amber-700 cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
          Standard Exam Formula Drawer
        </button>
      </div>

      {/* Minimum Evidence Progress Bar */}
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold">
            {gate.unlocked ? (
              <Unlock className="w-4 h-4 text-emerald-600" />
            ) : (
              <Lock className="w-4 h-4 text-amber-700 dark:text-amber-400" />
            )}
            <span>
              Minimum Evidence Gate: {pillarCount}/3 Core Pillars
              {hasChain ? ' · Calculation Chain Filed' : ''}
            </span>
          </div>

          {onProceedToActions && (
            <button
              type="button"
              data-guide-target="fm-proceed-actions"
              disabled={!gate.unlocked}
              onClick={onProceedToActions}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-emerald-700 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              Proceed to Action Workbench <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { ok: hasValuation, label: '1. Valuation', sub: 'DCF / Multiples / DDM' },
            { ok: hasRisk, label: '2. Risk & Leverage', sub: 'WACC vs ROCE / D/E / DOL-DFL' },
            { ok: hasLiquidity, label: '3. Liquidity & WC', sub: 'Current Ratio / Operating Cycle' },
          ].map((p) => (
            <div
              key={p.label}
              className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between ${
                p.ok
                  ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400'
              }`}
            >
              <div>
                <div className="font-semibold">{p.label}</div>
                <div className="text-[11px] opacity-80">{p.sub}</div>
              </div>
              {p.ok ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Lock className="w-3.5 h-3.5 opacity-50 shrink-0" />
              )}
            </div>
          ))}
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              gate.unlocked ? 'bg-emerald-600' : 'bg-amber-600'
            }`}
            style={{ width: `${Math.round(((pillarCount + (hasChain ? 1 : 0)) / 4) * 100)}%` }}
          />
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
        {/* 1. 3-SOURCE FINANCIAL DATA ROOM */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-2">
            <div>
              <h3 className="text-sm font-semibold">3-Source Financial Data Room</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Compare presentations against audited statements · Info Tier: {infoTier}
              </p>
            </div>

            <div className="flex items-center gap-1">
              {(
                [
                  ['AUDITED', 'Audited Financials'],
                  ['MANAGEMENT', 'Management Deck'],
                  ['SCREENER', '3rd-Party Screener'],
                ] as Array<[DataRoomTab, string]>
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  data-guide-target={tab === 'MANAGEMENT' ? 'fm-tab-management' : undefined}
                  onClick={() => setDataTab(tab)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                    dataTab === tab
                      ? 'bg-slate-900 dark:bg-amber-600 text-white'
                      : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            <strong>{activeSourceView.sourceLabel}</strong> ({activeSourceView.asOfLabel}) —{' '}
            {activeSourceView.reliabilityNote}
          </p>

          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-[0.06em] text-slate-500">
                  <th className="py-2 pl-3 pr-2 font-semibold">Metric</th>
                  {activeSourceView.financials3Y.map((fy) => (
                    <th key={fy.fiscalYear} className="py-2 px-3 font-semibold text-right font-mono">
                      {fy.fiscalYear}
                    </th>
                  ))}
                  <th className="py-2 pl-2 pr-3 font-semibold text-right">Audit Check</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono tabular-nums">
                {DATA_ROWS.map((row, rowIdx) => {
                  const adj = activeSourceView.adjustedMetrics.find((m) => m.metric === row.key);
                  const firstAdjIdx = DATA_ROWS.findIndex((r) =>
                    activeSourceView.adjustedMetrics.some((m) => m.metric === r.key)
                  );
                  const isGuideFlagTarget = firstAdjIdx >= 0 ? rowIdx === firstAdjIdx : rowIdx === 0;
                  const flagKey = `${dataTab}:${row.key}`;
                  const isFlagged = Boolean(flaggedKeys[flagKey]);
                  return (
                    <tr
                      key={row.key}
                      className={adj ? 'bg-amber-50/60 dark:bg-amber-950/20' : ''}
                    >
                      <td className="py-2 pl-3 pr-2 font-sans font-medium text-slate-800 dark:text-slate-200">
                        {row.label}
                        {adj && (
                          <span className="block text-[10px] font-normal text-amber-800 dark:text-amber-400">
                            {adj.varianceNote}
                          </span>
                        )}
                      </td>
                      {activeSourceView.financials3Y.map((fy) => (
                        <td key={fy.fiscalYear} className="py-2 px-3 text-right">
                          {fmtNum(fy[row.key], 1)}
                        </td>
                      ))}
                      <td className="py-2 pl-2 pr-3 text-right font-sans">
                        <button
                          type="button"
                          data-guide-target={isGuideFlagTarget ? 'fm-flag-discrepancy' : undefined}
                          disabled={isFlagged || !canFlagData}
                          onClick={() =>
                            handleFlagMetric(
                              flagKey,
                              adj?.varianceNote ?? `Logged manual review check on ${row.label}`
                            )
                          }
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                            isFlagged
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : adj
                              ? 'border border-amber-500 text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/40'
                              : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-500'
                          }`}
                        >
                          <Flag className="w-3 h-3" />
                          {isFlagged ? 'Flagged' : `Flag Discrepancy (${ACTION_SLOT_COSTS.SCREEN_OPEN_DATA_ROOM})`}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {company.redFlags.visible.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="text-xs font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Public Filing Red Flags
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {company.redFlags.visible.map((rf) => {
                  const done = Boolean(flaggedKeys[rf.id]);
                  return (
                    <div
                      key={rf.id}
                      className="p-3 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50/40 dark:bg-rose-950/15 flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-rose-900 dark:text-rose-200">
                          {rf.headline}
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mt-0.5">{rf.evidenceSource}</p>
                      </div>
                      <button
                        type="button"
                        disabled={done || !canFlagData}
                        onClick={() => handleFlagVisibleRedFlag(rf.id, rf.headline)}
                        className="px-2.5 py-1 rounded border border-rose-400 dark:border-rose-700 text-[11px] font-semibold text-rose-800 dark:text-rose-300 shrink-0 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {done ? 'Logged' : `Flag (${ACTION_SLOT_COSTS.SCREEN_OPEN_DATA_ROOM})`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 2. CHAINED CA INTER FM CALCULATION DESK */}
        <div className="space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
            <h3 className="text-sm font-semibold">Chained CA Inter FM Calculation Desk</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Outputs automatically cascade: ROCE → WACC → Capex NPV/IRR &amp; DCF Valuation; Ke → Walter/Gordon.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Card 1: Ratios / DuPont */}
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">1. Ratios &amp; DuPont</h4>
                <button
                  type="button"
                  onClick={() =>
                    fileIndicator(
                      [
                        { key: 'currentRatio', value: ratios.currentRatio, category: 'LIQUIDITY_WC', hasCalculationChain: true },
                        { key: 'rocePct', value: ratios.rocePct, category: 'RISK_LEVERAGE', hasCalculationChain: true },
                      ],
                      'Ratios & Liquidity'
                    )
                  }
                  disabled={!canRunCalc}
                  className="px-2.5 py-1 rounded-md border border-amber-700 text-[11px] font-semibold text-amber-900 dark:text-amber-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  File to Gate ({ACTION_SLOT_COSTS.CALCULATION_CHAIN})
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
                <div><span className="block font-sans text-[11px] text-slate-500">Current Ratio</span><strong>{fmtNum(ratios.currentRatio)}x</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">D/E</span><strong>{fmtNum(ratios.debtEquity)}x</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">ICR</span><strong>{fmtNum(ratios.interestCoverage)}x</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">ROCE</span><strong>{fmtNum(ratios.rocePct)}%</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">DuPont ROE</span><strong>{fmtNum(ratios.dupontRoePct)}%</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">CFO / PAT</span><strong>{fmtNum(ratios.cfoToPatRatio)}x</strong></div>
              </div>
            </div>

            {/* Card 2: Cost of Capital (WACC) */}
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">2. Cost of Capital (WACC)</h4>
                <button
                  type="button"
                  data-guide-target="fm-pillar-wacc"
                  onClick={() =>
                    fileIndicator(
                      [{ key: 'waccMarketValue', value: wacc.waccMarketValue, category: 'RISK_LEVERAGE', hasCalculationChain: true }],
                      'WACC & Risk'
                    )
                  }
                  disabled={!canRunCalc}
                  className="px-2.5 py-1 rounded-md border border-amber-700 text-[11px] font-semibold text-amber-900 dark:text-amber-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  File to Gate ({ACTION_SLOT_COSTS.CALCULATION_CHAIN})
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <label className="text-[11px] text-slate-500">Rf (%)<input type="number" step="0.1" value={riskFreePct} onChange={(e) => setRiskFreePct(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500">Beta (β)<input type="number" step="0.05" value={beta} onChange={(e) => setBeta(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500">Rm (%)<input type="number" step="0.1" value={marketReturnPct} onChange={(e) => setMarketReturnPct(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500">Pre-Tax Kd (%)<input type="number" step="0.1" value={preTaxKdPct} onChange={(e) => setPreTaxKdPct(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500">Tax (%)<input type="number" step="1" value={taxRatePct} onChange={(e) => setTaxRatePct(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500">Float. (%)<input type="number" step="0.25" value={floatationCostPct} onChange={(e) => setFloatationCostPct(Number(e.target.value))} className={inputCls} /></label>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono tabular-nums pt-1">
                <span>Ke: <strong>{wacc.keCapm.toFixed(2)}%</strong></span>
                <span>Kd(1−t): <strong>{wacc.postTaxKd.toFixed(2)}%</strong></span>
                <span>WACC: <strong className="text-amber-800 dark:text-amber-400">{wacc.waccMarketValue.toFixed(2)}%</strong></span>
                <span>EVA Spread: <strong>{fmtNum(wacc.evaSpread)}%</strong></span>
              </div>
            </div>

            {/* Card 3: Leverages */}
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">3. Leverages (DOL / DFL / DCL)</h4>
                <button
                  type="button"
                  onClick={() =>
                    fileIndicator(
                      [{ key: 'dol', value: leverages.dol, category: 'RISK_LEVERAGE', hasCalculationChain: true }],
                      'Leverages'
                    )
                  }
                  disabled={!canRunCalc}
                  className="px-2.5 py-1 rounded-md border border-amber-700 text-[11px] font-semibold text-amber-900 dark:text-amber-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  File to Gate ({ACTION_SLOT_COSTS.CALCULATION_CHAIN})
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-[11px] text-slate-500">Variable Cost (Cr)<input type="number" value={variableCost} onChange={(e) => setVariableCost(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500">Fixed Cost (Cr)<input type="number" value={fixedCost} onChange={(e) => setFixedCost(Number(e.target.value))} className={inputCls} /></label>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono tabular-nums">
                <span>DOL: <strong>{fmtNum(leverages.dol)}x</strong></span>
                <span>DFL: <strong>{fmtNum(leverages.dfl)}x</strong></span>
                <span>DCL: <strong>{fmtNum(leverages.dcl)}x</strong></span>
              </div>
            </div>

            {/* Card 4: Working Capital / Operating Cycle */}
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">4. Working Capital &amp; Operating Cycle</h4>
                <button
                  type="button"
                  data-guide-target="fm-pillar-wc"
                  onClick={() =>
                    fileIndicator(
                      [{ key: 'operatingCycleDays', value: wc.cycleDays.grossOperatingCycleDays, category: 'LIQUIDITY_WC', hasCalculationChain: true }],
                      'Working Capital'
                    )
                  }
                  disabled={!canRunCalc}
                  className="px-2.5 py-1 rounded-md border border-amber-700 text-[11px] font-semibold text-amber-900 dark:text-amber-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  File to Gate ({ACTION_SLOT_COSTS.CALCULATION_CHAIN})
                </button>
              </div>
              <label className="block text-[11px] text-slate-500 max-w-[180px]">
                Projected Sales Growth (%)
                <input type="number" value={wcGrowthPct} onChange={(e) => setWcGrowthPct(Number(e.target.value))} className={inputCls} />
              </label>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono tabular-nums">
                <span>GOC: <strong>{wc.cycleDays.grossOperatingCycleDays.toFixed(0)}d</strong></span>
                <span>CCC: <strong>{wc.cycleDays.netCashConversionDays.toFixed(0)}d</strong></span>
                <span>WC Need: <strong>{fmtCr(wc.componentWcNeedCr)}</strong></span>
                {wc.hasHiddenFundingGap && (
                  <span className="text-rose-700 dark:text-rose-400 font-semibold">
                    Gap: {fmtCr(wc.hiddenFundingGapCr)}
                  </span>
                )}
              </div>
            </div>

            {/* Card 5: Capex NPV / IRR */}
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-sm font-semibold">5. Capex Proposal (NPV / IRR)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <label className="text-[11px] text-slate-500">Outlay (Cr)<input type="number" value={capexOutlay} onChange={(e) => setCapexOutlay(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500 sm:col-span-2">Annual CFs (comma-sep Cr)<input type="text" value={capexCfInput} onChange={(e) => setCapexCfInput(e.target.value)} className={inputCls} /></label>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono tabular-nums">
                <span>NPV @ {wacc.waccMarketValue.toFixed(1)}%: <strong className={capex.npvCr >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>{fmtCr(capex.npvCr)}</strong></span>
                <span>IRR: <strong>{capex.irrPct !== null ? `${capex.irrPct.toFixed(1)}%` : '—'}</strong></span>
                <span>PI: <strong>{fmtNum(capex.profitabilityIndex)}x</strong></span>
              </div>
            </div>

            {/* Card 6: Dividend Policy */}
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-sm font-semibold">6. Dividend Policy (Walter / Gordon / SGR)</h4>
              <div className="grid grid-cols-3 gap-3 text-xs font-mono tabular-nums">
                <div><span className="block font-sans text-[11px] text-slate-500">Walter Price</span><strong>₹{fmtNum(dividend.walterModelPrice, 1)}</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">Gordon Price</span><strong>₹{fmtNum(dividend.gordonModelPrice, 1)}</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">SGR</span><strong>{fmtNum(dividend.sustainableGrowthRatePct)}%</strong></div>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Signal: <strong>{dividend.walterSignal}</strong> · Payout {fmtNum(dividend.payoutRatioPct)}%
                {dividend.exceedsFreeCashFlow && (
                  <span className="text-rose-700 dark:text-rose-400 font-semibold"> · Exceeds FCF!</span>
                )}
              </div>
            </div>

            {/* Card 7: Equity Valuation Range */}
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 lg:col-span-2 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold">7. Equity Valuation Range (DCF + P/E + EV/EBITDA)</h4>
                <button
                  type="button"
                  data-guide-target="fm-pillar-valuation"
                  onClick={() =>
                    fileIndicator(
                      [
                        {
                          key: 'blendedIntrinsicValuePerShare',
                          value: valuation.blendedIntrinsicValuePerShare,
                          category: 'VALUATION',
                          hasCalculationChain: true,
                        },
                      ],
                      'Equity Valuation'
                    )
                  }
                  disabled={!canRunCalc}
                  className="px-3 py-1 rounded-md border border-amber-700 text-[11px] font-semibold text-amber-900 dark:text-amber-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  File to Gate ({ACTION_SLOT_COSTS.CALCULATION_CHAIN})
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl">
                <label className="text-[11px] text-slate-500">Terminal Growth (%)<input type="number" step="0.25" value={terminalGrowthPct} onChange={(e) => setTerminalGrowthPct(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500">Peer P/E (x)<input type="number" step="0.5" value={peerPe} onChange={(e) => setPeerPe(Number(e.target.value))} className={inputCls} /></label>
                <label className="text-[11px] text-slate-500">Peer EV/EBITDA (x)<input type="number" step="0.5" value={peerEvEbitda} onChange={(e) => setPeerEvEbitda(Number(e.target.value))} className={inputCls} /></label>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs font-mono tabular-nums pt-1">
                <div><span className="block font-sans text-[11px] text-slate-500">DCF / Sh</span><strong>₹{fmtNum(valuation.dcfIntrinsicValuePerShare, 1)}</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">P/E / Sh</span><strong>₹{fmtNum(valuation.peValuePerShare, 1)}</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">EV/EBITDA / Sh</span><strong>₹{fmtNum(valuation.evEbitdaValuePerShare, 1)}</strong></div>
                <div><span className="block font-sans text-[11px] text-slate-500">Blended Fair Value</span><strong className="text-amber-800 dark:text-amber-400">₹{fmtNum(valuation.blendedIntrinsicValuePerShare, 1)}</strong></div>
                <div>
                  <span className="block font-sans text-[11px] text-slate-500">Margin of Safety</span>
                  <strong className={(valuation.marginOfSafetyPct ?? 0) >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                    {fmtNum(valuation.marginOfSafetyPct, 1)}%
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Standard Exam Formula Reference Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Standard Exam Formula Reference Drawer"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60"
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 h-full border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
                  CA Inter Paper 6 · FM · Syllabus Convention
                </p>
                <h3 className="font-editorial text-lg font-semibold">Standard Exam Formula Reference</h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close formula drawer"
                className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              {ICAI_FORMULAS.map((grp) => (
                <div key={grp.topic} className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                    {grp.topic}
                  </h4>
                  <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                    {grp.items.map((it) => (
                      <div key={it.name} className="py-2 text-xs">
                        <div className="font-semibold">{it.name}</div>
                        <div className="font-mono text-[11px] text-amber-900 dark:text-amber-300 mt-0.5">
                          {it.formula}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CompanyAnalysisWorkbench;
