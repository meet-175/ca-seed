/**
 * Leverage-Type Diagnostic Script (`fmInter`).
 *
 * Inspects all 400 companies to explain why each received its `leverageType`,
 * flags missed FLOATING sector classifications and missed NONE (D/E < 0.05)
 * companies, and prints distribution statistics.
 *
 * Run via:
 *   npm run diag:leverage
 *   npx tsx src/data/fmInter/leverageDiagnostic.ts
 */

import type { CompanyRecord } from '../../types/fmInter/core';
import { ALL_400_COMPANIES } from './companyRegistry';

export type LeverageAssignmentReason =
  | 'EXPLICIT'
  | 'DEBT_FREE_NONE'
  | 'SECTOR_DEFAULT'
  | 'FALLBACK_MIXED';

export interface LeverageDiagnosticRow {
  id: string;
  name: string;
  sector: string;
  totalDebtCr: number;
  equityCr: number;
  deRatio: number;
  leverageType: CompanyRecord['leverageType'];
  reason: LeverageAssignmentReason;
  capexToRevPct: number;
}

export interface LeverageDiagnosticReport {
  total: number;
  byType: Record<CompanyRecord['leverageType'], number>;
  byReason: Record<LeverageAssignmentReason, number>;
  minDebtCr: number;
  maxDebtCr: number;
  minDeRatio: number;
  maxDeRatio: number;
  debtLt005Count: number;
  missedFloating: LeverageDiagnosticRow[];
  missedNone: LeverageDiagnosticRow[];
  rows: LeverageDiagnosticRow[];
}

const MISSED_FLOATING_PATTERN =
  /\bNBFC|\bBANK|\bINFRA|\bREAL[\s_-]*ESTATE\b|\bPOWER\b|\bROADS?\b|\bEPC\b|\bPORTS?\b|\bRENEWABLE|\bHOUSING\b|\bCEMENT\b|\bWEALTH\b|\bBROKING\b/i;

function inferReason(company: CompanyRecord): LeverageAssignmentReason {
  const hookReason = company.caFinalExtensionHooks?.leverageTypeReason;
  if (
    hookReason === 'EXPLICIT' ||
    hookReason === 'DEBT_FREE_NONE' ||
    hookReason === 'SECTOR_DEFAULT' ||
    hookReason === 'FALLBACK_MIXED'
  ) {
    return hookReason;
  }
  if (company.leverageType === 'NONE') return 'DEBT_FREE_NONE';
  if (company.leverageType === 'FLOATING' || company.leverageType === 'FIXED') {
    return 'SECTOR_DEFAULT';
  }
  return 'FALLBACK_MIXED';
}

export function diagnoseLeverageType(
  companies: readonly CompanyRecord[]
): LeverageDiagnosticReport {
  const byType: Record<CompanyRecord['leverageType'], number> = {
    FLOATING: 0,
    FIXED: 0,
    MIXED: 0,
    NONE: 0,
  };
  const byReason: Record<LeverageAssignmentReason, number> = {
    EXPLICIT: 0,
    DEBT_FREE_NONE: 0,
    SECTOR_DEFAULT: 0,
    FALLBACK_MIXED: 0,
  };

  let minDebtCr = Number.POSITIVE_INFINITY;
  let maxDebtCr = 0;
  let minDeRatio = Number.POSITIVE_INFINITY;
  let maxDeRatio = 0;
  let debtLt005Count = 0;

  const missedFloating: LeverageDiagnosticRow[] = [];
  const missedNone: LeverageDiagnosticRow[] = [];
  const rows: LeverageDiagnosticRow[] = [];

  for (const company of companies) {
    const latest = company.financials3Y[2];
    const totalDebtCr = latest.totalDebt;
    const equityCr = Math.max(1, latest.equity);
    const deRatio = Math.round((totalDebtCr / equityCr) * 1000) / 1000;
    const capexToRevPct = Math.round((latest.capex / Math.max(1, latest.revenue)) * 1000) / 10;
    const reason = inferReason(company);

    minDebtCr = Math.min(minDebtCr, totalDebtCr);
    maxDebtCr = Math.max(maxDebtCr, totalDebtCr);
    minDeRatio = Math.min(minDeRatio, deRatio);
    maxDeRatio = Math.max(maxDeRatio, deRatio);
    if (deRatio < 0.05) debtLt005Count += 1;

    byType[company.leverageType] += 1;
    byReason[reason] += 1;

    const row: LeverageDiagnosticRow = {
      id: company.id,
      name: company.name,
      sector: company.sector,
      totalDebtCr,
      equityCr,
      deRatio,
      leverageType: company.leverageType,
      reason,
      capexToRevPct,
    };
    rows.push(row);

    const isFloatingSector = MISSED_FLOATING_PATTERN.test(company.sector);
    if (
      isFloatingSector &&
      company.leverageType !== 'FLOATING' &&
      company.leverageType !== 'NONE' &&
      // Retail/housing/microfinance/consumer NBFCs intentionally classify as FIXED
      !(
        /NBFC|MICROFINANCE|HOUSING/i.test(company.sector) &&
        company.leverageType === 'FIXED'
      )
    ) {
      missedFloating.push(row);
    }

    if (deRatio < 0.05 && company.leverageType !== 'NONE') {
      missedNone.push(row);
    }
  }

  return {
    total: companies.length,
    byType,
    byReason,
    minDebtCr: Number.isFinite(minDebtCr) ? minDebtCr : 0,
    maxDebtCr,
    minDeRatio: Number.isFinite(minDeRatio) ? minDeRatio : 0,
    maxDeRatio,
    debtLt005Count,
    missedFloating,
    missedNone,
    rows,
  };
}

function runCli(): void {
  const report = diagnoseLeverageType(ALL_400_COMPANIES);

  const sectorBreakdown: Record<string, { total: number; types: Record<string, number> }> = {};
  for (const r of report.rows) {
    if (!sectorBreakdown[r.sector]) {
      sectorBreakdown[r.sector] = { total: 0, types: { FLOATING: 0, FIXED: 0, MIXED: 0, NONE: 0 } };
    }
    sectorBreakdown[r.sector].total += 1;
    sectorBreakdown[r.sector].types[r.leverageType] += 1;
  }

  console.log('=== FM-INTER LEVERAGE TYPE DIAGNOSTIC ===');
  console.log(`Total companies: ${report.total}`);
  console.log('Distribution by leverageType:');
  for (const [k, v] of Object.entries(report.byType)) {
    const pct = ((v / Math.max(1, report.total)) * 100).toFixed(1);
    console.log(`  ${k.padEnd(10)} : ${String(v).padStart(3)} (${pct}%)`);
  }
  console.log('Distribution by assignment reason:');
  for (const [k, v] of Object.entries(report.byReason)) {
    console.log(`  ${k.padEnd(16)} : ${String(v).padStart(3)}`);
  }
  console.log(
    `Debt range (latest FY): min ₹${report.minDebtCr} Cr, max ₹${report.maxDebtCr} Cr`
  );
  console.log(
    `D/E range (latest FY):  min ${report.minDeRatio.toFixed(3)}, max ${report.maxDeRatio.toFixed(3)} (D/E < 0.05 count: ${report.debtLt005Count})`
  );
  console.log(`Missed FLOATING candidates: ${report.missedFloating.length}`);
  if (report.missedFloating.length > 0) {
    for (const r of report.missedFloating.slice(0, 25)) {
      console.log(
        `  - ${r.id} | ${r.sector} | D/E=${r.deRatio} | assigned=${r.leverageType} (${r.reason})`
      );
    }
    if (report.missedFloating.length > 25) {
      console.log(`  ... +${report.missedFloating.length - 25} more`);
    }
  }
  console.log(`Missed NONE candidates (D/E < 0.05): ${report.missedNone.length}`);
  if (report.missedNone.length > 0) {
    for (const r of report.missedNone.slice(0, 25)) {
      console.log(
        `  - ${r.id} | ${r.sector} | debt=₹${r.totalDebtCr} Cr | eq=₹${r.equityCr} Cr | D/E=${r.deRatio} | assigned=${r.leverageType}`
      );
    }
  }
}

const isDirectRun =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.endsWith('leverageDiagnostic.ts');

if (isDirectRun) {
  runCli();
}
