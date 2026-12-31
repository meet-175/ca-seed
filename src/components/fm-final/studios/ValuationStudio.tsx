/**
 * Interactive Business & Security Valuation Studio
 * for CA Final AFM Chapters 13 & 5 mandates.
 *
 * Panels:
 *   1. DCF (5-year editable FCFF, CAPM-based WACC, terminal g vs GDP warning,
 *      WACC × g sensitivity matrix, intrinsic/share vs CMP, Margin of Safety)
 *   2. APV (unlevered FCFF, debt schedule, tax shield PV, distress cost,
 *      apples-to-apples APV vs DCF leverage comparison)
 *   3. Multiples (editable peer P/E, EV/EBITDA, P/B, P/S table, growth/margin/risk
 *      adjustments, implied valuation range)
 *   4. EVA / MVA (invested capital, NOPAT, WACC, EVA, MVA, EVA momentum)
 *   5. Startup Valuation (VC method with post-money cap, Scorecard, Berkus,
 *      synthesized pre-money valuation range)
 *   6. Recommendation & Deliverable Filing (produces typed P1 `MandateMemo`
 *      with full `MandateMemoRubricBreakdown`)
 *
 * Decoupling Note:
 *   - Purely within `fmFinal`; zero imports from or edits to CA Inter FM files.
 *   - Tailwind CSS only (zero inline styles, zero separate CSS files).
 */

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Layers,
  Plus,
  Rocket,
  Scale,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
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
  type MandateMemoRubricBreakdown,
} from '../../../types/fmFinal/core';
import {
  computeApv,
  computeDcfValuation,
  computeEvaMva,
} from '../engine/afmMathEngine';

// ---------------------------------------------------------------------------
// 1. Public Studio Types
// ---------------------------------------------------------------------------

export type ValuationTab = 'dcf' | 'apv' | 'multiples' | 'eva' | 'startup' | 'recommend';

export type ValuationMethodChoice =
  | 'DCF'
  | 'APV'
  | 'MULTIPLES'
  | 'EVA_MVA'
  | 'VC_METHOD';

export interface PeerMultipleRow {
  id: string;
  name: string;
  pe: number;
  evEbitda: number;
  pb: number;
  ps: number;
}

export interface ScorecardFactor {
  key: string;
  label: string;
  weightPct: number;
  scorePct: number; // 100% = average regional peer
}

export interface BerkusPillar {
  key: string;
  label: string;
  completionPct: number; // 0..100% of max pillar value
}

export interface ValuationStudioProps {
  mandate: Mandate;
  currentCycle?: number;
  /** Invoked when the player files the completed P1 MandateMemo deliverable. */
  onFileDeliverable?: (memo: MandateMemo) => void;
  /** Optional initial active tab override. */
  initialTab?: ValuationTab;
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

function fmtPct(n: number | null | undefined, digits = 2): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—';
  return `${n.toFixed(digits)}%`;
}

function median(values: number[]): number {
  const valid = values.filter((v) => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
  if (valid.length === 0) return 0;
  const mid = Math.floor(valid.length / 2);
  return valid.length % 2 === 0 ? (valid[mid - 1] + valid[mid]) / 2 : valid[mid];
}

function mean(values: number[]): number {
  const valid = values.filter((v) => Number.isFinite(v) && v > 0);
  if (valid.length === 0) return 0;
  return valid.reduce((a, b) => a + b, 0) / valid.length;
}

function percentile(values: number[], p: number): number {
  const valid = values.filter((v) => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
  if (valid.length === 0) return 0;
  const idx = (valid.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return valid[lo];
  return valid[lo] + (valid[hi] - valid[lo]) * (idx - lo);
}

function inferDefaultTab(variant: string): ValuationTab {
  const v = variant.toUpperCase();
  if (v.includes('APV') || v.includes('LEVERAGED')) return 'apv';
  if (v.includes('MULTIPLE') || v.includes('PEER')) return 'multiples';
  if (v.includes('EVA') || v.includes('MVA')) return 'eva';
  if (v.includes('STARTUP') || v.includes('VC_')) return 'startup';
  return 'dcf';
}

function inferDefaultMethod(variant: string): ValuationMethodChoice {
  const v = variant.toUpperCase();
  if (v.includes('APV') || v.includes('LEVERAGED')) return 'APV';
  if (v.includes('MULTIPLE') || v.includes('PEER')) return 'MULTIPLES';
  if (v.includes('EVA') || v.includes('MVA')) return 'EVA_MVA';
  if (v.includes('STARTUP') || v.includes('VC_')) return 'VC_METHOD';
  return 'DCF';
}

// ---------------------------------------------------------------------------
// 3. MandateMemo Rubric Scoring (0–100 across 5 × 20 pts matching P1)
// ---------------------------------------------------------------------------

const METHOD_APPROPRIATENESS_KEYWORDS = [
  'appropriate',
  'suitable',
  'fit',
  'capital structure',
  'leverage',
  'stable cash',
  'steady d/e',
  'tax shield',
  'pre-revenue',
  'early-stage',
  'early stage',
  'peer',
  'comparable',
  'economic profit',
  'distressed',
  'terminal',
  'wacc',
];

const ASSUMPTION_SOURCE_KEYWORDS = [
  'source',
  'capm',
  'g-sec',
  'gsec',
  'yield',
  'damodaran',
  'bloomberg',
  'management',
  'historical',
  'guidance',
  'audited',
  'data room',
  'consensus',
  'gdp',
  'beta',
  'erp',
  'benchmark',
  'peer median',
  'industry',
  'assumption',
];

const SENSITIVITY_KEYWORDS = [
  'sensitivity',
  'scenario',
  'downside',
  'upside',
  'range',
  'bps',
  '±',
  '+/-',
  'stress',
  'terminal growth',
  'wacc swing',
  'multiple compression',
  'breakeven',
  'margin of safety',
  'matrix',
  'bear',
  'bull',
];

export function scoreValuationMemo(params: {
  mandate: Mandate;
  methodChoice: ValuationMethodChoice;
  valueLowCr: number;
  valueHighCr: number;
  justification: string;
  validModelCount: number;
  totalModelCount: number;
  terminalGrowthFlagged: boolean;
  baselineNotionalCr: number;
}): {
  qualityScore: number;
  rubricBreakdown: MandateMemoRubricBreakdown;
  clientSatisfactionImpact: number;
  checks: {
    methodAppropriatenessCited: boolean;
    assumptionSourcesCited: boolean;
    sensitivityCited: boolean;
    rangeValid: boolean;
  };
} {
  const {
    mandate,
    methodChoice,
    valueLowCr,
    valueHighCr,
    justification,
    validModelCount,
    totalModelCount,
    terminalGrowthFlagged,
    baselineNotionalCr,
  } = params;

  const text = justification.trim().toLowerCase();
  const wordCount = text.length === 0 ? 0 : text.split(/\s+/).length;
  const hiddenUpper = mandate.hiddenCorrectMethod.toUpperCase();

  const methodAppropriatenessCited = METHOD_APPROPRIATENESS_KEYWORDS.some((kw) =>
    text.includes(kw)
  );
  const assumptionSourcesCited = ASSUMPTION_SOURCE_KEYWORDS.some((kw) =>
    text.includes(kw)
  );
  const sensitivityCited = SENSITIVITY_KEYWORDS.some((kw) => text.includes(kw));
  const rangeValid = valueLowCr > 0 && valueHighCr >= valueLowCr;

  // 1. Calculation Accuracy (0–20)
  const modelRatio = totalModelCount > 0 ? validModelCount / totalModelCount : 0;
  let calculationAccuracy = Math.round(modelRatio * 18);
  if (!terminalGrowthFlagged) calculationAccuracy += 2;
  else calculationAccuracy = Math.max(0, calculationAccuracy - 2);
  calculationAccuracy = Math.min(20, calculationAccuracy);

  // 2. Method Appropriateness (0–20)
  const methodMatchesHidden =
    (methodChoice === 'DCF' && (hiddenUpper.includes('DCF') || hiddenUpper.includes('FCFF') || hiddenUpper.includes('ESG') || hiddenUpper.includes('GOING_CONCERN'))) ||
    (methodChoice === 'APV' && (hiddenUpper.includes('APV') || hiddenUpper.includes('LEVERAGED'))) ||
    (methodChoice === 'MULTIPLES' && (hiddenUpper.includes('MULTIPLE') || hiddenUpper.includes('PEER') || hiddenUpper.includes('LIQUIDATION') || hiddenUpper.includes('SUM_OF_PARTS'))) ||
    (methodChoice === 'EVA_MVA' && (hiddenUpper.includes('EVA') || hiddenUpper.includes('MVA'))) ||
    (methodChoice === 'VC_METHOD' && (hiddenUpper.includes('VC') || hiddenUpper.includes('SCORECARD') || hiddenUpper.includes('BERKUS') || hiddenUpper.includes('STARTUP')));

  let methodAppropriateness = methodMatchesHidden ? 13 : 7;
  if (methodAppropriatenessCited) methodAppropriateness += 7;
  methodAppropriateness = Math.min(20, methodAppropriateness);

  // 3. Client Fit (0–20)
  const riskWord = mandate.client.riskProfile.toLowerCase().replace(/_/g, ' ');
  const citesRiskOrClient =
    text.includes(riskWord) ||
    text.includes('risk') ||
    text.includes('board') ||
    text.includes('investor') ||
    text.includes('promoter') ||
    text.includes('acquirer') ||
    text.includes('client') ||
    text.includes('downside');
  let clientFit = citesRiskOrClient ? 14 : 8;
  if (methodMatchesHidden) clientFit += 6;
  clientFit = Math.min(20, clientFit);

  // 4. Recommendation Quality (0–20)
  const midVal = rangeValid ? (valueLowCr + valueHighCr) / 2 : 0;
  const spreadPct = midVal > 0 ? ((valueHighCr - valueLowCr) / midVal) * 100 : 100;
  const devFromNotionalPct =
    baselineNotionalCr > 0 && midVal > 0
      ? (Math.abs(midVal - baselineNotionalCr) / baselineNotionalCr) * 100
      : 100;

  let recommendation = 0;
  if (rangeValid) recommendation += 8;
  if (spreadPct >= 3 && spreadPct <= 35) recommendation += 6; // realistic range width
  else if (spreadPct <= 50) recommendation += 3;
  if (devFromNotionalPct <= 45) recommendation += 6;
  else if (devFromNotionalPct <= 80) recommendation += 3;
  recommendation = Math.min(20, recommendation);

  // 5. Documentation (0–20)
  let documentation = 0;
  if (assumptionSourcesCited) documentation += 7;
  if (sensitivityCited) documentation += 6;
  if (wordCount >= 40) documentation += 7;
  else if (wordCount >= 22) documentation += 5;
  else if (wordCount >= 10) documentation += 3;
  documentation = Math.min(20, documentation);

  const rubricBreakdown: MandateMemoRubricBreakdown = {
    calculationAccuracy,
    methodAppropriateness,
    clientFit,
    recommendation,
    documentation,
  };

  const qualityScore =
    calculationAccuracy +
    methodAppropriateness +
    clientFit +
    recommendation +
    documentation;

  const clientSatisfactionImpact =
    qualityScore >= 85 ? 12 : qualityScore >= 70 ? 6 : qualityScore >= 55 ? 0 : -6;

  return {
    qualityScore,
    rubricBreakdown,
    clientSatisfactionImpact,
    checks: {
      methodAppropriatenessCited,
      assumptionSourcesCited,
      sensitivityCited,
      rangeValid,
    },
  };
}

// ---------------------------------------------------------------------------
// 4. Component Implementation
// ---------------------------------------------------------------------------

export default function ValuationStudio({
  mandate,
  currentCycle = 1,
  onFileDeliverable,
  initialTab,
}: ValuationStudioProps) {
  const exposures = mandate.dataRoom.exposures;
  const marketData = mandate.dataRoom.marketData;
  const financials = mandate.dataRoom.financials;

  const sector = readStr(exposures, 'underlying', mandate.client.sector || 'Diversified');
  const variant = readStr(exposures, 'variant', readStr(exposures, 'direction', 'DCF_MIDCAP'));
  const notionalCr = readNum(exposures, 'notionalCr', readNum(financials, 'notionalCr', 800));
  const seedWaccPct = readNum(marketData, 'spotOrCurrentRate', 12.0);
  const clampedSeedWacc = seedWaccPct >= 5 && seedWaccPct <= 35 ? seedWaccPct : 12.0;
  const seedGrowthPct = readNum(marketData, 'forwardOrBenchmarkRate', 4.5);
  const clampedSeedGrowth = seedGrowthPct >= 0 && seedGrowthPct <= 10 ? seedGrowthPct : 4.5;

  const [activeTab, setActiveTab] = useState<ValuationTab>(initialTab ?? inferDefaultTab(variant));
  const [filedMemo, setFiledMemo] = useState<MandateMemo | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // --- Panel 1: DCF + CAPM State ---
  const baseFcffY1 = Math.max(10, Math.round(notionalCr * 0.085));
  const [fcff, setFcff] = useState<number[]>([
    baseFcffY1,
    Math.round(baseFcffY1 * 1.12),
    Math.round(baseFcffY1 * 1.24),
    Math.round(baseFcffY1 * 1.35),
    Math.round(baseFcffY1 * 1.46),
  ]);
  const [rfPct, setRfPct] = useState<number>(7.1);
  const [erpPct, setErpPct] = useState<number>(5.8);
  const [beta, setBeta] = useState<number>(1.08);
  const [preTaxKdPct, setPreTaxKdPct] = useState<number>(9.2);
  const [taxRatePct, setTaxRatePct] = useState<number>(25.17);
  const [debtWeightPct, setDebtWeightPct] = useState<number>(28);
  const [useCapmWacc, setUseCapmWacc] = useState<boolean>(false);
  const [manualWaccPct, setManualWaccPct] = useState<number>(clampedSeedWacc);
  const [terminalGrowthPct, setTerminalGrowthPct] = useState<number>(clampedSeedGrowth);
  const [longRunGdpPct, setLongRunGdpPct] = useState<number>(7.0);
  const [netDebtCr, setNetDebtCr] = useState<number>(Math.round(notionalCr * 0.18));
  const [sharesCr, setSharesCr] = useState<number>(10);
  const [currentPrice, setCurrentPrice] = useState<number>(
    Math.max(10, Math.round((notionalCr * 0.92) / 10))
  );

  // --- Panel 2: APV State ---
  const [unleveredKePct, setUnleveredKePct] = useState<number>(
    Number((clampedSeedWacc + 1.1).toFixed(2))
  );
  const [apvKdPct, setApvKdPct] = useState<number>(9.5);
  const [apvTaxPct, setApvTaxPct] = useState<number>(25.17);
  const [distressCostPct, setDistressCostPct] = useState<number>(3.5);
  const [debtSchedule, setDebtSchedule] = useState<number[]>([
    Math.round(notionalCr * 0.45),
    Math.round(notionalCr * 0.38),
    Math.round(notionalCr * 0.31),
    Math.round(notionalCr * 0.24),
    Math.round(notionalCr * 0.18),
  ]);

  // --- Panel 3: Multiples State ---
  const [peers, setPeers] = useState<PeerMultipleRow[]>([
    { id: 'p1', name: 'Peer Alpha', pe: 21.5, evEbitda: 12.8, pb: 3.4, ps: 2.6 },
    { id: 'p2', name: 'Peer Beta', pe: 18.2, evEbitda: 10.6, pb: 2.8, ps: 2.1 },
    { id: 'p3', name: 'Peer Gamma', pe: 24.0, evEbitda: 14.1, pb: 4.1, ps: 3.0 },
    { id: 'p4', name: 'Peer Delta', pe: 19.8, evEbitda: 11.4, pb: 3.0, ps: 2.3 },
  ]);
  const [subjectRevenueCr, setSubjectRevenueCr] = useState<number>(Math.round(notionalCr * 0.42));
  const [subjectEbitdaCr, setSubjectEbitdaCr] = useState<number>(Math.round(notionalCr * 0.095));
  const [subjectPatCr, setSubjectPatCr] = useState<number>(Math.round(notionalCr * 0.048));
  const [subjectBookEqCr, setSubjectBookEqCr] = useState<number>(Math.round(notionalCr * 0.31));
  const [adjGrowthPct, setAdjGrowthPct] = useState<number>(5);
  const [adjMarginPct, setAdjMarginPct] = useState<number>(0);
  const [adjRiskPct, setAdjRiskPct] = useState<number>(-5);

  // --- Panel 4: EVA / MVA State ---
  const [investedCapitalCr, setInvestedCapitalCr] = useState<number>(Math.round(notionalCr * 0.68));
  const [nopatCr, setNopatCr] = useState<number>(Math.round(notionalCr * 0.112));
  const [evaWaccPct, setEvaWaccPct] = useState<number>(clampedSeedWacc);
  const [mktCapCr, setMktCapCr] = useState<number>(Math.round(notionalCr * 0.85));
  const [debtMvCr, setDebtMvCr] = useState<number>(Math.round(notionalCr * 0.18));
  const [usePriorEva, setUsePriorEva] = useState<boolean>(true);
  const [priorEvaCr, setPriorEvaCr] = useState<number>(Math.round(notionalCr * 0.021));

  // --- Panel 5: Startup Valuation State ---
  const [exitValuationCr, setExitValuationCr] = useState<number>(Math.round(notionalCr * 4.5));
  const [yearsToExit, setYearsToExit] = useState<number>(5);
  const [targetIrrPct, setTargetIrrPct] = useState<number>(38);
  const [roundAskCr, setRoundAskCr] = useState<number>(Math.max(10, Math.round(notionalCr * 0.18)));
  const [futureDilutionPct, setFutureDilutionPct] = useState<number>(20);
  const [postMoneyCapCr, setPostMoneyCapCr] = useState<number>(Math.round(notionalCr * 1.15));

  const [scorecardBaseCr, setScorecardBaseCr] = useState<number>(Math.round(notionalCr * 0.62));
  const [scorecardFactors, setScorecardFactors] = useState<ScorecardFactor[]>([
    { key: 'team', label: 'Strength of Management Team', weightPct: 30, scorePct: 120 },
    { key: 'market', label: 'Size of Opportunity', weightPct: 25, scorePct: 115 },
    { key: 'product', label: 'Product / Technology Moat', weightPct: 15, scorePct: 110 },
    { key: 'comp', label: 'Competitive Environment', weightPct: 10, scorePct: 95 },
    { key: 'sales', label: 'Marketing / Sales Channels', weightPct: 10, scorePct: 100 },
    { key: 'capital', label: 'Need for Additional Capital', weightPct: 10, scorePct: 90 },
  ]);

  const [berkusPerPillarCapCr, setBerkusPerPillarCapCr] = useState<number>(
    Math.max(10, Math.round(notionalCr * 0.16))
  );
  const [berkusPillars, setBerkusPillars] = useState<BerkusPillar[]>([
    { key: 'idea', label: 'Sound Idea (Basic Value)', completionPct: 90 },
    { key: 'proto', label: 'Working Prototype (Tech Risk)', completionPct: 80 },
    { key: 'team', label: 'Quality Management Team', completionPct: 85 },
    { key: 'rel', label: 'Strategic Relationships', completionPct: 65 },
    { key: 'rollout', label: 'Product Rollout / Early Sales', completionPct: 60 },
  ]);

  // --- Panel 6: Recommendation & Memo State ---
  const [methodChoice, setMethodChoice] = useState<ValuationMethodChoice>(
    inferDefaultMethod(variant)
  );
  const [valueLowCr, setValueLowCr] = useState<number>(Math.round(notionalCr * 0.88));
  const [valueHighCr, setValueHighCr] = useState<number>(Math.round(notionalCr * 1.04));
  const [justification, setJustification] = useState<string>('');

  // ---------------------------------------------------------------------------
  // 5. Live Calculations
  // ---------------------------------------------------------------------------

  // CAPM & WACC
  const capmKePct = rfPct + beta * erpPct;
  const afterTaxKdPct = preTaxKdPct * (1 - taxRatePct / 100);
  const equityWeight = Math.max(0, Math.min(1, 1 - debtWeightPct / 100));
  const debtWeight = 1 - equityWeight;
  const capmWaccPct = equityWeight * capmKePct + debtWeight * afterTaxKdPct;
  const activeWaccPct = useCapmWacc ? capmWaccPct : manualWaccPct;

  const dcfResult = useMemo(
    () =>
      computeDcfValuation({
        fcffProjections: fcff,
        waccPct: activeWaccPct,
        terminalGrowthPct,
        netDebtCr,
        sharesCr,
        currentPrice,
        longRunGdpPct,
      }),
    [fcff, activeWaccPct, terminalGrowthPct, netDebtCr, sharesCr, currentPrice, longRunGdpPct]
  );

  const dcfYearlyRows = useMemo(() => {
    const w = activeWaccPct / 100;
    return fcff.map((cf, i) => {
      const yr = i + 1;
      const df = 1 / Math.pow(1 + w, yr);
      return { year: `Y${yr}`, fcff: cf, df, pv: cf * df };
    });
  }, [fcff, activeWaccPct]);

  // WACC × Terminal Growth sensitivity matrix (5×5)
  const sensitivityMatrix = useMemo(() => {
    const waccOffsets = [-1.0, -0.5, 0, 0.5, 1.0];
    const gOffsets = [-1.0, -0.5, 0, 0.5, 1.0];
    const waccSteps = waccOffsets.map((d) => Number((activeWaccPct + d).toFixed(2)));
    const gSteps = gOffsets.map((d) => Number((terminalGrowthPct + d).toFixed(2)));

    const rows = waccSteps.map((w) => ({
      wacc: w,
      cells: gSteps.map((g) => {
        if (w <= g) return { g, price: null as number | null };
        const res = computeDcfValuation({
          fcffProjections: fcff,
          waccPct: w,
          terminalGrowthPct: g,
          netDebtCr,
          sharesCr,
          currentPrice,
          longRunGdpPct,
        });
        return {
          g,
          price: res.ok && res.result ? res.result.intrinsicPerShare : null,
        };
      }),
    }));

    return { gSteps, rows };
  }, [fcff, activeWaccPct, terminalGrowthPct, netDebtCr, sharesCr, currentPrice, longRunGdpPct]);

  // APV calculation
  const apvResult = useMemo(
    () =>
      computeApv({
        unleveredCashFlows: fcff,
        unleveredCostEquityPct: unleveredKePct,
        debtSchedule,
        taxRatePct: apvTaxPct,
        distressCostPct,
        costOfDebtPct: apvKdPct,
      }),
    [fcff, unleveredKePct, debtSchedule, apvTaxPct, distressCostPct, apvKdPct]
  );

  // Terminal-adjusted APV for apples-to-apples comparison against DCF EV
  const apvWithTvComparison = useMemo(() => {
    if (!apvResult.ok || !apvResult.result) return null;
    const keU = unleveredKePct / 100;
    const g = terminalGrowthPct / 100;
    const lastFcff = fcff[fcff.length - 1] ?? 0;
    const unleveredTv = keU > g ? (lastFcff * (1 + g)) / (keU - g) : 0;
    const unleveredTvPv = unleveredTv / Math.pow(1 + keU, fcff.length);
    const totalUnleveredEv = apvResult.result.unleveredNpv + unleveredTvPv;
    const terminalTaxShieldPv =
      ((debtSchedule[debtSchedule.length - 1] ?? 0) * (apvTaxPct / 100)) /
      Math.pow(1 + apvKdPct / 100, fcff.length);
    const grossApvEv = totalUnleveredEv + apvResult.result.taxShieldPv + terminalTaxShieldPv;
    const distressTotalPv = grossApvEv * (distressCostPct / 100);
    const apvEvWithTv = grossApvEv - distressTotalPv;
    const dcfEv = dcfResult.ok && dcfResult.result ? dcfResult.result.enterpriseValue : 0;
    return {
      unleveredTvPv,
      terminalTaxShieldPv,
      distressTotalPv,
      apvEvWithTv,
      dcfEv,
      deltaCr: apvEvWithTv - dcfEv,
      deltaPct: dcfEv > 0 ? ((apvEvWithTv - dcfEv) / dcfEv) * 100 : 0,
    };
  }, [apvResult, unleveredKePct, terminalGrowthPct, fcff, debtSchedule, apvTaxPct, apvKdPct, distressCostPct, dcfResult]);

  // Multiples calculation
  const netMultipleAdjFactor = 1 + (adjGrowthPct + adjMarginPct + adjRiskPct) / 100;

  const multiplesSummary = useMemo(() => {
    const peVals = peers.map((p) => p.pe);
    const evVals = peers.map((p) => p.evEbitda);
    const pbVals = peers.map((p) => p.pb);
    const psVals = peers.map((p) => p.ps);

    const rows = [
      {
        label: 'P/E',
        metric: `${fmtCr(subjectPatCr, 1)} PAT`,
        low: percentile(peVals, 0.25),
        med: median(peVals),
        high: percentile(peVals, 0.75),
        meanVal: mean(peVals),
        eqLow: percentile(peVals, 0.25) * netMultipleAdjFactor * subjectPatCr,
        eqMed: median(peVals) * netMultipleAdjFactor * subjectPatCr,
        eqHigh: percentile(peVals, 0.75) * netMultipleAdjFactor * subjectPatCr,
      },
      {
        label: 'EV/EBITDA',
        metric: `${fmtCr(subjectEbitdaCr, 1)} EBITDA`,
        low: percentile(evVals, 0.25),
        med: median(evVals),
        high: percentile(evVals, 0.75),
        meanVal: mean(evVals),
        eqLow: percentile(evVals, 0.25) * netMultipleAdjFactor * subjectEbitdaCr - netDebtCr,
        eqMed: median(evVals) * netMultipleAdjFactor * subjectEbitdaCr - netDebtCr,
        eqHigh: percentile(evVals, 0.75) * netMultipleAdjFactor * subjectEbitdaCr - netDebtCr,
      },
      {
        label: 'P/B',
        metric: `${fmtCr(subjectBookEqCr, 1)} Equity`,
        low: percentile(pbVals, 0.25),
        med: median(pbVals),
        high: percentile(pbVals, 0.75),
        meanVal: mean(pbVals),
        eqLow: percentile(pbVals, 0.25) * netMultipleAdjFactor * subjectBookEqCr,
        eqMed: median(pbVals) * netMultipleAdjFactor * subjectBookEqCr,
        eqHigh: percentile(pbVals, 0.75) * netMultipleAdjFactor * subjectBookEqCr,
      },
      {
        label: 'P/S',
        metric: `${fmtCr(subjectRevenueCr, 1)} Rev`,
        low: percentile(psVals, 0.25),
        med: median(psVals),
        high: percentile(psVals, 0.75),
        meanVal: mean(psVals),
        eqLow: percentile(psVals, 0.25) * netMultipleAdjFactor * subjectRevenueCr,
        eqMed: median(psVals) * netMultipleAdjFactor * subjectRevenueCr,
        eqHigh: percentile(psVals, 0.75) * netMultipleAdjFactor * subjectRevenueCr,
      },
    ];

    const blendedLow = mean(rows.map((r) => r.eqLow));
    const blendedMed = mean(rows.map((r) => r.eqMed));
    const blendedHigh = mean(rows.map((r) => r.eqHigh));

    return { rows, blendedLow, blendedMed, blendedHigh };
  }, [peers, subjectPatCr, subjectEbitdaCr, subjectBookEqCr, subjectRevenueCr, netDebtCr, netMultipleAdjFactor]);

  // EVA / MVA calculation
  const evaResult = useMemo(
    () =>
      computeEvaMva({
        investedCapital: investedCapitalCr,
        nopat: nopatCr,
        waccPct: evaWaccPct,
        marketCapitalisation: mktCapCr,
        debtMarketValue: debtMvCr,
        priorEva: usePriorEva ? priorEvaCr : undefined,
      }),
    [investedCapitalCr, nopatCr, evaWaccPct, mktCapCr, debtMvCr, usePriorEva, priorEvaCr]
  );

  const roicPct = investedCapitalCr > 0 ? (nopatCr / investedCapitalCr) * 100 : 0;
  const economicSpreadPct = roicPct - evaWaccPct;
  const capitalChargeCr = investedCapitalCr * (evaWaccPct / 100);

  // Startup Valuation Calculations
  const vcMath = useMemo(() => {
    const targetMultiple = Math.pow(1 + targetIrrPct / 100, Math.max(1, yearsToExit));
    const rawPostMoney = exitValuationCr / targetMultiple;
    const dilutionAdjPostMoney = rawPostMoney * (1 - futureDilutionPct / 100);
    const cappedPostMoney = Math.min(dilutionAdjPostMoney, postMoneyCapCr);
    const isCapped = dilutionAdjPostMoney > postMoneyCapCr;
    const preMoney = Math.max(0, cappedPostMoney - roundAskCr);
    const ownershipReqPct =
      cappedPostMoney > 0 ? (roundAskCr / cappedPostMoney) * 100 : 0;
    return {
      targetMultiple,
      rawPostMoney,
      dilutionAdjPostMoney,
      cappedPostMoney,
      isCapped,
      preMoney,
      ownershipReqPct,
    };
  }, [exitValuationCr, targetIrrPct, yearsToExit, futureDilutionPct, postMoneyCapCr, roundAskCr]);

  const scorecardMultiplier = useMemo(() => {
    return scorecardFactors.reduce((acc, f) => acc + (f.weightPct / 100) * (f.scorePct / 100), 0);
  }, [scorecardFactors]);
  const scorecardTotalWeight = useMemo(
    () => scorecardFactors.reduce((acc, f) => acc + f.weightPct, 0),
    [scorecardFactors]
  );
  const scorecardPreMoneyCr = scorecardBaseCr * scorecardMultiplier;

  const berkusPreMoneyCr = useMemo(
    () =>
      berkusPillars.reduce(
        (acc, p) => acc + (berkusPerPillarCapCr * Math.max(0, Math.min(100, p.completionPct))) / 100,
        0
      ),
    [berkusPillars, berkusPerPillarCapCr]
  );

  const startupRange = useMemo(() => {
    const vals = [vcMath.preMoney, scorecardPreMoneyCr, berkusPreMoneyCr].filter((v) => v > 0);
    if (vals.length === 0) return { low: 0, mid: 0, high: 0 };
    return {
      low: Math.min(...vals),
      mid: mean(vals),
      high: Math.max(...vals),
    };
  }, [vcMath.preMoney, scorecardPreMoneyCr, berkusPreMoneyCr]);

  const validModelCount = [
    dcfResult.ok,
    apvResult.ok,
    multiplesSummary.blendedMed > 0,
    evaResult.ok,
    startupRange.mid > 0,
  ].filter(Boolean).length;
  const totalModelCount = 5;

  const terminalGrowthFlagged =
    dcfResult.ok && dcfResult.result ? dcfResult.result.terminalGrowthFlag : false;

  const liveMemoScore = useMemo(
    () =>
      scoreValuationMemo({
        mandate,
        methodChoice,
        valueLowCr,
        valueHighCr,
        justification,
        validModelCount,
        totalModelCount,
        terminalGrowthFlagged,
        baselineNotionalCr: notionalCr,
      }),
    [
      mandate,
      methodChoice,
      valueLowCr,
      valueHighCr,
      justification,
      validModelCount,
      totalModelCount,
      terminalGrowthFlagged,
      notionalCr,
    ]
  );

  const wordCount = justification.trim().length === 0 ? 0 : justification.trim().split(/\s+/).length;

  // ---------------------------------------------------------------------------
  // 6. Handlers
  // ---------------------------------------------------------------------------

  const handleApplyModelRange = (centerCr: number, spreadPct = 0.08) => {
    if (!Number.isFinite(centerCr) || centerCr <= 0) return;
    setValueLowCr(Math.round(centerCr * (1 - spreadPct)));
    setValueHighCr(Math.round(centerCr * (1 + spreadPct)));
  };

  const handleAddPeer = () => {
    const nextIdx = peers.length + 1;
    setPeers((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        name: `Peer ${nextIdx}`,
        pe: 20.0,
        evEbitda: 11.5,
        pb: 3.1,
        ps: 2.4,
      },
    ]);
  };

  const handleRemovePeer = (id: string) => {
    if (peers.length <= 2) return;
    setPeers((prev) => prev.filter((p) => p.id !== id));
  };

  const handleFileDeliverable = () => {
    if (filedMemo) return;
    if (valueLowCr <= 0 || valueHighCr < valueLowCr) {
      setNotice('Enter a valid recommended valuation range (Low > 0 and High ≥ Low).');
      return;
    }
    if (wordCount < 10) {
      setNotice('Provide a justification (10+ words) covering method appropriateness, assumption sources, and sensitivity.');
      return;
    }

    const memo: MandateMemo = {
      memoId: `MEMO-${mandate.mandateId}-C${currentCycle}`,
      mandateId: mandate.mandateId,
      cycle: currentCycle,
      type: mandate.requiredDeliverable,
      content: {
        methodChoice,
        recommendedRangeCr: { low: valueLowCr, high: valueHighCr },
        justification: justification.trim(),
        dcf: dcfResult.ok ? dcfResult.result : null,
        apv: apvResult.ok ? apvResult.result : null,
        multiples: {
          blendedLow: multiplesSummary.blendedLow,
          blendedMed: multiplesSummary.blendedMed,
          blendedHigh: multiplesSummary.blendedHigh,
          netAdjustmentPct: (netMultipleAdjFactor - 1) * 100,
        },
        eva: evaResult.ok ? evaResult.result : null,
        startup: {
          vcPreMoneyCr: vcMath.preMoney,
          scorecardPreMoneyCr,
          berkusPreMoneyCr,
          rangeCr: startupRange,
        },
        waccPct: activeWaccPct,
        terminalGrowthPct,
      },
      qualityScore: liveMemoScore.qualityScore,
      rubricBreakdown: liveMemoScore.rubricBreakdown,
      clientSatisfactionImpact: liveMemoScore.clientSatisfactionImpact,
    };

    setFiledMemo(memo);
    setNotice(`Deliverable ${memo.memoId} filed with score ${memo.qualityScore}/100.`);
    onFileDeliverable?.(memo);
  };

  const tabs: Array<{ id: ValuationTab; label: string; icon: typeof Calculator; badge?: string }> = [
    { id: 'dcf', label: 'DCF Model', icon: Calculator, badge: terminalGrowthFlagged ? 'g > GDP!' : '5Y FCFF' },
    { id: 'apv', label: 'APV vs DCF', icon: Scale, badge: 'Tax Shield' },
    { id: 'multiples', label: 'Multiples', icon: Building2, badge: `${peers.length} peers` },
    { id: 'eva', label: 'EVA / MVA', icon: TrendingUp, badge: 'Spread' },
    { id: 'startup', label: 'Startup VC', icon: Rocket, badge: '3 models' },
    {
      id: 'recommend',
      label: 'Memo & Filing',
      icon: ClipboardCheck,
      badge: filedMemo ? `${filedMemo.qualityScore}/100` : 'Deliverable',
    },
  ];

  // ---------------------------------------------------------------------------
  // 7. Render
  // ---------------------------------------------------------------------------

  const mos = dcfResult.ok && dcfResult.result ? dcfResult.result.marginOfSafety * 100 : null;
  const mosBadge =
    mos === null
      ? { label: 'N/A', cls: 'bg-slate-200 text-slate-700' }
      : mos >= 15
        ? { label: `UNDERVALUED (+${mos.toFixed(1)}% MoS)`, cls: 'bg-emerald-600 text-white' }
        : mos >= -10
          ? { label: `FAIRLY VALUED (${mos >= 0 ? '+' : ''}${mos.toFixed(1)}% MoS)`, cls: 'bg-amber-500 text-white' }
          : { label: `OVERVALUED (${mos.toFixed(1)}% MoS)`, cls: 'bg-rose-600 text-white' };

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-sm">
      {/* Header */}
      <div className="rounded-t-xl border-b border-slate-800 bg-slate-900 px-5 py-4 text-slate-100">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-300">
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-300 ring-1 ring-emerald-400/30">
                Ch {mandate.chapterTag} · {AFM_CHAPTER_LABELS[mandate.chapterTag]}
              </span>
              <span className="font-mono text-slate-400">{mandate.mandateId}</span>
              <span className="rounded bg-slate-700 px-2 py-0.5 font-mono text-[10px] text-slate-200">
                {variant.replace(/_/g, ' ')}
              </span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {mandate.client.name} — Valuation Advisory Studio
            </h2>
            <p className="text-xs text-slate-300">
              Sector: <span className="text-white">{sector}</span> · Target Scale:{' '}
              <span className="font-mono text-white">{fmtCr(notionalCr, 0)}</span> · Client Risk:{' '}
              <span className="font-semibold text-amber-300">{mandate.client.riskProfile}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-right">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Active Models</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-emerald-400">
                {validModelCount}/{totalModelCount} OK
              </div>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-right">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Status</div>
              <div className="mt-0.5 text-sm font-semibold text-white">
                {filedMemo ? 'Memo Filed' : 'Working'}
              </div>
            </div>
          </div>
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
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? tab.badge === 'g > GDP!'
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-900 text-slate-100'
                        : tab.badge === 'g > GDP!'
                          ? 'bg-rose-500/30 text-rose-200'
                          : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notice Banner */}
      {notice && (
        <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs text-amber-900">
          <div className="flex items-center gap-2 font-medium">
            {filedMemo ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            )}
            <span>{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-amber-700 underline hover:text-amber-950"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="p-5">
        {/* ================================================================= */}
        {/* TAB 1: DCF MODEL                                                  */}
        {/* ================================================================= */}
        {activeTab === 'dcf' && (
          <div className="space-y-5">
            {terminalGrowthFlagged && (
              <div className="flex items-start gap-2.5 rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>
                  <strong>Terminal Growth Warning:</strong> Perpetual growth rate{' '}
                  <span className="font-mono font-semibold">{terminalGrowthPct.toFixed(2)}%</span>{' '}
                  exceeds long-run nominal GDP ({longRunGdpPct.toFixed(2)}%). A mature firm cannot
                  outgrow the economy indefinitely — this will trigger a rubric penalty unless corrected.
                </span>
              </div>
            )}

            {/* Intrinsic Value Hero Strip */}
            {dcfResult.ok && dcfResult.result ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="text-[11px] uppercase text-slate-500">Enterprise Value</div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                    {fmtCr(dcfResult.result.enterpriseValue, 1)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    TV share: {dcfResult.result.terminalValuePct.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="text-[11px] uppercase text-slate-500">Equity Value</div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                    {fmtCr(dcfResult.result.equityValue, 1)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Net Debt: {fmtCr(netDebtCr, 0)}
                  </div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5">
                  <div className="text-[11px] uppercase text-emerald-700">Intrinsic / Share</div>
                  <div className="mt-1 font-mono text-xl font-bold text-emerald-900">
                    ₹{fmt(dcfResult.result.intrinsicPerShare, 2)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-emerald-700">
                    {sharesCr} Cr shares
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="text-[11px] uppercase text-slate-500">Current Price (CMP)</div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-800">
                    ₹{fmt(currentPrice, 2)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    WACC {activeWaccPct.toFixed(2)}% · g {terminalGrowthPct.toFixed(2)}%
                  </div>
                </div>
                <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="text-[11px] uppercase text-slate-500">Margin of Safety</div>
                  <div className="mt-1">
                    <span className={`inline-block rounded px-2 py-1 text-[11px] font-bold ${mosBadge.cls}`}>
                      {mosBadge.label}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                {dcfResult.error}
              </div>
            )}

            <div className="grid gap-4 lg:grid-cols-12">
              {/* 5-Year FCFF Table */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  5-Year FCFF Projection Table (Editable)
                </h3>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="px-3 py-2">Year</th>
                        <th className="px-3 py-2 text-right">FCFF (₹ Cr)</th>
                        <th className="px-3 py-2 text-right">Discount Factor</th>
                        <th className="px-3 py-2 text-right">PV (₹ Cr)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {dcfYearlyRows.map((row, idx) => (
                        <tr key={row.year}>
                          <td className="px-3 py-2 font-semibold text-slate-800">{row.year}</td>
                          <td className="px-3 py-2 text-right">
                            <input
                              type="number"
                              step="5"
                              value={fcff[idx]}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                setFcff((prev) => prev.map((x, i) => (i === idx ? val : x)));
                              }}
                              className="w-24 rounded border border-slate-300 px-2 py-1 text-right font-mono tabular-nums"
                            />
                          </td>
                          <td className="px-3 py-2 text-right font-mono tabular-nums text-slate-600">
                            {row.df.toFixed(4)}
                          </td>
                          <td className="px-3 py-2 text-right font-mono font-semibold tabular-nums text-slate-900">
                            {fmt(row.pv, 2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Net Debt (₹ Cr)</span>
                    <input
                      type="number"
                      step="10"
                      value={netDebtCr}
                      onChange={(e) => setNetDebtCr(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Shares (Cr)</span>
                    <input
                      type="number"
                      min="0.1"
                      step="0.5"
                      value={sharesCr}
                      onChange={(e) => setSharesCr(Math.max(0.1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Current Price (₹)</span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={currentPrice}
                      onChange={(e) => setCurrentPrice(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>
              </div>

              {/* CAPM & WACC Breakdown */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    WACC & CAPM Breakdown
                  </h3>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={useCapmWacc}
                      onChange={(e) => setUseCapmWacc(e.target.checked)}
                      className="rounded border-slate-300 accent-slate-900"
                    />
                    <span>Use CAPM WACC ({capmWaccPct.toFixed(2)}%)</span>
                  </label>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                  <label className="block">
                    <span className="text-slate-500">Risk-Free Rf (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={rfPct}
                      onChange={(e) => setRfPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Equity Risk Prem (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={erpPct}
                      onChange={(e) => setErpPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Beta (β)</span>
                    <input
                      type="number"
                      step="0.05"
                      value={beta}
                      onChange={(e) => setBeta(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Pre-tax Kd (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={preTaxKdPct}
                      onChange={(e) => setPreTaxKdPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Tax Rate (%)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={taxRatePct}
                      onChange={(e) => setTaxRatePct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Debt Weight (%)</span>
                    <input
                      type="number"
                      min="0"
                      max="90"
                      step="1"
                      value={debtWeightPct}
                      onChange={(e) => setDebtWeightPct(Math.max(0, Math.min(90, Number(e.target.value))))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>

                <div className="mt-3 rounded-md bg-slate-50 p-2.5 font-mono text-[11px] text-slate-700 border border-slate-200">
                  Ke = {rfPct.toFixed(2)}% + {beta.toFixed(2)}×{erpPct.toFixed(2)}% ={' '}
                  <strong>{capmKePct.toFixed(2)}%</strong> | After-tax Kd ={' '}
                  <strong>{afterTaxKdPct.toFixed(2)}%</strong> | CAPM WACC ={' '}
                  <strong>{capmWaccPct.toFixed(2)}%</strong>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Active WACC (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      disabled={useCapmWacc}
                      value={useCapmWacc ? Number(capmWaccPct.toFixed(2)) : manualWaccPct}
                      onChange={(e) => setManualWaccPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums disabled:bg-slate-100"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Terminal g (%)</span>
                    <input
                      type="number"
                      step="0.25"
                      value={terminalGrowthPct}
                      onChange={(e) => setTerminalGrowthPct(Number(e.target.value))}
                      className={`mt-1 w-full rounded-md border px-2.5 py-1.5 font-mono tabular-nums ${
                        terminalGrowthFlagged ? 'border-rose-400 bg-rose-50 text-rose-900' : 'border-slate-300'
                      }`}
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Long-run GDP (%)</span>
                    <input
                      type="number"
                      step="0.25"
                      value={longRunGdpPct}
                      onChange={(e) => setLongRunGdpPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* 5×5 Sensitivity Table: WACC × Terminal Growth */}
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Sensitivity Matrix — Intrinsic Value / Share (₹) : WACC × Terminal Growth (g)
                </h3>
                <span className="text-[11px] text-slate-500">
                  Green &gt; CMP (₹{fmt(currentPrice, 0)}) · Rose &lt; CMP · Ring = Base Case
                </span>
              </div>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-center font-mono text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-[11px] text-slate-600">
                      <th className="px-3 py-2 text-left">WACC \ g</th>
                      {sensitivityMatrix.gSteps.map((gVal) => (
                        <th key={gVal} className="px-3 py-2">
                          g = {gVal.toFixed(2)}%
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sensitivityMatrix.rows.map((row, rIdx) => (
                      <tr key={row.wacc}>
                        <td className="bg-slate-50 px-3 py-2 text-left font-semibold text-slate-700">
                          {row.wacc.toFixed(2)}%
                        </td>
                        {row.cells.map((cell, cIdx) => {
                          const isBase = rIdx === 2 && cIdx === 2;
                          const colorCls =
                            cell.price === null
                              ? 'bg-slate-100 text-slate-400'
                              : cell.price >= currentPrice
                                ? 'bg-emerald-50 text-emerald-900'
                                : 'bg-rose-50 text-rose-900';
                          return (
                            <td
                              key={`${row.wacc}-${cell.g}`}
                              className={`px-3 py-2 tabular-nums ${colorCls} ${
                                isBase ? 'font-bold ring-2 ring-inset ring-slate-900' : ''
                              }`}
                            >
                              {cell.price === null ? 'N/A' : `₹${fmt(cell.price, 1)}`}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {dcfResult.ok && (
                <ul className="mt-3 space-y-0.5 border-t border-slate-100 pt-2.5 font-mono text-[11px] text-slate-600">
                  {dcfResult.workingNotes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: APV VS DCF                                                 */}
        {/* ================================================================= */}
        {activeTab === 'apv' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  APV Inputs & Explicit Debt Schedule
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <label className="block">
                    <span className="text-slate-500">KeU Unlevered (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={unleveredKePct}
                      onChange={(e) => setUnleveredKePct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Cost of Debt (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={apvKdPct}
                      onChange={(e) => setApvKdPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Tax Rate (%)</span>
                    <input
                      type="number"
                      step="0.5"
                      value={apvTaxPct}
                      onChange={(e) => setApvTaxPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Distress Cost (%)</span>
                    <input
                      type="number"
                      min="0"
                      max="40"
                      step="0.5"
                      value={distressCostPct}
                      onChange={(e) => setDistressCostPct(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="px-3 py-2">Year</th>
                        <th className="px-3 py-2 text-right">Unlevered FCFF (₹ Cr)</th>
                        <th className="px-3 py-2 text-right">Debt Balance (₹ Cr)</th>
                        <th className="px-3 py-2 text-right">Annual Tax Shield</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {fcff.map((cf, idx) => {
                        const debt = debtSchedule[idx] ?? 0;
                        const shield = debt * (apvKdPct / 100) * (apvTaxPct / 100);
                        return (
                          <tr key={idx}>
                            <td className="px-3 py-2 font-semibold text-slate-800">Y{idx + 1}</td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums text-slate-700">
                              {fmt(cf, 1)}
                            </td>
                            <td className="px-3 py-2 text-right">
                              <input
                                type="number"
                                min="0"
                                step="10"
                                value={debt}
                                onChange={(e) => {
                                  const val = Math.max(0, Number(e.target.value));
                                  setDebtSchedule((prev) =>
                                    prev.map((x, i) => (i === idx ? val : x))
                                  );
                                }}
                                className="w-24 rounded border border-slate-300 px-2 py-1 text-right font-mono tabular-nums"
                              />
                            </td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums text-emerald-700">
                              {fmtCr(shield, 2)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  APV Decomposition & APV vs DCF Comparison
                </h3>
                {apvResult.ok && apvResult.result && apvWithTvComparison ? (
                  <>
                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                      <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                        <div className="text-slate-500">Unlevered NPV (5Y Explicit)</div>
                        <div className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                          {fmtCr(apvResult.result.unleveredNpv, 1)}
                        </div>
                      </div>
                      <div className="rounded-lg bg-emerald-50 p-3 border border-emerald-200">
                        <div className="text-emerald-700">PV(Tax Shield) — Explicit</div>
                        <div className="mt-0.5 font-mono text-lg font-bold text-emerald-900">
                          +{fmtCr(apvResult.result.taxShieldPv, 1)}
                        </div>
                      </div>
                      <div className="rounded-lg bg-rose-50 p-3 border border-rose-200">
                        <div className="text-rose-700">PV(Distress Cost)</div>
                        <div className="mt-0.5 font-mono text-lg font-bold text-rose-900">
                          −{fmtCr(apvResult.result.distressCostPv, 1)}
                        </div>
                      </div>
                      <div className="rounded-lg bg-slate-900 p-3 text-white">
                        <div className="text-slate-300">Explicit-Period APV</div>
                        <div className="mt-0.5 font-mono text-lg font-bold">
                          {fmtCr(apvResult.result.apv, 1)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 h-48 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={[
                            { name: 'APV EV (w/ TV)', value: Number(apvWithTvComparison.apvEvWithTv.toFixed(1)) },
                            { name: 'DCF EV (WACC)', value: Number(apvWithTvComparison.dcfEv.toFixed(1)) },
                            { name: 'Unlevered EV', value: Number((apvResult.result.unleveredNpv + apvWithTvComparison.unleveredTvPv).toFixed(1)) },
                          ]}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                          <YAxis tick={{ fontSize: 11 }} />
                          <Tooltip formatter={(val: unknown) => (typeof val === 'number' ? fmtCr(val, 1) : String(val))} />
                          <Bar dataKey="value" fill="#0f172a" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="mt-3 rounded-md border border-sky-200 bg-sky-50 p-3 text-xs text-sky-900">
                      <strong>Leverage Effect Delta (APV − DCF):</strong>{' '}
                      <span className="font-mono font-bold">
                        {apvWithTvComparison.deltaCr >= 0 ? '+' : ''}
                        {fmtCr(apvWithTvComparison.deltaCr, 1)} ({apvWithTvComparison.deltaPct >= 0 ? '+' : ''}
                        {apvWithTvComparison.deltaPct.toFixed(1)}%)
                      </span>
                      . APV separates operating cash flows from dynamic debt paydown; when leverage
                      is changing rapidly (e.g., LBO), APV captures tax shields more accurately than
                      constant-weight WACC DCF.
                    </div>

                    <ul className="mt-3 space-y-0.5 font-mono text-[11px] text-slate-600">
                      {apvResult.workingNotes.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-3 text-xs text-rose-700">{apvResult.error}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: MULTIPLES (PEER COMPARISON)                                */}
        {/* ================================================================= */}
        {activeTab === 'multiples' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-12">
              {/* Peer Table */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Comparable Peer Trading Multiples
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddPeer}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <Plus className="h-3 w-3" /> Add Peer
                  </button>
                </div>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="px-2.5 py-2">Peer Name</th>
                        <th className="px-2.5 py-2 text-right">P/E</th>
                        <th className="px-2.5 py-2 text-right">EV/EBITDA</th>
                        <th className="px-2.5 py-2 text-right">P/B</th>
                        <th className="px-2.5 py-2 text-right">P/S</th>
                        <th className="px-2 py-2" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {peers.map((peer) => (
                        <tr key={peer.id}>
                          <td className="px-2.5 py-1.5">
                            <input
                              type="text"
                              value={peer.name}
                              onChange={(e) =>
                                setPeers((prev) =>
                                  prev.map((p) =>
                                    p.id === peer.id ? { ...p, name: e.target.value } : p
                                  )
                                )
                              }
                              className="w-28 rounded border border-slate-300 px-2 py-1 text-xs font-medium"
                            />
                          </td>
                          {(['pe', 'evEbitda', 'pb', 'ps'] as const).map((field) => (
                            <td key={field} className="px-2.5 py-1.5 text-right">
                              <input
                                type="number"
                                step="0.1"
                                min="0.1"
                                value={peer[field]}
                                onChange={(e) => {
                                  const v = Math.max(0.1, Number(e.target.value));
                                  setPeers((prev) =>
                                    prev.map((p) =>
                                      p.id === peer.id ? { ...p, [field]: v } : p
                                    )
                                  );
                                }}
                                className="w-16 rounded border border-slate-300 px-1.5 py-1 text-right font-mono tabular-nums"
                              />
                            </td>
                          ))}
                          <td className="px-2 py-1.5 text-right">
                            <button
                              type="button"
                              disabled={peers.length <= 2}
                              onClick={() => handleRemovePeer(peer.id)}
                              className="text-slate-400 hover:text-rose-600 disabled:opacity-30"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Subject Financials & Adjustments */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Target Metrics & Adjustments
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Revenue (₹ Cr)</span>
                    <input
                      type="number"
                      value={subjectRevenueCr}
                      onChange={(e) => setSubjectRevenueCr(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">EBITDA (₹ Cr)</span>
                    <input
                      type="number"
                      value={subjectEbitdaCr}
                      onChange={(e) => setSubjectEbitdaCr(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">PAT / Net Inc (₹ Cr)</span>
                    <input
                      type="number"
                      value={subjectPatCr}
                      onChange={(e) => setSubjectPatCr(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Book Equity (₹ Cr)</span>
                    <input
                      type="number"
                      value={subjectBookEqCr}
                      onChange={(e) => setSubjectBookEqCr(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                </div>

                <div className="mt-4 space-y-2.5 text-xs">
                  <label className="block">
                    <span className="flex justify-between text-slate-600">
                      <span>Growth Premium / Discount</span>
                      <span className="font-mono font-semibold">{adjGrowthPct >= 0 ? `+${adjGrowthPct}` : adjGrowthPct}%</span>
                    </span>
                    <input
                      type="range"
                      min="-30"
                      max="30"
                      value={adjGrowthPct}
                      onChange={(e) => setAdjGrowthPct(Number(e.target.value))}
                      className="w-full accent-slate-900"
                    />
                  </label>
                  <label className="block">
                    <span className="flex justify-between text-slate-600">
                      <span>Margin Profile Adjustment</span>
                      <span className="font-mono font-semibold">{adjMarginPct >= 0 ? `+${adjMarginPct}` : adjMarginPct}%</span>
                    </span>
                    <input
                      type="range"
                      min="-25"
                      max="25"
                      value={adjMarginPct}
                      onChange={(e) => setAdjMarginPct(Number(e.target.value))}
                      className="w-full accent-slate-900"
                    />
                  </label>
                  <label className="block">
                    <span className="flex justify-between text-slate-600">
                      <span>Risk / Liquidity / ESG Adjustment</span>
                      <span className="font-mono font-semibold">{adjRiskPct >= 0 ? `+${adjRiskPct}` : adjRiskPct}%</span>
                    </span>
                    <input
                      type="range"
                      min="-30"
                      max="15"
                      value={adjRiskPct}
                      onChange={(e) => setAdjRiskPct(Number(e.target.value))}
                      className="w-full accent-slate-900"
                    />
                  </label>
                </div>
                <div className="mt-3 rounded bg-slate-50 p-2.5 text-xs font-mono text-slate-700 border border-slate-200">
                  Net Multiple Factor: <strong>{netMultipleAdjFactor.toFixed(2)}×</strong>
                </div>
              </div>
            </div>

            {/* Implied Valuation Range Summary */}
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Implied Equity Valuation Range (Adjusted)
                </h3>
                <span className="rounded bg-emerald-100 px-2.5 py-1 font-mono text-xs font-bold text-emerald-900">
                  Blended: {fmtCr(multiplesSummary.blendedLow, 0)} – {fmtCr(multiplesSummary.blendedHigh, 0)} (Mid {fmtCr(multiplesSummary.blendedMed, 0)})
                </span>
              </div>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                    <tr>
                      <th className="px-3 py-2">Multiple</th>
                      <th className="px-3 py-2">Target Base</th>
                      <th className="px-3 py-2 text-right">Peer P25 / Med / P75</th>
                      <th className="px-3 py-2 text-right">Implied Low</th>
                      <th className="px-3 py-2 text-right">Implied Mid</th>
                      <th className="px-3 py-2 text-right">Implied High</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {multiplesSummary.rows.map((r) => (
                      <tr key={r.label}>
                        <td className="px-3 py-2 font-semibold text-slate-900">{r.label}</td>
                        <td className="px-3 py-2 text-slate-600">{r.metric}</td>
                        <td className="px-3 py-2 text-right font-mono text-slate-600">
                          {r.low.toFixed(1)}× / {r.med.toFixed(1)}× / {r.high.toFixed(1)}×
                        </td>
                        <td className="px-3 py-2 text-right font-mono text-slate-700">
                          {fmtCr(r.eqLow, 0)}
                        </td>
                        <td className="px-3 py-2 text-right font-mono font-bold text-slate-900">
                          {fmtCr(r.eqMed, 0)}
                        </td>
                        <td className="px-3 py-2 text-right font-mono text-slate-700">
                          {fmtCr(r.eqHigh, 0)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: EVA / MVA                                                  */}
        {/* ================================================================= */}
        {activeTab === 'eva' && (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  EVA / MVA Inputs
                </h3>
                <button
                  type="button"
                  onClick={() => setEvaWaccPct(Number(activeWaccPct.toFixed(2)))}
                  className="rounded border border-slate-300 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                >
                  Sync DCF WACC ({activeWaccPct.toFixed(2)}%)
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-slate-500">Invested Capital (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    step="10"
                    value={investedCapitalCr}
                    onChange={(e) => setInvestedCapitalCr(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">NOPAT (₹ Cr)</span>
                  <input
                    type="number"
                    step="5"
                    value={nopatCr}
                    onChange={(e) => setNopatCr(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">WACC (%)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={evaWaccPct}
                    onChange={(e) => setEvaWaccPct(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Market Cap (₹ Cr)</span>
                  <input
                    type="number"
                    step="10"
                    value={mktCapCr}
                    onChange={(e) => setMktCapCr(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Debt Market Val (₹ Cr)</span>
                  <input
                    type="number"
                    step="10"
                    value={debtMvCr}
                    onChange={(e) => setDebtMvCr(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="flex items-center justify-between text-slate-500">
                    <span>Prior EVA (₹ Cr)</span>
                    <input
                      type="checkbox"
                      checked={usePriorEva}
                      onChange={(e) => setUsePriorEva(e.target.checked)}
                      className="accent-slate-900"
                    />
                  </span>
                  <input
                    type="number"
                    step="1"
                    disabled={!usePriorEva}
                    value={priorEvaCr}
                    onChange={(e) => setPriorEvaCr(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono disabled:bg-slate-100"
                  />
                </label>
              </div>
              {evaResult.ok && (
                <ul className="mt-4 space-y-1 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-600">
                  {evaResult.workingNotes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Economic Value Creation Summary
              </h3>
              {evaResult.ok && evaResult.result ? (
                <>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
                    <div className={`rounded-lg border p-3 ${evaResult.result.eva >= 0 ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'}`}>
                      <div className="text-slate-600">EVA</div>
                      <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                        {fmtCr(evaResult.result.eva, 2)}
                      </div>
                    </div>
                    <div className={`rounded-lg border p-3 ${evaResult.result.mva >= 0 ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'}`}>
                      <div className="text-slate-600">MVA</div>
                      <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                        {fmtCr(evaResult.result.mva, 1)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <div className="text-slate-600">ROIC − WACC</div>
                      <div className={`mt-1 font-mono text-lg font-bold ${economicSpreadPct >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {economicSpreadPct >= 0 ? '+' : ''}
                        {fmtPct(economicSpreadPct, 2)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <div className="text-slate-600">EVA Momentum</div>
                      <div className={`mt-1 font-mono text-lg font-bold ${evaResult.result.evaMomentum >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {usePriorEva
                          ? fmtCr(evaResult.result.evaMomentum, 2)
                          : fmtPct(evaResult.result.evaMomentum, 2)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          { metric: 'NOPAT', amount: Number(nopatCr.toFixed(1)) },
                          { metric: 'Capital Charge', amount: Number(capitalChargeCr.toFixed(1)) },
                          { metric: 'EVA', amount: Number(evaResult.result.eva.toFixed(1)) },
                        ]}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="metric" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <ReferenceLine y={0} stroke="#64748b" />
                        <Tooltip formatter={(val: unknown) => (typeof val === 'number' ? fmtCr(val, 2) : String(val))} />
                        <Bar dataKey="amount" fill="#0f172a" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </>
              ) : (
                <p className="mt-3 text-xs text-rose-700">{evaResult.error}</p>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 5: STARTUP VALUATION (VC, SCORECARD, BERKUS)                  */}
        {/* ================================================================= */}
        {activeTab === 'startup' && (
          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-3">
              {/* VC Method */}
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  1. VC Method (Post-Money Cap)
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Exit Value (₹ Cr)</span>
                    <input
                      type="number"
                      min="1"
                      value={exitValuationCr}
                      onChange={(e) => setExitValuationCr(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Years to Exit</span>
                    <input
                      type="number"
                      min="1"
                      max="12"
                      value={yearsToExit}
                      onChange={(e) => setYearsToExit(Math.max(1, Math.min(12, Number(e.target.value))))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Target IRR (%)</span>
                    <input
                      type="number"
                      min="5"
                      max="100"
                      value={targetIrrPct}
                      onChange={(e) => setTargetIrrPct(Math.max(5, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Round Ask (₹ Cr)</span>
                    <input
                      type="number"
                      min="1"
                      value={roundAskCr}
                      onChange={(e) => setRoundAskCr(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Future Dilution (%)</span>
                    <input
                      type="number"
                      min="0"
                      max="70"
                      value={futureDilutionPct}
                      onChange={(e) => setFutureDilutionPct(Math.max(0, Math.min(70, Number(e.target.value))))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Post-Money Cap (Cr)</span>
                    <input
                      type="number"
                      min="1"
                      value={postMoneyCapCr}
                      onChange={(e) => setPostMoneyCapCr(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                    />
                  </label>
                </div>
                <div className="mt-3 space-y-1 rounded-md bg-slate-50 p-3 text-xs border border-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Target Multiple:</span>
                    <span className="font-mono font-semibold">{vcMath.targetMultiple.toFixed(2)}×</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Effective Post-Money:</span>
                    <span className="font-mono font-semibold">
                      {fmtCr(vcMath.cappedPostMoney, 1)}
                      {vcMath.isCapped ? ' (Capped)' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Ownership Required:</span>
                    <span className="font-mono font-semibold">{vcMath.ownershipReqPct.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-1 font-bold text-emerald-800">
                    <span>Pre-Money Value:</span>
                    <span className="font-mono">{fmtCr(vcMath.preMoney, 1)}</span>
                  </div>
                </div>
              </div>

              {/* Scorecard Method */}
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    2. Scorecard Method
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500">
                    Σw = {scorecardTotalWeight}%
                  </span>
                </div>
                <label className="mt-2 block text-xs">
                  <span className="text-slate-500">Regional Baseline Pre-Money (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    value={scorecardBaseCr}
                    onChange={(e) => setScorecardBaseCr(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                  />
                </label>
                <div className="mt-3 space-y-2 text-[11px]">
                  {scorecardFactors.map((f, idx) => (
                    <div key={f.key} className="space-y-0.5">
                      <div className="flex justify-between">
                        <span className="text-slate-700">
                          {f.label} ({f.weightPct}%)
                        </span>
                        <span className="font-mono font-semibold">{f.scorePct}%</span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="150"
                        step="5"
                        value={f.scorePct}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setScorecardFactors((prev) =>
                            prev.map((row, i) => (i === idx ? { ...row, scorePct: v } : row))
                          );
                        }}
                        className="w-full accent-slate-900"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between rounded-md bg-slate-50 p-2.5 text-xs font-bold text-slate-900 border border-slate-200">
                  <span>Scorecard ({scorecardMultiplier.toFixed(2)}×):</span>
                  <span className="font-mono text-emerald-800">{fmtCr(scorecardPreMoneyCr, 1)}</span>
                </div>
              </div>

              {/* Berkus Method */}
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  3. Berkus Method (5 Pillars)
                </h3>
                <label className="mt-2 block text-xs">
                  <span className="text-slate-500">Max Value per Pillar (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    value={berkusPerPillarCapCr}
                    onChange={(e) => setBerkusPerPillarCapCr(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono"
                  />
                </label>
                <div className="mt-3 space-y-2.5 text-[11px]">
                  {berkusPillars.map((p, idx) => (
                    <div key={p.key} className="space-y-0.5">
                      <div className="flex justify-between">
                        <span className="text-slate-700">{p.label}</span>
                        <span className="font-mono font-semibold">
                          {p.completionPct}% ({fmtCr((berkusPerPillarCapCr * p.completionPct) / 100, 1)})
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={p.completionPct}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setBerkusPillars((prev) =>
                            prev.map((row, i) => (i === idx ? { ...row, completionPct: v } : row))
                          );
                        }}
                        className="w-full accent-slate-900"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between rounded-md bg-slate-50 p-2.5 text-xs font-bold text-slate-900 border border-slate-200">
                  <span>Berkus Pre-Money:</span>
                  <span className="font-mono text-emerald-800">{fmtCr(berkusPreMoneyCr, 1)}</span>
                </div>
              </div>
            </div>

            {/* Synthesized Startup Pre-Money Range */}
            <div className="rounded-lg border border-emerald-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Recommended Pre-Money Valuation Range
                </h3>
                <span className="rounded bg-emerald-600 px-3 py-1 font-mono text-xs font-bold text-white">
                  {fmtCr(startupRange.low, 0)} – {fmtCr(startupRange.high, 0)} (Avg {fmtCr(startupRange.mid, 0)})
                </span>
              </div>
              <div className="mt-3 h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { method: 'VC Method', preMoney: Number(vcMath.preMoney.toFixed(1)) },
                      { method: 'Scorecard', preMoney: Number(scorecardPreMoneyCr.toFixed(1)) },
                      { method: 'Berkus', preMoney: Number(berkusPreMoneyCr.toFixed(1)) },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="method" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(val: unknown) => (typeof val === 'number' ? fmtCr(val, 1) : String(val))} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="preMoney" name="Implied Pre-Money (₹ Cr)" fill="#059669" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 6: RECOMMENDATION & MANDATEMEMO FILING                        */}
        {/* ================================================================= */}
        {activeTab === 'recommend' && (
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Valuation Recommendation & Deliverable Filing
                  </h3>
                  <p className="text-xs text-slate-500">
                    Deliverable: {mandate.requiredDeliverable.replace(/_/g, ' ')} · Cycle {currentCycle}
                  </p>
                </div>
                <Layers className="h-5 w-5 text-slate-400" />
              </div>

              <label className="block text-xs">
                <span className="font-semibold text-slate-700">Primary Valuation Method</span>
                <select
                  value={methodChoice}
                  disabled={Boolean(filedMemo)}
                  onChange={(e) => setMethodChoice(e.target.value as ValuationMethodChoice)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium disabled:bg-slate-100"
                >
                  <option value="DCF">DCF (FCFF Two-Stage / Stable Capital Structure)</option>
                  <option value="APV">APV (Adjusted Present Value for Changing Leverage)</option>
                  <option value="MULTIPLES">Multiples (Peer Trading Comps)</option>
                  <option value="EVA_MVA">EVA / MVA (Economic Profit)</option>
                  <option value="VC_METHOD">VC Method / Scorecard / Berkus (Startup)</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="font-semibold text-slate-700">Recommended Value Low (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    disabled={Boolean(filedMemo)}
                    value={valueLowCr}
                    onChange={(e) => setValueLowCr(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono tabular-nums disabled:bg-slate-100"
                  />
                </label>
                <label className="block">
                  <span className="font-semibold text-slate-700">Recommended Value High (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    disabled={Boolean(filedMemo)}
                    value={valueHighCr}
                    onChange={(e) => setValueHighCr(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono tabular-nums disabled:bg-slate-100"
                  />
                </label>
              </div>

              {!filedMemo && (
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="self-center text-slate-500">Quick-fill from model:</span>
                  {dcfResult.ok && dcfResult.result && (
                    <button
                      type="button"
                      onClick={() => handleApplyModelRange(dcfResult.result!.equityValue)}
                      className="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-medium text-slate-700 hover:bg-slate-100"
                    >
                      DCF Eq ({fmtCr(dcfResult.result.equityValue, 0)})
                    </button>
                  )}
                  {apvWithTvComparison && (
                    <button
                      type="button"
                      onClick={() =>
                        handleApplyModelRange(apvWithTvComparison.apvEvWithTv - netDebtCr)
                      }
                      className="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-medium text-slate-700 hover:bg-slate-100"
                    >
                      APV Eq ({fmtCr(apvWithTvComparison.apvEvWithTv - netDebtCr, 0)})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setValueLowCr(Math.round(multiplesSummary.blendedLow));
                      setValueHighCr(Math.round(multiplesSummary.blendedHigh));
                    }}
                    className="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Multiples Range
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setValueLowCr(Math.round(startupRange.low));
                      setValueHighCr(Math.round(startupRange.high));
                    }}
                    className="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-medium text-slate-700 hover:bg-slate-100"
                  >
                    Startup Range
                  </button>
                </div>
              )}

              <label className="block text-xs">
                <span className="flex items-center justify-between font-semibold text-slate-700">
                  <span>Advisory Justification Memo</span>
                  <span className="font-mono font-normal text-slate-500">{wordCount} words</span>
                </span>
                <textarea
                  rows={6}
                  disabled={Boolean(filedMemo)}
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  placeholder="Must reference: (1) why this valuation method is appropriate for the target's cash-flow and capital structure, (2) assumption sources (e.g., G-Sec Rf, ERP, beta, audited data room), and (3) sensitivity analysis / downside range..."
                  className="mt-1.5 w-full rounded-md border border-slate-300 p-3 text-xs leading-relaxed focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                />
              </label>

              <button
                type="button"
                disabled={Boolean(filedMemo)}
                onClick={handleFileDeliverable}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:bg-emerald-600"
              >
                <FileCheck2 className="h-4 w-4" />
                {filedMemo ? 'Deliverable Filed (MandateMemo)' : 'File Deliverable (MandateMemo)'}
              </button>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {!filedMemo ? (
                <div className="rounded-lg border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <BookOpenCheck className="h-4 w-4 text-slate-700" />
                    <span>Pre-Filing Readiness Checklist</span>
                  </div>
                  <ul className="mt-3 space-y-2.5 text-xs">
                    {[
                      {
                        ok: liveMemoScore.checks.methodAppropriatenessCited,
                        label: 'Explains method appropriateness for capital structure / stage',
                      },
                      {
                        ok: liveMemoScore.checks.assumptionSourcesCited,
                        label: 'Cites assumption sources (G-Sec, CAPM, data room, peers)',
                      },
                      {
                        ok: liveMemoScore.checks.sensitivityCited,
                        label: 'Addresses sensitivity matrix, scenarios, or downside range',
                      },
                      {
                        ok: liveMemoScore.checks.rangeValid,
                        label: `Valid value range (${fmtCr(valueLowCr, 0)} – ${fmtCr(valueHighCr, 0)})`,
                      },
                      {
                        ok: !terminalGrowthFlagged,
                        label: 'Terminal growth ≤ long-run nominal GDP ceiling',
                      },
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                            item.ok ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {item.ok ? '✓' : '•'}
                        </span>
                        <span className={item.ok ? 'font-medium text-slate-900' : 'text-slate-500'}>
                          {item.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-600">
                    <div className="font-semibold text-slate-800">MandateMemo Rubric (5 × 20 pts)</div>
                    <div className="mt-1 grid grid-cols-1 gap-1">
                      <span>• Calculation Accuracy (20)</span>
                      <span>• Method Appropriateness (20)</span>
                      <span>• Client Fit (20)</span>
                      <span>• Recommendation Quality (20)</span>
                      <span>• Documentation & Sources (20)</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-emerald-200 bg-white p-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        {filedMemo.memoId}
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        Method: {methodChoice} · {fmtCr(valueLowCr, 0)} – {fmtCr(valueHighCr, 0)}
                      </div>
                    </div>
                    <div className="font-mono text-3xl font-bold text-slate-900">
                      {filedMemo.qualityScore}
                      <span className="text-sm font-normal text-slate-400">/100</span>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 text-xs">
                    {(
                      [
                        ['Calculation Accuracy', filedMemo.rubricBreakdown.calculationAccuracy],
                        ['Method Appropriateness', filedMemo.rubricBreakdown.methodAppropriateness],
                        ['Client Fit', filedMemo.rubricBreakdown.clientFit],
                        ['Recommendation Quality', filedMemo.rubricBreakdown.recommendation],
                        ['Documentation & Sources', filedMemo.rubricBreakdown.documentation],
                      ] as const
                    ).map(([label, val]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between rounded-md border border-slate-100 bg-slate-50 px-3 py-2"
                      >
                        <span className="font-medium text-slate-700">{label}</span>
                        <span className="font-mono font-bold text-slate-900">{val}/20</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between rounded-md bg-slate-100 px-3 py-2 text-xs">
                    <span className="text-slate-600">Client Satisfaction Impact</span>
                    <span
                      className={`font-mono font-bold ${
                        filedMemo.clientSatisfactionImpact >= 0 ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {filedMemo.clientSatisfactionImpact >= 0 ? '+' : ''}
                      {filedMemo.clientSatisfactionImpact}
                    </span>
                  </div>

                  <div className="mt-4 rounded-lg bg-slate-900 p-3.5 text-xs text-slate-100">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Benchmark Method & Rationale
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-emerald-300">
                      {mandate.hiddenCorrectMethod}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-200">
                      {mandate.hiddenCorrectRecommendation}
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      {mandate.hiddenMethodRationale}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
