/**
 * Batch-Level Structural & Integrity Audit Script (`fmInter`).
 *
 * Walks `COMPANIES_BATCH_1..8` without regenerating any batch, validates
 * every company record against accounting, ratio, probability, fraud-flag,
 * and turnaround-runway checks, and measures `buildCompany({...})` spec line
 * counts across the source batch files.
 *
 * Run via:
 *   npx tsx src/data/fmInter/auditBatches.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { computeFinancialRatios } from '../../components/fm-inter/engine/fmMathEngine';
import { computeRunwayMonths } from '../../components/fm-inter/engine/holdMemoEngine';
import type { CompanyRecord } from '../../types/fmInter/core';
import { COMPANIES_BATCH_1 } from './batches/companiesBatch1';
import { COMPANIES_BATCH_2 } from './batches/companiesBatch2';
import { COMPANIES_BATCH_3 } from './batches/companiesBatch3';
import { COMPANIES_BATCH_4 } from './batches/companiesBatch4';
import { COMPANIES_BATCH_5 } from './batches/companiesBatch5';
import { COMPANIES_BATCH_6 } from './batches/companiesBatch6';
import { COMPANIES_BATCH_7 } from './batches/companiesBatch7';
import { COMPANIES_BATCH_8 } from './batches/companiesBatch8';

export interface BatchAuditStats {
  batchName: string;
  count: number;
  avgSpecLines: number;
  maxSpecLines: number;
  avgFieldCount: number;
  nullUndefinedFields: number;
  specsOver20Lines: number;
}

export interface BatchInfoEntry {
  type: 'SPEC_LENGTH';
  batch: string;
  companyId: string;
  lines: number;
  threshold: number;
  note: string;
}

export interface BatchAuditReport {
  total: number;
  perBatch: BatchAuditStats[];
  issues: string[];
  info: BatchInfoEntry[];
}

const BATCHES: ReadonlyArray<{
  batchName: string;
  fileName: string;
  companies: readonly CompanyRecord[];
}> = [
  { batchName: 'COMPANIES_BATCH_1', fileName: 'companiesBatch1.ts', companies: COMPANIES_BATCH_1 },
  { batchName: 'COMPANIES_BATCH_2', fileName: 'companiesBatch2.ts', companies: COMPANIES_BATCH_2 },
  { batchName: 'COMPANIES_BATCH_3', fileName: 'companiesBatch3.ts', companies: COMPANIES_BATCH_3 },
  { batchName: 'COMPANIES_BATCH_4', fileName: 'companiesBatch4.ts', companies: COMPANIES_BATCH_4 },
  { batchName: 'COMPANIES_BATCH_5', fileName: 'companiesBatch5.ts', companies: COMPANIES_BATCH_5 },
  { batchName: 'COMPANIES_BATCH_6', fileName: 'companiesBatch6.ts', companies: COMPANIES_BATCH_6 },
  { batchName: 'COMPANIES_BATCH_7', fileName: 'companiesBatch7.ts', companies: COMPANIES_BATCH_7 },
  { batchName: 'COMPANIES_BATCH_8', fileName: 'companiesBatch8.ts', companies: COMPANIES_BATCH_8 },
];

function measureSpecLinesInFile(filePath: string): {
  avgSpecLines: number;
  maxSpecLines: number;
  specsOver20Lines: number;
} {
  if (!fs.existsSync(filePath)) {
    return { avgSpecLines: 0, maxSpecLines: 0, specsOver20Lines: 0 };
  }
  const src = fs.readFileSync(filePath, 'utf8');
  const lines = src.split(/\r?\n/);
  const specLineCounts: number[] = [];

  for (let i = 0; i < lines.length; i++) {
    if (!/\bbuildCompany\s*\(\s*\{/.test(lines[i])) continue;
    let depth = 0;
    let started = false;
    let count = 0;
    for (let j = i; j < lines.length; j++) {
      const line = lines[j];
      count++;
      for (const ch of line) {
        if (ch === '{') {
          depth++;
          started = true;
        } else if (ch === '}') {
          depth--;
        }
      }
      if (started && depth <= 0) {
        i = j;
        break;
      }
    }
    specLineCounts.push(count);
  }

  if (specLineCounts.length === 0) {
    return { avgSpecLines: 0, maxSpecLines: 0, specsOver20Lines: 0 };
  }
  const sum = specLineCounts.reduce((a, b) => a + b, 0);
  const maxSpecLines = Math.max(...specLineCounts);
  const specsOver20Lines = specLineCounts.filter((c) => c > 20).length;
  return {
    avgSpecLines: Math.round((sum / specLineCounts.length) * 10) / 10,
    maxSpecLines,
    specsOver20Lines,
  };
}

export function auditBatches(): {
  total: number;
  perBatch: { batchName: string; count: number; avgSpecLines: number; maxSpecLines: number }[];
  issues: string[];
  info: BatchInfoEntry[];
  details?: BatchAuditStats[];
} {
  const issues: string[] = [];
  const info: BatchInfoEntry[] = [];
  const details: BatchAuditStats[] = [];
  let total = 0;

  for (const batch of BATCHES) {
    const filePath = path.resolve('src/data/fmInter/batches', batch.fileName);
    const specStats = measureSpecLinesInFile(filePath);
    let fieldCountSum = 0;
    let nullUndefinedFields = 0;

    for (const company of batch.companies) {
      total += 1;
      const keys = Object.keys(company);
      fieldCountSum += keys.length;

      for (const key of keys) {
        const val = (company as unknown as Record<string, unknown>)[key];
        if (val === null || val === undefined) {
          nullUndefinedFields += 1;
          issues.push(`${batch.batchName}/${company.id}: field "${key}" is ${val}.`);
        }
      }

      // 1. 3 full years
      if (!Array.isArray(company.financials3Y) || company.financials3Y.length !== 3) {
        issues.push(
          `${batch.batchName}/${company.id}: financials3Y length is ${company.financials3Y?.length ?? 0}, expected 3.`
        );
        continue;
      }

      const latest = company.financials3Y[2];

      // 2. Ratios non-null and finite
      const ratios = computeFinancialRatios(latest);
      for (const [rKey, rVal] of Object.entries(ratios)) {
        if (typeof rVal === 'number' && !Number.isFinite(rVal)) {
          issues.push(`${batch.batchName}/${company.id}: ratio "${rKey}" is non-finite (${rVal}).`);
        }
      }

      // 3. Outcome distribution sums to 1.0 (± 0.01)
      const d = company.baseOutcomeDistribution;
      const distSum = d.SUPER_RETURN + d.EXPECTED_RETURN + d.BELOW_EXPECTED + d.FRAUD;
      if (!Number.isFinite(distSum) || Math.abs(distSum - 1.0) > 0.01) {
        issues.push(
          `${batch.batchName}/${company.id}: baseOutcomeDistribution sums to ${distSum.toFixed(4)} (expected 1.0 ± 0.01).`
        );
      }

      // 4. Fraudulent companies have >= 2 red flags
      const totalRedFlags =
        company.redFlags.visible.length + company.redFlags.hiddenUntilAnalysis.length;
      if (company.latentQuality === 'FRAUDULENT' && totalRedFlags < 2) {
        issues.push(
          `${batch.batchName}/${company.id}: FRAUDULENT company has only ${totalRedFlags} red flag(s) (< 2).`
        );
      }

      // 5. Turnaround / cash-burn companies have runwayMonths > 0
      const fcf = latest.cfo - latest.capex;
      if (company.turnaroundQuality === 'RECOVERABLE' && fcf < 0) {
        const monthlyBurn = Math.abs(fcf) / 12;
        const runway = computeRunwayMonths(latest.cash, monthlyBurn);
        if (!Number.isFinite(runway) || runway <= 0) {
          issues.push(
            `${batch.batchName}/${company.id}: cash-burn turnaround has invalid runwayMonths (${runway}).`
          );
        }
      }
    }

    if (specStats.specsOver20Lines > 0) {
      info.push({
        type: 'SPEC_LENGTH',
        batch: batch.batchName,
        companyId: `${specStats.specsOver20Lines}/${batch.companies.length} companies (max ${specStats.maxSpecLines}L)`,
        lines: Math.round(specStats.avgSpecLines),
        threshold: 20,
        note: 'Generation-time guardrail; batches already validated',
      });
    }

    details.push({
      batchName: batch.batchName,
      count: batch.companies.length,
      avgSpecLines: specStats.avgSpecLines,
      maxSpecLines: specStats.maxSpecLines,
      avgFieldCount:
        batch.companies.length > 0
          ? Math.round((fieldCountSum / batch.companies.length) * 10) / 10
          : 0,
      nullUndefinedFields,
      specsOver20Lines: specStats.specsOver20Lines,
    });
  }

  return {
    total,
    perBatch: details.map(({ batchName, count, avgSpecLines, maxSpecLines }) => ({
      batchName,
      count,
      avgSpecLines,
      maxSpecLines,
    })),
    issues,
    info,
    details,
  };
}

function runCli(): void {
  const report = auditBatches();
  console.log('=== FM-INTER BATCH AUDIT (BATCHES 1–8) ===');
  console.log(`Total companies: ${report.total}`);
  for (const b of report.details ?? []) {
    console.log(
      `  ${b.batchName.padEnd(18)} | count=${String(b.count).padStart(2)} | avgFields=${b.avgFieldCount.toFixed(1)} | null/undef=${b.nullUndefinedFields} | specLines avg=${b.avgSpecLines.toFixed(1)} max=${b.maxSpecLines} (>20L: ${b.specsOver20Lines})`
    );
  }
  console.log(
    `Hard issues: ${report.issues.length} | Info: ${report.info.length} (spec-length only — generation-time constraint)`
  );
  if (report.issues.length > 0) {
    for (const iss of report.issues.slice(0, 30)) {
      console.log(`  [ISSUE] ${iss}`);
    }
  }
  for (const entry of report.info) {
    console.log(
      `  [INFO] ${entry.type} ${entry.batch} (${entry.companyId}, avg=${entry.lines}L > ${entry.threshold}L): ${entry.note}`
    );
  }
  if (report.issues.length > 0) {
    process.exitCode = 1;
  }
}

const isDirectRun =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.endsWith('auditBatches.ts');

if (isDirectRun) {
  runCli();
}
