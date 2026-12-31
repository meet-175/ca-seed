/**
 * Deliverable Builders: Macro Brief, M&A Pitchbook & Regulatory Filings Pack (`fmInter`).
 *
 * Implements the remaining 3 permanent `bookOfReports` deliverables:
 *   1. Macroeconomic Analysis Brief (GDP, CPI, RBI Repo, INR/USD, factor rotation)
 *   2. M&A Pitchbook (synergies, EPS/MPS swap ratio, pro-forma EPS accretion/dilution)
 *   3. Company Regulatory Filings Pack (directly reuses `FORM_CATALOGUE` from
 *      `src/data/filing/formCatalogue.ts` — boosts `cleanBookScore` and lowers
 *      borrowing cost on strong compliance packs)
 *
 * Auto-grades all 3 deliverables on the exact 5-dimension rubric:
 *   Calculation accuracy 25% · Method appropriateness 20% · Evidence/assumption 20%
 *   · Decision quality 20% · Documentation/book quality 15%
 */

import React, { useMemo, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  FileCheck2,
  Globe2,
  Landmark,
  ShieldAlert,
} from 'lucide-react';
import { FORM_CATALOGUE } from '../../data/filing/formCatalogue';
import type { FormCatalogEntry } from '../../types/filing/formSchema';
import type {
  AnalyticalReport,
  CompanyRecord,
  DeliverableType,
  FactorTag,
  MacroRegime,
  PortfolioPosition,
} from '../../types/fmInter/core';
import {
  ACTION_SLOT_COSTS,
  DEFAULT_ACTION_SLOTS_PER_CYCLE,
} from './engine/careerStore';
import {
  DELIVERABLE_RUBRIC_WEIGHTS,
  type DeliverableGradeResult,
  type RubricDimensionScore,
} from './DeliverableEquityCredit';

// ---------------------------------------------------------------------------
// Public Types
// ---------------------------------------------------------------------------

export type MacroStance = 'DEFENSIVE' | 'BALANCED' | 'RISK_ON';
export type FactorTilt = 'OVERWEIGHT' | 'NEUTRAL' | 'UNDERWEIGHT';
export type SwapBasis = 'EPS' | 'MPS' | 'BLENDED';
export type MaFinancingMix = 'ALL_STOCK' | 'ALL_CASH' | 'MIXED_50_50';

export interface MacroBriefInput {
  macroStance: MacroStance;
  citedGdpPct: number;
  citedCpiPct: number;
  citedRepoPct: number;
  citedFxRate: number;
  factorTilts: Record<FactorTag, FactorTilt>;
  topDownSummary: string;
  rotationActionPlan: string;
}

export interface MaPitchbookInput {
  acquirerId: string;
  targetId: string;
  swapBasis: SwapBasis;
  playerSwapRatio: number;
  annualSynergyPreTaxCr: number;
  integrationCostCr: number;
  financingMix: MaFinancingMix;
  debtInterestRatePct: number;
  strategicRationale: string;
  dealVerdict: 'RECOMMEND' | 'PASS';
}

export interface RegulatoryFilingScenario {
  formCode: string;
  eventSummary: string;
  expectedDeadlineOption: string;
}

export interface RegulatoryFilingPackInput {
  selectedFormCodes: string[];
  deadlineChoices: Record<string, string>;
  checkedAttachments: Record<string, string[]>;
  complianceNote: string;
}

export interface ExtraDeliverableGradeResult
  extends Omit<DeliverableGradeResult, 'deliverableType'> {
  deliverableType: DeliverableType;
  cleanBookScoreDelta: number;
  borrowingCostDeltaBps: number;
}

export interface ExtraDeliverableSubmitPayload {
  report: AnalyticalReport;
  grade: ExtraDeliverableGradeResult;
  reputationDelta: number;
  promotionPointsAwarded: number;
  cleanBookScoreDelta: number;
  borrowingCostDeltaBps: number;
}

export interface DeliverableMacroMaFilingProps {
  company: CompanyRecord;
  candidateTargets?: readonly CompanyRecord[];
  macroRegime: MacroRegime;
  currentCycle: number;
  portfolio?: readonly PortfolioPosition[];
  companiesMap?: Readonly<Record<string, CompanyRecord>>;
  defaultTab?: 'MACRO_ANALYSIS' | 'MA_PITCHBOOK' | 'REGULATORY_FILING';
  actionSlotsRemaining?: number;
  onSubmitReport: (payload: ExtraDeliverableSubmitPayload) => void;
}

// ---------------------------------------------------------------------------
// Constants & Helpers
// ---------------------------------------------------------------------------

const ALL_FACTOR_TAGS: readonly FactorTag[] = [
  'CYCLICAL',
  'RATE_SENSITIVE',
  'EXPORT',
  'LEVERAGED',
  'SMALL_CAP',
  'DEFENSIVE',
];

const CORE_FILING_CODES: readonly string[] = [
  'AOC-4',
  'MGT-7',
  'DIR-3-KYC-Web',
  'PAS-3',
  'CHG-1',
  'BEN-2',
  'MGT-14',
];

const DEADLINE_OPTIONS: readonly string[] = [
  'Within 30 days of AGM',
  'Within 60 days of AGM',
  'On or before 30 September',
  'Within 15 days of allotment',
  'Within 30 days of charge creation',
  'Within 30 days of BEN-1 receipt',
  'Within 30 days of resolution',
];

const DEFAULT_FILING_SCENARIOS: readonly RegulatoryFilingScenario[] = [
  {
    formCode: 'AOC-4',
    eventSummary: 'Adopted audited standalone financial statements at the AGM.',
    expectedDeadlineOption: 'Within 30 days of AGM',
  },
  {
    formCode: 'MGT-7',
    eventSummary: 'Annual return filing covering shareholding pattern and board meetings.',
    expectedDeadlineOption: 'Within 60 days of AGM',
  },
  {
    formCode: 'DIR-3-KYC-Web',
    eventSummary: 'Annual KYC verification for existing DIN-holding directors.',
    expectedDeadlineOption: 'On or before 30 September',
  },
  {
    formCode: 'PAS-3',
    eventSummary: 'Allotted preferential equity shares to strategic domestic investor.',
    expectedDeadlineOption: 'Within 15 days of allotment',
  },
  {
    formCode: 'CHG-1',
    eventSummary: 'Executed secured term-loan hypothecation deed with consortium lender.',
    expectedDeadlineOption: 'Within 30 days of charge creation',
  },
  {
    formCode: 'BEN-2',
    eventSummary: 'Received Form BEN-1 declaration of significant beneficial ownership.',
    expectedDeadlineOption: 'Within 30 days of BEN-1 receipt',
  },
  {
    formCode: 'MGT-14',
    eventSummary: 'Passed Board & Special Resolution for borrowing-limit enhancement.',
    expectedDeadlineOption: 'Within 30 days of resolution',
  },
];

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function fmtInr(n: number, digits = 0): string {
  if (!Number.isFinite(n)) return 'N/A';
  return `₹${n.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function getCoreRegulatoryCatalogue(): FormCatalogEntry[] {
  const byCode = new Map<string, FormCatalogEntry>();
  for (const entry of FORM_CATALOGUE) {
    if (CORE_FILING_CODES.includes(entry.formCode) && !byCode.has(entry.formCode)) {
      byCode.set(entry.formCode, entry);
    }
  }
  return CORE_FILING_CODES.map((code) => byCode.get(code)).filter(
    (entry): entry is FormCatalogEntry => Boolean(entry)
  );
}

function finalizeExtraRubric(
  deliverableType: DeliverableType,
  dims: Array<{
    key: keyof typeof DELIVERABLE_RUBRIC_WEIGHTS;
    label: string;
    score: number;
    feedback: string;
  }>,
  cleanBookScoreDelta = 0,
  borrowingCostDeltaBps = 0
): ExtraDeliverableGradeResult {
  const dimensions: RubricDimensionScore[] = dims.map((d) => {
    const weight = DELIVERABLE_RUBRIC_WEIGHTS[d.key];
    const cleanScore = Math.round(clamp(d.score, 0, 100));
    return {
      key: d.key,
      label: d.label,
      weightPct: Math.round(weight * 100),
      score: cleanScore,
      weightedContribution: round2(cleanScore * weight),
      feedback: d.feedback,
    };
  });

  const totalScore = Math.round(
    dimensions.reduce((acc, d) => acc + d.weightedContribution, 0)
  );
  const verdict: 'APPROVED' | 'REVISED' = totalScore >= 65 ? 'APPROVED' : 'REVISED';
  const reputationDelta =
    totalScore >= 85 ? 5 : totalScore >= 75 ? 3 : totalScore >= 65 ? 1 : totalScore >= 50 ? -1 : -3;
  const promotionPointsAwarded =
    totalScore >= 85 ? 18 : totalScore >= 75 ? 13 : totalScore >= 65 ? 9 : totalScore >= 50 ? 4 : 1;

  const reviewerComment =
    totalScore >= 85
      ? 'Approved for permanent book with strong analytical and compliance rigour.'
      : totalScore >= 65
        ? 'Approved for book. Tighten minor assumptions or missing attachments next cycle.'
        : 'Returned for revision. Reconcile quantitative inputs and documentation gaps.';

  return {
    deliverableType,
    totalScore,
    verdict,
    dimensions,
    reputationDelta,
    promotionPointsAwarded,
    reviewerComment,
    cleanBookScoreDelta,
    borrowingCostDeltaBps,
  };
}

// ---------------------------------------------------------------------------
// Exported Pure Calculation & Auto-Grading Engines
// ---------------------------------------------------------------------------

export function computeMaMergerMath(
  acquirer: CompanyRecord,
  target: CompanyRecord,
  swapBasis: SwapBasis,
  annualSynergyPreTaxCr: number,
  integrationCostCr: number,
  financingMix: MaFinancingMix,
  debtInterestRatePct: number,
  swapRatioOverride?: number
) {
  const aLatest = acquirer.financials3Y[2];
  const tLatest = target.financials3Y[2];
  const taxRate = 0.2517;

  const acqEps = aLatest.sharesCr > 0 ? aLatest.pat / aLatest.sharesCr : 0;
  const tgtEps = tLatest.sharesCr > 0 ? tLatest.pat / tLatest.sharesCr : 0;

  const epsSwap = acqEps > 0.05 && tgtEps > 0 ? tgtEps / acqEps : tLatest.sharePrice / Math.max(1, aLatest.sharePrice);
  const mpsSwap = tLatest.sharePrice / Math.max(1, aLatest.sharePrice);
  const benchmarkSwap =
    swapBasis === 'EPS' ? epsSwap : swapBasis === 'MPS' ? mpsSwap : (epsSwap + mpsSwap) / 2;

  const effectiveSwap =
    swapRatioOverride !== undefined && Number.isFinite(swapRatioOverride) && swapRatioOverride > 0
      ? swapRatioOverride
      : benchmarkSwap;

  const stockFraction =
    financingMix === 'ALL_STOCK' ? 1 : financingMix === 'ALL_CASH' ? 0 : 0.5;
  const cashFraction = 1 - stockFraction;

  const dealEquityValueCr = target.marketCapCr;
  const cashDebtFundedCr = dealEquityValueCr * cashFraction;
  const newSharesIssuedCr = tLatest.sharesCr * effectiveSwap * stockFraction;
  const combinedSharesCr = aLatest.sharesCr + newSharesIssuedCr;

  const postTaxSynergyCr = annualSynergyPreTaxCr * (1 - taxRate);
  const afterTaxDebtCostCr = cashDebtFundedCr * (debtInterestRatePct / 100) * (1 - taxRate);
  // Amortise one-time integration cost over 3 years conservatively
  const annualIntegrationHitCr = integrationCostCr / 3;

  const combinedPatCr =
    aLatest.pat +
    tLatest.pat +
    postTaxSynergyCr -
    afterTaxDebtCostCr -
    annualIntegrationHitCr;
  const proFormaEps = combinedSharesCr > 0 ? combinedPatCr / combinedSharesCr : 0;
  const epsDelta = proFormaEps - acqEps;
  const epsAccretionPct = Math.abs(acqEps) > 0.05 ? (epsDelta / Math.abs(acqEps)) * 100 : 0;
  const goodwillCr = Math.max(0, dealEquityValueCr - tLatest.equity);

  return {
    acqEps: round2(acqEps),
    tgtEps: round2(tgtEps),
    epsSwap: round4(epsSwap),
    mpsSwap: round4(mpsSwap),
    benchmarkSwap: round4(benchmarkSwap),
    effectiveSwap: round4(effectiveSwap),
    dealEquityValueCr: round2(dealEquityValueCr),
    cashDebtFundedCr: round2(cashDebtFundedCr),
    newSharesIssuedCr: round2(newSharesIssuedCr),
    combinedSharesCr: round2(combinedSharesCr),
    postTaxSynergyCr: round2(postTaxSynergyCr),
    afterTaxDebtCostCr: round2(afterTaxDebtCostCr),
    combinedPatCr: round2(combinedPatCr),
    proFormaEps: round2(proFormaEps),
    epsDelta: round2(epsDelta),
    epsAccretionPct: round2(epsAccretionPct),
    goodwillCr: round2(goodwillCr),
    isAccretive: epsDelta >= 0,
  };
}

export function gradeMacroBriefDeliverable(
  macroRegime: MacroRegime,
  input: MacroBriefInput
): ExtraDeliverableGradeResult {
  const gdpErr = Math.abs(input.citedGdpPct - macroRegime.gdpGrowthPct);
  const cpiErr = Math.abs(input.citedCpiPct - macroRegime.inflationPct);
  const repoErr = Math.abs(input.citedRepoPct - macroRegime.repoRatePct);
  const fxErr = Math.abs(input.citedFxRate - macroRegime.inrPerUsd);

  let calcScore = 100;
  if (gdpErr > 0.5) calcScore -= 18;
  if (cpiErr > 0.5) calcScore -= 18;
  if (repoErr > 0.25) calcScore -= 18;
  if (fxErr > 1.5) calcScore -= 18;

  const isDefensiveRegime =
    macroRegime.name === 'RECESSION' ||
    macroRegime.name === 'CREDIT_CRUNCH' ||
    macroRegime.name === 'STAGFLATION';
  const expectedStance: MacroStance = isDefensiveRegime
    ? 'DEFENSIVE'
    : macroRegime.name === 'GOLDILOCKS'
      ? 'RISK_ON'
      : 'BALANCED';

  let methodScore = 60;
  const nonNeutralTilts = Object.values(input.factorTilts).filter((t) => t !== 'NEUTRAL').length;
  if (nonNeutralTilts >= 2) methodScore += 25;
  if (nonNeutralTilts >= 4) methodScore += 15;

  let evidenceScore = 45;
  if (input.topDownSummary.trim().length >= 90) evidenceScore += 30;
  else if (input.topDownSummary.trim().length >= 40) evidenceScore += 18;
  if (input.rotationActionPlan.trim().length >= 60) evidenceScore += 25;
  else if (input.rotationActionPlan.trim().length >= 25) evidenceScore += 12;

  let decisionScore =
    input.macroStance === expectedStance ? 92 : 66;
  if (isDefensiveRegime && input.factorTilts.LEVERAGED === 'UNDERWEIGHT') {
    decisionScore = Math.min(100, decisionScore + 8);
  } else if (isDefensiveRegime && input.factorTilts.LEVERAGED === 'OVERWEIGHT') {
    decisionScore = Math.max(30, decisionScore - 30);
  }
  if (isDefensiveRegime && input.factorTilts.DEFENSIVE === 'OVERWEIGHT') {
    decisionScore = Math.min(100, decisionScore + 6);
  }

  let docScore = 40;
  if (input.topDownSummary.trim().length >= 80) docScore += 30;
  if (input.rotationActionPlan.trim().length >= 50) docScore += 30;

  return finalizeExtraRubric('MACRO_ANALYSIS', [
    {
      key: 'calculationAccuracy',
      label: 'Calculation accuracy',
      score: calcScore,
      feedback:
        calcScore >= 85
          ? 'Macro indicator readings match the current cycle accurately.'
          : 'Re-check cited GDP, CPI, RBI repo rate, or INR/USD FX against live desk readings.',
    },
    {
      key: 'methodAppropriateness',
      label: 'Method appropriateness',
      score: methodScore,
      feedback:
        methodScore >= 85
          ? 'Top-down framework maps macro variables cleanly to factor tilts.'
          : 'Assign explicit overweight/underweight tilts across more portfolio factors.',
    },
    {
      key: 'evidenceAssumptionQuality',
      label: 'Evidence / assumption quality',
      score: evidenceScore,
      feedback:
        evidenceScore >= 80
          ? 'Strong linkage between inflation/rate path and sector cash-flow sensitivity.'
          : 'Expand macro commentary and rotation execution plan.',
    },
    {
      key: 'decisionQuality',
      label: 'Decision quality',
      score: decisionScore,
      feedback: `Stance (${input.macroStance}) vs ${macroRegime.name} regime baseline (${expectedStance}).`,
    },
    {
      key: 'documentationBookQuality',
      label: 'Documentation / book quality',
      score: docScore,
      feedback:
        docScore >= 80
          ? 'Brief is concise, auditable, and ready for the LP pack.'
          : 'Complete both narrative sections for permanent book quality.',
    },
  ]);
}

export function gradeMaPitchbookDeliverable(
  acquirer: CompanyRecord,
  target: CompanyRecord,
  input: MaPitchbookInput
): ExtraDeliverableGradeResult {
  const math = computeMaMergerMath(
    acquirer,
    target,
    input.swapBasis,
    input.annualSynergyPreTaxCr,
    input.integrationCostCr,
    input.financingMix,
    input.debtInterestRatePct,
    input.playerSwapRatio
  );

  const swapDiffPct =
    math.benchmarkSwap > 0
      ? (Math.abs(input.playerSwapRatio - math.benchmarkSwap) / math.benchmarkSwap) * 100
      : 0;
  const calcScore =
    swapDiffPct <= 2 ? 98 : swapDiffPct <= 6 ? 85 : swapDiffPct <= 15 ? 68 : 42;

  let methodScore = 70;
  if (input.annualSynergyPreTaxCr >= 0 && input.integrationCostCr > 0) methodScore += 20;
  if (input.annualSynergyPreTaxCr <= target.financials3Y[2].revenue * 0.25) methodScore += 10;
  else methodScore -= 20;

  let evidenceScore = 45;
  if (input.strategicRationale.trim().length >= 90) evidenceScore += 35;
  else if (input.strategicRationale.trim().length >= 40) evidenceScore += 20;
  if (input.integrationCostCr >= input.annualSynergyPreTaxCr * 0.3) evidenceScore += 20;

  const isTargetRisky = target.financials3Y[2].pat < 0;
  let decisionScore = 72;
  if (input.dealVerdict === 'RECOMMEND') {
    decisionScore = math.isAccretive && !isTargetRisky ? 95 : math.isAccretive ? 76 : 45;
  } else {
    decisionScore = !math.isAccretive || isTargetRisky ? 94 : 62;
  }

  let docScore = 42;
  if (input.strategicRationale.trim().length >= 80) docScore += 38;
  if (input.debtInterestRatePct >= 6 && input.debtInterestRatePct <= 14) docScore += 20;

  return finalizeExtraRubric('MA_PITCHBOOK', [
    {
      key: 'calculationAccuracy',
      label: 'Calculation accuracy',
      score: calcScore,
      feedback:
        calcScore >= 85
          ? `Swap ratio (${input.playerSwapRatio.toFixed(3)}) reconciles with ${input.swapBasis} benchmark (${math.benchmarkSwap.toFixed(3)}).`
          : `Swap ratio diverges ${swapDiffPct.toFixed(1)}% from ${input.swapBasis} benchmark (${math.benchmarkSwap.toFixed(3)}).`,
    },
    {
      key: 'methodAppropriateness',
      label: 'Method appropriateness',
      score: methodScore,
      feedback:
        input.annualSynergyPreTaxCr > target.financials3Y[2].revenue * 0.25
          ? 'Synergy estimate exceeds 25% of target revenue — appears aggressive.'
          : 'Synergies, integration cost, and swap methodology follow CA Inter norms.',
    },
    {
      key: 'evidenceAssumptionQuality',
      label: 'Evidence / assumption quality',
      score: evidenceScore,
      feedback:
        evidenceScore >= 80
          ? 'Strategic fit and integration allowance are credibly framed.'
          : 'Include realistic one-time integration costs and fuller rationale.',
    },
    {
      key: 'decisionQuality',
      label: 'Decision quality',
      score: decisionScore,
      feedback: `Pro-forma EPS is ${math.isAccretive ? 'accretive' : 'dilutive'} (${math.epsAccretionPct.toFixed(1)}%) vs your ${input.dealVerdict} call.`,
    },
    {
      key: 'documentationBookQuality',
      label: 'Documentation / book quality',
      score: docScore,
      feedback:
        docScore >= 80
          ? 'Pitchbook summary meets IC documentation quality.'
          : 'Expand strategic rationale to document synergy and execution risks.',
    },
  ]);
}

export function gradeRegulatoryFilingPack(
  input: RegulatoryFilingPackInput,
  scenarios: readonly RegulatoryFilingScenario[] = DEFAULT_FILING_SCENARIOS,
  catalogue: readonly FormCatalogEntry[] = getCoreRegulatoryCatalogue()
): ExtraDeliverableGradeResult {
  const expectedCodes = scenarios.map((s) => s.formCode);
  const selectedSet = new Set(input.selectedFormCodes);

  // 1. Calculation / Deadline Accuracy (25%)
  let deadlineHits = 0;
  for (const s of scenarios) {
    if (selectedSet.has(s.formCode) && input.deadlineChoices[s.formCode] === s.expectedDeadlineOption) {
      deadlineHits++;
    }
  }
  const calcScore = scenarios.length > 0 ? Math.round((deadlineHits / scenarios.length) * 100) : 0;

  // 2. Method / Form Selection Appropriateness (20%)
  let correctSelected = 0;
  let falsePositives = 0;
  for (const code of selectedSet) {
    if (expectedCodes.includes(code)) correctSelected++;
    else falsePositives++;
  }
  const selectionScore = clamp(
    Math.round((correctSelected / Math.max(1, expectedCodes.length)) * 100) - falsePositives * 12,
    0,
    100
  );

  // 3. Evidence / Attachment Reconciliation (20%)
  let totalReqAttachments = 0;
  let checkedCount = 0;
  for (const entry of catalogue) {
    if (!selectedSet.has(entry.formCode)) continue;
    totalReqAttachments += entry.attachmentsRequired.length;
    const checked = new Set(input.checkedAttachments[entry.formCode] ?? []);
    for (const req of entry.attachmentsRequired) {
      if (checked.has(req)) checkedCount++;
    }
  }
  const attachmentScore =
    totalReqAttachments > 0
      ? Math.round((checkedCount / totalReqAttachments) * 100)
      : 0;

  // 4. Decision Quality (20%) — composite compliance execution
  const decisionScore = Math.round(selectionScore * 0.4 + calcScore * 0.35 + attachmentScore * 0.25);

  // 5. Documentation Quality (15%)
  const docScore =
    input.complianceNote.trim().length >= 60
      ? 92
      : input.complianceNote.trim().length >= 25
        ? 72
        : 45;

  const tempTotal = Math.round(
    calcScore * 0.25 +
      selectionScore * 0.2 +
      attachmentScore * 0.2 +
      decisionScore * 0.2 +
      docScore * 0.15
  );

  const cleanBookScoreDelta =
    tempTotal >= 85 ? 6 : tempTotal >= 70 ? 4 : tempTotal >= 55 ? 1 : -3;
  const borrowingCostDeltaBps =
    tempTotal >= 85 ? -35 : tempTotal >= 70 ? -20 : tempTotal >= 55 ? -5 : 15;

  return finalizeExtraRubric(
    'REGULATORY_FILING',
    [
      {
        key: 'calculationAccuracy',
        label: 'Calculation / deadline accuracy',
        score: calcScore,
        feedback: `${deadlineHits}/${scenarios.length} statutory filing deadlines matched accurately.`,
      },
      {
        key: 'methodAppropriateness',
        label: 'Method / form selection',
        score: selectionScore,
        feedback: `${correctSelected}/${expectedCodes.length} required MCA V3 forms selected cleanly.`,
      },
      {
        key: 'evidenceAssumptionQuality',
        label: 'Evidence / attachments',
        score: attachmentScore,
        feedback: `${checkedCount}/${Math.max(1, totalReqAttachments)} mandatory attachments reconciled.`,
      },
      {
        key: 'decisionQuality',
        label: 'Decision quality',
        score: decisionScore,
        feedback:
          tempTotal >= 75
            ? `Strong compliance pack unlocks +${cleanBookScoreDelta} clean book and ${borrowingCostDeltaBps} bps borrowing cost.`
            : 'Resolve missing statutory forms, deadlines, or attachments to secure lender rate benefits.',
      },
      {
        key: 'documentationBookQuality',
        label: 'Documentation / book quality',
        score: docScore,
        feedback:
          docScore >= 80
            ? 'Board resolution and filing cover note are audit-ready.'
            : 'Add a concise compliance attestation note covering late-fee exposure.',
      },
    ],
    cleanBookScoreDelta,
    borrowingCostDeltaBps
  );
}

// ---------------------------------------------------------------------------
// React Component
// ---------------------------------------------------------------------------

export const DeliverableMacroMaFiling: React.FC<DeliverableMacroMaFilingProps> = ({
  company,
  candidateTargets = [],
  macroRegime,
  currentCycle,
  portfolio = [],
  companiesMap = {},
  defaultTab = 'MACRO_ANALYSIS',
  actionSlotsRemaining = DEFAULT_ACTION_SLOTS_PER_CYCLE,
  onSubmitReport,
}) => {
  const [activeTab, setActiveTab] = useState<
    'MACRO_ANALYSIS' | 'MA_PITCHBOOK' | 'REGULATORY_FILING'
  >(defaultTab);
  const [lastGrade, setLastGrade] = useState<ExtraDeliverableGradeResult | null>(null);

  const coreCatalogue = useMemo(() => getCoreRegulatoryCatalogue(), []);

  // --- Portfolio factor weights for Macro Brief ---
  const portfolioFactorWeights = useMemo(() => {
    const totals: Record<FactorTag, number> = {
      CYCLICAL: 0,
      RATE_SENSITIVE: 0,
      EXPORT: 0,
      LEVERAGED: 0,
      SMALL_CAP: 0,
      DEFENSIVE: 0,
    };
    const totalVal = portfolio.reduce((a, p) => a + Math.max(0, p.currentValueCr), 0);
    if (totalVal <= 0) return totals;
    for (const pos of portfolio) {
      const comp = companiesMap[pos.companyId];
      if (!comp) continue;
      const w = (Math.max(0, pos.currentValueCr) / totalVal) * 100;
      for (const tag of comp.factorTags) {
        totals[tag] += w;
      }
    }
    return totals;
  }, [portfolio, companiesMap]);

  // --- Tab 1: Macro Brief State ---
  const [macroStance, setMacroStance] = useState<MacroStance>('BALANCED');
  const [citedGdpPct, setCitedGdpPct] = useState(round2(macroRegime.gdpGrowthPct));
  const [citedCpiPct, setCitedCpiPct] = useState(round2(macroRegime.inflationPct));
  const [citedRepoPct, setCitedRepoPct] = useState(round2(macroRegime.repoRatePct));
  const [citedFxRate, setCitedFxRate] = useState(round2(macroRegime.inrPerUsd));
  const [factorTilts, setFactorTilts] = useState<Record<FactorTag, FactorTilt>>({
    CYCLICAL: 'NEUTRAL',
    RATE_SENSITIVE: 'UNDERWEIGHT',
    EXPORT: 'OVERWEIGHT',
    LEVERAGED: 'UNDERWEIGHT',
    SMALL_CAP: 'NEUTRAL',
    DEFENSIVE: 'OVERWEIGHT',
  });
  const [topDownSummary, setTopDownSummary] = useState('');
  const [rotationActionPlan, setRotationActionPlan] = useState('');

  // --- Tab 2: M&A Pitchbook State ---
  const availableTargets = useMemo(
    () => candidateTargets.filter((t) => t.id !== company.id),
    [candidateTargets, company.id]
  );
  const [selectedTargetId, setSelectedTargetId] = useState(
    availableTargets[0]?.id ?? company.id
  );
  const targetCompany =
    availableTargets.find((t) => t.id === selectedTargetId) ?? company;

  const [swapBasis, setSwapBasis] = useState<SwapBasis>('EPS');
  const [annualSynergyPreTaxCr, setAnnualSynergyPreTaxCr] = useState(
    round2(targetCompany.financials3Y[2].ebitda * 0.12)
  );
  const [integrationCostCr, setIntegrationCostCr] = useState(
    round2(Math.max(10, targetCompany.financials3Y[2].ebitda * 0.08))
  );
  const [financingMix, setFinancingMix] = useState<MaFinancingMix>('ALL_STOCK');
  const [debtInterestRatePct, setDebtInterestRatePct] = useState(9.2);
  const autoMergerMath = useMemo(
    () =>
      computeMaMergerMath(
        company,
        targetCompany,
        swapBasis,
        annualSynergyPreTaxCr,
        integrationCostCr,
        financingMix,
        debtInterestRatePct
      ),
    [
      company,
      targetCompany,
      swapBasis,
      annualSynergyPreTaxCr,
      integrationCostCr,
      financingMix,
      debtInterestRatePct,
    ]
  );
  const [playerSwapRatio, setPlayerSwapRatio] = useState(autoMergerMath.benchmarkSwap);
  const [strategicRationale, setStrategicRationale] = useState('');
  const [dealVerdict, setDealVerdict] = useState<'RECOMMEND' | 'PASS'>('RECOMMEND');

  const liveMergerMath = useMemo(
    () =>
      computeMaMergerMath(
        company,
        targetCompany,
        swapBasis,
        annualSynergyPreTaxCr,
        integrationCostCr,
        financingMix,
        debtInterestRatePct,
        playerSwapRatio
      ),
    [
      company,
      targetCompany,
      swapBasis,
      annualSynergyPreTaxCr,
      integrationCostCr,
      financingMix,
      debtInterestRatePct,
      playerSwapRatio,
    ]
  );

  // --- Tab 3: Regulatory Filings Pack State ---
  const [selectedFormCodes, setSelectedFormCodes] = useState<string[]>([
    'AOC-4',
    'MGT-7',
    'DIR-3-KYC-Web',
  ]);
  const [deadlineChoices, setDeadlineChoices] = useState<Record<string, string>>({});
  const [checkedAttachments, setCheckedAttachments] = useState<Record<string, string[]>>({});
  const [complianceNote, setComplianceNote] = useState('');

  const toggleFormCode = (code: string) => {
    setSelectedFormCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const toggleAttachment = (formCode: string, attachment: string) => {
    setCheckedAttachments((prev) => {
      const current = prev[formCode] ?? [];
      const next = current.includes(attachment)
        ? current.filter((a) => a !== attachment)
        : [...current, attachment];
      return { ...prev, [formCode]: next };
    });
  };

  const handleSubmit = () => {
    const suffix = Date.now().toString(36).slice(-4).toUpperCase();

    if (activeTab === 'MACRO_ANALYSIS') {
      const grade = gradeMacroBriefDeliverable(macroRegime, {
        macroStance,
        citedGdpPct,
        citedCpiPct,
        citedRepoPct,
        citedFxRate,
        factorTilts,
        topDownSummary,
        rotationActionPlan,
      });
      const report: AnalyticalReport = {
        reportId: `MAC-C${currentCycle}-${suffix}`,
        title: `Cycle ${currentCycle} Macro Brief (${macroRegime.name.replace(/_/g, ' ')})`,
        deliverableType: 'MACRO_ANALYSIS',
        createdAtCycle: currentCycle,
        submittedAtCycle: currentCycle,
        status: grade.verdict,
        stance: macroStance === 'RISK_ON' ? 'BUY' : macroStance === 'DEFENSIVE' ? 'REDUCE' : 'HOLD',
        keyValuationMetricLabel: 'Repo / CPI / GDP',
        keyValuationValue: macroRegime.repoRatePct,
        targetPriceOrRange: `${macroStance}`,
        thesisSummary: topDownSummary.trim() || rotationActionPlan.trim(),
        redFlagsCited: [],
        discrepanciesCaught: [],
        score: grade.totalScore,
        reviewerComment: grade.reviewerComment,
        reputationDelta: grade.reputationDelta,
      };
      const extra: ExtraDeliverableGradeResult = {
        ...grade,
        cleanBookScoreDelta: 0,
        borrowingCostDeltaBps: 0,
      };
      setLastGrade(extra);
      onSubmitReport({
        report,
        grade: extra,
        reputationDelta: extra.reputationDelta,
        promotionPointsAwarded: extra.promotionPointsAwarded,
        cleanBookScoreDelta: 0,
        borrowingCostDeltaBps: 0,
      });
      return;
    }

    if (activeTab === 'MA_PITCHBOOK') {
      const grade = gradeMaPitchbookDeliverable(company, targetCompany, {
        acquirerId: company.id,
        targetId: targetCompany.id,
        swapBasis,
        playerSwapRatio,
        annualSynergyPreTaxCr,
        integrationCostCr,
        financingMix,
        debtInterestRatePct,
        strategicRationale,
        dealVerdict,
      });
      const report: AnalyticalReport = {
        reportId: `MA-${company.id}-${targetCompany.id}-C${currentCycle}-${suffix}`,
        companyId: company.id,
        title: `M&A Pitchbook: ${company.ticker} + ${targetCompany.ticker}`,
        deliverableType: 'MA_PITCHBOOK',
        createdAtCycle: currentCycle,
        submittedAtCycle: currentCycle,
        status: grade.verdict,
        stance: dealVerdict === 'RECOMMEND' ? 'BUY' : 'AVOID',
        keyValuationMetricLabel: 'Pro-Forma EPS Accretion %',
        keyValuationValue: liveMergerMath.epsAccretionPct,
        targetPriceOrRange: `Swap ${playerSwapRatio.toFixed(3)}x (${swapBasis})`,
        thesisSummary: strategicRationale.trim(),
        redFlagsCited: [],
        discrepanciesCaught: [],
        score: grade.totalScore,
        reviewerComment: grade.reviewerComment,
        reputationDelta: grade.reputationDelta,
      };
      const extra: ExtraDeliverableGradeResult = {
        ...grade,
        cleanBookScoreDelta: 0,
        borrowingCostDeltaBps: 0,
      };
      setLastGrade(extra);
      onSubmitReport({
        report,
        grade: extra,
        reputationDelta: extra.reputationDelta,
        promotionPointsAwarded: extra.promotionPointsAwarded,
        cleanBookScoreDelta: 0,
        borrowingCostDeltaBps: 0,
      });
      return;
    }

    const grade = gradeRegulatoryFilingPack(
      {
        selectedFormCodes,
        deadlineChoices,
        checkedAttachments,
        complianceNote,
      },
      DEFAULT_FILING_SCENARIOS,
      coreCatalogue
    );
    const report: AnalyticalReport = {
      reportId: `FIL-${company.id}-C${currentCycle}-${suffix}`,
      companyId: company.id,
      title: `${company.name} — Regulatory Filings Pack (${selectedFormCodes.length} Forms)`,
      deliverableType: 'REGULATORY_FILING',
      createdAtCycle: currentCycle,
      submittedAtCycle: currentCycle,
      status: grade.verdict,
      stance: grade.totalScore >= 70 ? 'HOLD' : 'REDUCE',
      keyValuationMetricLabel: 'Clean Book / Rate Impact',
      keyValuationValue: grade.cleanBookScoreDelta,
      targetPriceOrRange: `${grade.borrowingCostDeltaBps} bps`,
      thesisSummary: complianceNote.trim() || `Submitted ${selectedFormCodes.join(', ')}.`,
      redFlagsCited: [],
      discrepanciesCaught: [],
      score: grade.totalScore,
      reviewerComment: grade.reviewerComment,
      reputationDelta: grade.reputationDelta,
    };
    setLastGrade(grade);
    onSubmitReport({
      report,
      grade,
      reputationDelta: grade.reputationDelta,
      promotionPointsAwarded: grade.promotionPointsAwarded,
      cleanBookScoreDelta: grade.cleanBookScoreDelta,
      borrowingCostDeltaBps: grade.borrowingCostDeltaBps,
    });
  };

  const inputClass =
    'w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/60';
  const labelClass =
    'block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1';
  const sectionHeadingClass =
    'text-base font-semibold text-slate-900 dark:text-slate-100 font-editorial';

  return (
    <div className="audit-lab-root w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 bg-[#fcfbf8] dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-200 dark:border-slate-800">
      {/* Header & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
            Cycle {currentCycle}
            <span aria-hidden="true"> · </span>
            {macroRegime.name.replace(/_/g, ' ')}
            <span aria-hidden="true"> · </span>
            {company.ticker}
          </p>
          <h2 className="text-2xl font-editorial font-semibold text-slate-900 dark:text-slate-50">
            Macro, M&amp;A and Compliance Deliverables
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'MACRO_ANALYSIS'}
            onClick={() => {
              setActiveTab('MACRO_ANALYSIS');
              setLastGrade(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors ${
              activeTab === 'MACRO_ANALYSIS'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            Macro Brief
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'MA_PITCHBOOK'}
            onClick={() => {
              setActiveTab('MA_PITCHBOOK');
              setLastGrade(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors ${
              activeTab === 'MA_PITCHBOOK'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            M&amp;A Pitchbook
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'REGULATORY_FILING'}
            onClick={() => {
              setActiveTab('REGULATORY_FILING');
              setLastGrade(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors ${
              activeTab === 'REGULATORY_FILING'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Landmark className="w-3.5 h-3.5" />
            Regulatory Filings
          </button>
        </div>
      </div>

      {/* Tab 1: Macro Brief */}
      {activeTab === 'MACRO_ANALYSIS' && (
        <div className="space-y-6 pt-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm pb-4 border-b border-slate-200 dark:border-slate-800 tabular-nums">
            <div>
              <label className={labelClass}>GDP Growth (%)</label>
              <input
                type="number"
                step="0.1"
                value={citedGdpPct}
                onChange={(e) => setCitedGdpPct(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>CPI Inflation (%)</label>
              <input
                type="number"
                step="0.1"
                value={citedCpiPct}
                onChange={(e) => setCitedCpiPct(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>RBI Repo Rate (%)</label>
              <input
                type="number"
                step="0.25"
                value={citedRepoPct}
                onChange={(e) => setCitedRepoPct(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>INR / USD FX</label>
              <input
                type="number"
                step="0.25"
                value={citedFxRate}
                onChange={(e) => setCitedFxRate(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>

          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className={sectionHeadingClass}>01. Factor Rotation Map</h3>
              <div className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
                {(['DEFENSIVE', 'BALANCED', 'RISK_ON'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setMacroStance(st)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                      macroStance === st
                        ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                    <th className="py-2 pr-3 text-left font-medium">Factor Tag</th>
                    <th className="py-2 px-3 text-right font-medium">Active Weight</th>
                    <th className="py-2 px-3 text-right font-medium">Regime Multiplier</th>
                    <th className="py-2 pl-3 text-right font-medium">Allocation Tilt</th>
                  </tr>
                </thead>
                <tbody>
                  {ALL_FACTOR_TAGS.map((tag) => (
                    <tr
                      key={tag}
                      className="border-b border-slate-200 dark:border-slate-800"
                    >
                      <td className="py-2 pr-3 font-medium">
                        {tag.replace(/_/g, ' ')}
                      </td>
                      <td className="py-2 px-3 text-right font-mono">
                        {portfolioFactorWeights[tag].toFixed(1)}%
                      </td>
                      <td className="py-2 px-3 text-right font-mono">
                        {(macroRegime.factorMultipliers[tag] ?? 1).toFixed(2)}x
                      </td>
                      <td className="py-2 pl-3 text-right">
                        <select
                          value={factorTilts[tag]}
                          onChange={(e) =>
                            setFactorTilts((prev) => ({
                              ...prev,
                              [tag]: e.target.value as FactorTilt,
                            }))
                          }
                          className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs"
                        >
                          <option value="OVERWEIGHT">Overweight</option>
                          <option value="NEUTRAL">Neutral</option>
                          <option value="UNDERWEIGHT">Underweight</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className={sectionHeadingClass}>02. Sector momentum table (lagged)</h3>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                1-cycle lag (published from cycle − 1 trailing 3-cycle returns · ±0.05 SUPER_RETURN weight)
              </span>
            </div>
            {macroRegime.sectorMomentum && Object.keys(macroRegime.sectorMomentum).length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse tabular-nums">
                  <thead>
                    <tr className="border-b border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                      <th className="py-2 pr-3 text-left font-medium">Sector</th>
                      <th className="py-2 px-3 text-right font-medium">3-Cycle Lagged Return</th>
                      <th className="py-2 pl-3 text-right font-medium">Outcome Shift</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(macroRegime.sectorMomentum)
                      .sort((a, b) => b[1] - a[1])
                      .map(([sector, retPct]) => (
                        <tr
                          key={sector}
                          className="border-b border-slate-200 dark:border-slate-800"
                        >
                          <td className="py-1.5 pr-3 font-medium">{sector}</td>
                          <td
                            className={`py-1.5 px-3 text-right font-mono font-semibold ${
                              retPct > 0
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : retPct < 0
                                  ? 'text-rose-700 dark:text-rose-400'
                                  : 'text-slate-500'
                            }`}
                          >
                            {retPct >= 0 ? '+' : ''}
                            {retPct.toFixed(2)}%
                          </td>
                          <td className="py-1.5 pl-3 text-right font-mono text-[11px]">
                            {retPct > 0
                              ? '+0.05 SUPER_RETURN'
                              : retPct < 0
                                ? '−0.05 SUPER_RETURN'
                                : 'Neutral'}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">
                Lagged sector momentum populates automatically after advancing Cycle #1.
              </p>
            )}
          </section>

          <section className="space-y-4">
            <div>
              <label className={labelClass}>Top-Down Macro &amp; Sector Assessment</label>
              <textarea
                rows={3}
                value={topDownSummary}
                onChange={(e) => setTopDownSummary(e.target.value)}
                placeholder="Synthesise GDP trajectory, inflation stickiness, RBI policy path, and INR/USD trade impact on portfolio earnings..."
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Recommended Portfolio Rotation Plan</label>
              <textarea
                rows={2}
                value={rotationActionPlan}
                onChange={(e) => setRotationActionPlan(e.target.value)}
                placeholder="Specify which factor exposures to trim/add, cash buffer target, and hedging posture..."
                className={inputClass}
              />
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: M&A Pitchbook */}
      {activeTab === 'MA_PITCHBOOK' && (
        <div className="space-y-6 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Acquirer
              </span>
              <div className="text-sm font-semibold mt-0.5">
                {company.name} ({company.ticker})
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                CMP {fmtInr(company.financials3Y[2].sharePrice, 2)} · EPS ₹{liveMergerMath.acqEps.toFixed(2)}
              </span>
            </div>
            <div>
              <label className={labelClass}>Target Company</label>
              {availableTargets.length > 0 ? (
                <select
                  value={selectedTargetId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setSelectedTargetId(nextId);
                    const nextTarget = availableTargets.find((t) => t.id === nextId);
                    if (nextTarget) {
                      const nextMath = computeMaMergerMath(
                        company,
                        nextTarget,
                        swapBasis,
                        annualSynergyPreTaxCr,
                        integrationCostCr,
                        financingMix,
                        debtInterestRatePct
                      );
                      setPlayerSwapRatio(nextMath.benchmarkSwap);
                    }
                  }}
                  className={inputClass}
                >
                  {availableTargets.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.id} · {t.name} ({t.sector})
                    </option>
                  ))}
                </select>
              ) : (
                <div className="text-sm text-slate-600 dark:text-slate-400 py-2">
                  No peer target provided — modelling self-acquisition placeholder.
                </div>
              )}
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                CMP {fmtInr(targetCompany.financials3Y[2].sharePrice, 2)} · EPS ₹{liveMergerMath.tgtEps.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Swap Ratio Basis</label>
              <select
                value={swapBasis}
                onChange={(e) => {
                  const next = e.target.value as SwapBasis;
                  setSwapBasis(next);
                  const nextMath = computeMaMergerMath(
                    company,
                    targetCompany,
                    next,
                    annualSynergyPreTaxCr,
                    integrationCostCr,
                    financingMix,
                    debtInterestRatePct
                  );
                  setPlayerSwapRatio(nextMath.benchmarkSwap);
                }}
                className={inputClass}
              >
                <option value="EPS">EPS Ratio</option>
                <option value="MPS">Market Price (MPS)</option>
                <option value="BLENDED">50/50 Blended</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>
                Your Swap Ratio (Bench: {autoMergerMath.benchmarkSwap.toFixed(3)})
              </label>
              <input
                type="number"
                step="0.01"
                value={playerSwapRatio}
                onChange={(e) => setPlayerSwapRatio(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Financing Mix</label>
              <select
                value={financingMix}
                onChange={(e) => setFinancingMix(e.target.value as MaFinancingMix)}
                className={inputClass}
              >
                <option value="ALL_STOCK">100% Stock Swap</option>
                <option value="MIXED_50_50">50% Stock / 50% Cash-Debt</option>
                <option value="ALL_CASH">100% Cash / Debt</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Annual Pre-Tax Synergy (Cr)</label>
              <input
                type="number"
                step="5"
                value={annualSynergyPreTaxCr}
                onChange={(e) => setAnnualSynergyPreTaxCr(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Integration Cost (Cr)</label>
              <input
                type="number"
                step="5"
                value={integrationCostCr}
                onChange={(e) => setIntegrationCostCr(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Debt Cost (%)</label>
              <input
                type="number"
                step="0.25"
                value={debtInterestRatePct}
                onChange={(e) => setDebtInterestRatePct(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 border-y border-slate-200 dark:border-slate-800 text-sm tabular-nums">
            <div>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                New Shares Issued
              </span>
              <span className="font-mono font-semibold">
                {liveMergerMath.newSharesIssuedCr.toFixed(2)} Cr
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Pro-Forma Combined PAT
              </span>
              <span className="font-mono font-semibold">
                {fmtInr(liveMergerMath.combinedPatCr)} Cr
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Pro-Forma EPS
              </span>
              <span className="font-mono font-semibold">
                ₹{liveMergerMath.proFormaEps.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Accretion / Dilution
              </span>
              <span
                className={`font-mono font-semibold ${
                  liveMergerMath.isAccretive
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {liveMergerMath.isAccretive ? '+' : ''}
                {liveMergerMath.epsAccretionPct.toFixed(2)}%
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Deal Recommendation:
            </span>
            <div className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
              {(['RECOMMEND', 'PASS'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setDealVerdict(v)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    dealVerdict === v
                      ? v === 'RECOMMEND'
                        ? 'bg-emerald-700 text-white'
                        : 'bg-rose-700 text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={labelClass}>Strategic Rationale &amp; Integration Risk</label>
            <textarea
              rows={3}
              value={strategicRationale}
              onChange={(e) => setStrategicRationale(e.target.value)}
              placeholder="Explain strategic moat, cost/revenue synergy assumptions, swap fairness, and post-merger execution risks..."
              className={inputClass}
            />
          </div>
        </div>
      )}

      {/* Tab 3: Company Regulatory Filings Pack */}
      {activeTab === 'REGULATORY_FILING' && (
        <div className="space-y-6 pt-6">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Select applicable MCA V3 forms from the Companies Act catalogue ({coreCatalogue.length} core filings loaded from <span className="font-mono">formCatalogue.ts</span>), match each statutory deadline, and reconcile required attachments. Strong packs boost <strong className="text-slate-900 dark:text-slate-100">cleanBookScore</strong> and lower desk borrowing cost.
          </p>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {coreCatalogue.map((entry) => {
              const scenario = DEFAULT_FILING_SCENARIOS.find(
                (s) => s.formCode === entry.formCode
              );
              const isSelected = selectedFormCodes.includes(entry.formCode);
              const checked = checkedAttachments[entry.formCode] ?? [];

              return (
                <div key={entry.id} className="py-4 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleFormCode(entry.formCode)}
                        className="mt-1 accent-amber-700"
                      />
                      <span>
                        <strong className="font-mono text-sm text-slate-900 dark:text-slate-100">
                          {entry.formCode}
                        </strong>
                        <span className="text-sm text-slate-700 dark:text-slate-300">
                          {' '}
                          — {entry.shortTitle}
                        </span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          {entry.section} · {scenario?.eventSummary ?? entry.purpose}
                        </span>
                      </span>
                    </label>

                    {isSelected && (
                      <select
                        value={deadlineChoices[entry.formCode] ?? ''}
                        onChange={(e) =>
                          setDeadlineChoices((prev) => ({
                            ...prev,
                            [entry.formCode]: e.target.value,
                          }))
                        }
                        className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs sm:w-60"
                      >
                        <option value="">Select statutory deadline...</option>
                        {DEADLINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {isSelected && entry.attachmentsRequired.length > 0 && (
                    <div className="pl-6 flex flex-wrap gap-x-5 gap-y-1.5">
                      {entry.attachmentsRequired.map((att) => (
                        <label
                          key={att}
                          className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked.includes(att)}
                            onChange={() => toggleAttachment(entry.formCode, att)}
                            className="accent-amber-700"
                          />
                          {att}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div>
            <label className={labelClass}>Compliance Attestation &amp; Board Resolution Note</label>
            <textarea
              rows={2}
              value={complianceNote}
              onChange={(e) => setComplianceNote(e.target.value)}
              placeholder="Confirm DSC verification, board resolution dates, and zero pending ROC/additional-fee defaults..."
              className={inputClass}
            />
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-8 border-t border-slate-200 dark:border-slate-800">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Rubric: Calculation 25% · Method 20% · Evidence 20% · Decision 20% · Book 15%
        </p>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={actionSlotsRemaining < ACTION_SLOT_COSTS.DELIVERABLE_SUBMIT}
          className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-md bg-slate-900 dark:bg-amber-600 text-white hover:bg-slate-800 dark:hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <FileCheck2 className="w-3.5 h-3.5" />
          Grade &amp; Add to Book ({ACTION_SLOT_COSTS.DELIVERABLE_SUBMIT} slots)
        </button>
      </div>

      {/* Scorecard */}
      {lastGrade && (
        <div className="mt-6 pt-5 border-t border-slate-300 dark:border-slate-700 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {lastGrade.verdict === 'APPROVED' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400" />
              )}
              <div>
                <h4 className="text-base font-editorial font-semibold">
                  {lastGrade.verdict === 'APPROVED'
                    ? 'Added to Book of Reports'
                    : 'Returned for Revision (Logged in Book)'}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {lastGrade.reviewerComment}
                </p>
              </div>
            </div>
            <div className="text-right tabular-nums">
              <div className="text-2xl font-mono font-bold">
                {lastGrade.totalScore}/100
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Rep {lastGrade.reputationDelta >= 0 ? '+' : ''}
                {lastGrade.reputationDelta} · +{lastGrade.promotionPointsAwarded} PP
                {lastGrade.deliverableType === 'REGULATORY_FILING' && (
                  <>
                    {' '}
                    · Clean Book {lastGrade.cleanBookScoreDelta >= 0 ? '+' : ''}
                    {lastGrade.cleanBookScoreDelta} · Borrowing{' '}
                    {lastGrade.borrowingCostDeltaBps > 0 ? '+' : ''}
                    {lastGrade.borrowingCostDeltaBps} bps
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse tabular-nums">
              <thead>
                <tr className="border-b border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                  <th className="py-2 pr-3 text-left font-medium">Dimension</th>
                  <th className="py-2 px-3 text-right font-medium">Weight</th>
                  <th className="py-2 px-3 text-right font-medium">Score</th>
                  <th className="py-2 px-3 text-right font-medium">Weighted</th>
                  <th className="py-2 pl-3 text-left font-medium">Feedback</th>
                </tr>
              </thead>
              <tbody>
                {lastGrade.dimensions.map((d) => (
                  <tr
                    key={d.key}
                    className="border-b border-slate-200 dark:border-slate-800"
                  >
                    <td className="py-2 pr-3 font-medium">{d.label}</td>
                    <td className="py-2 px-3 text-right font-mono">{d.weightPct}%</td>
                    <td className="py-2 px-3 text-right font-mono">{d.score}</td>
                    <td className="py-2 px-3 text-right font-mono font-semibold">
                      {d.weightedContribution.toFixed(2)}
                    </td>
                    <td className="py-2 pl-3 text-slate-600 dark:text-slate-400">
                      {d.feedback}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliverableMacroMaFiling;
