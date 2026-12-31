/**
 * Comprehensive Mandate Registry Validator (runnable via `npx tsx`).
 *
 * Checks:
 *   - Exactly 400 mandates
 *   - Unique `mandateId`s and unique `(client.clientId, mandate.type)` pairs
 *   - All required fields populated on every mandate
 *   - Outcome distributions sum to 1.0 (tolerance ±0.001)
 *   - `regulatoryConstraints` boolean flags populated realistically
 *   - `dealFrictionProfile` strictly non-zero for `M_A_STRUCTURE` and `INTERNATIONAL_PROJECT`
 *   - Client-type vs mandate-type realism check (reported as soft warnings)
 *   - `hiddenCorrectMethod` and `hiddenCorrectRecommendation` non-empty
 */

import type { Mandate } from '../../types/fmFinal/core';
import { ALL_400_MANDATES } from './mandateRegistry';

export interface MandateValidationReport {
  passed: boolean;
  totalMandates: number;
  expectedMandates: number;
  hardIssues: string[];
  warnings: string[];
  chapterBreakdown: Record<number, number>;
  typeBreakdown: Record<string, number>;
  clientBreakdown: Record<string, number>;
}

const UNUSUAL_CLIENT_MANDATE_PAIRS = new Set<string>([
  'STARTUP_FOUNDER:HEDGE_FOREX',
  'STARTUP_FOUNDER:HEDGE_INTEREST_RATE',
  'STARTUP_FOUNDER:SECURITIZATION_DEAL',
  'DISTRESSED_SPECIAL:PORTFOLIO_STRATEGY',
  'PSU_GOVERNMENT:DERIVATIVES_STRATEGY',
]);

export function validateMandates(
  mandates: readonly Mandate[] = ALL_400_MANDATES
): MandateValidationReport {
  const hardIssues: string[] = [];
  const warnings: string[] = [];
  const chapterBreakdown: Record<number, number> = {};
  const typeBreakdown: Record<string, number> = {};
  const clientBreakdown: Record<string, number> = {};

  if (mandates.length !== 400) {
    hardIssues.push(`Expected exactly 400 mandates, found ${mandates.length}.`);
  }

  const seenIds = new Set<string>();
  const seenClientMandatePairs = new Set<string>();

  for (const m of mandates) {
    chapterBreakdown[m.chapterTag] = (chapterBreakdown[m.chapterTag] ?? 0) + 1;
    typeBreakdown[m.type] = (typeBreakdown[m.type] ?? 0) + 1;
    clientBreakdown[m.client.clientType] = (clientBreakdown[m.client.clientType] ?? 0) + 1;

    // 1. Unique IDs
    if (!m.mandateId || m.mandateId.trim().length === 0) {
      hardIssues.push('Encountered mandate with empty mandateId.');
    } else if (seenIds.has(m.mandateId)) {
      hardIssues.push(`Duplicate mandateId: ${m.mandateId}`);
    }
    seenIds.add(m.mandateId);

    // 2. Unique (client, mandate type)
    const pairKey = `${m.client.clientId}:${m.type}`;
    if (seenClientMandatePairs.has(pairKey)) {
      hardIssues.push(`Duplicate (clientId, mandateType) pair: ${pairKey} (${m.mandateId})`);
    }
    seenClientMandatePairs.add(pairKey);

    // 3. Required fields populated
    if (!m.client?.name || !m.client?.sector || !m.client?.clientType) {
      hardIssues.push(`${m.mandateId}: missing required client profile fields.`);
    }
    if (!m.brief?.narrativeText || m.brief.statedFacts.length === 0) {
      hardIssues.push(`${m.mandateId}: missing brief narrativeText or statedFacts.`);
    }
    if (!m.dataRoom || !m.dataRoom.financials) {
      hardIssues.push(`${m.mandateId}: missing dataRoom financials.`);
    }
    if (!m.requiredDeliverable) {
      hardIssues.push(`${m.mandateId}: missing requiredDeliverable.`);
    }
    if (!Number.isFinite(m.deadlineCycle) || m.dueInCycles <= 0) {
      hardIssues.push(`${m.mandateId}: invalid deadlineCycle/dueInCycles.`);
    }

    // 4. Outcome distribution sums to 1.0
    const distValues = Object.values(m.outcomeDistribution);
    const distSum = distValues.reduce((acc, v) => acc + v, 0);
    if (distValues.some((v) => !Number.isFinite(v) || v < 0)) {
      hardIssues.push(`${m.mandateId}: negative or non-finite outcome probability.`);
    } else if (Math.abs(distSum - 1.0) > 0.001) {
      hardIssues.push(`${m.mandateId}: outcomeDistribution sums to ${distSum.toFixed(4)} (expected 1.0).`);
    }

    // 5. regulatoryConstraints populated realistically
    const rc = m.regulatoryConstraints;
    if (
      typeof rc?.chineseWall !== 'boolean' ||
      typeof rc?.insiderTradingWindow !== 'boolean' ||
      typeof rc?.conflictOfInterest !== 'boolean' ||
      typeof rc?.independenceIssue !== 'boolean'
    ) {
      hardIssues.push(`${m.mandateId}: regulatoryConstraints flags missing or non-boolean.`);
    }
    if (m.engagementChannel === 'TIED_RELATED_PARTY' && !rc.conflictOfInterest) {
      hardIssues.push(`${m.mandateId}: TIED_RELATED_PARTY channel must flag conflictOfInterest.`);
    }

    // 6. dealFrictionProfile non-zero for M_A_STRUCTURE and INTERNATIONAL_PROJECT
    const df = m.dealFrictionProfile;
    if (m.type === 'M_A_STRUCTURE' || m.type === 'INTERNATIONAL_PROJECT') {
      if (
        df.ddRisk <= 0 ||
        df.approvalRisk <= 0 ||
        df.financingRisk <= 0 ||
        df.voteRisk <= 0 ||
        df.integrationRisk <= 0
      ) {
        hardIssues.push(
          `${m.mandateId}: ${m.type} must have non-zero values across all 5 dealFrictionProfile fields.`
        );
      }
    }

    // 7. Unusual client-mandate combinations (soft warnings)
    const comboKey = `${m.client.clientType}:${m.type}`;
    if (UNUSUAL_CLIENT_MANDATE_PAIRS.has(comboKey)) {
      warnings.push(`${m.mandateId}: unusual client/mandate combination (${comboKey}).`);
    }

    // 8. Hidden answers non-empty
    if (!m.hiddenCorrectMethod || m.hiddenCorrectMethod.trim().length === 0) {
      hardIssues.push(`${m.mandateId}: empty hiddenCorrectMethod.`);
    }
    if (!m.hiddenCorrectRecommendation || m.hiddenCorrectRecommendation.trim().length === 0) {
      hardIssues.push(`${m.mandateId}: empty hiddenCorrectRecommendation.`);
    }
  }

  // Verify all 15 chapters represented
  for (let ch = 1; ch <= 15; ch++) {
    if (!chapterBreakdown[ch]) {
      hardIssues.push(`Chapter ${ch} has zero mandates in registry.`);
    }
  }

  return {
    passed: hardIssues.length === 0,
    totalMandates: mandates.length,
    expectedMandates: 400,
    hardIssues,
    warnings,
    chapterBreakdown,
    typeBreakdown,
    clientBreakdown,
  };
}

// Run when invoked directly via `npx tsx src/data/fmFinal/validateMandates.ts`
const isDirectExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.includes('validateMandates');

if (isDirectExecution) {
  const report = validateMandates(ALL_400_MANDATES);
  console.log(
    JSON.stringify(
      {
        passed: report.passed,
        totalMandates: report.totalMandates,
        hardIssuesCount: report.hardIssues.length,
        hardIssues: report.hardIssues,
        warningsCount: report.warnings.length,
        sampleWarnings: report.warnings.slice(0, 5),
        chapterBreakdown: report.chapterBreakdown,
        typeBreakdown: report.typeBreakdown,
        clientBreakdown: report.clientBreakdown,
      },
      null,
      2
    )
  );
  if (!report.passed) {
    process.exit(1);
  }
}
