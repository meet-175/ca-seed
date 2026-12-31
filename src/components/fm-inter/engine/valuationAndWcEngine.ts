/**
 * Working Capital, Capital Budgeting, Dividend Policy & Equity Valuation Engine
 * for CA Inter Paper 6A Financial Management (`fmInter`).
 *
 * Pure deterministic calculations following ICAI textbook conventions, with
 * explicit edge-case guards, red-flag detectors, and step-by-step working notes.
 */

import type { AnnualFinancials } from '../../../types/fmInter/core';
import type { CalculationWorkingNote } from './fmMathEngine';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function fmt(n: number | null, digits = 2): string {
  if (n === null || !Number.isFinite(n)) return 'N/A';
  return n.toFixed(digits);
}

// ---------------------------------------------------------------------------
// 1. Working Capital Need (Operating Cycle & Component-wise Method)
// ---------------------------------------------------------------------------

export interface WorkingCapitalOptions {
  /** Override raw material share of total cash cost (default 0.60). */
  rawMaterialShareOfCost?: number;
  /** Explicit holding days; otherwise derived from `fin` statements. */
  rawMaterialDays?: number;
  wipDays?: number;
  fgDays?: number;
  debtorDays?: number;
  creditorDays?: number;
  /** Optional minimum cash balance expressed in days of cash cost (default 10). */
  cashBufferDays?: number;
  /** Optional existing sanctioned working capital limit (INR Cr) for gap check. */
  existingWcLimitCr?: number;
}

export interface WorkingCapitalComponentBreakdown {
  rawMaterialStockCr: number;
  wipStockCr: number;
  finishedGoodsStockCr: number;
  debtorsAtCashCostCr: number;
  cashBufferCr: number;
  totalCurrentAssetsCr: number;
  creditorsCr: number;
  netWorkingCapitalCr: number;
}

export interface WorkingCapitalResult {
  projectedRevenueCr: number;
  projectedCashCostCr: number;
  cycleDays: {
    rawMaterialDays: number;
    wipDays: number;
    fgDays: number;
    debtorDays: number;
    creditorDays: number;
    grossOperatingCycleDays: number;
    netCashConversionDays: number;
  };
  operatingCycleNeedCr: number;
  components: WorkingCapitalComponentBreakdown;
  componentWcNeedCr: number;
  currentNetWorkingCapitalCr: number;
  fundingReferenceLimitCr: number;
  hiddenFundingGapCr: number;
  hasHiddenFundingGap: boolean;
  fundingGapNote: string;
  workingNotes: CalculationWorkingNote[];
}

/**
 * Estimates working capital requirements under BOTH the Operating Cycle method
 * and the Component-wise method (Raw Material, WIP at 100% RM + 50% conversion,
 * Finished Goods, Debtors at **cash cost**, less Creditors), and checks for a
 * hidden working-capital funding gap.
 */
export function computeWorkingCapitalNeed(
  fin: AnnualFinancials,
  projectedSalesGrowthPct: number,
  options: WorkingCapitalOptions = {}
): WorkingCapitalResult {
  const growthFactor = Math.max(0.05, 1 + projectedSalesGrowthPct / 100);
  const projectedRevenueCr = fin.revenue * growthFactor;

  // Cash operating cost excludes non-cash depreciation (EBITDA - EBIT)
  const depreciationApprox = Math.max(0, fin.ebitda - fin.ebit);
  const baseCashCost = Math.max(
    fin.revenue * 0.2,
    fin.revenue - fin.ebit - depreciationApprox
  );
  const projectedCashCostCr = baseCashCost * growthFactor;

  const rmShare = Math.min(0.95, Math.max(0.1, options.rawMaterialShareOfCost ?? 0.6));
  const projectedRmCost = projectedCashCostCr * rmShare;
  const projectedConversionCost = projectedCashCostCr * (1 - rmShare);

  // Base days from audited financials when overrides are not provided
  const baseCogs = Math.max(1, baseCashCost);
  const totalInvDays = Math.max(0, (fin.inventory / baseCogs) * 365);
  const rawMaterialDays = round2(options.rawMaterialDays ?? totalInvDays * 0.4);
  const wipDays = round2(options.wipDays ?? totalInvDays * 0.2);
  const fgDays = round2(options.fgDays ?? totalInvDays * 0.4);
  const debtorDays = round2(
    options.debtorDays ?? (fin.revenue > 0 ? (fin.receivables / fin.revenue) * 365 : 0)
  );
  const creditorDays = round2(
    options.creditorDays ?? (fin.payables / baseCogs) * 365
  );
  const cashBufferDays = Math.max(0, options.cashBufferDays ?? 10);

  const grossOperatingCycleDays = round2(
    rawMaterialDays + wipDays + fgDays + debtorDays
  );
  const netCashConversionDays = round2(grossOperatingCycleDays - creditorDays);

  // Method A: Operating Cycle formula
  const operatingCycleNeedCr = round2(
    Math.max(0, (projectedCashCostCr * netCashConversionDays) / 365)
  );

  // Method B: Component-wise (ICAI textbook cash-cost basis)
  const rawMaterialStockCr = round2((projectedRmCost * rawMaterialDays) / 365);
  // ICAI convention: WIP includes 100% RM and 50% conversion cost
  const wipStockCr = round2(
    ((projectedRmCost + 0.5 * projectedConversionCost) * wipDays) / 365
  );
  const finishedGoodsStockCr = round2((projectedCashCostCr * fgDays) / 365);
  // Debtors explicitly valued at cash cost (excludes profit margin)
  const debtorsAtCashCostCr = round2((projectedCashCostCr * debtorDays) / 365);
  const cashBufferCr = round2((projectedCashCostCr * cashBufferDays) / 365);
  const totalCurrentAssetsCr = round2(
    rawMaterialStockCr +
      wipStockCr +
      finishedGoodsStockCr +
      debtorsAtCashCostCr +
      cashBufferCr
  );
  const creditorsCr = round2((projectedRmCost * creditorDays) / 365);
  const componentWcNeedCr = round2(Math.max(0, totalCurrentAssetsCr - creditorsCr));

  // Hidden funding gap check
  const currentNetWorkingCapitalCr = round2(fin.currentAssets - fin.currentLiabilities);
  const fundingReferenceLimitCr = round2(
    options.existingWcLimitCr ?? Math.max(0, currentNetWorkingCapitalCr)
  );
  const peakRequirementCr = Math.max(operatingCycleNeedCr, componentWcNeedCr);
  const hiddenFundingGapCr = round2(peakRequirementCr - fundingReferenceLimitCr);
  const hasHiddenFundingGap = hiddenFundingGapCr > 0.5;

  const fundingGapNote = hasHiddenFundingGap
    ? `Projected growth (${projectedSalesGrowthPct.toFixed(1)}%) creates a ₹${hiddenFundingGapCr.toFixed(2)} Cr working-capital funding gap over available NWC/limit (₹${fundingReferenceLimitCr.toFixed(2)} Cr). Arrange incremental CC/OD line or compress receivable/inventory days.`
    : `Available working capital buffer (₹${fundingReferenceLimitCr.toFixed(2)} Cr) covers projected requirement (₹${peakRequirementCr.toFixed(2)} Cr) without a hidden funding gap.`;

  const workingNotes: CalculationWorkingNote[] = [
    {
      key: 'projectedCashCostCr',
      label: 'Projected Cash Operating Cost',
      formula: 'Base Cash Cost × (1 + Sales Growth%)',
      substitution: `${fmt(baseCashCost)} × ${fmt(growthFactor, 3)}`,
      value: round2(projectedCashCostCr),
      unit: 'INR Cr',
    },
    {
      key: 'netCashConversionDays',
      label: 'Net Cash Conversion Cycle',
      formula: 'RM Days + WIP Days + FG Days + Debtor Days - Creditor Days',
      substitution: `${fmt(rawMaterialDays)} + ${fmt(wipDays)} + ${fmt(fgDays)} + ${fmt(debtorDays)} - ${fmt(creditorDays)}`,
      value: netCashConversionDays,
      unit: 'days',
    },
    {
      key: 'operatingCycleNeedCr',
      label: 'WC Requirement (Operating Cycle Method)',
      formula: 'Projected Cash Cost × (Net Operating Cycle Days / 365)',
      substitution: `${fmt(projectedCashCostCr)} × (${fmt(netCashConversionDays)} / 365)`,
      value: operatingCycleNeedCr,
      unit: 'INR Cr',
    },
    {
      key: 'wipStockCr',
      label: 'WIP Inventory (ICAI Cash-Cost Rule)',
      formula: '(100% RM Cost + 50% Conversion Cost) × (WIP Days / 365)',
      substitution: `(${fmt(projectedRmCost)} + 0.5 × ${fmt(projectedConversionCost)}) × (${fmt(wipDays)} / 365)`,
      value: wipStockCr,
      unit: 'INR Cr',
    },
    {
      key: 'debtorsAtCashCostCr',
      label: 'Debtors (at Cash Cost)',
      formula: 'Projected Cash Cost × (Debtor Days / 365)',
      substitution: `${fmt(projectedCashCostCr)} × (${fmt(debtorDays)} / 365)`,
      value: debtorsAtCashCostCr,
      unit: 'INR Cr',
    },
    {
      key: 'componentWcNeedCr',
      label: 'WC Requirement (Component-wise Method)',
      formula: 'RM + WIP + FG + Debtors (Cash Cost) + Cash Buffer - Creditors',
      substitution: `${fmt(totalCurrentAssetsCr)} - ${fmt(creditorsCr)}`,
      value: componentWcNeedCr,
      unit: 'INR Cr',
    },
  ];

  return {
    projectedRevenueCr: round2(projectedRevenueCr),
    projectedCashCostCr: round2(projectedCashCostCr),
    cycleDays: {
      rawMaterialDays,
      wipDays,
      fgDays,
      debtorDays,
      creditorDays,
      grossOperatingCycleDays,
      netCashConversionDays,
    },
    operatingCycleNeedCr,
    components: {
      rawMaterialStockCr,
      wipStockCr,
      finishedGoodsStockCr,
      debtorsAtCashCostCr,
      cashBufferCr,
      totalCurrentAssetsCr,
      creditorsCr,
      netWorkingCapitalCr: componentWcNeedCr,
    },
    componentWcNeedCr,
    currentNetWorkingCapitalCr,
    fundingReferenceLimitCr,
    hiddenFundingGapCr,
    hasHiddenFundingGap,
    fundingGapNote,
    workingNotes,
  };
}

// ---------------------------------------------------------------------------
// 2. Capital Budgeting Metrics (NPV, IRR, PI, Discounted Payback, Sensitivity)
// ---------------------------------------------------------------------------

export interface CapexCashFlowRow {
  year: number;
  cashFlowCr: number;
  discountFactor: number;
  discountedCashFlowCr: number;
  cumulativeDiscountedCr: number;
}

export interface CapexMetricsResult {
  initialOutlayCr: number;
  waccPct: number;
  pvOfInflowsCr: number;
  npvCr: number;
  irrPct: number | null;
  irrSolverUsed: 'NEWTON_RAPHSON' | 'BISECTION_FALLBACK' | 'NO_REAL_ROOT';
  profitabilityIndex: number | null;
  discountedPaybackYears: number | null;
  sensitivityWaccPct: number;
  npvSensitivityDownsideCr: number;
  sensitivityDeltaCr: number;
  survivesStressTest: boolean;
  acceptDecision: boolean;
  cashFlowSchedule: CapexCashFlowRow[];
  workingNotes: CalculationWorkingNote[];
}

function npvAtRate(initialOutlay: number, cashFlows: readonly number[], rate: number): number {
  if (rate <= -0.9999) return Number.NaN;
  let pv = -initialOutlay;
  for (let i = 0; i < cashFlows.length; i++) {
    pv += cashFlows[i] / Math.pow(1 + rate, i + 1);
  }
  return pv;
}

function npvDerivativeAtRate(cashFlows: readonly number[], rate: number): number {
  if (rate <= -0.9999) return Number.NaN;
  let d = 0;
  for (let i = 0; i < cashFlows.length; i++) {
    const t = i + 1;
    d -= (t * cashFlows[i]) / Math.pow(1 + rate, t + 1);
  }
  return d;
}

function solveIrrPct(
  initialOutlay: number,
  cashFlows: readonly number[],
  initialGuessDec: number
): { irrPct: number | null; solver: 'NEWTON_RAPHSON' | 'BISECTION_FALLBACK' | 'NO_REAL_ROOT' } {
  if (cashFlows.length === 0 || initialOutlay <= 0) {
    return { irrPct: null, solver: 'NO_REAL_ROOT' };
  }

  // Attempt Newton-Raphson first
  let rate = Math.max(-0.5, Math.min(2.0, initialGuessDec));
  for (let iter = 0; iter < 60; iter++) {
    const f = npvAtRate(initialOutlay, cashFlows, rate);
    const df = npvDerivativeAtRate(cashFlows, rate);
    if (!Number.isFinite(f)) break;
    if (Math.abs(f) < 1e-7) {
      return { irrPct: round2(rate * 100), solver: 'NEWTON_RAPHSON' };
    }
    if (!Number.isFinite(df) || Math.abs(df) < 1e-10) break;
    const nextRate = rate - f / df;
    if (!Number.isFinite(nextRate) || nextRate <= -0.95 || nextRate > 10) break;
    if (Math.abs(nextRate - rate) < 1e-8) {
      return { irrPct: round2(nextRate * 100), solver: 'NEWTON_RAPHSON' };
    }
    rate = nextRate;
  }

  // Safe bisection fallback scanning for a sign change across [-0.90, 5.00]
  const grid = [-0.9, -0.5, -0.2, 0, 0.05, 0.1, 0.15, 0.25, 0.4, 0.7, 1.0, 2.0, 5.0];
  let low: number | null = null;
  let high: number | null = null;

  for (let i = 0; i < grid.length - 1; i++) {
    const a = grid[i];
    const b = grid[i + 1];
    const fa = npvAtRate(initialOutlay, cashFlows, a);
    const fb = npvAtRate(initialOutlay, cashFlows, b);
    if (!Number.isFinite(fa) || !Number.isFinite(fb)) continue;
    if (Math.abs(fa) < 1e-7) return { irrPct: round2(a * 100), solver: 'BISECTION_FALLBACK' };
    if (fa * fb < 0) {
      low = a;
      high = b;
      break;
    }
  }

  if (low === null || high === null) {
    return { irrPct: null, solver: 'NO_REAL_ROOT' };
  }

  let lo: number = low;
  let hi: number = high;
  let fLow = npvAtRate(initialOutlay, cashFlows, lo);
  for (let iter = 0; iter < 80; iter++) {
    const mid: number = (lo + hi) / 2;
    const fMid = npvAtRate(initialOutlay, cashFlows, mid);
    if (!Number.isFinite(fMid)) break;
    if (Math.abs(fMid) < 1e-7 || hi - lo < 1e-8) {
      return { irrPct: round2(mid * 100), solver: 'BISECTION_FALLBACK' };
    }
    if (fLow * fMid < 0) {
      hi = mid;
    } else {
      lo = mid;
      fLow = fMid;
    }
  }

  return { irrPct: round2(((lo + hi) / 2) * 100), solver: 'BISECTION_FALLBACK' };
}

/**
 * Evaluates a capital expenditure proposal with NPV, IRR (Newton-Raphson with
 * safe bisection fallback), Profitability Index, Discounted Payback Period, and
 * WACC +150 bps downside sensitivity NPV.
 */
export function computeCapexMetrics(
  initialOutlay: number,
  cashFlows: readonly number[],
  waccPct: number
): CapexMetricsResult {
  const outlay = Math.max(0, initialOutlay);
  const waccDec = waccPct / 100;
  const sensitivityWaccPct = round2(waccPct + 1.5);
  const sensitivityWaccDec = sensitivityWaccPct / 100;

  let pvOfInflows = 0;
  let cumulative = -outlay;
  let discountedPaybackYears: number | null = null;

  const cashFlowSchedule: CapexCashFlowRow[] = [
    {
      year: 0,
      cashFlowCr: round2(-outlay),
      discountFactor: 1,
      discountedCashFlowCr: round2(-outlay),
      cumulativeDiscountedCr: round2(-outlay),
    },
  ];

  for (let i = 0; i < cashFlows.length; i++) {
    const year = i + 1;
    const cf = cashFlows[i];
    const df = 1 / Math.pow(1 + waccDec, year);
    const dcf = cf * df;
    const prevCumulative = cumulative;
    cumulative += dcf;
    pvOfInflows += dcf;

    if (discountedPaybackYears === null && prevCumulative < 0 && cumulative >= 0 && dcf > 0) {
      discountedPaybackYears = round2(i + Math.abs(prevCumulative) / dcf);
    }

    cashFlowSchedule.push({
      year,
      cashFlowCr: round2(cf),
      discountFactor: round4(df),
      discountedCashFlowCr: round2(dcf),
      cumulativeDiscountedCr: round2(cumulative),
    });
  }

  const npvCr = round2(pvOfInflows - outlay);
  const pvOfInflowsCr = round2(pvOfInflows);
  const profitabilityIndex = outlay > 0 ? round2(pvOfInflows / outlay) : null;

  const { irrPct, solver } = solveIrrPct(outlay, cashFlows, Math.max(0.05, waccDec));
  const npvSensitivityDownsideCr = round2(
    npvAtRate(outlay, cashFlows, sensitivityWaccDec)
  );
  const sensitivityDeltaCr = round2(npvSensitivityDownsideCr - npvCr);

  const workingNotes: CalculationWorkingNote[] = [
    {
      key: 'npvCr',
      label: 'Net Present Value (NPV)',
      formula: 'Σ [CFt / (1 + WACC)^t] - Initial Outlay',
      substitution: `${fmt(pvOfInflowsCr)} - ${fmt(outlay)}`,
      value: npvCr,
      unit: 'INR Cr',
    },
    {
      key: 'irrPct',
      label: 'Internal Rate of Return (IRR)',
      formula: 'Rate r where NPV(r) = 0',
      substitution: `Solved via ${solver.replace(/_/g, ' ')}`,
      value: irrPct,
      unit: '%',
    },
    {
      key: 'profitabilityIndex',
      label: 'Profitability Index (PI)',
      formula: 'PV of Cash Inflows / Initial Outlay',
      substitution: `${fmt(pvOfInflowsCr)} / ${fmt(outlay)}`,
      value: profitabilityIndex,
      unit: 'x',
    },
    {
      key: 'discountedPaybackYears',
      label: 'Discounted Payback Period',
      formula: 'Full years before recovery + (Unrecovered PV / Next Year PV)',
      substitution:
        discountedPaybackYears !== null
          ? `Recovered in ${fmt(discountedPaybackYears)} years`
          : 'Not recovered within project horizon',
      value: discountedPaybackYears,
      unit: 'yrs',
    },
    {
      key: 'npvSensitivityDownsideCr',
      label: 'NPV Downside Sensitivity (WACC + 150 bps)',
      formula: 'NPV evaluated at (WACC + 1.50%)',
      substitution: `NPV @ ${fmt(sensitivityWaccPct)}%`,
      value: npvSensitivityDownsideCr,
      unit: 'INR Cr',
    },
  ];

  return {
    initialOutlayCr: round2(outlay),
    waccPct: round2(waccPct),
    pvOfInflowsCr,
    npvCr,
    irrPct,
    irrSolverUsed: solver,
    profitabilityIndex,
    discountedPaybackYears,
    sensitivityWaccPct,
    npvSensitivityDownsideCr,
    sensitivityDeltaCr,
    survivesStressTest: npvSensitivityDownsideCr >= 0,
    acceptDecision: npvCr > 0 && (irrPct === null || irrPct > waccPct),
    cashFlowSchedule,
    workingNotes,
  };
}

// ---------------------------------------------------------------------------
// 3. Dividend Policy (Walter, Gordon, SGR & Debt-Funded Red-Flag Detector)
// ---------------------------------------------------------------------------

export interface DividendPolicyInput {
  eps: number;
  dps: number;
  roePct: number;
  kePct: number;
  fcfCr: number;
  /** Optional diluted share count (Cr) to convert per-share DPS into total payout Cr. */
  sharesCr?: number;
  /** Optional explicit total dividend cash paid (INR Cr). Overrides `dps * sharesCr`. */
  totalDividendPaidCr?: number;
}

export interface DividendPolicyResult {
  payoutRatioPct: number | null;
  retentionRatio: number | null;
  sustainableGrowthRatePct: number | null;
  walterModelPrice: number | null;
  gordonModelPrice: number | null;
  walterSignal: 'RETAIN' | 'DISTRIBUTE' | 'INDIFFERENT';
  totalDividendPaidCr: number;
  fcfCoverageRatio: number | null;
  exceedsFreeCashFlow: boolean;
  fcfShortfallCr: number;
  redFlagMessage: string | null;
  workingNotes: CalculationWorkingNote[];
}

export function computeDividendPolicy(
  input: DividendPolicyInput
): DividendPolicyResult {
  const { eps, dps, roePct, kePct, fcfCr } = input;
  const r = roePct / 100;
  const ke = kePct / 100;

  const payoutRatioDec = eps > 0 ? dps / eps : null;
  const retentionRatio = payoutRatioDec !== null ? round4(1 - payoutRatioDec) : null;
  const sustainableGrowthRatePct =
    retentionRatio !== null ? round2(retentionRatio * roePct) : null;

  // Walter Model: P = [D + (E - D) * (r / Ke)] / Ke
  const walterModelPrice =
    ke > 0 ? round2((dps + (eps - dps) * (r / ke)) / ke) : null;

  // Gordon Growth Model: P = E * (1 - b) / (Ke - b * r) = D1 / (Ke - g)
  const gDec = retentionRatio !== null ? retentionRatio * r : 0;
  const gordonModelPrice =
    retentionRatio !== null && ke > gDec
      ? round2((eps * (1 - retentionRatio)) / (ke - gDec))
      : null;

  const walterSignal: DividendPolicyResult['walterSignal'] =
    roePct > kePct + 0.05 ? 'RETAIN' : roePct < kePct - 0.05 ? 'DISTRIBUTE' : 'INDIFFERENT';

  // FCF coverage check (red-flag detector for debt-funded dividends)
  const totalDividendPaidCr = round2(
    input.totalDividendPaidCr !== undefined
      ? Math.max(0, input.totalDividendPaidCr)
      : input.sharesCr !== undefined
        ? Math.max(0, dps * input.sharesCr)
        : Math.max(0, dps)
  );

  const exceedsFreeCashFlow =
    totalDividendPaidCr > 0 && (fcfCr < 0 || totalDividendPaidCr > fcfCr + 0.01);
  const fcfShortfallCr = exceedsFreeCashFlow
    ? round2(totalDividendPaidCr - fcfCr)
    : 0;
  const fcfCoverageRatio =
    totalDividendPaidCr > 0 ? round2(fcfCr / totalDividendPaidCr) : null;

  const redFlagMessage = exceedsFreeCashFlow
    ? `RED FLAG: Dividend payout (₹${totalDividendPaidCr.toFixed(2)} Cr) exceeds Free Cash Flow (₹${fcfCr.toFixed(2)} Cr) by ₹${fcfShortfallCr.toFixed(2)} Cr — possible debt-funded or balance-sheet-eroding distribution.`
    : null;

  const workingNotes: CalculationWorkingNote[] = [
    {
      key: 'payoutRatioPct',
      label: 'Dividend Payout Ratio',
      formula: '(DPS / EPS) × 100',
      substitution: `(${fmt(dps)} / ${fmt(eps)}) × 100`,
      value: payoutRatioDec !== null ? round2(payoutRatioDec * 100) : null,
      unit: '%',
    },
    {
      key: 'retentionRatio',
      label: 'Retention Ratio (b)',
      formula: '1 - Payout Ratio',
      substitution: payoutRatioDec !== null ? `1 - ${fmt(payoutRatioDec, 4)}` : 'EPS <= 0',
      value: retentionRatio,
      unit: 'x',
    },
    {
      key: 'sustainableGrowthRatePct',
      label: 'Sustainable Growth Rate (SGR)',
      formula: 'b × ROE',
      substitution: `${fmt(retentionRatio, 4)} × ${fmt(roePct)}%`,
      value: sustainableGrowthRatePct,
      unit: '%',
    },
    {
      key: 'walterModelPrice',
      label: 'Walter Model Theoretical Price',
      formula: '[D + (E - D) × (r / Ke)] / Ke',
      substitution: `[${fmt(dps)} + (${fmt(eps)} - ${fmt(dps)}) × (${fmt(r, 4)} / ${fmt(ke, 4)})] / ${fmt(ke, 4)}`,
      value: walterModelPrice,
      unit: 'INR/sh',
    },
    {
      key: 'gordonModelPrice',
      label: 'Gordon Growth Model Price',
      formula: 'E × (1 - b) / (Ke - b × r)',
      substitution:
        ke > gDec
          ? `${fmt(eps)} × (1 - ${fmt(retentionRatio, 4)}) / (${fmt(ke, 4)} - ${fmt(gDec, 4)})`
          : 'Undefined (g >= Ke)',
      value: gordonModelPrice,
      unit: 'INR/sh',
    },
  ];

  return {
    payoutRatioPct: payoutRatioDec !== null ? round2(payoutRatioDec * 100) : null,
    retentionRatio,
    sustainableGrowthRatePct,
    walterModelPrice,
    gordonModelPrice,
    walterSignal,
    totalDividendPaidCr,
    fcfCoverageRatio,
    exceedsFreeCashFlow,
    fcfShortfallCr,
    redFlagMessage,
    workingNotes,
  };
}

// ---------------------------------------------------------------------------
// 4. Equity Valuation Capstone (DCF + Peer Multiples + Margin of Safety)
// ---------------------------------------------------------------------------

export interface EquityValuationInput {
  fcffProjections: readonly number[];
  waccPct: number;
  terminalGrowthPct: number;
  netDebtCr: number;
  sharesCr: number;
  peerPe: number;
  peerEvEbitda: number;
  ebitdaCr: number;
  patCr: number;
  /** Optional current market price per share (INR) to compute Margin of Safety %. */
  currentSharePrice?: number;
}

export interface EquityValuationResult {
  pvExplicitFcffCr: number;
  terminalValueCr: number | null;
  pvTerminalValueCr: number | null;
  terminalValueShareOfEvPct: number | null;
  enterpriseValueDcfCr: number | null;
  equityValueDcfCr: number | null;
  dcfIntrinsicValuePerShare: number | null;
  peValuePerShare: number | null;
  evEbitdaValuePerShare: number | null;
  valuationRange: [number, number] | null;
  blendedIntrinsicValuePerShare: number | null;
  /** Positive % means trading below blended intrinsic value; negative means overvalued. */
  marginOfSafetyPct: number | null;
  terminalValueWarning: boolean;
  workingNotes: CalculationWorkingNote[];
}

export function computeEquityValuation(
  input: EquityValuationInput
): EquityValuationResult {
  const {
    fcffProjections,
    waccPct,
    terminalGrowthPct,
    netDebtCr,
    sharesCr,
    peerPe,
    peerEvEbitda,
    ebitdaCr,
    patCr,
    currentSharePrice,
  } = input;

  const waccDec = waccPct / 100;
  const gDec = terminalGrowthPct / 100;
  const validShares = sharesCr > 0;

  let pvExplicit = 0;
  for (let i = 0; i < fcffProjections.length; i++) {
    pvExplicit += fcffProjections[i] / Math.pow(1 + waccDec, i + 1);
  }
  const pvExplicitFcffCr = round2(pvExplicit);

  let terminalValueCr: number | null = null;
  let pvTerminalValueCr: number | null = null;
  let terminalValueShareOfEvPct: number | null = null;
  let enterpriseValueDcfCr: number | null = null;
  let equityValueDcfCr: number | null = null;
  let dcfIntrinsicValuePerShare: number | null = null;

  if (fcffProjections.length > 0 && waccDec > gDec) {
    const n = fcffProjections.length;
    const terminalFcff = fcffProjections[n - 1] * (1 + gDec);
    const tv = terminalFcff / (waccDec - gDec);
    const pvTv = tv / Math.pow(1 + waccDec, n);
    const ev = pvExplicit + pvTv;
    const eqVal = ev - netDebtCr;

    terminalValueCr = round2(tv);
    pvTerminalValueCr = round2(pvTv);
    enterpriseValueDcfCr = round2(ev);
    equityValueDcfCr = round2(eqVal);
    terminalValueShareOfEvPct = ev > 0 ? round2((pvTv / ev) * 100) : null;
    dcfIntrinsicValuePerShare = validShares ? round2(eqVal / sharesCr) : null;
  }

  // Relative Valuation Multiples
  const peValuePerShare =
    validShares && peerPe > 0 && patCr > 0
      ? round2((patCr * peerPe) / sharesCr)
      : null;

  const evEbitdaValuePerShare =
    validShares && peerEvEbitda > 0 && ebitdaCr > 0
      ? round2((ebitdaCr * peerEvEbitda - netDebtCr) / sharesCr)
      : null;

  const methodValues = [
    dcfIntrinsicValuePerShare,
    peValuePerShare,
    evEbitdaValuePerShare,
  ].filter((v): v is number => v !== null && Number.isFinite(v));

  const valuationRange: [number, number] | null =
    methodValues.length > 0
      ? [round2(Math.min(...methodValues)), round2(Math.max(...methodValues))]
      : null;

  const blendedIntrinsicValuePerShare =
    methodValues.length > 0
      ? round2(methodValues.reduce((a, b) => a + b, 0) / methodValues.length)
      : null;

  const marginOfSafetyPct =
    currentSharePrice !== undefined &&
    blendedIntrinsicValuePerShare !== null &&
    blendedIntrinsicValuePerShare > 0
      ? round2(
          ((blendedIntrinsicValuePerShare - currentSharePrice) /
            blendedIntrinsicValuePerShare) *
            100
        )
      : null;

  const terminalValueWarning =
    terminalValueShareOfEvPct !== null && terminalValueShareOfEvPct > 75;

  const workingNotes: CalculationWorkingNote[] = [
    {
      key: 'pvExplicitFcffCr',
      label: 'PV of Explicit FCFF Projections',
      formula: 'Σ [FCFFt / (1 + WACC)^t]',
      substitution: `${fcffProjections.length} forecast years discounted at ${fmt(waccPct)}%`,
      value: pvExplicitFcffCr,
      unit: 'INR Cr',
    },
    {
      key: 'terminalValueCr',
      label: 'Terminal Value (Gordon Growth)',
      formula: 'FCFFn × (1 + g) / (WACC - g)',
      substitution:
        waccDec > gDec && fcffProjections.length > 0
          ? `${fmt(fcffProjections[fcffProjections.length - 1])} × (1 + ${fmt(gDec, 4)}) / (${fmt(waccDec, 4)} - ${fmt(gDec, 4)})`
          : 'Invalid (terminal growth >= WACC)',
      value: terminalValueCr,
      unit: 'INR Cr',
    },
    {
      key: 'dcfIntrinsicValuePerShare',
      label: 'DCF Intrinsic Value / Share',
      formula: '(PV of FCFF + PV of TV - Net Debt) / Shares',
      substitution:
        enterpriseValueDcfCr !== null
          ? `(${fmt(enterpriseValueDcfCr)} - ${fmt(netDebtCr)}) / ${fmt(sharesCr)}`
          : 'N/A',
      value: dcfIntrinsicValuePerShare,
      unit: 'INR/sh',
    },
    {
      key: 'peValuePerShare',
      label: 'P/E Relative Value / Share',
      formula: '(PAT × Peer P/E) / Shares',
      substitution: `(${fmt(patCr)} × ${fmt(peerPe)}) / ${fmt(sharesCr)}`,
      value: peValuePerShare,
      unit: 'INR/sh',
    },
    {
      key: 'evEbitdaValuePerShare',
      label: 'EV/EBITDA Relative Value / Share',
      formula: '(EBITDA × Peer EV/EBITDA - Net Debt) / Shares',
      substitution: `(${fmt(ebitdaCr)} × ${fmt(peerEvEbitda)} - ${fmt(netDebtCr)}) / ${fmt(sharesCr)}`,
      value: evEbitdaValuePerShare,
      unit: 'INR/sh',
    },
    {
      key: 'marginOfSafetyPct',
      label: 'Margin of Safety',
      formula: '[(Blended Intrinsic Value - Current Price) / Blended Intrinsic Value] × 100',
      substitution:
        currentSharePrice !== undefined && blendedIntrinsicValuePerShare !== null
          ? `[(${fmt(blendedIntrinsicValuePerShare)} - ${fmt(currentSharePrice)}) / ${fmt(blendedIntrinsicValuePerShare)}] × 100`
          : 'Current market price not provided',
      value: marginOfSafetyPct,
      unit: '%',
    },
  ];

  return {
    pvExplicitFcffCr,
    terminalValueCr,
    pvTerminalValueCr,
    terminalValueShareOfEvPct,
    enterpriseValueDcfCr,
    equityValueDcfCr,
    dcfIntrinsicValuePerShare,
    peValuePerShare,
    evEbitdaValuePerShare,
    valuationRange,
    blendedIntrinsicValuePerShare,
    marginOfSafetyPct,
    terminalValueWarning,
    workingNotes,
  };
}
