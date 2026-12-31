/**
 * Programmatic Company Builder & Accounting Reconciler (`fmInter`).
 *
 * `buildCompany(spec)` converts compact 3-year accounting assumptions into a
 * fully reconciled `CompanyRecord` where:
 *   - `EBIT = EBITDA - Depreciation`
 *   - `PAT = (EBIT - Interest) - Tax`
 *   - `CFO = PAT + Depreciation - ΔWorkingCapital + accrualAdjustment`
 *   - `Assets (Fixed + Current) === Liabilities (TotalDebt + CurrentLiabilities) + Equity`
 *   - `marketCapCr === sharesCr * sharePrice`
 *   - `dividendPolicy` (Walter signal, Gordon growth, CAPM Ke, FCF coverage warning)
 *   - `capexProposal.expectedIrrPct` solved numerically to match cash flows
 *   - `baseOutcomeDistribution` strictly normalized to sum to 1.0000
 */

import type {
  AnnualFinancials,
  CapBucket,
  CapexFundingMix,
  CapexProposal,
  CompanyRecord,
  CorporateEvent,
  CorporateEventType,
  DataDiscrepancySeverity,
  DividendPolicy,
  DividendPolicyType,
  FactorTag,
  FinancialMetricKey,
  LatentQuality,
  MessyDataDiscrepancy,
  OutcomeDistribution,
  RedFlagCategory,
  RedFlagItem,
  TurnaroundQuality,
} from '../../types/fmInter/core';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const DEFAULT_FISCAL_YEARS: readonly [string, string, string] = [
  'FY2023-24',
  'FY2024-25',
  'FY2025-26',
];

const DEFAULT_RISK_FREE_PCT = 6.95;
const DEFAULT_ERP_PCT = 6.0;
const DEFAULT_TAX_RATE_PCT = 25.17; // Indian corporate tax regime u/s 115BAA

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export type NormalizedLeverageSector =
  | 'BANK'
  | 'NBFC'
  | 'INFRA'
  | 'REAL_ESTATE'
  | 'POWER'
  | 'CEMENT'
  | 'BROKERAGE'
  | 'CYCLICAL_FLOAT'
  | 'OTHER';

export function normalizeSector(
  sector: string,
  subSector?: string
): NormalizedLeverageSector {
  const combined = `${sector} ${subSector ?? ''}`.toUpperCase();
  if (/\bBANKS?\b|\bBANKING\b/.test(combined)) return 'BANK';
  if (/\bNBFC|\bMICRO[\s-]?FINANCE|\bMICROCREDIT|\bMFI\b|\bHOUSING\s+FINANCE|\bHFC\b/.test(combined)) {
    return 'NBFC';
  }
  if (/\bREAL[\s_-]*ESTATE\b|\bREIT/.test(combined)) return 'REAL_ESTATE';
  if (/\bPOWER\b|\bRENEWABLE|\bSOLAR\b|\bWIND\b|\bENERGY\s+GENERATION|\bTRANSMISSION\b/.test(combined)) {
    return 'POWER';
  }
  if (/\bINFRA|\bROADS?\b|\bHIGHWAYS?\b|\bEPC\b|\bPORTS?\b|\bAIRPORTS?\b|\bLOGISTICS\b/.test(combined)) {
    return 'INFRA';
  }
  if (/\bCEMENT\b/.test(combined)) return 'CEMENT';
  if (/\bWEALTH\b|\bBROKING\b|\bBROKERAGE\b/.test(combined)) return 'BROKERAGE';
  if (/\bMETALS?\b|\bHOTELS?\b|\bAVIATION\b|\bTURNAROUND|\bOIL\s*&\s*GAS\b/.test(combined)) {
    return 'CYCLICAL_FLOAT';
  }
  return 'OTHER';
}

const FIXED_NBFC_PATTERN =
  /vehicle|gold|home|housing|microfinance|micro-?finance|microcredit|mfi|retail|consumer|tractor|fleet|livelihood/i;

function resolveLeverageType(
  spec: CompanyBuildSpec,
  derivedTotalDebt: number,
  derivedEquity: number,
  derivedCapex: number,
  derivedRevenue: number
): {
  leverageType: CompanyRecord['leverageType'];
  reason: 'EXPLICIT' | 'DEBT_FREE_NONE' | 'SECTOR_DEFAULT' | 'FALLBACK_MIXED';
} {
  // 1. Explicit override wins
  if (spec.leverageType) {
    return { leverageType: spec.leverageType, reason: 'EXPLICIT' };
  }

  // 2. Debt-free / near-debt-free
  const deRatio = derivedTotalDebt / Math.max(1, derivedEquity);
  if (derivedTotalDebt <= 0 || deRatio < 0.05) {
    return { leverageType: 'NONE', reason: 'DEBT_FREE_NONE' };
  }

  // 3. Sector-based defaults
  const sectorNorm = normalizeSector(spec.sector, spec.subSector);
  if (sectorNorm === 'BANK') {
    return { leverageType: 'FLOATING', reason: 'SECTOR_DEFAULT' };
  }
  if (sectorNorm === 'NBFC') {
    const subOrName = `${spec.subSector ?? ''} ${spec.name}`;
    if (FIXED_NBFC_PATTERN.test(subOrName)) {
      return { leverageType: 'FIXED', reason: 'SECTOR_DEFAULT' };
    }
    return { leverageType: 'FLOATING', reason: 'SECTOR_DEFAULT' };
  }
  if (
    sectorNorm === 'INFRA' ||
    sectorNorm === 'REAL_ESTATE' ||
    sectorNorm === 'POWER' ||
    sectorNorm === 'CEMENT' ||
    sectorNorm === 'BROKERAGE' ||
    sectorNorm === 'CYCLICAL_FLOAT'
  ) {
    return { leverageType: 'FLOATING', reason: 'SECTOR_DEFAULT' };
  }

  // 4. Long-term bond / capex-heavy term-funded businesses → FIXED
  const capexToRev = derivedCapex / Math.max(1, derivedRevenue);
  if (capexToRev >= 0.055) {
    return { leverageType: 'FIXED', reason: 'SECTOR_DEFAULT' };
  }

  // 5. Fallback
  return { leverageType: 'MIXED', reason: 'FALLBACK_MIXED' };
}

// ---------------------------------------------------------------------------
// Public Input Types
// ---------------------------------------------------------------------------

export interface CompactYearInput {
  fiscalYear?: string;
  revenue: number;
  ebitdaMarginPct: number;
  /** Depreciation as % of revenue (default 3.8%). */
  depPctOfRev?: number;
  /** Tax rate % applied to positive PBT (default 25.17%). */
  taxRatePct?: number;
  /** Effective interest rate % on totalDebt (default 9.5%). */
  interestRatePct?: number;
  /** Explicit interest expense override if needed. */
  interestOverrideCr?: number;
  /** Total interest-bearing debt (INR Cr). */
  totalDebt: number;
  /** Cash & liquid equivalents (INR Cr). */
  cash: number;
  /** Book Net Worth / Equity (INR Cr). */
  equity: number;
  debtorDays: number;
  inventoryDays: number;
  payableDays: number;
  /** Other current assets as % of revenue (default 2.5%). */
  otherCurrentAssetsPct?: number;
  /** Other current liabilities as % of revenue (default 3.0%). */
  otherCurrentLiabPct?: number;
  /** Maintenance + growth capex (INR Cr). */
  capex: number;
  /** Dividend payout ratio % of positive PAT. */
  payoutRatioPct?: number;
  /** Explicit dividend paid override (allows debt-funded dividend red flags). */
  dividendPaidOverrideCr?: number;
  /** Non-cash accrual distortion in INR Cr (negative lowers CFO vs PAT, e.g. fraud). */
  cfoAccrualDragCr?: number;
  /** Optional share price override for this year (defaults to spec.sharePrice scaled). */
  sharePrice?: number;
}

export interface MessyDataDeltaSpec {
  id?: string;
  /** Which year index to reference (0=FY24, 1=FY25, 2=FY26; default 2). */
  yearIndex?: 0 | 1 | 2;
  metric: FinancialMetricKey;
  /** Percentage difference for Management Deck vs audited (e.g. +14 means +14% higher). */
  managementDeckDeltaPct: number;
  /** Percentage difference for 3rd-party Screener vs audited (e.g. -8 or +11). */
  screenerDeltaPct: number;
  severity?: DataDiscrepancySeverity;
  rootCauseNote: string;
  suspectSource: MessyDataDiscrepancy['suspectSource'];
}

export interface RedFlagSpec {
  id?: string;
  category: RedFlagCategory;
  headline: string;
  detail: string;
  severity: RedFlagItem['severity'];
  evidenceSource: string;
  impactWeight?: number;
  hidden?: boolean;
}

export interface CapexProposalSpec {
  id?: string;
  title: string;
  outlayCr: number;
  durationYears: number;
  annualIncrementalCashFlowsCr: number[];
  salvageValueCr?: number;
  workingCapitalOutlayCr?: number;
  hurdleWaccPct?: number;
  fundingMix: CapexFundingMix;
  isStrategicNecessity?: boolean;
  executionRisk: CapexProposal['executionRisk'];
}

export interface CorporateEventSpec {
  id?: string;
  cycle: number;
  type: CorporateEventType;
  headline: string;
  summary: string;
  sentiment: CorporateEvent['sentiment'];
  priceImpactPct: number;
  requiresAction?: boolean;
}

export interface CompanyBuildSpec {
  id: string;
  name: string;
  ticker: string;
  sector: string;
  subSector?: string;
  capBucket: CapBucket;
  factorTags: FactorTag[];
  /** Optional override for debt interest-rate structure; defaults from debt & sector. */
  leverageType?: CompanyRecord['leverageType'];
  liquidityScore: number;
  sharesCr: number;
  sharePrice: number;
  beta: number;
  riskFreePct?: number;
  erpPct?: number;
  sales3Y: [number, number, number];
  ebitdaMargins3Y: [number, number, number];
  /** Compact inputs for each of the 3 years (oldest → latest). */
  years3Y?: [CompactYearInput, CompactYearInput, CompactYearInput];
  /** Shorthand single-year/trend inputs used when `years3Y` is omitted. */
  debt3Y?: [number, number, number];
  cash3Y?: [number, number, number];
  equity3Y?: [number, number, number];
  debtorDays3Y?: [number, number, number];
  inventoryDays3Y?: [number, number, number];
  payableDays3Y?: [number, number, number];
  capex3Y?: [number, number, number];
  depPctOfRev?: number;
  interestRatePct?: number;
  payoutRatioPct?: number;
  debtFundedDividendCr?: number;
  cfoAccrualDrag3Y?: [number, number, number];
  dividendPolicyType?: DividendPolicyType;
  latentQuality: LatentQuality;
  turnaroundQuality: TurnaroundQuality;
  baseDistributionOverride?: Partial<OutcomeDistribution>;
  messyDataDeltas?: MessyDataDeltaSpec[];
  redFlags?: RedFlagSpec[];
  capexProposal: CapexProposalSpec;
  corporateEvents?: CorporateEventSpec[];
}

export interface CompanyValidationResult {
  valid: boolean;
  errors: string[];
}

// ---------------------------------------------------------------------------
// Internal Math Helpers
// ---------------------------------------------------------------------------

function normalizeDistribution(dist: OutcomeDistribution): OutcomeDistribution {
  const raw = {
    SUPER_RETURN: Math.max(0.01, dist.SUPER_RETURN),
    EXPECTED_RETURN: Math.max(0.01, dist.EXPECTED_RETURN),
    BELOW_EXPECTED: Math.max(0.01, dist.BELOW_EXPECTED),
    FRAUD: Math.max(0.005, dist.FRAUD),
  };
  const sum = raw.SUPER_RETURN + raw.EXPECTED_RETURN + raw.BELOW_EXPECTED + raw.FRAUD;
  const s = round4(raw.SUPER_RETURN / sum);
  const e = round4(raw.EXPECTED_RETURN / sum);
  const b = round4(raw.BELOW_EXPECTED / sum);
  const f = round4(Math.max(0.005, 1 - s - e - b));
  return {
    SUPER_RETURN: s,
    EXPECTED_RETURN: e,
    BELOW_EXPECTED: b,
    FRAUD: f,
  };
}

export function getDefaultBaseDistribution(
  latentQuality: LatentQuality,
  turnaroundQuality: TurnaroundQuality
): OutcomeDistribution {
  const baseByQuality: Record<LatentQuality, OutcomeDistribution> = {
    GOOD: {
      SUPER_RETURN: 0.34,
      EXPECTED_RETURN: 0.50,
      BELOW_EXPECTED: 0.14,
      FRAUD: 0.02,
    },
    AVERAGE: {
      SUPER_RETURN: 0.16,
      EXPECTED_RETURN: 0.54,
      BELOW_EXPECTED: 0.26,
      FRAUD: 0.04,
    },
    WEAK: {
      SUPER_RETURN: 0.09,
      EXPECTED_RETURN: 0.32,
      BELOW_EXPECTED: 0.49,
      FRAUD: 0.10,
    },
    FRAUDULENT: {
      SUPER_RETURN: 0.04,
      EXPECTED_RETURN: 0.14,
      BELOW_EXPECTED: 0.26,
      FRAUD: 0.56,
    },
  };

  const base = { ...baseByQuality[latentQuality] };
  if (latentQuality === 'WEAK') {
    if (turnaroundQuality === 'RECOVERABLE') {
      base.SUPER_RETURN += 0.08;
      base.EXPECTED_RETURN += 0.10;
      base.BELOW_EXPECTED -= 0.15;
      base.FRAUD -= 0.03;
    } else if (turnaroundQuality === 'VALUE_TRAP') {
      base.SUPER_RETURN -= 0.04;
      base.EXPECTED_RETURN -= 0.08;
      base.BELOW_EXPECTED += 0.08;
      base.FRAUD += 0.04;
    }
  }
  return normalizeDistribution(base);
}

function solveIrrPct(
  initialOutlay: number,
  cashFlows: number[],
  salvageValue: number,
  wcRecovery: number
): number {
  if (initialOutlay <= 0 || cashFlows.length === 0) return 0;
  const flows = cashFlows.map((cf, idx) =>
    idx === cashFlows.length - 1 ? cf + salvageValue + wcRecovery : cf
  );

  const npvAt = (r: number): number => {
    let total = -initialOutlay;
    for (let t = 0; t < flows.length; t++) {
      total += flows[t] / Math.pow(1 + r, t + 1);
    }
    return total;
  };

  let lo = -0.6;
  let hi = 1.5;
  let npvLo = npvAt(lo);
  let npvHi = npvAt(hi);
  if (npvLo * npvHi > 0) {
    return round2(npvLo > 0 ? 45 : -25);
  }

  for (let i = 0; i < 60; i++) {
    const mid: number = (lo + hi) / 2;
    const npvMid = npvAt(mid);
    if (Math.abs(npvMid) < 0.001) {
      return round2(mid * 100);
    }
    if (npvLo * npvMid <= 0) {
      hi = mid;
      npvHi = npvMid;
    } else {
      lo = mid;
      npvLo = npvMid;
    }
  }
  return round2(((lo + hi) / 2) * 100);
}

function buildReconciledYear(
  input: CompactYearInput,
  index: 0 | 1 | 2,
  sharesCr: number,
  defaultSharePrice: number,
  prevWorkingCapital: { receivables: number; inventory: number; payables: number } | null
): {
  statement: AnnualFinancials;
  workingCapital: { receivables: number; inventory: number; payables: number };
  depreciationCr: number;
  fixedAssetsCr: number;
  balanceSheetGapCr: number;
} {
  const fiscalYear = input.fiscalYear ?? DEFAULT_FISCAL_YEARS[index];
  const revenue = round2(Math.max(1, input.revenue));
  const ebitda = round2((revenue * input.ebitdaMarginPct) / 100);
  const depPct = input.depPctOfRev ?? 3.8;
  const depreciationCr = round2((revenue * depPct) / 100);
  const ebit = round2(ebitda - depreciationCr);

  const totalDebt = round2(Math.max(0, input.totalDebt));
  const interestRatePct = input.interestRatePct ?? 9.5;
  const interest = round2(
    input.interestOverrideCr !== undefined
      ? Math.max(0, input.interestOverrideCr)
      : (totalDebt * interestRatePct) / 100
  );

  const pbt = round2(ebit - interest);
  const taxRatePct = input.taxRatePct ?? DEFAULT_TAX_RATE_PCT;
  // Loss-making years carry zero current cash tax (conservative IC convention).
  const tax = round2(pbt > 0 ? (pbt * taxRatePct) / 100 : 0);
  const pat = round2(pbt - tax);

  // Cost of goods proxy for inventory & payable days
  const cogs = round2(Math.max(revenue * 0.35, revenue - ebitda));
  const receivables = round2((revenue * input.debtorDays) / 365);
  const inventory = round2((cogs * input.inventoryDays) / 365);
  const payables = round2((cogs * input.payableDays) / 365);

  const cash = round2(Math.max(0.5, input.cash));
  const otherCA = round2((revenue * (input.otherCurrentAssetsPct ?? 2.5)) / 100);
  const otherCL = round2((revenue * (input.otherCurrentLiabPct ?? 3.0)) / 100);
  const currentAssets = round2(cash + receivables + inventory + otherCA);
  const currentLiabilities = round2(Math.max(1, payables + otherCL));

  // Ensure Assets = Liabilities + Equity with positive Net Fixed Assets.
  let equity = round2(Math.max(1, input.equity));
  const minRequiredTotal = currentAssets + revenue * 0.15;
  if (totalDebt + currentLiabilities + equity < minRequiredTotal) {
    equity = round2(minRequiredTotal - totalDebt - currentLiabilities);
  }
  const totalLiabAndEquity = round2(totalDebt + currentLiabilities + equity);
  const fixedAssetsCr = round2(totalLiabAndEquity - currentAssets);
  const totalAssets = round2(fixedAssetsCr + currentAssets);
  const balanceSheetGapCr = round4(totalAssets - totalLiabAndEquity);

  // Exact indirect-method CFO reconciliation
  const wcDelta = prevWorkingCapital
    ? round2(
        receivables -
          prevWorkingCapital.receivables +
          (inventory - prevWorkingCapital.inventory) -
          (payables - prevWorkingCapital.payables)
      )
    : 0;
  const cfo = round2(pat + depreciationCr - wcDelta + (input.cfoAccrualDragCr ?? 0));

  const capex = round2(Math.max(0, input.capex));
  const payoutPct = input.payoutRatioPct ?? 0;
  const dividendPaid = round2(
    input.dividendPaidOverrideCr !== undefined
      ? Math.max(0, input.dividendPaidOverrideCr)
      : pat > 0
        ? (pat * payoutPct) / 100
        : 0
  );

  const priceScale = index === 0 ? 0.84 : index === 1 ? 0.93 : 1.0;
  const sharePrice = round2(input.sharePrice ?? defaultSharePrice * priceScale);

  const statement: AnnualFinancials = {
    fiscalYear,
    revenue,
    ebitda,
    ebit,
    interest,
    pat,
    cfo,
    capex,
    totalDebt,
    cash,
    equity,
    currentAssets,
    currentLiabilities,
    receivables,
    inventory,
    payables,
    dividendPaid,
    sharesCr: round2(sharesCr),
    sharePrice,
  };

  return {
    statement,
    workingCapital: { receivables, inventory, payables },
    depreciationCr,
    fixedAssetsCr,
    balanceSheetGapCr,
  };
}

// ---------------------------------------------------------------------------
// Public Factory Function
// ---------------------------------------------------------------------------

/**
 * Builds a strictly reconciled `CompanyRecord` from compact core accounting inputs.
 */
export function buildCompany(spec: CompanyBuildSpec): CompanyRecord {
  const yearsInput: [CompactYearInput, CompactYearInput, CompactYearInput] =
    spec.years3Y ??
    ([0, 1, 2].map((idx) => {
      const i = idx as 0 | 1 | 2;
      const rev = spec.sales3Y[i];
      return {
        fiscalYear: DEFAULT_FISCAL_YEARS[i],
        revenue: rev,
        ebitdaMarginPct: spec.ebitdaMargins3Y[i],
        depPctOfRev: spec.depPctOfRev ?? 3.8,
        interestRatePct: spec.interestRatePct ?? 9.5,
        totalDebt: spec.debt3Y ? spec.debt3Y[i] : round2(rev * 0.25),
        cash: spec.cash3Y ? spec.cash3Y[i] : round2(rev * 0.08),
        equity: spec.equity3Y ? spec.equity3Y[i] : round2(rev * 0.55),
        debtorDays: spec.debtorDays3Y ? spec.debtorDays3Y[i] : 62,
        inventoryDays: spec.inventoryDays3Y ? spec.inventoryDays3Y[i] : 58,
        payableDays: spec.payableDays3Y ? spec.payableDays3Y[i] : 52,
        capex: spec.capex3Y ? spec.capex3Y[i] : round2(rev * 0.055),
        payoutRatioPct: spec.payoutRatioPct ?? 20,
        dividendPaidOverrideCr:
          i === 2 && spec.debtFundedDividendCr !== undefined
            ? spec.debtFundedDividendCr
            : undefined,
        cfoAccrualDragCr: spec.cfoAccrualDrag3Y ? spec.cfoAccrualDrag3Y[i] : 0,
      };
    }) as [CompactYearInput, CompactYearInput, CompactYearInput]);

  const built0 = buildReconciledYear(yearsInput[0], 0, spec.sharesCr, spec.sharePrice, null);
  const built1 = buildReconciledYear(
    yearsInput[1],
    1,
    spec.sharesCr,
    spec.sharePrice,
    built0.workingCapital
  );
  const built2 = buildReconciledYear(
    yearsInput[2],
    2,
    spec.sharesCr,
    spec.sharePrice,
    built1.workingCapital
  );

  const financials3Y: [AnnualFinancials, AnnualFinancials, AnnualFinancials] = [
    built0.statement,
    built1.statement,
    built2.statement,
  ];
  const latest = financials3Y[2];
  const marketCapCr = round2(latest.sharesCr * latest.sharePrice);

  // --- Dividend Policy ---
  const rfPct = spec.riskFreePct ?? DEFAULT_RISK_FREE_PCT;
  const erpPct = spec.erpPct ?? DEFAULT_ERP_PCT;
  const kePct = round2(rfPct + spec.beta * erpPct);
  const roePct = round2((latest.pat / Math.max(1, latest.equity)) * 100);
  const payoutRatios: [number, number, number] = [
    financials3Y[0].pat > 0
      ? round2((financials3Y[0].dividendPaid / financials3Y[0].pat) * 100)
      : financials3Y[0].dividendPaid > 0
        ? 100
        : 0,
    financials3Y[1].pat > 0
      ? round2((financials3Y[1].dividendPaid / financials3Y[1].pat) * 100)
      : financials3Y[1].dividendPaid > 0
        ? 100
        : 0,
    latest.pat > 0
      ? round2((latest.dividendPaid / latest.pat) * 100)
      : latest.dividendPaid > 0
        ? 100
        : 0,
  ];
  const fcfLatest = round2(latest.cfo - latest.capex);
  const debtFundedWarning = latest.dividendPaid > 0 && latest.dividendPaid > fcfLatest;
  const retentionRatio = clamp(1 - payoutRatios[2] / 100, 0, 1);
  const gordonGrowthPct = round2(Math.max(0, roePct * retentionRatio));
  const walterModelSignal: DividendPolicy['walterModelSignal'] =
    roePct > kePct + 1 ? 'RETAIN' : roePct < kePct - 1 ? 'DISTRIBUTE' : 'INDIFFERENT';

  const policyType: DividendPolicyType =
    spec.dividendPolicyType ??
    (debtFundedWarning
      ? 'DEBT_FUNDED_DIVIDEND'
      : latest.dividendPaid === 0
        ? 'GROWTH_RETENTION'
        : roePct > kePct + 4
          ? 'GROWTH_RETENTION'
          : 'STABLE_PAYOUT');

  const dividendPolicy: DividendPolicy = {
    policyType,
    targetPayoutRatioPct: round2(spec.payoutRatioPct ?? payoutRatios[2]),
    trailing3YPayoutRatiosPct: payoutRatios,
    lastDpsInr: round2(latest.dividendPaid / Math.max(0.01, latest.sharesCr)),
    roePct,
    costOfEquityPct: kePct,
    walterModelSignal,
    gordonGrowthPct,
    debtFundedWarning,
  };

  // --- Capex Proposal ---
  const capSpec = spec.capexProposal;
  const totalOutlay = round2(capSpec.outlayCr + (capSpec.workingCapitalOutlayCr ?? 0));
  const salvageCr = round2(capSpec.salvageValueCr ?? 0);
  const wcRecoveryCr = round2(capSpec.workingCapitalOutlayCr ?? 0);
  const expectedIrrPct = solveIrrPct(
    totalOutlay,
    capSpec.annualIncrementalCashFlowsCr,
    salvageCr,
    wcRecoveryCr
  );
  const debtWeight =
    latest.totalDebt / Math.max(1, latest.totalDebt + marketCapCr);
  const eqWeight = 1 - debtWeight;
  const postTaxKd =
    (spec.interestRatePct ?? 9.5) * (1 - DEFAULT_TAX_RATE_PCT / 100);
  const derivedWacc = round2(eqWeight * kePct + debtWeight * postTaxKd);

  const capexProposal: CapexProposal = {
    id: capSpec.id ?? `${spec.id}-CAPEX-1`,
    title: capSpec.title,
    outlayCr: round2(capSpec.outlayCr),
    durationYears: capSpec.durationYears,
    annualIncrementalCashFlowsCr: capSpec.annualIncrementalCashFlowsCr.map(round2),
    salvageValueCr: salvageCr,
    workingCapitalOutlayCr: wcRecoveryCr,
    expectedIrrPct,
    hurdleWaccPct: round2(capSpec.hurdleWaccPct ?? derivedWacc),
    fundingMix: capSpec.fundingMix,
    isStrategicNecessity: capSpec.isStrategicNecessity ?? false,
    executionRisk: capSpec.executionRisk,
  };

  // --- Messy Data Discrepancies (computed strictly from audited values) ---
  const messyDataDiscrepancies: MessyDataDiscrepancy[] = (spec.messyDataDeltas ?? []).map(
    (delta, idx) => {
      const yrIdx = delta.yearIndex ?? 2;
      const statement = financials3Y[yrIdx];
      const audited = statement[delta.metric];
      const managementDeck = round2(audited * (1 + delta.managementDeckDeltaPct / 100));
      const screener = round2(audited * (1 + delta.screenerDeltaPct / 100));
      const maxAbsPct = Math.max(
        Math.abs(delta.managementDeckDeltaPct),
        Math.abs(delta.screenerDeltaPct)
      );
      const severity: DataDiscrepancySeverity =
        delta.severity ??
        (maxAbsPct >= 14 ? 'CRITICAL' : maxAbsPct >= 8 ? 'MATERIAL' : 'MINOR');
      return {
        id: delta.id ?? `${spec.id}-DISC-${idx + 1}`,
        fiscalYear: statement.fiscalYear,
        metric: delta.metric,
        audited,
        managementDeck,
        screener,
        severity,
        rootCauseNote: delta.rootCauseNote,
        suspectSource: delta.suspectSource,
      };
    }
  );

  // --- Red Flags ---
  const visible: RedFlagItem[] = [];
  const hiddenUntilAnalysis: RedFlagItem[] = [];
  (spec.redFlags ?? []).forEach((rf, idx) => {
    const item: RedFlagItem = {
      id: rf.id ?? `${spec.id}-RF-${idx + 1}`,
      category: rf.category,
      headline: rf.headline,
      detail: rf.detail,
      severity: rf.severity,
      evidenceSource: rf.evidenceSource,
      impactWeight:
        rf.impactWeight ??
        (rf.severity === 'CRITICAL'
          ? 25
          : rf.severity === 'HIGH'
            ? 18
            : rf.severity === 'MEDIUM'
              ? 12
              : 6),
    };
    if (rf.hidden) {
      hiddenUntilAnalysis.push(item);
    } else {
      visible.push(item);
    }
  });

  // --- Corporate Events ---
  const corporateEvents: CorporateEvent[] = (spec.corporateEvents ?? []).map((ev, idx) => ({
    id: ev.id ?? `${spec.id}-EVT-${idx + 1}`,
    cycle: ev.cycle,
    type: ev.type,
    headline: ev.headline,
    summary: ev.summary,
    sentiment: ev.sentiment,
    priceImpactPct: round2(ev.priceImpactPct),
    requiresAction: ev.requiresAction ?? ev.sentiment === 'NEGATIVE',
  }));

  // --- Hidden Base Outcome Distribution ---
  const defaultDist = getDefaultBaseDistribution(spec.latentQuality, spec.turnaroundQuality);
  const baseOutcomeDistribution = spec.baseDistributionOverride
    ? normalizeDistribution({ ...defaultDist, ...spec.baseDistributionOverride })
    : defaultDist;

  // --- Computed Summary Metrics for CA Final extension hook ---
  const capitalEmployed = latest.equity + latest.totalDebt;
  const rocePct = round2((latest.ebit / Math.max(1, capitalEmployed)) * 100);
  const cfoToPatRatio =
    Math.abs(latest.pat) > 0.5 ? round2(latest.cfo / latest.pat) : 0;

  const { leverageType: resolvedLeverageType, reason: leverageTypeReason } =
    resolveLeverageType(
      spec,
      latest.totalDebt,
      latest.equity,
      latest.capex,
      latest.revenue
    );

  return {
    id: spec.id,
    name: spec.name,
    ticker: spec.ticker,
    sector: spec.sector,
    marketCapCr,
    capBucket: spec.capBucket,
    factorTags: spec.factorTags,
    leverageType: resolvedLeverageType,
    liquidityScore: clamp(Math.round(spec.liquidityScore), 1, 100),
    financials3Y,
    messyDataDiscrepancies,
    redFlags: { visible, hiddenUntilAnalysis },
    capexProposal,
    dividendPolicy,
    latentQuality: spec.latentQuality,
    baseOutcomeDistribution,
    turnaroundQuality: spec.turnaroundQuality,
    corporateEvents,
    caFinalExtensionHooks: {
      beta: spec.beta,
      riskFreePct: rfPct,
      equityRiskPremiumPct: erpPct,
      derivedWaccPct: derivedWacc,
      rocePct,
      cfoToPatRatio,
      leverageTypeReason,
      reconciledFixedAssets3Y: [built0.fixedAssetsCr, built1.fixedAssetsCr, built2.fixedAssetsCr],
      balanceSheetGaps3Y: [
        built0.balanceSheetGapCr,
        built1.balanceSheetGapCr,
        built2.balanceSheetGapCr,
      ],
    },
  };
}

/**
 * Verifies exact accounting reconciliation across all 3 statements and
 * ensures probability mass sums strictly to 1.0.
 */
export function validateCompanyRecord(company: CompanyRecord): CompanyValidationResult {
  const errors: string[] = [];
  if (company.financials3Y.length !== 3) {
    errors.push(`${company.id}: expected 3 annual statements.`);
  }
  const distSum =
    company.baseOutcomeDistribution.SUPER_RETURN +
    company.baseOutcomeDistribution.EXPECTED_RETURN +
    company.baseOutcomeDistribution.BELOW_EXPECTED +
    company.baseOutcomeDistribution.FRAUD;
  if (Math.abs(distSum - 1) > 0.01) {
    errors.push(`${company.id}: outcome distribution sums to ${distSum.toFixed(4)} != 1.`);
  }
  const latest = company.financials3Y[2];
  const expectedMcap = round2(latest.sharesCr * latest.sharePrice);
  if (Math.abs(company.marketCapCr - expectedMcap) > 0.5) {
    errors.push(
      `${company.id}: marketCapCr (${company.marketCapCr}) != shares*price (${expectedMcap}).`
    );
  }
  const gaps = company.caFinalExtensionHooks?.balanceSheetGaps3Y as number[] | undefined;
  if (gaps && gaps.some((g) => Math.abs(g) > 0.01)) {
    errors.push(`${company.id}: balance sheet gap detected (${gaps.join(', ')}).`);
  }
  for (const yr of company.financials3Y) {
    if (yr.revenue <= 0 || yr.currentLiabilities <= 0 || yr.equity <= 0) {
      errors.push(`${company.id} (${yr.fiscalYear}): non-positive base line item.`);
    }
  }
  return { valid: errors.length === 0, errors };
}
