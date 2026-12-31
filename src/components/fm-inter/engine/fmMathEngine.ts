/**
 * Pure, Audited Financial Management Calculation Engine
 * for CA Inter Paper 6A (`fmInter`).
 *
 * All formulas align strictly with ICAI CA Intermediate FM conventions and
 * emit step-by-step working notes for student coaching & post-mortem review.
 */

import type { AnnualFinancials } from '../../../types/fmInter/core';

// ---------------------------------------------------------------------------
// Shared Working Note Types
// ---------------------------------------------------------------------------

export interface CalculationWorkingNote {
  key: string;
  label: string;
  formula: string;
  substitution: string;
  value: number | null;
  unit: 'x' | '%' | 'days' | 'yrs' | 'INR Cr' | 'INR/sh';
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function safeDiv(numerator: number, denominator: number): number | null {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
    return null;
  }
  return numerator / denominator;
}

function fmt(n: number | null, digits = 2): string {
  if (n === null || !Number.isFinite(n)) return 'N/A';
  return n.toFixed(digits);
}

// ---------------------------------------------------------------------------
// Standard Exam Formula Dictionary (Syllabus Convention for working notes)
// ---------------------------------------------------------------------------

export const ICAI_FORMULA_REFERENCE: Readonly<
  Record<string, { label: string; formula: string }>
> = {
  currentRatio: {
    label: 'Current Ratio',
    formula: 'Current Assets / Current Liabilities',
  },
  quickRatio: {
    label: 'Quick (Acid-Test) Ratio',
    formula: '(Current Assets - Inventory) / Current Liabilities',
  },
  debtEquity: {
    label: 'Debt-Equity Ratio',
    formula: 'Total Debt / Shareholders’ Equity',
  },
  interestCoverage: {
    label: 'Interest Coverage Ratio (ICR)',
    formula: 'EBIT / Interest Expense',
  },
  dscr: {
    label: 'Debt Service Coverage Ratio (DSCR)',
    formula: '(PAT + Depreciation + Interest) / (Interest + Principal Repayment)',
  },
  netProfitMarginPct: {
    label: 'Net Profit Margin',
    formula: '(PAT / Revenue) × 100',
  },
  operatingMarginPct: {
    label: 'Operating Profit Margin',
    formula: '(EBIT / Revenue) × 100',
  },
  assetTurnover: {
    label: 'Total Asset Turnover',
    formula: 'Revenue / Total Assets',
  },
  roePct: {
    label: 'Return on Equity (ROE)',
    formula: '(PAT / Shareholders’ Equity) × 100',
  },
  equityMultiplier: {
    label: 'Equity Multiplier',
    formula: 'Total Assets / Shareholders’ Equity',
  },
  dupontRoePct: {
    label: 'DuPont ROE',
    formula: 'Net Profit Margin × Asset Turnover × Equity Multiplier',
  },
  rocePct: {
    label: 'Return on Capital Employed (ROCE)',
    formula: '(EBIT / (Equity + Total Debt)) × 100',
  },
  cfoToPatRatio: {
    label: 'CFO / PAT Quality Ratio',
    formula: 'Cash Flow from Operations / PAT',
  },
  debtorDays: {
    label: 'Debtor (Receivable) Collection Period',
    formula: '(Trade Receivables / Revenue) × 365',
  },
  inventoryDays: {
    label: 'Inventory Holding Period',
    formula: '(Inventory / COGS) × 365',
  },
  payableDays: {
    label: 'Payable Payment Period',
    formula: '(Trade Payables / COGS) × 365',
  },
  operatingCycleDays: {
    label: 'Gross Operating Cycle',
    formula: 'Inventory Days + Debtor Days',
  },
  cashConversionCycleDays: {
    label: 'Cash Conversion Cycle (Net Operating Cycle)',
    formula: 'Operating Cycle - Payable Days',
  },
  postTaxKd: {
    label: 'Post-tax Cost of Irredeemable Debt (Kd)',
    formula: 'I(1 - t) / (1 - f) [Redeemable approx.: (I(1 - t) + (RV - NP)/n) / ((RV + NP)/2)]',
  },
  keCapm: {
    label: 'Cost of Equity (CAPM)',
    formula: 'Rf + β × (Rm - Rf)',
  },
  kp: {
    label: 'Cost of Preference Shares (Kp)',
    formula: 'Preference Dividend Rate / (1 - Floatation Cost Rate)',
  },
  waccMarketValue: {
    label: 'WACC (Market Value Weights)',
    formula: '(Wd × Kd) + (We × Ke) + (Wp × Kp)',
  },
  evaSpread: {
    label: 'EVA Spread',
    formula: 'ROCE (%) - WACC (%)',
  },
  contribution: {
    label: 'Contribution',
    formula: 'Sales - Variable Cost',
  },
  ebit: {
    label: 'EBIT',
    formula: 'Contribution - Fixed Cost',
  },
  ebt: {
    label: 'EBT',
    formula: 'EBIT - Interest',
  },
  dol: {
    label: 'Degree of Operating Leverage (DOL)',
    formula: 'Contribution / EBIT',
  },
  dfl: {
    label: 'Degree of Financial Leverage (DFL)',
    formula: 'EBIT / [EBIT - Interest - PD / (1 - t)]',
  },
  dcl: {
    label: 'Degree of Combined Leverage (DCL)',
    formula: 'DOL × DFL = Contribution / [EBT - PD / (1 - t)]',
  },
  indifferenceEbitCr: {
    label: 'EBIT-EPS Indifference Point',
    formula: '[(EBIT - I1)(1 - t) - PD1] / N1 = [(EBIT - I2)(1 - t) - PD2] / N2',
  },
};

// ---------------------------------------------------------------------------
// 1. Financial Ratios & Working Capital Cycle
// ---------------------------------------------------------------------------

export interface FinancialRatioInput extends AnnualFinancials {
  /** Optional explicit COGS (defaults to `max(0, revenue - ebitda)`). */
  cogs?: number;
  /** Optional explicit total assets (defaults to `equity + totalDebt + currentLiabilities`). */
  totalAssets?: number;
  /** Optional explicit principal repayment for DSCR (defaults to 10% of `totalDebt`). */
  principalRepayment?: number;
  /** Optional explicit depreciation (defaults to `max(0, ebitda - ebit)`). */
  depreciation?: number;
}

export interface FinancialRatiosResult {
  currentRatio: number | null;
  quickRatio: number | null;
  debtEquity: number | null;
  interestCoverage: number | null;
  dscr: number | null;
  netProfitMarginPct: number | null;
  operatingMarginPct: number | null;
  assetTurnover: number | null;
  roePct: number | null;
  equityMultiplier: number | null;
  dupontRoePct: number | null;
  rocePct: number | null;
  cfoToPatRatio: number | null;
  debtorDays: number | null;
  inventoryDays: number | null;
  payableDays: number | null;
  operatingCycleDays: number | null;
  cashConversionCycleDays: number | null;
  assumptionsUsed: {
    cogs: number;
    totalAssets: number;
    capitalEmployed: number;
    depreciation: number;
    principalRepayment: number;
  };
  workingNotes: CalculationWorkingNote[];
}

export function computeFinancialRatios(fin: FinancialRatioInput): FinancialRatiosResult {
  const cogs = fin.cogs !== undefined ? Math.max(0, fin.cogs) : Math.max(0, fin.revenue - fin.ebitda);
  const totalAssets =
    fin.totalAssets !== undefined
      ? Math.max(0, fin.totalAssets)
      : Math.max(0, fin.equity + fin.totalDebt + fin.currentLiabilities);
  const capitalEmployed = fin.equity + fin.totalDebt;
  const depreciation =
    fin.depreciation !== undefined ? Math.max(0, fin.depreciation) : Math.max(0, fin.ebitda - fin.ebit);
  const principalRepayment =
    fin.principalRepayment !== undefined
      ? Math.max(0, fin.principalRepayment)
      : round2(Math.max(0, fin.totalDebt) * 0.1);

  const currentRatioRaw = safeDiv(fin.currentAssets, fin.currentLiabilities);
  const quickRatioRaw = safeDiv(fin.currentAssets - fin.inventory, fin.currentLiabilities);
  const debtEquityRaw = safeDiv(fin.totalDebt, fin.equity);
  const icrRaw = safeDiv(fin.ebit, fin.interest);
  const dscrNum = fin.pat + depreciation + fin.interest;
  const dscrDen = fin.interest + principalRepayment;
  const dscrRaw = safeDiv(dscrNum, dscrDen);

  const netMarginDec = safeDiv(fin.pat, fin.revenue);
  const opMarginDec = safeDiv(fin.ebit, fin.revenue);
  const assetTurnoverRaw = safeDiv(fin.revenue, totalAssets);
  const roeDec = safeDiv(fin.pat, fin.equity);
  const equityMultiplierRaw = safeDiv(totalAssets, fin.equity);
  const dupontRoeDec =
    netMarginDec !== null && assetTurnoverRaw !== null && equityMultiplierRaw !== null
      ? netMarginDec * assetTurnoverRaw * equityMultiplierRaw
      : null;
  const roceDec = safeDiv(fin.ebit, capitalEmployed);
  const cfoToPatRaw = safeDiv(fin.cfo, fin.pat);

  const debtorDaysRaw = safeDiv(fin.receivables * 365, fin.revenue);
  const inventoryDaysRaw = safeDiv(fin.inventory * 365, cogs);
  const payableDaysRaw = safeDiv(fin.payables * 365, cogs);
  const operatingCycleRaw =
    debtorDaysRaw !== null && inventoryDaysRaw !== null
      ? debtorDaysRaw + inventoryDaysRaw
      : null;
  const cccRaw =
    operatingCycleRaw !== null && payableDaysRaw !== null
      ? operatingCycleRaw - payableDaysRaw
      : null;

  const r = (v: number | null) => (v === null ? null : round2(v));
  const p = (v: number | null) => (v === null ? null : round2(v * 100));

  const result: FinancialRatiosResult = {
    currentRatio: r(currentRatioRaw),
    quickRatio: r(quickRatioRaw),
    debtEquity: r(debtEquityRaw),
    interestCoverage: r(icrRaw),
    dscr: r(dscrRaw),
    netProfitMarginPct: p(netMarginDec),
    operatingMarginPct: p(opMarginDec),
    assetTurnover: r(assetTurnoverRaw),
    roePct: p(roeDec),
    equityMultiplier: r(equityMultiplierRaw),
    dupontRoePct: p(dupontRoeDec),
    rocePct: p(roceDec),
    cfoToPatRatio: r(cfoToPatRaw),
    debtorDays: r(debtorDaysRaw),
    inventoryDays: r(inventoryDaysRaw),
    payableDays: r(payableDaysRaw),
    operatingCycleDays: r(operatingCycleRaw),
    cashConversionCycleDays: r(cccRaw),
    assumptionsUsed: {
      cogs: round2(cogs),
      totalAssets: round2(totalAssets),
      capitalEmployed: round2(capitalEmployed),
      depreciation: round2(depreciation),
      principalRepayment: round2(principalRepayment),
    },
    workingNotes: [],
  };

  result.workingNotes = [
    {
      key: 'currentRatio',
      ...ICAI_FORMULA_REFERENCE.currentRatio,
      substitution: `${fmt(fin.currentAssets)} / ${fmt(fin.currentLiabilities)}`,
      value: result.currentRatio,
      unit: 'x',
    },
    {
      key: 'quickRatio',
      ...ICAI_FORMULA_REFERENCE.quickRatio,
      substitution: `(${fmt(fin.currentAssets)} - ${fmt(fin.inventory)}) / ${fmt(fin.currentLiabilities)}`,
      value: result.quickRatio,
      unit: 'x',
    },
    {
      key: 'debtEquity',
      ...ICAI_FORMULA_REFERENCE.debtEquity,
      substitution: `${fmt(fin.totalDebt)} / ${fmt(fin.equity)}`,
      value: result.debtEquity,
      unit: 'x',
    },
    {
      key: 'interestCoverage',
      ...ICAI_FORMULA_REFERENCE.interestCoverage,
      substitution: `${fmt(fin.ebit)} / ${fmt(fin.interest)}`,
      value: result.interestCoverage,
      unit: 'x',
    },
    {
      key: 'dscr',
      ...ICAI_FORMULA_REFERENCE.dscr,
      substitution: `(${fmt(fin.pat)} + ${fmt(depreciation)} + ${fmt(fin.interest)}) / (${fmt(fin.interest)} + ${fmt(principalRepayment)})`,
      value: result.dscr,
      unit: 'x',
    },
    {
      key: 'netProfitMarginPct',
      ...ICAI_FORMULA_REFERENCE.netProfitMarginPct,
      substitution: `(${fmt(fin.pat)} / ${fmt(fin.revenue)}) × 100`,
      value: result.netProfitMarginPct,
      unit: '%',
    },
    {
      key: 'operatingMarginPct',
      ...ICAI_FORMULA_REFERENCE.operatingMarginPct,
      substitution: `(${fmt(fin.ebit)} / ${fmt(fin.revenue)}) × 100`,
      value: result.operatingMarginPct,
      unit: '%',
    },
    {
      key: 'assetTurnover',
      ...ICAI_FORMULA_REFERENCE.assetTurnover,
      substitution: `${fmt(fin.revenue)} / ${fmt(totalAssets)}`,
      value: result.assetTurnover,
      unit: 'x',
    },
    {
      key: 'roePct',
      ...ICAI_FORMULA_REFERENCE.roePct,
      substitution: `(${fmt(fin.pat)} / ${fmt(fin.equity)}) × 100`,
      value: result.roePct,
      unit: '%',
    },
    {
      key: 'equityMultiplier',
      ...ICAI_FORMULA_REFERENCE.equityMultiplier,
      substitution: `${fmt(totalAssets)} / ${fmt(fin.equity)}`,
      value: result.equityMultiplier,
      unit: 'x',
    },
    {
      key: 'dupontRoePct',
      ...ICAI_FORMULA_REFERENCE.dupontRoePct,
      substitution: `${fmt(result.netProfitMarginPct)}% × ${fmt(result.assetTurnover)}x × ${fmt(result.equityMultiplier)}x`,
      value: result.dupontRoePct,
      unit: '%',
    },
    {
      key: 'rocePct',
      ...ICAI_FORMULA_REFERENCE.rocePct,
      substitution: `(${fmt(fin.ebit)} / ${fmt(capitalEmployed)}) × 100`,
      value: result.rocePct,
      unit: '%',
    },
    {
      key: 'cfoToPatRatio',
      ...ICAI_FORMULA_REFERENCE.cfoToPatRatio,
      substitution: `${fmt(fin.cfo)} / ${fmt(fin.pat)}`,
      value: result.cfoToPatRatio,
      unit: 'x',
    },
    {
      key: 'debtorDays',
      ...ICAI_FORMULA_REFERENCE.debtorDays,
      substitution: `(${fmt(fin.receivables)} / ${fmt(fin.revenue)}) × 365`,
      value: result.debtorDays,
      unit: 'days',
    },
    {
      key: 'inventoryDays',
      ...ICAI_FORMULA_REFERENCE.inventoryDays,
      substitution: `(${fmt(fin.inventory)} / ${fmt(cogs)}) × 365`,
      value: result.inventoryDays,
      unit: 'days',
    },
    {
      key: 'payableDays',
      ...ICAI_FORMULA_REFERENCE.payableDays,
      substitution: `(${fmt(fin.payables)} / ${fmt(cogs)}) × 365`,
      value: result.payableDays,
      unit: 'days',
    },
    {
      key: 'operatingCycleDays',
      ...ICAI_FORMULA_REFERENCE.operatingCycleDays,
      substitution: `${fmt(result.inventoryDays)} + ${fmt(result.debtorDays)}`,
      value: result.operatingCycleDays,
      unit: 'days',
    },
    {
      key: 'cashConversionCycleDays',
      ...ICAI_FORMULA_REFERENCE.cashConversionCycleDays,
      substitution: `${fmt(result.operatingCycleDays)} - ${fmt(result.payableDays)}`,
      value: result.cashConversionCycleDays,
      unit: 'days',
    },
  ];

  return result;
}

// ---------------------------------------------------------------------------
// 2. Cost of Capital & WACC (Market Value Weights)
// ---------------------------------------------------------------------------

export interface CostOfCapitalInput {
  debtMarketVal: number;
  equityMarketVal: number;
  prefMarketVal: number;
  preTaxKdPct: number;
  taxRatePct: number;
  riskFreePct: number;
  beta: number;
  marketReturnPct: number;
  prefDivPct: number;
  floatationCostPct: number;
  /** Optional company ROCE (%) to compute `evaSpread = ROCE - WACC`. */
  rocePct?: number;
  /** Optional maturity period in years; when > 0, computes redeemable debt approximation. */
  maturityYears?: number;
  /** Optional redemption value as % of face value (defaults to 100). */
  redemptionValuePct?: number;
}

export interface CostOfCapitalResult {
  postTaxKd: number;
  keCapm: number;
  kp: number;
  waccMarketValue: number;
  evaSpread: number | null;
  weights: {
    debtWeight: number;
    equityWeight: number;
    prefWeight: number;
    totalMarketVal: number;
  };
  workingNotes: CalculationWorkingNote[];
}

export function computeCostOfCapital(input: CostOfCapitalInput): CostOfCapitalResult {
  const taxDec = Math.max(0, Math.min(99, input.taxRatePct)) / 100;
  const floatDec = Math.max(0, Math.min(99, input.floatationCostPct)) / 100;
  const netProceedsFactor = 1 - floatDec;

  const hasRedeemableMaturity =
    typeof input.maturityYears === 'number' &&
    Number.isFinite(input.maturityYears) &&
    input.maturityYears > 0;
  const redemptionValuePct = input.redemptionValuePct ?? 100;
  const netProceedsPct = 100 * netProceedsFactor;

  const postTaxKdRaw = hasRedeemableMaturity
    ? (input.preTaxKdPct * (1 - taxDec) + (redemptionValuePct - netProceedsPct) / input.maturityYears!) /
      ((redemptionValuePct + netProceedsPct) / 200)
    : (input.preTaxKdPct * (1 - taxDec)) / netProceedsFactor;
  const keCapmRaw = input.riskFreePct + input.beta * (input.marketReturnPct - input.riskFreePct);
  const kpRaw = input.prefDivPct / netProceedsFactor;

  const debtMv = Math.max(0, input.debtMarketVal);
  const eqMv = Math.max(0, input.equityMarketVal);
  const prefMv = Math.max(0, input.prefMarketVal);
  const totalMv = debtMv + eqMv + prefMv;

  const debtWeight = totalMv > 0 ? debtMv / totalMv : 0;
  const equityWeight = totalMv > 0 ? eqMv / totalMv : 0;
  const prefWeight = totalMv > 0 ? prefMv / totalMv : 0;

  const waccRaw =
    debtWeight * postTaxKdRaw + equityWeight * keCapmRaw + prefWeight * kpRaw;

  const postTaxKd = round2(postTaxKdRaw);
  const keCapm = round2(keCapmRaw);
  const kp = round2(kpRaw);
  const waccMarketValue = round2(waccRaw);
  const evaSpread =
    input.rocePct !== undefined ? round2(input.rocePct - waccRaw) : null;

  const kdNote: CalculationWorkingNote = hasRedeemableMaturity
    ? {
        key: 'postTaxKd',
        label: 'Post-tax Cost of Redeemable Debt (Kd)',
        formula: '[PreTaxKd(1 - t) + (RV - NP)/n] / [(RV + NP)/2]',
        substitution: `[${fmt(input.preTaxKdPct)}×(1 - ${fmt(taxDec)}) + (${fmt(redemptionValuePct)} - ${fmt(netProceedsPct)})/${fmt(input.maturityYears!)}] / [(${fmt(redemptionValuePct)} + ${fmt(netProceedsPct)})/2] × 100`,
        value: postTaxKd,
        unit: '%',
      }
    : {
        key: 'postTaxKd',
        ...ICAI_FORMULA_REFERENCE.postTaxKd,
        substitution:
          floatDec > 0
            ? `${fmt(input.preTaxKdPct)}% × (1 - ${fmt(taxDec)}) / (1 - ${fmt(floatDec)})`
            : `${fmt(input.preTaxKdPct)}% × (1 - ${fmt(taxDec)})`,
        value: postTaxKd,
        unit: '%',
      };

  const workingNotes: CalculationWorkingNote[] = [
    kdNote,
    {
      key: 'keCapm',
      ...ICAI_FORMULA_REFERENCE.keCapm,
      substitution: `${fmt(input.riskFreePct)}% + ${fmt(input.beta)} × (${fmt(input.marketReturnPct)}% - ${fmt(input.riskFreePct)}%)`,
      value: keCapm,
      unit: '%',
    },
    {
      key: 'kp',
      ...ICAI_FORMULA_REFERENCE.kp,
      substitution: `${fmt(input.prefDivPct)}% / (1 - ${fmt(floatDec)})`,
      value: kp,
      unit: '%',
    },
    {
      key: 'waccMarketValue',
      ...ICAI_FORMULA_REFERENCE.waccMarketValue,
      substitution: `(${round4(debtWeight)} × ${fmt(postTaxKd)}%) + (${round4(equityWeight)} × ${fmt(keCapm)}%) + (${round4(prefWeight)} × ${fmt(kp)}%)`,
      value: waccMarketValue,
      unit: '%',
    },
    {
      key: 'evaSpread',
      ...ICAI_FORMULA_REFERENCE.evaSpread,
      substitution:
        input.rocePct !== undefined
          ? `${fmt(input.rocePct)}% - ${fmt(waccMarketValue)}%`
          : 'ROCE not supplied',
      value: evaSpread,
      unit: '%',
    },
  ];

  return {
    postTaxKd,
    keCapm,
    kp,
    waccMarketValue,
    evaSpread,
    weights: {
      debtWeight: round4(debtWeight),
      equityWeight: round4(equityWeight),
      prefWeight: round4(prefWeight),
      totalMarketVal: round2(totalMv),
    },
    workingNotes,
  };
}

// ---------------------------------------------------------------------------
// 3. Leverages & EBIT-EPS Indifference
// ---------------------------------------------------------------------------

export interface LeverageInput {
  sales: number;
  variableCost: number;
  fixedCost: number;
  interest: number;
  prefDiv: number;
  taxRatePct: number;
}

export interface FinancingPlanInput {
  name?: string;
  interest: number;
  prefDiv: number;
  taxRatePct: number;
  sharesCr: number;
}

export interface EbitEpsIndifferenceResult {
  indifferenceEbitCr: number | null;
  epsAtIndifference: number | null;
  dominantPlanAbove: string;
  dominantPlanBelow: string;
  workingNotes: CalculationWorkingNote[];
}

export interface LeverageResult {
  contribution: number;
  ebit: number;
  ebt: number;
  tax: number;
  pat: number;
  earningsAvailableToEquity: number;
  dol: number | null;
  dfl: number | null;
  dcl: number | null;
  ebitEpsIndifference: (
    debtPlan: FinancingPlanInput,
    equityPlan: FinancingPlanInput
  ) => EbitEpsIndifferenceResult;
  workingNotes: CalculationWorkingNote[];
}

/**
 * Analytically solves the EBIT-EPS indifference point between two capital
 * structure plans (typically Debt-heavy vs. Equity-heavy).
 */
export function ebitEpsIndifference(
  debtPlan: FinancingPlanInput,
  equityPlan: FinancingPlanInput
): EbitEpsIndifferenceResult {
  const name1 = debtPlan.name ?? 'Debt Plan';
  const name2 = equityPlan.name ?? 'Equity Plan';
  const t1 = Math.max(0, Math.min(99, debtPlan.taxRatePct)) / 100;
  const t2 = Math.max(0, Math.min(99, equityPlan.taxRatePct)) / 100;

  if (debtPlan.sharesCr <= 0 || equityPlan.sharesCr <= 0) {
    return {
      indifferenceEbitCr: null,
      epsAtIndifference: null,
      dominantPlanAbove: 'Invalid share count',
      dominantPlanBelow: 'Invalid share count',
      workingNotes: [],
    };
  }

  // EPS = m * EBIT - c
  const m1 = (1 - t1) / debtPlan.sharesCr;
  const c1 = (debtPlan.interest * (1 - t1) + debtPlan.prefDiv) / debtPlan.sharesCr;
  const m2 = (1 - t2) / equityPlan.sharesCr;
  const c2 = (equityPlan.interest * (1 - t2) + equityPlan.prefDiv) / equityPlan.sharesCr;

  const slopeDiff = m1 - m2;
  if (Math.abs(slopeDiff) < 1e-9) {
    return {
      indifferenceEbitCr: null,
      epsAtIndifference: null,
      dominantPlanAbove: c1 < c2 ? name1 : name2,
      dominantPlanBelow: c1 < c2 ? name1 : name2,
      workingNotes: [
        {
          key: 'indifferenceEbitCr',
          ...ICAI_FORMULA_REFERENCE.indifferenceEbitCr,
          substitution: 'Lines are parallel (equal tax-adjusted share slopes); no crossover point.',
          value: null,
          unit: 'INR Cr',
        },
      ],
    };
  }

  const indiffEbitRaw = (c1 - c2) / slopeDiff;
  const epsRaw = m1 * indiffEbitRaw - c1;
  const indifferenceEbitCr = round2(indiffEbitRaw);
  const epsAtIndifference = round2(epsRaw);

  const dominantPlanAbove = m1 > m2 ? name1 : name2;
  const dominantPlanBelow = m1 > m2 ? name2 : name1;

  return {
    indifferenceEbitCr,
    epsAtIndifference,
    dominantPlanAbove,
    dominantPlanBelow,
    workingNotes: [
      {
        key: 'indifferenceEbitCr',
        ...ICAI_FORMULA_REFERENCE.indifferenceEbitCr,
        substitution: `[(EBIT - ${fmt(debtPlan.interest)})(1 - ${fmt(t1)}) - ${fmt(debtPlan.prefDiv)}] / ${fmt(debtPlan.sharesCr)} = [(EBIT - ${fmt(equityPlan.interest)})(1 - ${fmt(t2)}) - ${fmt(equityPlan.prefDiv)}] / ${fmt(equityPlan.sharesCr)}`,
        value: indifferenceEbitCr,
        unit: 'INR Cr',
      },
      {
        key: 'epsAtIndifference',
        label: 'EPS at Indifference EBIT',
        formula: '[(EBIT* - I)(1 - t) - PD] / N',
        substitution: `[(${fmt(indifferenceEbitCr)} - ${fmt(debtPlan.interest)})(1 - ${fmt(t1)}) - ${fmt(debtPlan.prefDiv)}] / ${fmt(debtPlan.sharesCr)}`,
        value: epsAtIndifference,
        unit: 'INR/sh',
      },
    ],
  };
}

export function computeLeverages(input: LeverageInput): LeverageResult {
  const taxDec = Math.max(0, Math.min(99, input.taxRatePct)) / 100;
  const contribution = input.sales - input.variableCost;
  const ebit = contribution - input.fixedCost;
  const ebt = ebit - input.interest;
  const tax = Math.max(0, ebt) * taxDec;
  const pat = ebt - tax;
  const earningsAvailableToEquity = pat - input.prefDiv;

  const prefDivGrossedUp = input.prefDiv / (1 - taxDec);
  const dflDenom = ebt - prefDivGrossedUp;

  const dolRaw = safeDiv(contribution, ebit);
  const dflRaw = safeDiv(ebit, dflDenom);
  const dclRaw = dolRaw !== null && dflRaw !== null ? dolRaw * dflRaw : null;

  const res: LeverageResult = {
    contribution: round2(contribution),
    ebit: round2(ebit),
    ebt: round2(ebt),
    tax: round2(tax),
    pat: round2(pat),
    earningsAvailableToEquity: round2(earningsAvailableToEquity),
    dol: dolRaw === null ? null : round2(dolRaw),
    dfl: dflRaw === null ? null : round2(dflRaw),
    dcl: dclRaw === null ? null : round2(dclRaw),
    ebitEpsIndifference,
    workingNotes: [],
  };

  res.workingNotes = [
    {
      key: 'contribution',
      ...ICAI_FORMULA_REFERENCE.contribution,
      substitution: `${fmt(input.sales)} - ${fmt(input.variableCost)}`,
      value: res.contribution,
      unit: 'INR Cr',
    },
    {
      key: 'ebit',
      ...ICAI_FORMULA_REFERENCE.ebit,
      substitution: `${fmt(contribution)} - ${fmt(input.fixedCost)}`,
      value: res.ebit,
      unit: 'INR Cr',
    },
    {
      key: 'ebt',
      ...ICAI_FORMULA_REFERENCE.ebt,
      substitution: `${fmt(ebit)} - ${fmt(input.interest)}`,
      value: res.ebt,
      unit: 'INR Cr',
    },
    {
      key: 'dol',
      ...ICAI_FORMULA_REFERENCE.dol,
      substitution: `${fmt(contribution)} / ${fmt(ebit)}`,
      value: res.dol,
      unit: 'x',
    },
    {
      key: 'dfl',
      ...ICAI_FORMULA_REFERENCE.dfl,
      substitution:
        input.prefDiv > 0
          ? `${fmt(ebit)} / (${fmt(ebit)} - ${fmt(input.interest)} - ${fmt(input.prefDiv)}/(1 - ${fmt(taxDec)}))`
          : `${fmt(ebit)} / (${fmt(ebit)} - ${fmt(input.interest)})`,
      value: res.dfl,
      unit: 'x',
    },
    {
      key: 'dcl',
      ...ICAI_FORMULA_REFERENCE.dcl,
      substitution: `${fmt(res.dol)} × ${fmt(res.dfl)}`,
      value: res.dcl,
      unit: 'x',
    },
  ];

  return res;
}

// ---------------------------------------------------------------------------
// 4. Calculation Chain Grader
// ---------------------------------------------------------------------------

export interface MetricDiagnostic {
  key: string;
  label: string;
  playerValue: number | null;
  expectedValue: number;
  errorPct: number | null;
  passed: boolean;
  formula: string;
  feedback: string;
}

export interface CalculationGradeResult {
  accuracyScore: number; // 0–100
  correctCount: number;
  totalCount: number;
  tolerancePct: number;
  diagnostics: MetricDiagnostic[];
}

/**
 * Scores a student's multi-step calculation chain against expected values
 * with configurable relative percentage tolerance (default `1.0%`) and
 * returns exact Standard Exam Formula feedback wherever an answer missed.
 */
export function gradeCalculationChain(
  playerInputs: Readonly<Record<string, number | null | undefined>>,
  expectedValues: Readonly<Record<string, number | null | undefined>>,
  tolerancePct = 1.0
): CalculationGradeResult {
  const safeTolerance = Math.max(0, tolerancePct);
  const diagnostics: MetricDiagnostic[] = [];
  let correctCount = 0;

  for (const [key, expected] of Object.entries(expectedValues)) {
    if (expected === null || expected === undefined || !Number.isFinite(expected)) {
      continue;
    }
    const rawPlayer = playerInputs[key];
    const playerValue =
      typeof rawPlayer === 'number' && Number.isFinite(rawPlayer) ? rawPlayer : null;
    const ref = ICAI_FORMULA_REFERENCE[key] ?? {
      label: key,
      formula: 'Verify exact Syllabus Convention formula and rounding.',
    };

    if (playerValue === null) {
      diagnostics.push({
        key,
        label: ref.label,
        playerValue: null,
        expectedValue: round2(expected),
        errorPct: null,
        passed: false,
        formula: ref.formula,
        feedback: `Missing ${ref.label}. Expected ${round2(expected)} using: ${ref.formula}.`,
      });
      continue;
    }

    const absDiff = Math.abs(playerValue - expected);
    const errorPct =
      Math.abs(expected) < 1e-6
        ? round2(absDiff * 100)
        : round2((absDiff / Math.abs(expected)) * 100);
    const passed =
      Math.abs(expected) < 1e-6
        ? absDiff <= 0.01
        : errorPct <= safeTolerance || absDiff <= 0.01;

    if (passed) {
      correctCount += 1;
    }

    diagnostics.push({
      key,
      label: ref.label,
      playerValue: round2(playerValue),
      expectedValue: round2(expected),
      errorPct,
      passed,
      formula: ref.formula,
      feedback: passed
        ? `${ref.label} accurate (within ${safeTolerance}% tolerance).`
        : `${ref.label} off by ${errorPct.toFixed(2)}% (entered ${round2(playerValue)}, expected ${round2(expected)}). Standard Exam Formula: ${ref.formula}.`,
    });
  }

  const totalCount = diagnostics.length;
  const accuracyScore =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;

  return {
    accuracyScore,
    correctCount,
    totalCount,
    tolerancePct: safeTolerance,
    diagnostics,
  };
}
