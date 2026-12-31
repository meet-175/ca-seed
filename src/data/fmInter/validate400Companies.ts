/**
 * Full 400-Company Data Integrity & Financial Reconciliation Auditor.
 *
 * Runnable directly via:
 *   npx tsx src/data/fmInter/validate400Companies.ts
 *
 * Assertions checked for ALL 400 companies (`FM-001`..`FM-400`):
 *   1. Exact count = 400, unique IDs (`FM-001`..`FM-400`), unique names & tickers.
 *   2. 3-year Balance Sheet equation reconciles:
 *      `Assets (Fixed + Current) === Debt + Equity + CurrentLiabilities` (tol <= 0.02 Cr)
 *      plus positive core line items & `marketCapCr === sharesCr * sharePrice`.
 *   3. Exact financial ratio, WACC (CAPM/Kd), DOL/DFL, and Operating Cycle / CCC
 *      reconciliation against raw financials using `fmMathEngine`.
 *   4. Outcome probability distributions sum to 1.00 (tol <= 0.01) and stay non-negative.
 *   5. Fraudulent companies carry >= 2 total red flags (visible + hidden).
 *   6. Turnaround / cash-burn companies carry valid runway & monthly burn figures.
 */

import {
  computeCostOfCapital,
  computeFinancialRatios,
  computeLeverages,
} from '../../components/fm-inter/engine/fmMathEngine';
import { computeRunwayMonths } from '../../components/fm-inter/engine/holdMemoEngine';
import type { CompanyRecord } from '../../types/fmInter/core';
import { validateCompanyRecord } from './companyFactory';
import { ALL_400_COMPANIES, getCompanyById } from './companyRegistry';

export interface AuditFailure {
  companyId: string;
  check:
    | 'REGISTRY_UNIQUENESS'
    | 'BALANCE_SHEET'
    | 'MARKET_CAP'
    | 'RATIOS'
    | 'WACC'
    | 'LEVERAGE'
    | 'OPERATING_CYCLE'
    | 'PROBABILITY'
    | 'FRAUD_RED_FLAGS'
    | 'TURNAROUND_RUNWAY'
    | 'FACTORY_BASE';
  message: string;
}

export interface Full400AuditReport {
  passed: boolean;
  totalCompanies: number;
  uniqueIds: number;
  uniqueNames: number;
  uniqueTickers: number;
  capCounts: Record<string, number>;
  latentCounts: Record<string, number>;
  messyDataCount: number;
  fraudCount: number;
  lossMakingCount: number;
  cashBurnTurnaroundCount: number;
  failureCount: number;
  failures: AuditFailure[];
}

function approxEq(a: number, b: number, tol: number): boolean {
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= tol;
}

export function runFull400Audit(
  companies: readonly CompanyRecord[] = ALL_400_COMPANIES
): Full400AuditReport {
  const failures: AuditFailure[] = [];

  // 1. Registry uniqueness & sequential IDs FM-001..FM-400
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();
  const seenTickers = new Set<string>();

  if (companies.length !== 400) {
    failures.push({
      companyId: 'REGISTRY',
      check: 'REGISTRY_UNIQUENESS',
      message: `Expected exactly 400 companies, found ${companies.length}.`,
    });
  }

  for (let i = 1; i <= 400; i++) {
    const expectedId = `FM-${String(i).padStart(3, '0')}`;
    const found = getCompanyById(expectedId);
    if (!found) {
      failures.push({
        companyId: expectedId,
        check: 'REGISTRY_UNIQUENESS',
        message: `Missing sequential ID ${expectedId}.`,
      });
    }
  }

  const capCounts: Record<string, number> = { LARGE: 0, MID: 0, SMALL: 0 };
  const latentCounts: Record<string, number> = {
    GOOD: 0,
    AVERAGE: 0,
    WEAK: 0,
    FRAUDULENT: 0,
  };
  let messyDataCount = 0;
  let fraudCount = 0;
  let lossMakingCount = 0;
  let cashBurnTurnaroundCount = 0;

  for (const company of companies) {
    capCounts[company.capBucket] = (capCounts[company.capBucket] ?? 0) + 1;
    latentCounts[company.latentQuality] = (latentCounts[company.latentQuality] ?? 0) + 1;
    if (company.messyDataDiscrepancies.length > 0) messyDataCount++;
    if (company.latentQuality === 'FRAUDULENT') fraudCount++;
    if (company.financials3Y[2].pat < 0) lossMakingCount++;

    // Unique ID, Name, Ticker
    if (seenIds.has(company.id)) {
      failures.push({
        companyId: company.id,
        check: 'REGISTRY_UNIQUENESS',
        message: `Duplicate company ID: ${company.id}`,
      });
    }
    seenIds.add(company.id);

    const normName = company.name.trim().toLowerCase();
    if (seenNames.has(normName)) {
      failures.push({
        companyId: company.id,
        check: 'REGISTRY_UNIQUENESS',
        message: `Duplicate company name: "${company.name}"`,
      });
    }
    seenNames.add(normName);

    const normTicker = company.ticker.trim().toUpperCase();
    if (seenTickers.has(normTicker)) {
      failures.push({
        companyId: company.id,
        check: 'REGISTRY_UNIQUENESS',
        message: `Duplicate ticker: "${company.ticker}"`,
      });
    }
    seenTickers.add(normTicker);

    // Base factory validation
    const baseCheck = validateCompanyRecord(company);
    if (!baseCheck.valid) {
      for (const err of baseCheck.errors) {
        failures.push({
          companyId: company.id,
          check: 'FACTORY_BASE',
          message: err,
        });
      }
    }

    // 2. 3-year Balance Sheet equation check
    const fixedAssets3Y = company.caFinalExtensionHooks?.reconciledFixedAssets3Y as
      | [number, number, number]
      | undefined;

    if (!fixedAssets3Y || fixedAssets3Y.length !== 3) {
      failures.push({
        companyId: company.id,
        check: 'BALANCE_SHEET',
        message: 'Missing 3-year reconciledFixedAssets3Y hook.',
      });
    } else {
      company.financials3Y.forEach((yr, idx) => {
        const fixedAssets = fixedAssets3Y[idx];
        const totalAssets = fixedAssets + yr.currentAssets;
        const totalClaims = yr.totalDebt + yr.equity + yr.currentLiabilities;
        if (!approxEq(totalAssets, totalClaims, 0.02)) {
          failures.push({
            companyId: company.id,
            check: 'BALANCE_SHEET',
            message: `${yr.fiscalYear}: Assets (${totalAssets.toFixed(2)}) != Debt+Equity+CL (${totalClaims.toFixed(2)}).`,
          });
        }
        if (fixedAssets <= 0 || yr.currentAssets <= 0 || yr.currentLiabilities <= 0) {
          failures.push({
            companyId: company.id,
            check: 'BALANCE_SHEET',
            message: `${yr.fiscalYear}: Non-positive balance-sheet block (FA=${fixedAssets}, CA=${yr.currentAssets}, CL=${yr.currentLiabilities}).`,
          });
        }
        if (!Number.isFinite(yr.cfo) || !Number.isFinite(yr.pat) || !Number.isFinite(yr.ebit)) {
          failures.push({
            companyId: company.id,
            check: 'BALANCE_SHEET',
            message: `${yr.fiscalYear}: Non-finite income/cashflow line item.`,
          });
        }
      });
    }

    // Market cap check
    const latest = company.financials3Y[2];
    const expectedMcap = latest.sharesCr * latest.sharePrice;
    if (!approxEq(company.marketCapCr, expectedMcap, 0.5)) {
      failures.push({
        companyId: company.id,
        check: 'MARKET_CAP',
        message: `marketCapCr (${company.marketCapCr}) != sharesCr*sharePrice (${expectedMcap.toFixed(2)}).`,
      });
    }

    // 3. Ratios, Operating Cycle / CCC, WACC, DOL/DFL reconciliation
    const latestFixed = fixedAssets3Y ? fixedAssets3Y[2] : 0;
    const totalAssetsLatest = latestFixed + latest.currentAssets;
    const cogsProxy = Math.max(latest.revenue * 0.35, latest.revenue - latest.ebitda);
    const ratios = computeFinancialRatios({
      ...latest,
      totalAssets: totalAssetsLatest,
      cogs: cogsProxy,
      depreciation: Math.max(0, latest.ebitda - latest.ebit),
    });

    // Reconcile Current Ratio
    const expectedCR = latest.currentAssets / latest.currentLiabilities;
    if (ratios.currentRatio === null || !approxEq(ratios.currentRatio, expectedCR, 0.02)) {
      failures.push({
        companyId: company.id,
        check: 'RATIOS',
        message: `Current ratio mismatch: engine=${ratios.currentRatio}, raw=${expectedCR.toFixed(3)}.`,
      });
    }

    // Reconcile ROCE against companyFactory hook
    const expectedRoce = (latest.ebit / Math.max(1, latest.equity + latest.totalDebt)) * 100;
    const hookRoce = company.caFinalExtensionHooks?.rocePct;
    if (
      ratios.rocePct === null ||
      !approxEq(ratios.rocePct, expectedRoce, 0.05) ||
      (typeof hookRoce === 'number' && !approxEq(hookRoce, expectedRoce, 0.05))
    ) {
      failures.push({
        companyId: company.id,
        check: 'RATIOS',
        message: `ROCE mismatch: engine=${ratios.rocePct}, hook=${String(hookRoce)}, raw=${expectedRoce.toFixed(2)}.`,
      });
    }

    // Reconcile Debt/Equity
    const expectedDE = latest.totalDebt / latest.equity;
    if (ratios.debtEquity === null || !approxEq(ratios.debtEquity, expectedDE, 0.02)) {
      failures.push({
        companyId: company.id,
        check: 'RATIOS',
        message: `Debt/Equity mismatch: engine=${ratios.debtEquity}, raw=${expectedDE.toFixed(3)}.`,
      });
    }

    // Reconcile Operating Cycle & Cash Conversion Cycle
    const expectedDebtorDays = (latest.receivables / latest.revenue) * 365;
    const expectedInvDays = (latest.inventory / cogsProxy) * 365;
    const expectedPayDays = (latest.payables / cogsProxy) * 365;
    const expectedOpCycle = expectedDebtorDays + expectedInvDays;
    const expectedCcc = expectedOpCycle - expectedPayDays;

    if (
      ratios.operatingCycleDays === null ||
      ratios.cashConversionCycleDays === null ||
      !approxEq(ratios.operatingCycleDays, expectedOpCycle, 0.2) ||
      !approxEq(ratios.cashConversionCycleDays, expectedCcc, 0.2)
    ) {
      failures.push({
        companyId: company.id,
        check: 'OPERATING_CYCLE',
        message: `OC/CCC mismatch: engine=(${ratios.operatingCycleDays}, ${ratios.cashConversionCycleDays}), raw=(${expectedOpCycle.toFixed(2)}, ${expectedCcc.toFixed(2)}).`,
      });
    }

    // Reconcile WACC vs derivedWaccPct / Ke CAPM hook
    const rfPct = typeof company.caFinalExtensionHooks?.riskFreePct === 'number'
      ? company.caFinalExtensionHooks.riskFreePct
      : 6.95;
    const erpPct = typeof company.caFinalExtensionHooks?.equityRiskPremiumPct === 'number'
      ? company.caFinalExtensionHooks.equityRiskPremiumPct
      : 6.0;
    const beta = typeof company.caFinalExtensionHooks?.beta === 'number'
      ? company.caFinalExtensionHooks.beta
      : 1.0;
    const preTaxKdPct = latest.totalDebt > 0
      ? (latest.interest / latest.totalDebt) * 100
      : 8.5;

    const waccRes = computeCostOfCapital({
      debtMarketVal: latest.totalDebt,
      equityMarketVal: company.marketCapCr,
      prefMarketVal: 0,
      preTaxKdPct,
      taxRatePct: 25.17,
      riskFreePct: rfPct,
      beta,
      marketReturnPct: rfPct + erpPct,
      prefDivPct: 0,
      floatationCostPct: 0,
      rocePct: ratios.rocePct ?? undefined,
    });

    if (!approxEq(waccRes.keCapm, company.dividendPolicy.costOfEquityPct, 0.05)) {
      failures.push({
        companyId: company.id,
        check: 'WACC',
        message: `Ke CAPM mismatch: engine=${waccRes.keCapm}, dividendPolicy.costOfEquityPct=${company.dividendPolicy.costOfEquityPct}.`,
      });
    }
    const hookWacc = company.caFinalExtensionHooks?.derivedWaccPct;
    if (
      !Number.isFinite(waccRes.waccMarketValue) ||
      waccRes.waccMarketValue <= 0 ||
      waccRes.waccMarketValue > 35 ||
      (typeof hookWacc === 'number' && !approxEq(hookWacc, waccRes.waccMarketValue, 0.5))
    ) {
      failures.push({
        companyId: company.id,
        check: 'WACC',
        message: `WACC anomaly: engine=${waccRes.waccMarketValue}, hook=${String(hookWacc)}.`,
      });
    }

    // Reconcile DOL / DFL using derived contribution = revenue - cogsProxy, fixedCost = contribution - ebit
    const variableCost = Math.min(cogsProxy, latest.revenue * 0.99);
    const contribution = latest.revenue - variableCost;
    const fixedCost = contribution - latest.ebit;
    const levRes = computeLeverages({
      sales: latest.revenue,
      variableCost,
      fixedCost,
      interest: latest.interest,
      prefDiv: 0,
      taxRatePct: 25.17,
    });

    if (!approxEq(levRes.ebit, latest.ebit, 0.05)) {
      failures.push({
        companyId: company.id,
        check: 'LEVERAGE',
        message: `Leverage EBIT mismatch: engine=${levRes.ebit}, raw=${latest.ebit}.`,
      });
    }
    if (Math.abs(latest.ebit) > 0.01) {
      const expectedDol = contribution / latest.ebit;
      if (levRes.dol === null || !approxEq(levRes.dol, expectedDol, 0.05)) {
        failures.push({
          companyId: company.id,
          check: 'LEVERAGE',
          message: `DOL mismatch: engine=${levRes.dol}, raw=${expectedDol.toFixed(3)}.`,
        });
      }
    }
    const ebt = latest.ebit - latest.interest;
    if (Math.abs(ebt) > 0.01) {
      const expectedDfl = latest.ebit / ebt;
      if (levRes.dfl === null || !approxEq(levRes.dfl, expectedDfl, 0.05)) {
        failures.push({
          companyId: company.id,
          check: 'LEVERAGE',
          message: `DFL mismatch: engine=${levRes.dfl}, raw=${expectedDfl.toFixed(3)}.`,
        });
      }
    }

    // 4. Outcome probability distribution check
    const dist = company.baseOutcomeDistribution;
    const values = [
      dist.SUPER_RETURN,
      dist.EXPECTED_RETURN,
      dist.BELOW_EXPECTED,
      dist.FRAUD,
    ];
    if (values.some((v) => !Number.isFinite(v) || v < 0 || v > 1)) {
      failures.push({
        companyId: company.id,
        check: 'PROBABILITY',
        message: `Invalid probability bucket value: ${JSON.stringify(dist)}.`,
      });
    }
    const sum = values.reduce((a, b) => a + b, 0);
    if (!approxEq(sum, 1.0, 0.01)) {
      failures.push({
        companyId: company.id,
        check: 'PROBABILITY',
        message: `Outcome probabilities sum to ${sum.toFixed(4)} != 1.00.`,
      });
    }

    // 5. Fraudulent companies must have >= 2 red flags (visible + hidden)
    const totalRedFlags =
      company.redFlags.visible.length + company.redFlags.hiddenUntilAnalysis.length;
    if (company.latentQuality === 'FRAUDULENT' && totalRedFlags < 2) {
      failures.push({
        companyId: company.id,
        check: 'FRAUD_RED_FLAGS',
        message: `FRAUDULENT issuer has only ${totalRedFlags} red flag(s); minimum required is 2.`,
      });
    }

    // 6. Turnaround / cash-burn runway verification
    const hooks = company.caFinalExtensionHooks;
    const hasBurnMeta =
      hooks?.isCashBurningTurnaround === true ||
      typeof hooks?.monthlyCashBurnCr === 'number';
    if (hasBurnMeta) {
      cashBurnTurnaroundCount++;
      const burn = hooks?.monthlyCashBurnCr;
      const runway = hooks?.runwayMonths;
      if (typeof burn !== 'number' || !Number.isFinite(burn) || burn <= 0) {
        failures.push({
          companyId: company.id,
          check: 'TURNAROUND_RUNWAY',
          message: `Invalid monthlyCashBurnCr (${String(burn)}).`,
        });
      } else {
        const expectedRunway = computeRunwayMonths(latest.cash, burn);
        if (
          typeof runway !== 'number' ||
          !Number.isFinite(runway) ||
          runway < 0 ||
          !approxEq(runway, expectedRunway, 0.5)
        ) {
          failures.push({
            companyId: company.id,
            check: 'TURNAROUND_RUNWAY',
            message: `Runway mismatch: hook=${String(runway)}, expected=${expectedRunway} (cash=${latest.cash}, burn=${burn}).`,
          });
        }
      }
    } else if (latest.pat < 0 && latest.cfo < 0) {
      // Loss & negative-CFO turnaround companies must yield a valid positive runway when estimated from CFO burn.
      const impliedMonthlyBurn = Math.abs(latest.cfo) / 12;
      const impliedRunway = computeRunwayMonths(latest.cash, impliedMonthlyBurn);
      if (!Number.isFinite(impliedRunway) || impliedRunway < 0) {
        failures.push({
          companyId: company.id,
          check: 'TURNAROUND_RUNWAY',
          message: `Invalid implied runway for loss-making negative-CFO issuer (cash=${latest.cash}, cfo=${latest.cfo}).`,
        });
      }
    }
  }

  return {
    passed: failures.length === 0,
    totalCompanies: companies.length,
    uniqueIds: seenIds.size,
    uniqueNames: seenNames.size,
    uniqueTickers: seenTickers.size,
    capCounts,
    latentCounts,
    messyDataCount,
    fraudCount,
    lossMakingCount,
    cashBurnTurnaroundCount,
    failureCount: failures.length,
    failures,
  };
}

// Run as CLI when executed directly via `npx tsx src/data/fmInter/validate400Companies.ts`
const isDirectRun =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.includes('validate400Companies');

if (isDirectRun) {
  const report = runFull400Audit();
  console.log(
    JSON.stringify(
      {
        passed: report.passed,
        totalCompanies: report.totalCompanies,
        uniqueIds: report.uniqueIds,
        uniqueNames: report.uniqueNames,
        uniqueTickers: report.uniqueTickers,
        capCounts: report.capCounts,
        latentCounts: report.latentCounts,
        messyDataCount: report.messyDataCount,
        fraudCount: report.fraudCount,
        lossMakingCount: report.lossMakingCount,
        cashBurnTurnaroundCount: report.cashBurnTurnaroundCount,
        failureCount: report.failureCount,
        sampleFailures: report.failures.slice(0, 40),
      },
      null,
      2
    )
  );
  if (!report.passed) {
    process.exit(1);
  }
}
