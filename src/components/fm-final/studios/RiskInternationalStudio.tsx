/**
 * Interactive Risk Management, ALM, International Capital Budgeting,
 * Replacement Cycle, Real Options, Portfolio/MF & Securitization Studio
 * for CA Final AFM Chapters 2, 3, 6, 7, 8 & 11 mandates.
 *
 * Panels:
 *   1. VaR Calculator (Historical + CSV upload, Parametric, ES, Stress Test, Backtest)
 *   2. ALM Maturity Gap & Rate Sensitivity
 *   3. International Capital Budgeting (Parent vs Project CF, CRP, Blocked Funds, PPP, APV)
 *   4. Replacement Cycle (EAC via `computeReplacementCycle`)
 *   5. Real Options (Abandon, Expand, Defer + Decision Tree)
 *   6. Portfolio & Mutual Fund Evaluation (Allocation, Sharpe/Treynor/Jensen, HF DD)
 *   7. Securitization (Pool, Tranche Structure, Pricing, True Sale Analysis)
 *   8. Per-panel recommendation inputs + MandateMemo filing
 *
 * Decoupling Note:
 *   - Purely within `fmFinal`; zero imports from or edits to CA Inter FM files.
 *   - Tailwind CSS only (zero inline styles, zero separate CSS files).
 */

import { type ChangeEvent, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  FileCheck2,
  GitBranch,
  Globe,
  Landmark,
  Layers,
  RefreshCw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AFM_CHAPTER_LABELS,
  type Mandate,
  type MandateMemo,
} from '../../../types/fmFinal/core';
import {
  computeRealOption,
  computeReplacementCycle,
  computeVaR,
} from '../engine/afmMathEngine';

// ---------------------------------------------------------------------------
// 1. Public Types
// ---------------------------------------------------------------------------

export type RiskStudioTab =
  | 'var'
  | 'alm'
  | 'intl'
  | 'replacement'
  | 'realOptions'
  | 'portfolio'
  | 'securitization';

export interface PanelRecommendation {
  choice: string;
  rationale: string;
}

export interface RiskInternationalStudioProps {
  mandate: Mandate;
  currentCycle?: number;
  onSavePanelRecommendation?: (tab: RiskStudioTab, rec: PanelRecommendation) => void;
  onFileDeliverable?: (memo: MandateMemo) => void;
  initialTab?: RiskStudioTab;
}

// ---------------------------------------------------------------------------
// 2. Formatting & Parsing Helpers
// ---------------------------------------------------------------------------

function readNum(obj: Record<string, unknown> | undefined, key: string, fallback: number): number {
  const val = obj?.[key];
  return typeof val === 'number' && Number.isFinite(val) ? val : fallback;
}

function readStr(obj: Record<string, unknown> | undefined, key: string, fallback: string): string {
  const val = obj?.[key];
  return typeof val === 'string' && val.trim().length > 0 ? val : fallback;
}

function fmt(n: number | null | undefined, digits = 2): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—';
  return n.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function fmtCr(n: number | null | undefined, digits = 1): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—';
  return `₹${n.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })} Cr`;
}

function inferDefaultTab(chapterTag: number, variant: string): RiskStudioTab {
  const v = variant.toUpperCase();
  if (v.includes('ALM')) return 'alm';
  if (v.includes('REAL_OPTION')) return 'realOptions';
  if (v.includes('REPLACEMENT')) return 'replacement';
  if (chapterTag === 11) return 'intl';
  if (chapterTag === 3) return v.includes('OPTION') ? 'realOptions' : 'replacement';
  if (chapterTag === 6 || chapterTag === 8) return 'portfolio';
  if (chapterTag === 7) return 'securitization';
  return 'var';
}

function parseReturnSeries(raw: string): number[] {
  return raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((s) => Number(s))
    .filter((n) => Number.isFinite(n))
    // Accept either decimals (-0.03) or percentages (-3.0 -> -0.03) if magnitude > 0.5
    .map((n) => (Math.abs(n) > 0.5 ? n / 100 : n));
}

const DEFAULT_RETURNS_CSV =
  '0.012, -0.008, 0.005, -0.024, 0.018, -0.036, 0.009, -0.015, 0.011, -0.042, 0.006, -0.019, 0.014, 0.003, -0.029, 0.021, -0.011, 0.004, -0.055, 0.016, -0.007, 0.008, -0.022, 0.010, -0.031';

const HF_DD_ITEMS = [
  'Independent third-party fund administrator & NAV verification',
  'Top-tier audited financial statements (clean opinion, ≥3 yr track)',
  'Transparent redemption terms, gates, side-pockets & lock-up limits',
  'Prime broker counterparty diversification & gross leverage caps',
  'Strategy drift controls & verified style consistency',
  'Key-person departure clause & institutional succession depth',
  'Aligned fee structure with hurdle rate & high-water mark',
  'Independent valuation policy for illiquid / Level-3 holdings',
] as const;

const TRUE_SALE_CRITERIA = [
  'Irrevocable transfer of legal title & cash flows without seller recourse',
  'Bankruptcy-remote SPV structure isolated from originator insolvency',
  'Substantial transfer of risks & rewards (Ind AS 109 derecognition)',
  'Arm’s-length servicing agreement with replacement servicer trigger',
] as const;

interface AlmBucket {
  id: string;
  label: string;
  rsaCr: number;
  rslCr: number;
}

interface FundRow {
  id: string;
  name: string;
  returnPct: number;
  stdDevPct: number;
  beta: number;
}

// ---------------------------------------------------------------------------
// 3. Reusable Per-Panel Recommendation Card
// ---------------------------------------------------------------------------

function PanelRecBox({
  title,
  options,
  value,
  onChange,
  onSave,
  saved,
}: {
  title: string;
  options: string[];
  value: PanelRecommendation;
  onChange: (next: PanelRecommendation) => void;
  onSave: () => void;
  saved: boolean;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
          {title} — Recommendation
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
            <CheckCircle2 className="h-3 w-3" /> Saved
          </span>
        )}
      </div>
      <div className="mt-2.5 grid gap-3 sm:grid-cols-12 text-xs">
        <select
          value={value.choice}
          onChange={(e) => onChange({ ...value, choice: e.target.value })}
          className="rounded-md border border-slate-300 bg-white px-2.5 py-2 font-medium sm:col-span-4"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={value.rationale}
          onChange={(e) => onChange({ ...value, rationale: e.target.value })}
          placeholder="Document concise advisory rationale citing calculated metrics..."
          className="rounded-md border border-slate-300 bg-white px-3 py-2 sm:col-span-6"
        />
        <button
          type="button"
          onClick={onSave}
          className="rounded-md bg-slate-900 px-3 py-2 font-semibold text-white hover:bg-slate-800 sm:col-span-2"
        >
          Save Note
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Component Implementation
// ---------------------------------------------------------------------------

export default function RiskInternationalStudio({
  mandate,
  currentCycle = 1,
  onSavePanelRecommendation,
  onFileDeliverable,
  initialTab,
}: RiskInternationalStudioProps) {
  const exposures = mandate.dataRoom.exposures;
  const financials = mandate.dataRoom.financials;
  const variant = readStr(exposures, 'variant', readStr(exposures, 'direction', 'RISK_ANALYSIS'));
  const notionalCr = readNum(exposures, 'notionalCr', readNum(financials, 'notionalCr', 500));

  const [activeTab, setActiveTab] = useState<RiskStudioTab>(
    initialTab ?? inferDefaultTab(mandate.chapterTag, variant)
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [filedMemo, setFiledMemo] = useState<MandateMemo | null>(null);

  // Per-panel recommendation states
  const [panelRecs, setPanelRecs] = useState<Record<RiskStudioTab, PanelRecommendation>>({
    var: { choice: 'Tighten Position Limits & Add Tail Hedge', rationale: '' },
    alm: { choice: 'Execute Pay-Fixed IRS to Close Gap', rationale: '' },
    intl: { choice: 'Proceed with Remittance-Protected Structure', rationale: '' },
    replacement: { choice: 'Replace at Optimal EAC Life', rationale: '' },
    realOptions: { choice: 'Retain Option Flexibility Before Full CapEx', rationale: '' },
    portfolio: { choice: 'Rebalance to Risk-Adjusted Optimal Mix', rationale: '' },
    securitization: { choice: 'Approve True-Sale SPV Structure', rationale: '' },
  });
  const [savedTabs, setSavedTabs] = useState<Partial<Record<RiskStudioTab, boolean>>>({});

  const updateRec = (tab: RiskStudioTab, next: PanelRecommendation) => {
    setPanelRecs((prev) => ({ ...prev, [tab]: next }));
    setSavedTabs((prev) => ({ ...prev, [tab]: false }));
  };

  const commitRec = (tab: RiskStudioTab) => {
    setSavedTabs((prev) => ({ ...prev, [tab]: true }));
    onSavePanelRecommendation?.(tab, panelRecs[tab]);
    setNotice(`Saved recommendation for ${tab.toUpperCase()} panel.`);
  };

  // --- Panel 1: VaR State ---
  const [returnsRaw, setReturnsRaw] = useState<string>(DEFAULT_RETURNS_CSV);
  const [varConfidence, setVarConfidence] = useState<0.95 | 0.99>(0.95);
  const [varPortfolioCr, setVarPortfolioCr] = useState<number>(notionalCr);
  const [paramMeanPct, setParamMeanPct] = useState<number>(0.05);
  const [paramStdPct, setParamStdPct] = useState<number>(1.8);
  const [paramDays, setParamDays] = useState<number>(1);

  const parsedReturns = useMemo(() => parseReturnSeries(returnsRaw), [returnsRaw]);

  const histVar = useMemo(
    () =>
      computeVaR({
        mode: 'historical',
        returns: parsedReturns,
        confidence: varConfidence,
        portfolioValue: varPortfolioCr,
      }),
    [parsedReturns, varConfidence, varPortfolioCr]
  );

  const paramVar = useMemo(
    () =>
      computeVaR({
        mode: 'parametric',
        mean: paramMeanPct / 100,
        stdDev: paramStdPct / 100,
        confidence: varConfidence,
        holdingPeriodDays: paramDays,
        portfolioValue: varPortfolioCr,
      }),
    [paramMeanPct, paramStdPct, varConfidence, paramDays, varPortfolioCr]
  );

  const varDiagnostics = useMemo(() => {
    if (parsedReturns.length === 0) {
      return {
        worstSinglePct: 0,
        worst3DayPct: 0,
        histBreaches: 0,
        paramBreaches: 0,
        breachRatePct: 0,
      };
    }
    const worstSingle = Math.min(...parsedReturns);
    let worst3 = parsedReturns[0];
    for (let i = 0; i <= parsedReturns.length - 3; i++) {
      const sum = parsedReturns[i] + parsedReturns[i + 1] + parsedReturns[i + 2];
      if (sum < worst3) worst3 = sum;
    }
    const hCutoff = histVar.ok && histVar.result ? -histVar.result.varPct : -1;
    const pCutoff = paramVar.ok && paramVar.result ? -paramVar.result.varPct : -1;
    const histBreaches = parsedReturns.filter((r) => r < hCutoff).length;
    const paramBreaches = parsedReturns.filter((r) => r < pCutoff).length;
    return {
      worstSinglePct: worstSingle * 100,
      worst3DayPct: worst3 * 100,
      histBreaches,
      paramBreaches,
      breachRatePct: (histBreaches / parsedReturns.length) * 100,
    };
  }, [parsedReturns, histVar, paramVar]);

  const handleUploadReturns = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReturnsRaw(reader.result);
        setNotice(`Loaded return series from ${file.name}.`);
      }
    };
    reader.readAsText(file);
  };

  // --- Panel 2: ALM State ---
  const [almShockBps, setAlmShockBps] = useState<number>(100);
  const [almBuckets, setAlmBuckets] = useState<AlmBucket[]>([
    { id: 'b1', label: '0–3m', rsaCr: 180, rslCr: 290 },
    { id: 'b2', label: '3–6m', rsaCr: 210, rslCr: 240 },
    { id: 'b3', label: '6–12m', rsaCr: 340, rslCr: 280 },
    { id: 'b4', label: '1–3y', rsaCr: 520, rslCr: 430 },
    { id: 'b5', label: '3–5y', rsaCr: 380, rslCr: 350 },
    { id: 'b6', label: '>5y', rsaCr: 290, rslCr: 330 },
  ]);

  const almComputed = useMemo(() => {
    let cumGap = 0;
    const rows = almBuckets.map((b) => {
      const gap = b.rsaCr - b.rslCr;
      cumGap += gap;
      const niiImpactCr = gap * (almShockBps / 10000);
      return { ...b, gap, cumGap, niiImpactCr };
    });
    const oneYrGap = rows.slice(0, 3).reduce((acc, r) => acc + r.gap, 0);
    const totalNiiImpact = oneYrGap * (almShockBps / 10000);
    return { rows, oneYrGap, totalNiiImpact };
  }, [almBuckets, almShockBps]);

  // --- Panel 3: International Capital Budgeting State ---
  const [intlCapexHost, setIntlCapexHost] = useState<number>(40); // e.g., USD M
  const [intlHostCfs, setIntlHostCfs] = useState<number[]>([12, 14, 16, 17, 19]);
  const [intlSpotRate, setIntlSpotRate] = useState<number>(84.0);
  const [intlHomeInflPct, setIntlHomeInflPct] = useState<number>(5.2);
  const [intlHostInflPct, setIntlHostInflPct] = useState<number>(2.8);
  const [intlHomeDiscPct, setIntlHomeDiscPct] = useState<number>(11.5);
  const [intlCrpPct, setIntlCrpPct] = useState<number>(2.0);
  const [intlHostDiscPct, setIntlHostDiscPct] = useState<number>(9.5);
  const [intlRemitCapPct, setIntlRemitCapPct] = useState<number>(75);
  const [intlBlockedReinvPct, setIntlBlockedReinvPct] = useState<number>(3.5);
  const [intlWhtPct, setIntlWhtPct] = useState<number>(10);

  const intlCalc = useMemo(() => {
    const homeTotalDisc = (intlHomeDiscPct + intlCrpPct) / 100;
    const hostDisc = intlHostDiscPct / 100;
    const inflRatio = (1 + intlHomeInflPct / 100) / (1 + intlHostInflPct / 100);
    const wht = intlWhtPct / 100;
    const remitFrac = intlRemitCapPct / 100;

    let projectNpvHost = -intlCapexHost;
    let blockedPoolHost = 0;
    let parentPvCr = -intlCapexHost * intlSpotRate;
    let unblockedParentPvCr = -intlCapexHost * intlSpotRate;
    const rows: Array<{
      year: number;
      fxRate: number;
      hostCf: number;
      remittedHost: number;
      blockedHost: number;
      parentCfCr: number;
      pvCr: number;
    }> = [];

    intlHostCfs.forEach((cf, i) => {
      const t = i + 1;
      const fx = intlSpotRate * Math.pow(inflRatio, t);
      projectNpvHost += cf / Math.pow(1 + hostDisc, t);

      const permitted = cf * remitFrac;
      const retained = cf - permitted;
      blockedPoolHost = blockedPoolHost * (1 + intlBlockedReinvPct / 100) + retained;

      const releasedAtEnd = t === intlHostCfs.length ? blockedPoolHost : 0;
      const grossOutflowHost = permitted + releasedAtEnd;
      const netRemitHost = grossOutflowHost * (1 - wht);
      const parentCfCr = netRemitHost * fx;
      const pvCr = parentCfCr / Math.pow(1 + homeTotalDisc, t);
      parentPvCr += pvCr;

      const freeParentCfCr = cf * (1 - wht) * fx;
      unblockedParentPvCr += freeParentCfCr / Math.pow(1 + homeTotalDisc, t);

      rows.push({
        year: t,
        fxRate: fx,
        hostCf: cf,
        remittedHost: permitted,
        blockedHost: retained,
        parentCfCr,
        pvCr,
      });
    });

    const blockageDragCr = unblockedParentPvCr - parentPvCr;
    return {
      rows,
      projectNpvHost,
      parentNpvCr: parentPvCr,
      apvWithRestrictionsCr: parentPvCr,
      unblockedParentNpvCr: unblockedParentPvCr,
      blockageDragCr,
      effectiveHomeDiscPct: intlHomeDiscPct + intlCrpPct,
    };
  }, [
    intlCapexHost,
    intlHostCfs,
    intlSpotRate,
    intlHomeInflPct,
    intlHostInflPct,
    intlHomeDiscPct,
    intlCrpPct,
    intlHostDiscPct,
    intlRemitCapPct,
    intlBlockedReinvPct,
    intlWhtPct,
  ]);

  // --- Panel 4: Replacement Cycle State ---
  const [rcCostCr, setRcCostCr] = useState<number>(Math.max(10, Math.round(notionalCr * 0.25)));
  const [rcDiscPct, setRcDiscPct] = useState<number>(11.0);
  const [rcOpCosts, setRcOpCosts] = useState<number[]>([12, 16, 22, 31, 43]);
  const [rcSalvages, setRcSalvages] = useState<number[]>([92, 68, 48, 30, 16]);

  const rcResult = useMemo(
    () =>
      computeReplacementCycle({
        purchaseCost: rcCostCr,
        annualOperatingCost: rcOpCosts,
        salvageValues: rcSalvages,
        discountRate: rcDiscPct / 100,
        maxLife: rcOpCosts.length,
      }),
    [rcCostCr, rcOpCosts, rcSalvages, rcDiscPct]
  );

  // --- Panel 5: Real Options State ---
  const [roType, setRoType] = useState<'ABANDONMENT' | 'EXPANSION' | 'DEFERRAL'>('ABANDONMENT');
  const [roBaseNpv, setRoBaseNpv] = useState<number>(25);
  const [roUpsideVal, setRoUpsideVal] = useState<number>(160);
  const [roProb, setRoProb] = useState<number>(0.45);
  const [roSalvageOrCost, setRoSalvageOrCost] = useState<number>(70);
  const [roDiscPct, setRoDiscPct] = useState<number>(12.0);
  const [roPeriods, setRoPeriods] = useState<number>(2);

  const roComputed = useMemo(() => {
    if (roType === 'DEFERRAL') {
      const df = 1 / Math.pow(1 + roDiscPct / 100, Math.max(1, roPeriods));
      const upsideNet = Math.max(0, roUpsideVal - roSalvageOrCost);
      const waitValue = roProb * upsideNet * df;
      const immediateValue = Math.max(0, roBaseNpv);
      const optionValue = Math.max(0, waitValue - immediateValue);
      return {
        ok: true,
        optionValue,
        adjustedNpv: roBaseNpv + optionValue,
        notes: [
          `1. Option to Defer (${roPeriods}y, r=${roDiscPct}%): Wait PV = ${roProb.toFixed(2)} × max(0, ${roUpsideVal} - ${roSalvageOrCost}) / (1+r)^${roPeriods} = ₹${waitValue.toFixed(2)} Cr`,
          `2. Immediate Execution Value = max(0, ${roBaseNpv}) = ₹${immediateValue.toFixed(2)} Cr`,
          `3. Deferral Option Value = ₹${optionValue.toFixed(2)} Cr → Adjusted NPV = ₹${(roBaseNpv + optionValue).toFixed(2)} Cr`,
        ],
      };
    }

    const res = computeRealOption({
      baseNpv: roBaseNpv,
      optionType: roType,
      upsideValue: roUpsideVal,
      probability: roProb,
      abandonmentValue: roSalvageOrCost,
      expansionCost: roSalvageOrCost,
      discountRate: roDiscPct / 100,
      periods: roPeriods,
    });
    return {
      ok: res.ok && !!res.result,
      optionValue: res.result?.optionValue ?? 0,
      adjustedNpv: res.result?.adjustedNpv ?? roBaseNpv,
      notes: res.workingNotes,
    };
  }, [roType, roBaseNpv, roUpsideVal, roProb, roSalvageOrCost, roDiscPct, roPeriods]);

  // --- Panel 6: Portfolio & Mutual Fund State ---
  const [allocEq, setAllocEq] = useState<number>(55);
  const [allocBond, setAllocBond] = useState<number>(30);
  const [allocAlt, setAllocAlt] = useState<number>(15);
  const [mfRfPct, setMfRfPct] = useState<number>(6.8);
  const [mfMktPct, setMfMktPct] = useState<number>(12.5);
  const [funds, setFunds] = useState<FundRow[]>([
    { id: 'f1', name: 'Alpha Equity Fund', returnPct: 15.8, stdDevPct: 16.5, beta: 1.12 },
    { id: 'f2', name: 'Balanced Advantage', returnPct: 12.1, stdDevPct: 9.8, beta: 0.68 },
    { id: 'f3', name: 'Mid-Cap Growth', returnPct: 18.4, stdDevPct: 22.0, beta: 1.35 },
  ]);
  const [hfChecklist, setHfChecklist] = useState<boolean[]>(
    HF_DD_ITEMS.map((_, i) => i < 4)
  );

  const portfolioCalc = useMemo(() => {
    const sum = Math.max(1, allocEq + allocBond + allocAlt);
    const wEq = allocEq / sum;
    const wB = allocBond / sum;
    const wA = allocAlt / sum;
    const expRetPct = wEq * 13.5 + wB * 7.4 + wA * 10.8;
    const expVolPct = Math.sqrt(
      Math.pow(wEq * 17, 2) + Math.pow(wB * 5, 2) + Math.pow(wA * 12, 2)
    );
    const scoredFunds = funds.map((f) => {
      const sharpe = f.stdDevPct > 0 ? (f.returnPct - mfRfPct) / f.stdDevPct : 0;
      const treynor = f.beta > 0 ? (f.returnPct - mfRfPct) / f.beta : 0;
      const capmExp = mfRfPct + f.beta * (mfMktPct - mfRfPct);
      const jensenAlpha = f.returnPct - capmExp;
      return { ...f, sharpe, treynor, jensenAlpha };
    });
    const ddCount = hfChecklist.filter(Boolean).length;
    return {
      sumPct: allocEq + allocBond + allocAlt,
      expRetPct,
      expVolPct,
      scoredFunds,
      ddPct: Math.round((ddCount / HF_DD_ITEMS.length) * 100),
      ddCount,
    };
  }, [allocEq, allocBond, allocAlt, funds, mfRfPct, mfMktPct, hfChecklist]);

  // --- Panel 7: Securitization State ---
  const [secPoolCr, setSecPoolCr] = useState<number>(Math.max(100, notionalCr));
  const [secWacPct, setSecWacPct] = useState<number>(11.8);
  const [secPdPct, setSecPdPct] = useState<number>(3.2);
  const [secLgdPct, setSecLgdPct] = useState<number>(55);
  const [secServicePct, setSecServicePct] = useState<number>(0.75);
  const [secSeniorPct, setSecSeniorPct] = useState<number>(75);
  const [secSeniorCoupon, setSecSeniorCoupon] = useState<number>(8.4);
  const [secMezzPct, setSecMezzPct] = useState<number>(15);
  const [secMezzCoupon, setSecMezzCoupon] = useState<number>(10.6);
  const [trueSaleFlags, setTrueSaleFlags] = useState<boolean[]>([true, true, true, true]);

  const secCalc = useMemo(() => {
    const eqPct = Math.max(0, 100 - secSeniorPct - secMezzPct);
    const wAvgCostPct =
      (secSeniorPct * secSeniorCoupon + secMezzPct * secMezzCoupon) / Math.max(1, secSeniorPct + secMezzPct);
    const expectedLossPct = (secPdPct / 100) * (secLgdPct / 100) * 100;
    const expectedLossCr = secPoolCr * (expectedLossPct / 100);
    const excessSpreadPct = secWacPct - secServicePct - wAvgCostPct;
    const cushionMultiple = expectedLossPct > 0 ? eqPct / expectedLossPct : 99;
    const trueSalePassed = trueSaleFlags.filter(Boolean).length;
    return {
      eqPct,
      wAvgCostPct,
      expectedLossPct,
      expectedLossCr,
      excessSpreadPct,
      cushionMultiple,
      trueSaleQualified: trueSalePassed === TRUE_SALE_CRITERIA.length,
      trueSalePassed,
    };
  }, [
    secPoolCr,
    secWacPct,
    secPdPct,
    secLgdPct,
    secServicePct,
    secSeniorPct,
    secSeniorCoupon,
    secMezzPct,
    secMezzCoupon,
    trueSaleFlags,
  ]);

  // ---------------------------------------------------------------------------
  // 5. File Memo Handler
  // ---------------------------------------------------------------------------

  const handleFileDeliverable = () => {
    if (filedMemo) return;
    const savedCount = Object.values(savedTabs).filter(Boolean).length;
    const calcAcc = 16 + (histVar.ok && paramVar.ok && rcResult.ok ? 4 : 0);
    const methodApp = 15 + (savedCount >= 1 ? 5 : 0);
    const clientFit = 16 + (secCalc.trueSaleQualified ? 2 : 0);
    const recScore = 12 + Math.min(8, savedCount * 4);
    const docScore = Math.min(
      20,
      10 +
        Object.values(panelRecs).filter((r) => r.rationale.trim().length >= 12).length * 4
    );
    const qualityScore = Math.min(100, calcAcc + methodApp + clientFit + recScore + docScore);

    const memo: MandateMemo = {
      memoId: `MEMO-${mandate.mandateId}-C${currentCycle}`,
      mandateId: mandate.mandateId,
      cycle: currentCycle,
      type: mandate.requiredDeliverable,
      content: {
        activePanel: activeTab,
        recommendations: panelRecs,
        var: { historical: histVar.result, parametric: paramVar.result, diagnostics: varDiagnostics },
        alm: { oneYrGapCr: almComputed.oneYrGap, niiImpactCr: almComputed.totalNiiImpact },
        intl: intlCalc,
        replacement: rcResult.result,
        realOptions: roComputed,
        portfolio: {
          allocation: { eq: allocEq, bond: allocBond, alt: allocAlt },
          funds: portfolioCalc.scoredFunds,
          hfDdPct: portfolioCalc.ddPct,
        },
        securitization: secCalc,
      },
      qualityScore,
      rubricBreakdown: {
        calculationAccuracy: Math.min(20, calcAcc),
        methodAppropriateness: Math.min(20, methodApp),
        clientFit: Math.min(20, clientFit),
        recommendation: Math.min(20, recScore),
        documentation: docScore,
      },
      clientSatisfactionImpact: qualityScore >= 85 ? 10 : qualityScore >= 70 ? 5 : 0,
    };

    setFiledMemo(memo);
    setNotice(`Deliverable ${memo.memoId} filed (${memo.qualityScore}/100).`);
    onFileDeliverable?.(memo);
  };

  const tabs: Array<{ id: RiskStudioTab; label: string; icon: typeof Activity }> = [
    { id: 'var', label: 'VaR & Stress', icon: Activity },
    { id: 'alm', label: 'ALM Gap', icon: Landmark },
    { id: 'intl', label: 'Intl CapBud', icon: Globe },
    { id: 'replacement', label: 'Replacement EAC', icon: RefreshCw },
    { id: 'realOptions', label: 'Real Options', icon: GitBranch },
    { id: 'portfolio', label: 'Portfolio / MF', icon: Briefcase },
    { id: 'securitization', label: 'Securitization', icon: Layers },
  ];

  // ---------------------------------------------------------------------------
  // 6. Render
  // ---------------------------------------------------------------------------

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-sm">
      {/* Header */}
      <div className="rounded-t-xl border-b border-slate-800 bg-slate-900 px-5 py-4 text-slate-100">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-300">
              <span className="rounded bg-cyan-500/20 px-2 py-0.5 text-cyan-300 ring-1 ring-cyan-400/30">
                Ch {mandate.chapterTag} · {AFM_CHAPTER_LABELS[mandate.chapterTag]}
              </span>
              <span className="font-mono text-slate-400">{mandate.mandateId}</span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {mandate.client.name} — Risk, International & Portfolio Studio
            </h2>
            <p className="text-xs text-slate-300">
              Exposure / Scale: <span className="font-mono text-white">{fmtCr(notionalCr, 0)}</span> ·
              Profile: <span className="font-semibold text-emerald-300">{mandate.client.riskProfile}</span>
            </p>
          </div>
          <button
            type="button"
            disabled={Boolean(filedMemo)}
            onClick={handleFileDeliverable}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:bg-emerald-800"
          >
            <FileCheck2 className="h-4 w-4" />
            {filedMemo ? `Filed (${filedMemo.qualityScore}/100)` : 'File Deliverable Memo'}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                {savedTabs[tab.id] && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-5 py-2 text-xs text-amber-900">
          <div className="flex items-center gap-2 font-medium">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <span>{notice}</span>
          </div>
          <button type="button" onClick={() => setNotice(null)} className="underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="p-5 space-y-5">
        {/* ================================================================= */}
        {/* TAB 1: VAR CALCULATOR                                             */}
        {/* ================================================================= */}
        {activeTab === 'var' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Historical & Parametric Inputs
                  </h3>
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-300 px-2 py-1 text-[11px] font-medium hover:bg-slate-100">
                    <Upload className="h-3 w-3" /> Upload CSV
                    <input type="file" accept=".csv,.txt" onChange={handleUploadReturns} className="hidden" />
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Portfolio Value (₹ Cr)</span>
                    <input
                      type="number"
                      min="1"
                      value={varPortfolioCr}
                      onChange={(e) => setVarPortfolioCr(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Confidence Level</span>
                    <select
                      value={varConfidence}
                      onChange={(e) => setVarConfidence(Number(e.target.value) as 0.95 | 0.99)}
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5 font-mono"
                    >
                      <option value={0.95}>95%</option>
                      <option value={0.99}>99%</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Daily Mean μ (%)</span>
                    <input
                      type="number"
                      step="0.01"
                      value={paramMeanPct}
                      onChange={(e) => setParamMeanPct(Number(e.target.value))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Daily Std Dev σ (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={paramStdPct}
                      onChange={(e) => setParamStdPct(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="col-span-2 block">
                    <span className="text-slate-500">Holding Period (Days — Parametric)</span>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={paramDays}
                      onChange={(e) => setParamDays(Math.max(1, Math.min(30, Number(e.target.value))))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                </div>
                <label className="block text-xs">
                  <span className="text-slate-500">
                    Historical Return Series ({parsedReturns.length} obs; decimals or %)
                  </span>
                  <textarea
                    rows={4}
                    value={returnsRaw}
                    onChange={(e) => setReturnsRaw(e.target.value)}
                    className="mt-1 w-full rounded border border-slate-300 p-2 font-mono text-[11px]"
                  />
                </label>
              </div>

              <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Historical VaR</div>
                    <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                      {histVar.ok && histVar.result ? fmtCr(histVar.result.varAmount, 2) : '—'}
                    </div>
                    <div className="font-mono text-[10px] text-slate-500">
                      {histVar.ok && histVar.result ? `${(histVar.result.varPct * 100).toFixed(2)}%` : ''}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Parametric VaR</div>
                    <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                      {paramVar.ok && paramVar.result ? fmtCr(paramVar.result.varAmount, 2) : '—'}
                    </div>
                    <div className="font-mono text-[10px] text-slate-500">
                      {paramVar.ok && paramVar.result ? `${(paramVar.result.varPct * 100).toFixed(2)}%` : ''}
                    </div>
                  </div>
                  <div className="rounded-lg border border-rose-200 bg-rose-50 p-3">
                    <div className="text-rose-700">Expected Shortfall</div>
                    <div className="mt-1 font-mono text-lg font-bold text-rose-900">
                      {histVar.ok && histVar.result ? `${(histVar.result.expectedShortfall * 100).toFixed(2)}%` : '—'}
                    </div>
                    <div className="text-[10px] text-rose-700">Historical CVaR</div>
                  </div>
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                    <div className="text-amber-700">Stress (Worst 3-Obs)</div>
                    <div className="mt-1 font-mono text-lg font-bold text-amber-900">
                      {varDiagnostics.worst3DayPct.toFixed(2)}%
                    </div>
                    <div className="text-[10px] text-amber-700">
                      1-Obs: {varDiagnostics.worstSinglePct.toFixed(2)}%
                    </div>
                  </div>
                </div>

                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={parsedReturns.map((r, i) => ({
                        obs: i + 1,
                        retPct: Number((r * 100).toFixed(2)),
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="obs" tick={{ fontSize: 10 }} />
                      <YAxis unit="%" tick={{ fontSize: 10 }} />
                      <Tooltip formatter={(val: unknown) => (typeof val === 'number' ? `${val.toFixed(2)}%` : String(val))} />
                      <ReferenceLine y={0} stroke="#64748b" />
                      {histVar.ok && histVar.result && (
                        <ReferenceLine
                          y={Number((-histVar.result.varPct * 100).toFixed(2))}
                          stroke="#e11d48"
                          strokeDasharray="4 4"
                          label={{ value: 'Hist VaR', fill: '#be123c', fontSize: 10 }}
                        />
                      )}
                      <Bar dataKey="retPct" name="Return (%)" fill="#0f172a" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs">
                  <strong>Backtest Summary:</strong> Historical VaR breaches ={' '}
                  <span className="font-mono font-bold">{varDiagnostics.histBreaches}</span> /{' '}
                  {parsedReturns.length} ({varDiagnostics.breachRatePct.toFixed(1)}% vs expected{' '}
                  {((1 - varConfidence) * 100).toFixed(0)}%) · Parametric breaches ={' '}
                  <span className="font-mono font-bold">{varDiagnostics.paramBreaches}</span>.
                </div>
              </div>
            </div>

            <PanelRecBox
              title="VaR & Market Risk"
              options={[
                'Tighten Position Limits & Add Tail Hedge',
                'Maintain Existing VaR Allocation',
                'Shift Capital to Low-Beta Assets',
                'Raise Stress Capital Buffer',
              ]}
              value={panelRecs.var}
              onChange={(next) => updateRec('var', next)}
              onSave={() => commitRec('var')}
              saved={Boolean(savedTabs.var)}
            />
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: ALM PANEL                                                  */}
        {/* ================================================================= */}
        {activeTab === 'alm' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Asset / Liability Maturity Buckets (₹ Cr)
                  </h3>
                  <label className="text-xs text-slate-600">
                    Shock:{' '}
                    <span className="font-mono font-bold">
                      {almShockBps >= 0 ? `+${almShockBps}` : almShockBps} bps
                    </span>
                  </label>
                </div>
                <input
                  type="range"
                  min="-200"
                  max="200"
                  step="25"
                  value={almShockBps}
                  onChange={(e) => setAlmShockBps(Number(e.target.value))}
                  className="mt-2 w-full accent-slate-900"
                />
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="px-2 py-2">Bucket</th>
                        <th className="px-2 py-2 text-right">RSA</th>
                        <th className="px-2 py-2 text-right">RSL</th>
                        <th className="px-2 py-2 text-right">Gap</th>
                        <th className="px-2 py-2 text-right">Cum Gap</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {almComputed.rows.map((r, idx) => (
                        <tr key={r.id}>
                          <td className="px-2 py-1.5 font-semibold">{r.label}</td>
                          <td className="px-2 py-1.5 text-right">
                            <input
                              type="number"
                              value={r.rsaCr}
                              onChange={(e) => {
                                const v = Math.max(0, Number(e.target.value));
                                setAlmBuckets((prev) =>
                                  prev.map((row, i) => (i === idx ? { ...row, rsaCr: v } : row))
                                );
                              }}
                              className="w-16 rounded border border-slate-300 px-1.5 py-1 text-right font-mono"
                            />
                          </td>
                          <td className="px-2 py-1.5 text-right">
                            <input
                              type="number"
                              value={r.rslCr}
                              onChange={(e) => {
                                const v = Math.max(0, Number(e.target.value));
                                setAlmBuckets((prev) =>
                                  prev.map((row, i) => (i === idx ? { ...row, rslCr: v } : row))
                                );
                              }}
                              className="w-16 rounded border border-slate-300 px-1.5 py-1 text-right font-mono"
                            />
                          </td>
                          <td className={`px-2 py-1.5 text-right font-mono font-semibold ${r.gap >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                            {r.gap >= 0 ? `+${r.gap}` : r.gap}
                          </td>
                          <td className="px-2 py-1.5 text-right font-mono text-slate-600">{r.cumGap}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">1-Year Cumulative Gap</div>
                    <div className={`mt-1 font-mono text-lg font-bold ${almComputed.oneYrGap >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {fmtCr(almComputed.oneYrGap, 0)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">ΔNII ({almShockBps >= 0 ? `+${almShockBps}` : almShockBps} bps)</div>
                    <div className={`mt-1 font-mono text-lg font-bold ${almComputed.totalNiiImpact >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {fmtCr(almComputed.totalNiiImpact, 2)}
                    </div>
                  </div>
                </div>
                <div className="mt-4 h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={almComputed.rows}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <ReferenceLine y={0} stroke="#64748b" />
                      <Tooltip formatter={(val: unknown) => (typeof val === 'number' ? fmtCr(val, 0) : String(val))} />
                      <Bar dataKey="gap" name="RSA − RSL Gap (₹ Cr)" fill="#0284c7" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <PanelRecBox
              title="ALM Strategy"
              options={[
                'Execute Pay-Fixed IRS to Close Gap',
                'Lengthen Liability Tenor (Fixed NCDs)',
                'Match Asset Duration to Short Liabilities',
                'Accept Controlled Positive Gap',
              ]}
              value={panelRecs.alm}
              onChange={(next) => updateRec('alm', next)}
              onSave={() => commitRec('alm')}
              saved={Boolean(savedTabs.alm)}
            />
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: INTERNATIONAL CAPITAL BUDGETING                            */}
        {/* ================================================================= */}
        {activeTab === 'intl' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Cross-Border Inputs & Remittance Limits
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                  <label className="block">
                    <span className="text-slate-500">CapEx (Host FC M)</span>
                    <input type="number" min="1" value={intlCapexHost} onChange={(e) => setIntlCapexHost(Math.max(1, Number(e.target.value)))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Spot (INR / FC)</span>
                    <input type="number" step="0.5" min="1" value={intlSpotRate} onChange={(e) => setIntlSpotRate(Math.max(1, Number(e.target.value)))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Home Inflation (%)</span>
                    <input type="number" step="0.2" value={intlHomeInflPct} onChange={(e) => setIntlHomeInflPct(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Host Inflation (%)</span>
                    <input type="number" step="0.2" value={intlHostInflPct} onChange={(e) => setIntlHostInflPct(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Home Discount (%)</span>
                    <input type="number" step="0.2" value={intlHomeDiscPct} onChange={(e) => setIntlHomeDiscPct(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Country Risk Prem (%)</span>
                    <input type="number" step="0.2" min="0" value={intlCrpPct} onChange={(e) => setIntlCrpPct(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Host Discount (%)</span>
                    <input type="number" step="0.2" value={intlHostDiscPct} onChange={(e) => setIntlHostDiscPct(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Withholding Tax (%)</span>
                    <input type="number" step="1" min="0" max="40" value={intlWhtPct} onChange={(e) => setIntlWhtPct(Math.max(0, Math.min(40, Number(e.target.value))))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Remittance Cap (%)</span>
                    <input type="number" step="5" min="10" max="100" value={intlRemitCapPct} onChange={(e) => setIntlRemitCapPct(Math.max(10, Math.min(100, Number(e.target.value))))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Blocked Reinv (%)</span>
                    <input type="number" step="0.5" value={intlBlockedReinvPct} onChange={(e) => setIntlBlockedReinvPct(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                </div>
                <div className="mt-3 flex gap-1.5">
                  {intlHostCfs.map((cf, i) => (
                    <label key={i} className="flex-1 text-center text-[10px] text-slate-500">
                      Y{i + 1}
                      <input
                        type="number"
                        value={cf}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setIntlHostCfs((prev) => prev.map((x, idx) => (idx === i ? v : x)));
                        }}
                        className="mt-0.5 w-full rounded border border-slate-300 px-1 py-1 text-center font-mono text-xs text-slate-900"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Project NPV (Host)</div>
                    <div className="mt-1 font-mono text-base font-bold text-slate-900">
                      FC {fmt(intlCalc.projectNpvHost, 2)}M
                    </div>
                  </div>
                  <div className={`rounded-lg border p-3 ${intlCalc.parentNpvCr >= 0 ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'}`}>
                    <div className="text-slate-600">Parent NPV (Home)</div>
                    <div className="mt-1 font-mono text-base font-bold text-slate-900">
                      {fmtCr(intlCalc.parentNpvCr, 1)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Unblocked NPV</div>
                    <div className="mt-1 font-mono text-base font-bold text-slate-800">
                      {fmtCr(intlCalc.unblockedParentNpvCr, 1)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                    <div className="text-amber-700">Blocked Drag</div>
                    <div className="mt-1 font-mono text-base font-bold text-amber-900">
                      −{fmtCr(intlCalc.blockageDragCr, 1)}
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="px-2 py-2">Yr</th>
                        <th className="px-2 py-2 text-right">PPP FX</th>
                        <th className="px-2 py-2 text-right">Host CF</th>
                        <th className="px-2 py-2 text-right">Remitted</th>
                        <th className="px-2 py-2 text-right">Blocked</th>
                        <th className="px-2 py-2 text-right">Parent ₹ Cr</th>
                        <th className="px-2 py-2 text-right">PV ₹ Cr</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono">
                      {intlCalc.rows.map((r) => (
                        <tr key={r.year}>
                          <td className="px-2 py-1.5 font-sans font-semibold">Y{r.year}</td>
                          <td className="px-2 py-1.5 text-right">{r.fxRate.toFixed(2)}</td>
                          <td className="px-2 py-1.5 text-right">{r.hostCf.toFixed(1)}</td>
                          <td className="px-2 py-1.5 text-right">{r.remittedHost.toFixed(1)}</td>
                          <td className="px-2 py-1.5 text-right text-amber-700">{r.blockedHost.toFixed(1)}</td>
                          <td className="px-2 py-1.5 text-right">{r.parentCfCr.toFixed(1)}</td>
                          <td className="px-2 py-1.5 text-right font-semibold">{r.pvCr.toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <PanelRecBox
              title="International Project"
              options={[
                'Proceed with Remittance-Protected Structure',
                'Route via GIFT City / IFSC Holding SPV',
                'Reject — Country Risk & Blocked Funds Drag',
                'Add Parallel Loan to Unlock Trapped Cash',
              ]}
              value={panelRecs.intl}
              onChange={(next) => updateRec('intl', next)}
              onSave={() => commitRec('intl')}
              saved={Boolean(savedTabs.intl)}
            />
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: REPLACEMENT CYCLE (EAC)                                    */}
        {/* ================================================================= */}
        {activeTab === 'replacement' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Asset Lifecycle Inputs
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Purchase Cost (₹ Cr)</span>
                    <input type="number" min="1" value={rcCostCr} onChange={(e) => setRcCostCr(Math.max(1, Number(e.target.value)))} className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Discount Rate (%)</span>
                    <input type="number" step="0.25" min="0" value={rcDiscPct} onChange={(e) => setRcDiscPct(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono" />
                  </label>
                </div>
                <table className="mt-4 w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                    <tr>
                      <th className="px-2 py-2">Life</th>
                      <th className="px-2 py-2 text-right">OpEx (₹ Cr)</th>
                      <th className="px-2 py-2 text-right">Salvage (₹ Cr)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {rcOpCosts.map((op, i) => (
                      <tr key={i}>
                        <td className="px-2 py-1.5 font-semibold">Year {i + 1}</td>
                        <td className="px-2 py-1.5 text-right">
                          <input
                            type="number"
                            value={op}
                            onChange={(e) => {
                              const v = Number(e.target.value);
                              setRcOpCosts((prev) => prev.map((x, idx) => (idx === i ? v : x)));
                            }}
                            className="w-20 rounded border border-slate-300 px-2 py-1 text-right font-mono"
                          />
                        </td>
                        <td className="px-2 py-1.5 text-right">
                          <input
                            type="number"
                            value={rcSalvages[i]}
                            onChange={(e) => {
                              const v = Number(e.target.value);
                              setRcSalvages((prev) => prev.map((x, idx) => (idx === i ? v : x)));
                            }}
                            className="w-20 rounded border border-slate-300 px-2 py-1 text-right font-mono"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                {rcResult.ok && rcResult.result ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        EAC Comparison Across Lives
                      </h3>
                      <span className="rounded bg-emerald-600 px-3 py-1 font-mono text-xs font-bold text-white">
                        Optimal: Every {rcResult.result.optimalLife} Yr(s) · EAC {fmtCr(rcResult.result.eacAtOptimalLife, 2)}
                      </span>
                    </div>
                    <div className="mt-3 h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={rcResult.result.allEac.map((r) => ({
                            life: `${r.life}Y`,
                            eac: Number(r.eac.toFixed(2)),
                          }))}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="life" tick={{ fontSize: 11 }} />
                          <YAxis tick={{ fontSize: 11 }} />
                          <Tooltip formatter={(val: unknown) => (typeof val === 'number' ? fmtCr(val, 2) : String(val))} />
                          <Bar dataKey="eac" name="EAC (₹ Cr/yr)" fill="#0f172a" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-rose-700">{rcResult.error}</p>
                )}
              </div>
            </div>

            <PanelRecBox
              title="Replacement Cycle"
              options={[
                'Replace at Optimal EAC Life',
                'Lease Instead of Owning Asset',
                'Extend Life by 1 Year w/ Overhaul',
              ]}
              value={panelRecs.replacement}
              onChange={(next) => updateRec('replacement', next)}
              onSave={() => commitRec('replacement')}
              saved={Boolean(savedTabs.replacement)}
            />
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 5: REAL OPTIONS                                               */}
        {/* ================================================================= */}
        {activeTab === 'realOptions' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Real Option Parameters
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <label className="col-span-2 block">
                    <span className="text-slate-500">Option Type</span>
                    <select
                      value={roType}
                      onChange={(e) => setRoType(e.target.value as 'ABANDONMENT' | 'EXPANSION' | 'DEFERRAL')}
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-2 font-semibold"
                    >
                      <option value="ABANDONMENT">Option to Abandon (Put)</option>
                      <option value="EXPANSION">Option to Expand (Call)</option>
                      <option value="DEFERRAL">Option to Defer / Wait</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Base NPV (₹ Cr)</span>
                    <input type="number" value={roBaseNpv} onChange={(e) => setRoBaseNpv(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Upside Value (₹ Cr)</span>
                    <input type="number" value={roUpsideVal} onChange={(e) => setRoUpsideVal(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">
                      {roType === 'ABANDONMENT' ? 'Salvage Value (Cr)' : roType === 'EXPANSION' ? 'Expansion Cost (Cr)' : 'Deferral CapEx (Cr)'}
                    </span>
                    <input type="number" value={roSalvageOrCost} onChange={(e) => setRoSalvageOrCost(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Upside Prob p</span>
                    <input type="number" step="0.05" min="0" max="1" value={roProb} onChange={(e) => setRoProb(Math.max(0, Math.min(1, Number(e.target.value))))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Discount Rate (%)</span>
                    <input type="number" step="0.5" value={roDiscPct} onChange={(e) => setRoDiscPct(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Periods (Yrs)</span>
                    <input type="number" min="1" max="5" value={roPeriods} onChange={(e) => setRoPeriods(Math.max(1, Math.min(5, Number(e.target.value))))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                </div>
              </div>

              <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Static Base NPV</div>
                    <div className="mt-1 font-mono text-lg font-bold text-slate-900">{fmtCr(roBaseNpv, 2)}</div>
                  </div>
                  <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-3">
                    <div className="text-indigo-700">Option Value</div>
                    <div className="mt-1 font-mono text-lg font-bold text-indigo-900">+{fmtCr(roComputed.optionValue, 2)}</div>
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                    <div className="text-emerald-700">Adjusted NPV</div>
                    <div className="mt-1 font-mono text-lg font-bold text-emerald-900">{fmtCr(roComputed.adjustedNpv, 2)}</div>
                  </div>
                </div>

                {/* Decision Tree */}
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Decision Tree ({roType})
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-md border border-emerald-300 bg-emerald-50 p-3">
                      <div className="font-bold text-emerald-900">
                        Upside Branch (p = {(roProb * 100).toFixed(0)}%)
                      </div>
                      <div className="mt-1 font-mono text-slate-700">
                        {roType === 'ABANDONMENT'
                          ? `max(${roUpsideVal}, ${roSalvageOrCost}) = ₹${Math.max(roUpsideVal, roSalvageOrCost)} Cr`
                          : `max(0, ${roUpsideVal} − ${roSalvageOrCost}) = ₹${Math.max(0, roUpsideVal - roSalvageOrCost)} Cr`}
                      </div>
                    </div>
                    <div className="rounded-md border border-amber-300 bg-amber-50 p-3">
                      <div className="font-bold text-amber-900">
                        Downside Branch (1 − p = {((1 - roProb) * 100).toFixed(0)}%)
                      </div>
                      <div className="mt-1 font-mono text-slate-700">
                        {roType === 'ABANDONMENT'
                          ? `max(${roBaseNpv}, ${roSalvageOrCost}) = ₹${Math.max(roBaseNpv, roSalvageOrCost)} Cr`
                          : 'Do not exercise option → ₹0 Cr incremental'}
                      </div>
                    </div>
                  </div>
                </div>
                <ul className="space-y-0.5 font-mono text-[11px] text-slate-600">
                  {roComputed.notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>

            <PanelRecBox
              title="Real Options"
              options={[
                'Retain Option Flexibility Before Full CapEx',
                'Phase Investment with Abandonment Floor',
                'Execute Immediately (Low Option Value)',
              ]}
              value={panelRecs.realOptions}
              onChange={(next) => updateRec('realOptions', next)}
              onSave={() => commitRec('realOptions')}
              saved={Boolean(savedTabs.realOptions)}
            />
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 6: PORTFOLIO & MUTUAL FUND EVALUATION                         */}
        {/* ================================================================= */}
        {activeTab === 'portfolio' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Strategic Asset Allocation
                  </h3>
                  <span className={`font-mono text-xs font-bold ${portfolioCalc.sumPct === 100 ? 'text-emerald-700' : 'text-amber-600'}`}>
                    Sum: {portfolioCalc.sumPct}%
                  </span>
                </div>
                <div className="mt-3 space-y-2.5 text-xs">
                  {(
                    [
                      ['Equity (%)', allocEq, setAllocEq],
                      ['Bonds / Fixed Income (%)', allocBond, setAllocBond],
                      ['Alternatives / Hedge (%)', allocAlt, setAllocAlt],
                    ] as const
                  ).map(([lbl, val, setter]) => (
                    <label key={lbl} className="block">
                      <span className="flex justify-between text-slate-600">
                        <span>{lbl}</span>
                        <span className="font-mono font-bold">{val}%</span>
                      </span>
                      <input type="range" min="0" max="100" step="5" value={val} onChange={(e) => setter(Number(e.target.value))} className="w-full accent-slate-900" />
                    </label>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 rounded bg-slate-50 p-3 text-xs border border-slate-200">
                  <div>
                    <div className="text-slate-500">Est. Return</div>
                    <div className="font-mono text-base font-bold text-slate-900">{portfolioCalc.expRetPct.toFixed(2)}%</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Est. Volatility</div>
                    <div className="font-mono text-base font-bold text-slate-900">{portfolioCalc.expVolPct.toFixed(2)}%</div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Fund Evaluation (Sharpe / Treynor / Jensen Alpha)
                  </h3>
                  <div className="flex gap-2 text-xs">
                    <label>Rf % <input type="number" step="0.1" value={mfRfPct} onChange={(e) => setMfRfPct(Number(e.target.value))} className="w-14 rounded border border-slate-300 px-1 py-0.5 font-mono" /></label>
                    <label>Rm % <input type="number" step="0.1" value={mfMktPct} onChange={(e) => setMfMktPct(Number(e.target.value))} className="w-14 rounded border border-slate-300 px-1 py-0.5 font-mono" /></label>
                  </div>
                </div>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="px-2 py-2">Fund</th>
                        <th className="px-2 py-2 text-right">Ret %</th>
                        <th className="px-2 py-2 text-right">σ %</th>
                        <th className="px-2 py-2 text-right">β</th>
                        <th className="px-2 py-2 text-right">Sharpe</th>
                        <th className="px-2 py-2 text-right">Treynor</th>
                        <th className="px-2 py-2 text-right">Jensen α</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {portfolioCalc.scoredFunds.map((f, idx) => (
                        <tr key={f.id}>
                          <td className="px-2 py-1.5 font-medium">{f.name}</td>
                          <td className="px-2 py-1.5 text-right">
                            <input type="number" step="0.2" value={f.returnPct} onChange={(e) => setFunds((prev) => prev.map((row, i) => i === idx ? { ...row, returnPct: Number(e.target.value) } : row))} className="w-14 rounded border border-slate-300 px-1 py-0.5 text-right font-mono" />
                          </td>
                          <td className="px-2 py-1.5 text-right">
                            <input type="number" step="0.2" value={f.stdDevPct} onChange={(e) => setFunds((prev) => prev.map((row, i) => i === idx ? { ...row, stdDevPct: Math.max(0.1, Number(e.target.value)) } : row))} className="w-14 rounded border border-slate-300 px-1 py-0.5 text-right font-mono" />
                          </td>
                          <td className="px-2 py-1.5 text-right">
                            <input type="number" step="0.05" value={f.beta} onChange={(e) => setFunds((prev) => prev.map((row, i) => i === idx ? { ...row, beta: Math.max(0.05, Number(e.target.value)) } : row))} className="w-14 rounded border border-slate-300 px-1 py-0.5 text-right font-mono" />
                          </td>
                          <td className="px-2 py-1.5 text-right font-mono font-bold text-slate-900">{f.sharpe.toFixed(2)}</td>
                          <td className="px-2 py-1.5 text-right font-mono text-slate-700">{f.treynor.toFixed(2)}</td>
                          <td className={`px-2 py-1.5 text-right font-mono font-bold ${f.jensenAlpha >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                            {f.jensenAlpha >= 0 ? '+' : ''}{f.jensenAlpha.toFixed(2)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Hedge Fund Due Diligence Checklist
                </h3>
                <span className="font-mono text-xs font-bold text-slate-900">
                  {portfolioCalc.ddCount}/{HF_DD_ITEMS.length} ({portfolioCalc.ddPct}%)
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs">
                {HF_DD_ITEMS.map((item, idx) => (
                  <label key={item} className="flex cursor-pointer items-center gap-2 rounded border border-slate-200 px-2.5 py-2 hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={hfChecklist[idx]}
                      onChange={() => setHfChecklist((prev) => prev.map((v, i) => (i === idx ? !v : v)))}
                      className="accent-slate-900"
                    />
                    <span className={hfChecklist[idx] ? 'font-medium text-slate-900' : 'text-slate-600'}>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <PanelRecBox
              title="Portfolio / Fund Evaluation"
              options={[
                'Rebalance to Risk-Adjusted Optimal Mix',
                'Overweight Highest Sharpe / Alpha Fund',
                'Defer Alternative Allocation Pending HF DD',
              ]}
              value={panelRecs.portfolio}
              onChange={(next) => updateRec('portfolio', next)}
              onSave={() => commitRec('portfolio')}
              saved={Boolean(savedTabs.portfolio)}
            />
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 7: SECURITIZATION                                             */}
        {/* ================================================================= */}
        {activeTab === 'securitization' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Pool Characteristics & Tranche Structure
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-3">
                  <label className="block">
                    <span className="text-slate-500">Pool Principal (Cr)</span>
                    <input type="number" min="10" value={secPoolCr} onChange={(e) => setSecPoolCr(Math.max(10, Number(e.target.value)))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Pool WAC (%)</span>
                    <input type="number" step="0.1" value={secWacPct} onChange={(e) => setSecWacPct(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Servicing Fee (%)</span>
                    <input type="number" step="0.05" value={secServicePct} onChange={(e) => setSecServicePct(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Default Rate PD (%)</span>
                    <input type="number" step="0.2" value={secPdPct} onChange={(e) => setSecPdPct(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Loss Given Def (%)</span>
                    <input type="number" step="1" value={secLgdPct} onChange={(e) => setSecLgdPct(Math.max(0, Math.min(100, Number(e.target.value))))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Senior AAA Size (%)</span>
                    <input type="number" min="40" max="90" value={secSeniorPct} onChange={(e) => setSecSeniorPct(Math.max(40, Math.min(90, Number(e.target.value))))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Senior Coupon (%)</span>
                    <input type="number" step="0.1" value={secSeniorCoupon} onChange={(e) => setSecSeniorCoupon(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Mezzanine BBB (%)</span>
                    <input type="number" min="0" max="40" value={secMezzPct} onChange={(e) => setSecMezzPct(Math.max(0, Math.min(40, Number(e.target.value))))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Mezz Coupon (%)</span>
                    <input type="number" step="0.1" value={secMezzCoupon} onChange={(e) => setSecMezzCoupon(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" />
                  </label>
                </div>
              </div>

              <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Weighted Tranche Cost</div>
                    <div className="mt-1 font-mono text-lg font-bold text-slate-900">{secCalc.wAvgCostPct.toFixed(2)}%</div>
                  </div>
                  <div className={`rounded-lg border p-3 ${secCalc.excessSpreadPct >= 1 ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`}>
                    <div className="text-slate-600">Excess Spread</div>
                    <div className="mt-1 font-mono text-lg font-bold text-slate-900">{secCalc.excessSpreadPct.toFixed(2)}%</div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Expected Loss (PD×LGD)</div>
                    <div className="mt-1 font-mono text-lg font-bold text-rose-800">
                      {secCalc.expectedLossPct.toFixed(2)}% ({fmtCr(secCalc.expectedLossCr, 1)})
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Equity Cushion</div>
                    <div className="mt-1 font-mono text-lg font-bold text-emerald-800">
                      {secCalc.eqPct.toFixed(0)}% ({secCalc.cushionMultiple.toFixed(1)}× EL)
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-700">
                      <ShieldCheck className="h-4 w-4 text-slate-700" /> True Sale Analysis
                    </span>
                    <span className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${secCalc.trueSaleQualified ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}`}>
                      {secCalc.trueSaleQualified ? 'TRUE SALE QUALIFIED' : 'RECOURSE RISK'}
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {TRUE_SALE_CRITERIA.map((c, idx) => (
                      <label key={c} className="flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          checked={trueSaleFlags[idx]}
                          onChange={() => setTrueSaleFlags((prev) => prev.map((v, i) => (i === idx ? !v : v)))}
                          className="accent-slate-900"
                        />
                        <span>{c}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <PanelRecBox
              title="Securitization"
              options={[
                'Approve True-Sale SPV Structure',
                'Increase Equity First-Loss Cushion',
                'Re-price Senior/Mezz Tranches',
                'Retain On-Balance-Sheet Funding',
              ]}
              value={panelRecs.securitization}
              onChange={(next) => updateRec('securitization', next)}
              onSave={() => commitRec('securitization')}
              saved={Boolean(savedTabs.securitization)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
