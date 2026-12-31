/**
 * Deliverable Builders: Equity Valuation Report & Credit Research Note (`fmInter`).
 *
 * Allows the player to build two permanent `bookOfReports` deliverables from
 * scratch, auto-linked to their filed calculation chain and audited statements:
 *   1. Equity Valuation Report Builder (DCF + DDM + Multiples + Sensitivity)
 *   2. Credit Research Note Builder (Business/Financial Risk, Covenants, Stress, Rating)
 *
 * Auto-grades both deliverables on the exact 5-dimension rubric:
 *   - Calculation accuracy       25%
 *   - Method appropriateness     20%
 *   - Evidence / assumptions     20%
 *   - Decision quality           20%
 *   - Documentation / book       15%
 *
 * Credits Reputation and Promotion Points (PP) via `onSubmitReport`.
 * Never renders hidden spoiler fields (`latentQuality`, `baseOutcomeDistribution`,
 * `turnaroundQuality`, or `redFlags.hiddenUntilAnalysis`).
 */

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  FileText,
  Save,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import type {
  AnalyticalReport,
  CompanyRecord,
  DeliverableType,
  MacroRegime,
} from '../../types/fmInter/core';
import {
  ACTION_SLOT_COSTS,
  DEFAULT_ACTION_SLOTS_PER_CYCLE,
} from './engine/careerStore';
import {
  computeCostOfCapital,
  computeFinancialRatios,
} from './engine/fmMathEngine';
import { computeEquityValuation } from './engine/valuationAndWcEngine';

// ---------------------------------------------------------------------------
// Public Types & Rubric Constants
// ---------------------------------------------------------------------------

export const DELIVERABLE_RUBRIC_WEIGHTS = {
  calculationAccuracy: 0.25,
  methodAppropriateness: 0.20,
  evidenceAssumptionQuality: 0.20,
  decisionQuality: 0.20,
  documentationBookQuality: 0.15,
} as const;

export type EquityRecommendation = 'BUY' | 'HOLD' | 'SELL';

export type InternalCreditRating =
  | 'AAA'
  | 'AA'
  | 'A'
  | 'BBB'
  | 'BB'
  | 'B'
  | 'CCC'
  | 'D';

export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export interface RubricDimensionScore {
  key: keyof typeof DELIVERABLE_RUBRIC_WEIGHTS;
  label: string;
  weightPct: number;
  score: number; // 0–100
  weightedContribution: number;
  feedback: string;
}

export interface DeliverableGradeResult {
  deliverableType: 'EQUITY_VALUATION' | 'CREDIT_RESEARCH';
  totalScore: number; // 0–100
  verdict: 'APPROVED' | 'REVISED';
  dimensions: RubricDimensionScore[];
  reputationDelta: number;
  promotionPointsAwarded: number;
  reviewerComment: string;
}

export interface FiledCalculationSnapshot {
  currentRatio?: number | null;
  debtEquity?: number | null;
  interestCoverage?: number | null;
  dscr?: number | null;
  rocePct?: number | null;
  roePct?: number | null;
  waccPct?: number | null;
  keCapmPct?: number | null;
  operatingCycleDays?: number | null;
  cashConversionCycleDays?: number | null;
}

export interface EquityReportSubmissionInput {
  macroIndustrySummary: string;
  revenueGrowthY1Pct: number;
  revenueGrowthY2Pct: number;
  revenueGrowthY3Pct: number;
  ebitdaMarginTargetPct: number;
  taxRatePct: number;
  capexPctOfRev: number;
  waccPct: number;
  terminalGrowthPct: number;
  ddmGrowthPct: number;
  peerPe: number;
  peerEvEbitda: number;
  useDcf: boolean;
  useDdm: boolean;
  useMultiples: boolean;
  redFlagsCited: string[];
  discrepanciesCaught: string[];
  customRedFlagNote: string;
  recommendation: EquityRecommendation;
  thesisSummary: string;
}

export interface CreditNoteSubmissionInput {
  businessRiskLevel: RiskLevel;
  businessRiskSummary: string;
  liquidityAdequacySummary: string;
  maxDebtEquityCovenant: number;
  minIcrCovenant: number;
  minDscrCovenant: number;
  revenueShockPct: number;
  marginCompressionBps: number;
  rateHikeBps: number;
  stressConclusion: string;
  redFlagsCited: string[];
  discrepanciesCaught: string[];
  creditRating: InternalCreditRating;
  thesisSummary: string;
}

export interface DeliverableSubmitPayload {
  report: AnalyticalReport;
  grade: DeliverableGradeResult;
  reputationDelta: number;
  promotionPointsAwarded: number;
}

export interface DeliverableEquityCreditProps {
  company: CompanyRecord;
  currentCycle: number;
  macroRegime?: MacroRegime;
  filedCalculations?: FiledCalculationSnapshot;
  defaultTab?: 'EQUITY_VALUATION' | 'CREDIT_RESEARCH';
  reconciledDiscrepancyIds?: string[];
  discoveredVisibleRedFlagIds?: string[];
  onSubmitReport: (payload: DeliverableSubmitPayload) => void;
  onSaveDraft?: (draft: AnalyticalReport) => void;
  actionSlotsRemaining?: number;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function fmtInr(n: number | null | undefined, digits = 0): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return 'N/A';
  return `₹${n.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

function fmtNum(n: number | null | undefined, digits = 2, suffix = ''): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return 'N/A';
  return `${n.toFixed(digits)}${suffix}`;
}

const CREDIT_RATINGS: readonly InternalCreditRating[] = [
  'AAA',
  'AA',
  'A',
  'BBB',
  'BB',
  'B',
  'CCC',
  'D',
];

const RATING_INDEX: Readonly<Record<InternalCreditRating, number>> = {
  AAA: 0,
  AA: 1,
  A: 2,
  BBB: 3,
  BB: 4,
  B: 5,
  CCC: 6,
  D: 7,
};

function computeAuditedMetrics(company: CompanyRecord, macroRegime?: MacroRegime) {
  const latest = company.financials3Y[2];
  const fixedAssets3Y = company.caFinalExtensionHooks?.reconciledFixedAssets3Y as
    | [number, number, number]
    | undefined;
  const fixedAssetsLatest = fixedAssets3Y ? fixedAssets3Y[2] : latest.equity * 0.55;
  const totalAssets = fixedAssetsLatest + latest.currentAssets;
  const cogsProxy = Math.max(latest.revenue * 0.35, latest.revenue - latest.ebitda);
  const dep = Math.max(0, latest.ebitda - latest.ebit);

  const ratios = computeFinancialRatios({
    ...latest,
    totalAssets,
    cogs: cogsProxy,
    depreciation: dep,
  });

  const rfPct =
    typeof company.caFinalExtensionHooks?.riskFreePct === 'number'
      ? company.caFinalExtensionHooks.riskFreePct
      : 6.95;
  const erpPct =
    macroRegime?.equityRiskPremiumPct ??
    (typeof company.caFinalExtensionHooks?.equityRiskPremiumPct === 'number'
      ? company.caFinalExtensionHooks.equityRiskPremiumPct
      : 6.0);
  const beta =
    typeof company.caFinalExtensionHooks?.beta === 'number'
      ? company.caFinalExtensionHooks.beta
      : 1.0;
  const preTaxKdPct =
    latest.totalDebt > 0 ? (latest.interest / latest.totalDebt) * 100 : 8.5;

  const costOfCapital = computeCostOfCapital({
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

  const netDebtCr = round2(latest.totalDebt - latest.cash);
  const fcfLatest = round2(latest.cfo - latest.capex);
  const depPctOfRev = latest.revenue > 0 ? (dep / latest.revenue) * 100 : 3.8;
  const ebitdaMarginPct = latest.revenue > 0 ? (latest.ebitda / latest.revenue) * 100 : 12;
  const eps = latest.sharesCr > 0 ? latest.pat / latest.sharesCr : 0;
  const dps = latest.sharesCr > 0 ? latest.dividendPaid / latest.sharesCr : 0;
  const ev = company.marketCapCr + netDebtCr;
  const currentPe = eps > 0.1 ? latest.sharePrice / eps : null;
  const currentEvEbitda = latest.ebitda > 0.5 ? ev / latest.ebitda : null;

  return {
    latest,
    totalAssets,
    dep,
    depPctOfRev,
    ebitdaMarginPct,
    netDebtCr,
    fcfLatest,
    eps,
    dps,
    currentPe,
    currentEvEbitda,
    ratios,
    costOfCapital,
    preTaxKdPct,
    beta,
    rfPct,
    erpPct,
  };
}

function computeDdmValuePerShare(
  dps: number,
  kePct: number,
  growthPct: number
): number | null {
  if (dps <= 0 || kePct <= growthPct + 0.5) return null;
  const ke = kePct / 100;
  const g = growthPct / 100;
  return round2((dps * (1 + g)) / (ke - g));
}

function deriveIndicativeRating(
  debtEquity: number | null,
  icr: number | null,
  dscr: number | null,
  currentRatio: number | null,
  pat: number,
  stressedIcr: number | null,
  visibleRedFlagCount: number
): InternalCreditRating {
  let idx = 3; // start BBB
  const de = debtEquity ?? 0;
  if (pat < 0) idx += 2;
  if (de <= 0.25) idx -= 2;
  else if (de <= 0.6) idx -= 1;
  else if (de >= 2.2) idx += 2;
  else if (de >= 1.3) idx += 1;

  if (icr !== null) {
    if (icr >= 8) idx -= 1;
    else if (icr < 1.2) idx += 2;
    else if (icr < 2.2) idx += 1;
  }
  if (dscr !== null) {
    if (dscr < 1.0) idx += 1;
    else if (dscr >= 2.2) idx -= 1;
  }
  if (currentRatio !== null && currentRatio < 1.0) idx += 1;
  if (stressedIcr !== null && stressedIcr < 1.0) idx += 1;
  if (visibleRedFlagCount >= 2) idx += 1;

  const clamped = clamp(Math.round(idx), 0, 7);
  return CREDIT_RATINGS[clamped];
}

function finalizeRubric(
  deliverableType: 'EQUITY_VALUATION' | 'CREDIT_RESEARCH',
  dims: Array<{
    key: keyof typeof DELIVERABLE_RUBRIC_WEIGHTS;
    label: string;
    score: number;
    feedback: string;
  }>
): DeliverableGradeResult {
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
      ? 'Committee-ready note. Reconciled ratios, disciplined methodology, and well-evidenced call.'
      : totalScore >= 70
        ? 'Solid deliverable approved for the book. Tighten minor assumption ranges on the next review.'
        : totalScore >= 65
          ? 'Conditionally approved. Strengthen red-flag disclosures and downside framing.'
          : 'Returned for revision. Align valuation/rating inputs with audited metrics and expand evidence notes.';

  return {
    deliverableType,
    totalScore,
    verdict,
    dimensions,
    reputationDelta,
    promotionPointsAwarded,
    reviewerComment,
  };
}

// ---------------------------------------------------------------------------
// Exported Pure Auto-Graders (5-Dimension Exact Rubric)
// ---------------------------------------------------------------------------

export function gradeEquityValuationDeliverable(
  company: CompanyRecord,
  input: EquityReportSubmissionInput,
  filedCalculations?: FiledCalculationSnapshot,
  macroRegime?: MacroRegime
): DeliverableGradeResult {
  const audited = computeAuditedMetrics(company, macroRegime);
  const latest = audited.latest;
  const revGrowth3YAvg = (() => {
    const r0 = company.financials3Y[0].revenue;
    const r2 = latest.revenue;
    return r0 > 0 ? (Math.pow(r2 / r0, 0.5) - 1) * 100 : 8;
  })();

  // Build 3-year FCFF forecast from player inputs
  const g1 = input.revenueGrowthY1Pct / 100;
  const g2 = input.revenueGrowthY2Pct / 100;
  const g3 = input.revenueGrowthY3Pct / 100;
  const r1 = latest.revenue * (1 + g1);
  const r2 = r1 * (1 + g2);
  const r3 = r2 * (1 + g3);
  const fcff = [r1, r2, r3].map((rev) => {
    const ebitda = rev * (input.ebitdaMarginTargetPct / 100);
    const dep = rev * (audited.depPctOfRev / 100);
    const nopat = (ebitda - dep) * (1 - input.taxRatePct / 100);
    const capex = rev * (input.capexPctOfRev / 100);
    const wcDelta = rev * 0.025;
    return round2(nopat + dep - capex - wcDelta);
  });

  const val = computeEquityValuation({
    fcffProjections: fcff,
    waccPct: input.waccPct,
    terminalGrowthPct: input.terminalGrowthPct,
    netDebtCr: audited.netDebtCr,
    sharesCr: latest.sharesCr,
    peerPe: input.peerPe,
    peerEvEbitda: input.peerEvEbitda,
    ebitdaCr: latest.ebitda,
    patCr: latest.pat,
    currentSharePrice: latest.sharePrice,
  });

  // 1. Calculation Accuracy (25%)
  let calcScore = 95;
  const waccGap = Math.abs(input.waccPct - audited.costOfCapital.waccMarketValue);
  if (waccGap > 4) calcScore -= 35;
  else if (waccGap > 2) calcScore -= 18;
  else if (waccGap > 0.75) calcScore -= 8;

  const taxGap = Math.abs(input.taxRatePct - 25.17);
  if (taxGap > 8) calcScore -= 15;
  else if (taxGap > 3) calcScore -= 6;

  if (filedCalculations?.waccPct != null) {
    const filedGap = Math.abs(filedCalculations.waccPct - audited.costOfCapital.waccMarketValue);
    if (filedGap > 1.5) calcScore -= 12;
  } else {
    calcScore -= 5;
  }
  const calcFeedback =
    calcScore >= 85
      ? `WACC (${input.waccPct.toFixed(2)}%) and tax inputs reconcile closely with audited benchmark (${audited.costOfCapital.waccMarketValue.toFixed(2)}%).`
      : `WACC diverges by ${waccGap.toFixed(2)}% from engine benchmark (${audited.costOfCapital.waccMarketValue.toFixed(2)}%).`;

  // 2. Method Appropriateness (20%)
  let methodScore = 40;
  if (input.useDcf) methodScore += 25;
  if (input.useMultiples) methodScore += 20;
  if (input.useDdm) {
    methodScore += latest.dividendPaid > 0 ? 15 : -8;
  } else if (latest.dividendPaid > 0) {
    methodScore += 6;
  } else {
    methodScore += 15;
  }
  if (input.terminalGrowthPct >= input.waccPct - 1) methodScore -= 25;
  if (input.terminalGrowthPct > 6.5) methodScore -= 15;
  const methodFeedback =
    input.terminalGrowthPct >= input.waccPct - 1
      ? 'Terminal growth sits too close to WACC, distorting perpetuity value.'
      : input.useDcf && input.useMultiples
        ? 'Cross-checking DCF with relative multiples provides robust triangulation.'
        : 'Enable both DCF and peer multiples to triangulate intrinsic value.';

  // 3. Evidence & Assumption Quality (20%)
  let evidenceScore = 52;
  if (input.macroIndustrySummary.trim().length >= 80) evidenceScore += 16;
  else if (input.macroIndustrySummary.trim().length >= 30) evidenceScore += 8;
  const avgForecastGrowth =
    (input.revenueGrowthY1Pct + input.revenueGrowthY2Pct + input.revenueGrowthY3Pct) / 3;
  if (Math.abs(avgForecastGrowth - revGrowth3YAvg) <= 12) evidenceScore += 12;
  else evidenceScore -= 10;
  if (Math.abs(input.ebitdaMarginTargetPct - audited.ebitdaMarginPct) <= 6) evidenceScore += 8;
  else evidenceScore -= 8;

  const visibleFlagCount = company.redFlags.visible.length;
  const discCount = company.messyDataDiscrepancies.length;
  if (visibleFlagCount > 0) {
    const citedRatio = input.redFlagsCited.length / visibleFlagCount;
    evidenceScore += Math.round(citedRatio * 12);
  } else {
    evidenceScore += 8;
  }
  if (discCount > 0 && input.discrepanciesCaught.length > 0) evidenceScore += 6;
  const evidenceFeedback =
    visibleFlagCount > 0 && input.redFlagsCited.length === 0
      ? 'Visible red flags were omitted from your assumptions and disclosure block.'
      : Math.abs(avgForecastGrowth - revGrowth3YAvg) > 12
        ? '3-year revenue growth deviates sharply from trailing historical run-rate.'
        : 'Forecasts and macro notes are grounded in historical evidence.';

  // 4. Decision Quality (20%)
  const mos = val.marginOfSafetyPct ?? 0;
  let decisionScore = 70;
  if (input.recommendation === 'BUY') {
    decisionScore = mos >= 15 ? 95 : mos >= 5 ? 80 : mos >= -5 ? 62 : 40;
  } else if (input.recommendation === 'HOLD') {
    decisionScore = mos >= -15 && mos <= 15 ? 92 : 68;
  } else {
    decisionScore = mos <= -10 ? 95 : mos <= 5 ? 78 : 50;
  }
  // Penalise BUY if severe visible red flags exist without disclosure
  const hasCriticalVisible = company.redFlags.visible.some(
    (rf) => rf.severity === 'CRITICAL'
  );
  if (hasCriticalVisible && input.recommendation === 'BUY') {
    decisionScore = Math.min(decisionScore, 48);
  }
  const decisionFeedback =
    hasCriticalVisible && input.recommendation === 'BUY'
      ? 'Issued BUY despite critical visible governance or accounting flags.'
      : `Margin of Safety (${mos.toFixed(1)}%) ${decisionScore >= 80 ? 'supports' : 'creates tension with'} your ${input.recommendation} call.`;

  // 5. Documentation & Book Quality (15%)
  let docScore = 35;
  if (input.thesisSummary.trim().length >= 100) docScore += 30;
  else if (input.thesisSummary.trim().length >= 40) docScore += 18;
  if (input.macroIndustrySummary.trim().length >= 40) docScore += 15;
  if (input.redFlagsCited.length > 0 || input.customRedFlagNote.trim().length >= 20) docScore += 12;
  if (input.discrepanciesCaught.length > 0) docScore += 8;
  const docFeedback =
    docScore >= 80
      ? 'Structured, auditable investment memo suitable for the permanent book.'
      : 'Expand thesis rationale and red-flag commentary to meet IC standards.';

  return finalizeRubric('EQUITY_VALUATION', [
    {
      key: 'calculationAccuracy',
      label: 'Calculation accuracy',
      score: calcScore,
      feedback: calcFeedback,
    },
    {
      key: 'methodAppropriateness',
      label: 'Method appropriateness',
      score: methodScore,
      feedback: methodFeedback,
    },
    {
      key: 'evidenceAssumptionQuality',
      label: 'Evidence / assumption quality',
      score: evidenceScore,
      feedback: evidenceFeedback,
    },
    {
      key: 'decisionQuality',
      label: 'Decision quality',
      score: decisionScore,
      feedback: decisionFeedback,
    },
    {
      key: 'documentationBookQuality',
      label: 'Documentation / book quality',
      score: docScore,
      feedback: docFeedback,
    },
  ]);
}

export function gradeCreditResearchDeliverable(
  company: CompanyRecord,
  input: CreditNoteSubmissionInput,
  filedCalculations?: FiledCalculationSnapshot,
  macroRegime?: MacroRegime
): DeliverableGradeResult {
  const audited = computeAuditedMetrics(company, macroRegime);
  const latest = audited.latest;
  const { ratios } = audited;

  // Stressed numbers
  const stressedRev = latest.revenue * (1 - input.revenueShockPct / 100);
  const stressedMarginPct = Math.max(
    -15,
    audited.ebitdaMarginPct - input.marginCompressionBps / 100
  );
  const stressedEbitda = stressedRev * (stressedMarginPct / 100);
  const stressedEbit = stressedEbitda - audited.dep;
  const stressedInterest =
    latest.interest + (latest.totalDebt * input.rateHikeBps) / 10000;
  const stressedIcr =
    stressedInterest > 0.01 ? stressedEbit / stressedInterest : 99;

  const indicative = deriveIndicativeRating(
    ratios.debtEquity,
    ratios.interestCoverage,
    ratios.dscr,
    ratios.currentRatio,
    latest.pat,
    stressedIcr,
    company.redFlags.visible.length
  );

  // 1. Calculation Accuracy (25%)
  let calcScore = 94;
  if (filedCalculations?.debtEquity != null && ratios.debtEquity != null) {
    if (Math.abs(filedCalculations.debtEquity - ratios.debtEquity) > 0.15) calcScore -= 18;
  } else {
    calcScore -= 6;
  }
  if (filedCalculations?.interestCoverage != null && ratios.interestCoverage != null) {
    if (Math.abs(filedCalculations.interestCoverage - ratios.interestCoverage) > 0.6) {
      calcScore -= 16;
    }
  } else {
    calcScore -= 6;
  }
  const calcFeedback =
    calcScore >= 82
      ? 'Leverage, coverage, and liquidity ratios align with audited statements.'
      : 'Link or reconcile D/E and ICR ratios from your filed calculation chain.';

  // 2. Method Appropriateness (20%)
  let methodScore = 45;
  if (input.revenueShockPct >= 10 && input.revenueShockPct <= 40) methodScore += 20;
  if (input.marginCompressionBps >= 150) methodScore += 15;
  if (input.rateHikeBps >= 100) methodScore += 10;
  if (input.maxDebtEquityCovenant > 0 && input.minIcrCovenant > 0 && input.minDscrCovenant > 0) {
    methodScore += 10;
  }
  const methodFeedback =
    methodScore >= 85
      ? 'Realistic downside stress test paired with explicit covenant headroom checks.'
      : 'Apply a meaningful stress test (≥10% revenue drop, ≥150 bps margin hit, ≥100 bps rate hike).';

  // 3. Evidence & Assumption Quality (20%)
  let evidenceScore = 48;
  if (input.businessRiskSummary.trim().length >= 50) evidenceScore += 16;
  if (input.liquidityAdequacySummary.trim().length >= 50) evidenceScore += 16;
  if (input.stressConclusion.trim().length >= 40) evidenceScore += 10;
  if (company.redFlags.visible.length > 0) {
    evidenceScore += Math.round(
      (input.redFlagsCited.length / company.redFlags.visible.length) * 10
    );
  } else {
    evidenceScore += 10;
  }
  const evidenceFeedback =
    evidenceScore >= 80
      ? 'Business risk, liquidity adequacy, and red flags are thoroughly evidenced.'
      : 'Detail working-capital liquidity buffer and covenant breach consequences.';

  // 4. Decision Quality (20%)
  const ratingDiff = Math.abs(RATING_INDEX[input.creditRating] - RATING_INDEX[indicative]);
  const decisionScore =
    ratingDiff === 0
      ? 96
      : ratingDiff === 1
        ? 84
        : ratingDiff === 2
          ? 64
          : 38;
  const decisionFeedback =
    ratingDiff <= 1
      ? `Internal rating ${input.creditRating} aligns closely with credit metrics (indicative: ${indicative}).`
      : `Rating ${input.creditRating} diverges by ${ratingDiff} notches from metric-implied ${indicative}.`;

  // 5. Documentation & Book Quality (15%)
  let docScore = 38;
  if (input.thesisSummary.trim().length >= 90) docScore += 32;
  else if (input.thesisSummary.trim().length >= 35) docScore += 18;
  if (input.liquidityAdequacySummary.trim().length >= 40) docScore += 15;
  if (input.redFlagsCited.length > 0 || input.discrepanciesCaught.length > 0) docScore += 15;
  const docFeedback =
    docScore >= 80
      ? 'Credit memo meets institutional credit-committee documentation standards.'
      : 'Expand credit thesis rationale and explicitly cite flagged risks.';

  return finalizeRubric('CREDIT_RESEARCH', [
    {
      key: 'calculationAccuracy',
      label: 'Calculation accuracy',
      score: calcScore,
      feedback: calcFeedback,
    },
    {
      key: 'methodAppropriateness',
      label: 'Method appropriateness',
      score: methodScore,
      feedback: methodFeedback,
    },
    {
      key: 'evidenceAssumptionQuality',
      label: 'Evidence / assumption quality',
      score: evidenceScore,
      feedback: evidenceFeedback,
    },
    {
      key: 'decisionQuality',
      label: 'Decision quality',
      score: decisionScore,
      feedback: decisionFeedback,
    },
    {
      key: 'documentationBookQuality',
      label: 'Documentation / book quality',
      score: docScore,
      feedback: docFeedback,
    },
  ]);
}

// ---------------------------------------------------------------------------
// React Component
// ---------------------------------------------------------------------------

export const DeliverableEquityCredit: React.FC<DeliverableEquityCreditProps> = ({
  company,
  currentCycle,
  macroRegime,
  filedCalculations,
  defaultTab = 'EQUITY_VALUATION',
  reconciledDiscrepancyIds = [],
  discoveredVisibleRedFlagIds = [],
  onSubmitReport,
  onSaveDraft,
  actionSlotsRemaining = DEFAULT_ACTION_SLOTS_PER_CYCLE,
}) => {
  const [activeTab, setActiveTab] = useState<'EQUITY_VALUATION' | 'CREDIT_RESEARCH'>(
    defaultTab
  );
  const [lastGrade, setLastGrade] = useState<DeliverableGradeResult | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const audited = useMemo(
    () => computeAuditedMetrics(company, macroRegime),
    [company, macroRegime]
  );

  // --- Historical growth defaults ---
  const histGrowth = useMemo(() => {
    const r0 = company.financials3Y[0].revenue;
    const r2 = audited.latest.revenue;
    return r0 > 0 ? clamp(round2((Math.pow(r2 / r0, 0.5) - 1) * 100), -5, 28) : 10;
  }, [company, audited]);

  // --- Equity Valuation State ---
  const [macroIndustrySummary, setMacroIndustrySummary] = useState(
    macroRegime
      ? `${macroRegime.name.replace(/_/g, ' ')} macro regime (Repo ${macroRegime.repoRatePct.toFixed(2)}%, CPI ${macroRegime.inflationPct.toFixed(1)}%, ERP ${macroRegime.equityRiskPremiumPct.toFixed(1)}%). ${company.sector} faces ${company.factorTags.join(', ').toLowerCase().replace(/_/g, ' ')} sensitivities.`
      : `${company.sector} operating in India with ${company.capBucket.toLowerCase()}-cap liquidity profile and factor tilts toward ${company.factorTags.join(', ').toLowerCase().replace(/_/g, ' ')}.`
  );
  const [revG1, setRevG1] = useState(round2(histGrowth));
  const [revG2, setRevG2] = useState(round2(histGrowth * 0.9));
  const [revG3, setRevG3] = useState(round2(Math.max(4, histGrowth * 0.8)));
  const [ebitdaMarginTarget, setEbitdaMarginTarget] = useState(
    round2(audited.ebitdaMarginPct)
  );
  const [taxRatePct, setTaxRatePct] = useState(25.17);
  const [capexPctOfRev, setCapexPctOfRev] = useState(
    round2(
      audited.latest.revenue > 0
        ? clamp((audited.latest.capex / audited.latest.revenue) * 100, 1, 25)
        : 5.5
    )
  );
  const [waccPct, setWaccPct] = useState(
    round2(filedCalculations?.waccPct ?? audited.costOfCapital.waccMarketValue)
  );
  const [terminalGrowthPct, setTerminalGrowthPct] = useState(4.5);
  const [ddmGrowthPct, setDdmGrowthPct] = useState(
    round2(Math.min(6, Math.max(2, company.dividendPolicy.gordonGrowthPct || 4)))
  );
  const [peerPe, setPeerPe] = useState(
    round2(clamp(audited.currentPe ?? 18, 6, 45))
  );
  const [peerEvEbitda, setPeerEvEbitda] = useState(
    round2(clamp(audited.currentEvEbitda ?? 11, 4, 28))
  );
  const [useDcf, setUseDcf] = useState(true);
  const [useDdm, setUseDdm] = useState(audited.latest.dividendPaid > 0);
  const [useMultiples, setUseMultiples] = useState(true);
  const [eqRedFlagsCited, setEqRedFlagsCited] = useState<string[]>(
    discoveredVisibleRedFlagIds.length > 0
      ? discoveredVisibleRedFlagIds
      : company.redFlags.visible.map((rf) => rf.id)
  );
  const [customRedFlagNote, setCustomRedFlagNote] = useState('');
  const [eqDiscrepanciesCaught, setEqDiscrepanciesCaught] = useState<string[]>(
    reconciledDiscrepancyIds
  );
  const [recommendation, setRecommendation] = useState<EquityRecommendation>('HOLD');
  const [eqThesisSummary, setEqThesisSummary] = useState('');

  // --- Credit Research State ---
  const [businessRiskLevel, setBusinessRiskLevel] = useState<RiskLevel>('MODERATE');
  const [businessRiskSummary, setBusinessRiskSummary] = useState(
    `${company.sector} business profile with ${company.capBucket.toLowerCase()}-cap scale (Market Cap ${fmtInr(company.marketCapCr)}) and liquidity score ${company.liquidityScore}/100.`
  );
  const [liquidityAdequacySummary, setLiquidityAdequacySummary] = useState('');
  const [maxDebtEquityCovenant, setMaxDebtEquityCovenant] = useState(1.75);
  const [minIcrCovenant, setMinIcrCovenant] = useState(2.5);
  const [minDscrCovenant, setMinDscrCovenant] = useState(1.35);
  const [revenueShockPct, setRevenueShockPct] = useState(15);
  const [marginCompressionBps, setMarginCompressionBps] = useState(250);
  const [rateHikeBps, setRateHikeBps] = useState(150);
  const [stressConclusion, setStressConclusion] = useState('');
  const [crRedFlagsCited, setCrRedFlagsCited] = useState<string[]>(
    discoveredVisibleRedFlagIds.length > 0
      ? discoveredVisibleRedFlagIds
      : company.redFlags.visible.map((rf) => rf.id)
  );
  const [crDiscrepanciesCaught, setCrDiscrepanciesCaught] = useState<string[]>(
    reconciledDiscrepancyIds
  );
  const [creditRating, setCreditRating] = useState<InternalCreditRating>('BBB');
  const [crThesisSummary, setCrThesisSummary] = useState('');

  // --- Live Equity Valuation Outputs ---
  const liveEquity = useMemo(() => {
    const r1 = audited.latest.revenue * (1 + revG1 / 100);
    const r2 = r1 * (1 + revG2 / 100);
    const r3 = r2 * (1 + revG3 / 100);
    const fcff = [r1, r2, r3].map((rev) => {
      const ebitda = rev * (ebitdaMarginTarget / 100);
      const dep = rev * (audited.depPctOfRev / 100);
      const nopat = (ebitda - dep) * (1 - taxRatePct / 100);
      const capex = rev * (capexPctOfRev / 100);
      const wcDelta = rev * 0.025;
      return round2(nopat + dep - capex - wcDelta);
    });

    const val = computeEquityValuation({
      fcffProjections: fcff,
      waccPct,
      terminalGrowthPct,
      netDebtCr: audited.netDebtCr,
      sharesCr: audited.latest.sharesCr,
      peerPe,
      peerEvEbitda,
      ebitdaCr: audited.latest.ebitda,
      patCr: audited.latest.pat,
      currentSharePrice: audited.latest.sharePrice,
    });

    const ddmValue = computeDdmValuePerShare(
      audited.dps,
      audited.costOfCapital.keCapm,
      ddmGrowthPct
    );

    const activeValues: number[] = [];
    if (useDcf && val.dcfIntrinsicValuePerShare !== null) {
      activeValues.push(val.dcfIntrinsicValuePerShare);
    }
    if (useDdm && ddmValue !== null) {
      activeValues.push(ddmValue);
    }
    if (useMultiples) {
      if (val.peValuePerShare !== null) activeValues.push(val.peValuePerShare);
      if (val.evEbitdaValuePerShare !== null) activeValues.push(val.evEbitdaValuePerShare);
    }

    const combinedRange: [number, number] | null =
      activeValues.length > 0
        ? [round2(Math.min(...activeValues)), round2(Math.max(...activeValues))]
        : val.valuationRange;
    const combinedMid =
      activeValues.length > 0
        ? round2(activeValues.reduce((a, b) => a + b, 0) / activeValues.length)
        : val.blendedIntrinsicValuePerShare;

    const waccAxis = [
      round2(Math.max(4, waccPct - 1)),
      round2(waccPct),
      round2(waccPct + 1),
    ];
    const gAxis = [
      round2(Math.max(1, terminalGrowthPct - 0.5)),
      round2(terminalGrowthPct),
      round2(terminalGrowthPct + 0.5),
    ];
    const sensitivity = waccAxis.map((w) =>
      gAxis.map((g) => {
        const cell = computeEquityValuation({
          fcffProjections: fcff,
          waccPct: w,
          terminalGrowthPct: g,
          netDebtCr: audited.netDebtCr,
          sharesCr: audited.latest.sharesCr,
          peerPe,
          peerEvEbitda,
          ebitdaCr: audited.latest.ebitda,
          patCr: audited.latest.pat,
          currentSharePrice: audited.latest.sharePrice,
        });
        return cell.dcfIntrinsicValuePerShare;
      })
    );

    return {
      fcff,
      val,
      ddmValue,
      combinedRange,
      combinedMid,
      waccAxis,
      gAxis,
      sensitivity,
    };
  }, [
    audited,
    revG1,
    revG2,
    revG3,
    ebitdaMarginTarget,
    taxRatePct,
    capexPctOfRev,
    waccPct,
    terminalGrowthPct,
    ddmGrowthPct,
    peerPe,
    peerEvEbitda,
    useDcf,
    useDdm,
    useMultiples,
  ]);

  // --- Live Credit Stress Outputs ---
  const liveCredit = useMemo(() => {
    const latest = audited.latest;
    const stressedRev = latest.revenue * (1 - revenueShockPct / 100);
    const stressedMarginPct = Math.max(
      -15,
      audited.ebitdaMarginPct - marginCompressionBps / 100
    );
    const stressedEbitda = stressedRev * (stressedMarginPct / 100);
    const stressedEbit = stressedEbitda - audited.dep;
    const stressedInterest =
      latest.interest + (latest.totalDebt * rateHikeBps) / 10000;
    const stressedIcr =
      stressedInterest > 0.01 ? stressedEbit / stressedInterest : 99;
    const annualPrincipalProxy = latest.totalDebt * 0.14;
    const stressedTax = stressedEbit - stressedInterest > 0 ? (stressedEbit - stressedInterest) * 0.2517 : 0;
    const stressedPat = stressedEbit - stressedInterest - stressedTax;
    const stressedDebtService = stressedInterest + annualPrincipalProxy;
    const stressedDscr =
      stressedDebtService > 0.01
        ? (stressedPat + audited.dep + stressedInterest) / stressedDebtService
        : 99;

    const deHeadroom =
      audited.ratios.debtEquity !== null
        ? maxDebtEquityCovenant - audited.ratios.debtEquity
        : maxDebtEquityCovenant;
    const icrHeadroom =
      audited.ratios.interestCoverage !== null
        ? audited.ratios.interestCoverage - minIcrCovenant
        : 99;
    const dscrHeadroom =
      audited.ratios.dscr !== null ? audited.ratios.dscr - minDscrCovenant : 99;

    return {
      stressedRev: round2(stressedRev),
      stressedMarginPct: round2(stressedMarginPct),
      stressedEbitda: round2(stressedEbitda),
      stressedInterest: round2(stressedInterest),
      stressedIcr: round2(stressedIcr),
      stressedDscr: round2(stressedDscr),
      deHeadroom: round2(deHeadroom),
      icrHeadroom: round2(icrHeadroom),
      dscrHeadroom: round2(dscrHeadroom),
    };
  }, [
    audited,
    revenueShockPct,
    marginCompressionBps,
    rateHikeBps,
    maxDebtEquityCovenant,
    minIcrCovenant,
    minDscrCovenant,
  ]);

  const toggleItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const buildReportId = (type: DeliverableType) =>
    `${type === 'EQUITY_VALUATION' ? 'EQ' : 'CR'}-${company.id}-C${currentCycle}-${Date.now().toString(36).slice(-4).toUpperCase()}`;

  const handleSaveDraft = () => {
    const isEq = activeTab === 'EQUITY_VALUATION';
    const draft: AnalyticalReport = {
      reportId: buildReportId(activeTab),
      companyId: company.id,
      title: isEq
        ? `${company.name} — Equity Valuation Report`
        : `${company.name} — Credit Research Note`,
      deliverableType: activeTab,
      createdAtCycle: currentCycle,
      status: 'DRAFT',
      stance: isEq ? recommendation : 'NEUTRAL',
      keyValuationMetricLabel: isEq ? 'Blended Intrinsic Value' : 'Internal Credit Rating',
      keyValuationValue: isEq ? liveEquity.combinedMid ?? undefined : undefined,
      targetPriceOrRange: isEq
        ? liveEquity.combinedRange
          ? `${fmtInr(liveEquity.combinedRange[0])} – ${fmtInr(liveEquity.combinedRange[1])}`
          : undefined
        : creditRating,
      thesisSummary: isEq ? eqThesisSummary : crThesisSummary,
      redFlagsCited: isEq ? eqRedFlagsCited : crRedFlagsCited,
      discrepanciesCaught: isEq ? eqDiscrepanciesCaught : crDiscrepanciesCaught,
    };
    onSaveDraft?.(draft);
    setSavedNotice('Draft saved locally. Submit when ready to grade and add to your book.');
  };

  const handleSubmit = () => {
    setSavedNotice(null);
    if (activeTab === 'EQUITY_VALUATION') {
      const grade = gradeEquityValuationDeliverable(
        company,
        {
          macroIndustrySummary,
          revenueGrowthY1Pct: revG1,
          revenueGrowthY2Pct: revG2,
          revenueGrowthY3Pct: revG3,
          ebitdaMarginTargetPct: ebitdaMarginTarget,
          taxRatePct,
          capexPctOfRev,
          waccPct,
          terminalGrowthPct,
          ddmGrowthPct,
          peerPe,
          peerEvEbitda,
          useDcf,
          useDdm,
          useMultiples,
          redFlagsCited: eqRedFlagsCited,
          discrepanciesCaught: eqDiscrepanciesCaught,
          customRedFlagNote,
          recommendation,
          thesisSummary: eqThesisSummary,
        },
        filedCalculations,
        macroRegime
      );

      const report: AnalyticalReport = {
        reportId: buildReportId('EQUITY_VALUATION'),
        companyId: company.id,
        title: `${company.name} — Equity Valuation Report`,
        deliverableType: 'EQUITY_VALUATION',
        createdAtCycle: currentCycle,
        submittedAtCycle: currentCycle,
        status: grade.verdict,
        stance: recommendation,
        keyValuationMetricLabel: 'Blended Intrinsic Value',
        keyValuationValue: liveEquity.combinedMid ?? undefined,
        targetPriceOrRange: liveEquity.combinedRange
          ? `${fmtInr(liveEquity.combinedRange[0])} – ${fmtInr(liveEquity.combinedRange[1])}`
          : undefined,
        thesisSummary: eqThesisSummary.trim() || macroIndustrySummary.trim(),
        redFlagsCited: eqRedFlagsCited,
        discrepanciesCaught: eqDiscrepanciesCaught,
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
      });
    } else {
      const grade = gradeCreditResearchDeliverable(
        company,
        {
          businessRiskLevel,
          businessRiskSummary,
          liquidityAdequacySummary,
          maxDebtEquityCovenant,
          minIcrCovenant,
          minDscrCovenant,
          revenueShockPct,
          marginCompressionBps,
          rateHikeBps,
          stressConclusion,
          redFlagsCited: crRedFlagsCited,
          discrepanciesCaught: crDiscrepanciesCaught,
          creditRating,
          thesisSummary: crThesisSummary,
        },
        filedCalculations,
        macroRegime
      );

      const stance: AnalyticalReport['stance'] =
        RATING_INDEX[creditRating] <= 3
          ? 'HOLD'
          : RATING_INDEX[creditRating] <= 5
            ? 'REDUCE'
            : 'AVOID';

      const report: AnalyticalReport = {
        reportId: buildReportId('CREDIT_RESEARCH'),
        companyId: company.id,
        title: `${company.name} — Credit Research Note (${creditRating})`,
        deliverableType: 'CREDIT_RESEARCH',
        createdAtCycle: currentCycle,
        submittedAtCycle: currentCycle,
        status: grade.verdict,
        stance,
        keyValuationMetricLabel: 'Internal Credit Rating',
        keyValuationValue: liveCredit.stressedIcr,
        targetPriceOrRange: creditRating,
        thesisSummary: crThesisSummary.trim() || businessRiskSummary.trim(),
        redFlagsCited: crRedFlagsCited,
        discrepanciesCaught: crDiscrepanciesCaught,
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
      });
    }
  };

  const inputClass =
    'w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/60';
  const labelClass =
    'block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1';
  const sectionHeadingClass =
    'text-base font-semibold text-slate-900 dark:text-slate-100 font-editorial';

  return (
    <div className="audit-lab-root w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 bg-[#fcfbf8] dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-200 dark:border-slate-800">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
            {company.ticker}
            <span aria-hidden="true"> · </span>
            {company.sector}
            <span aria-hidden="true"> · </span>
            {company.capBucket} cap
            <span aria-hidden="true"> · </span>
            Cycle {currentCycle}
          </p>
          <h2 className="text-2xl font-editorial font-semibold text-slate-900 dark:text-slate-50">
            {company.name}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 tabular-nums">
            CMP {fmtInr(audited.latest.sharePrice, 2)}
            <span aria-hidden="true"> · </span>
            Market Cap {fmtInr(company.marketCapCr)} Cr
            <span aria-hidden="true"> · </span>
            Net Debt {fmtInr(audited.netDebtCr)} Cr
            <span aria-hidden="true"> · </span>
            WACC {fmtNum(audited.costOfCapital.waccMarketValue, 2, '%')}
          </p>
        </div>

        {/* Deliverable Switcher */}
        <div
          className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start"
          role="tablist"
          aria-label="Deliverable type"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'EQUITY_VALUATION'}
            onClick={() => {
              setActiveTab('EQUITY_VALUATION');
              setLastGrade(null);
              setSavedNotice(null);
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === 'EQUITY_VALUATION'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Equity Valuation Report
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'CREDIT_RESEARCH'}
            onClick={() => {
              setActiveTab('CREDIT_RESEARCH');
              setLastGrade(null);
              setSavedNotice(null);
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === 'CREDIT_RESEARCH'
                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Credit Research Note
          </button>
        </div>
      </div>

      {/* Auto-linked Calculation Chain Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-3 py-4 border-b border-slate-200 dark:border-slate-800 text-sm">
        <div>
          <span className="block text-xs text-slate-500 dark:text-slate-400">D/E Ratio</span>
          <span className="font-mono tabular-nums font-medium">
            {fmtNum(filedCalculations?.debtEquity ?? audited.ratios.debtEquity, 2, 'x')}
          </span>
        </div>
        <div>
          <span className="block text-xs text-slate-500 dark:text-slate-400">ICR</span>
          <span className="font-mono tabular-nums font-medium">
            {fmtNum(
              filedCalculations?.interestCoverage ?? audited.ratios.interestCoverage,
              2,
              'x'
            )}
          </span>
        </div>
        <div>
          <span className="block text-xs text-slate-500 dark:text-slate-400">DSCR</span>
          <span className="font-mono tabular-nums font-medium">
            {fmtNum(filedCalculations?.dscr ?? audited.ratios.dscr, 2, 'x')}
          </span>
        </div>
        <div>
          <span className="block text-xs text-slate-500 dark:text-slate-400">ROCE</span>
          <span className="font-mono tabular-nums font-medium">
            {fmtNum(filedCalculations?.rocePct ?? audited.ratios.rocePct, 2, '%')}
          </span>
        </div>
        <div>
          <span className="block text-xs text-slate-500 dark:text-slate-400">WACC (MV)</span>
          <span className="font-mono tabular-nums font-medium">
            {fmtNum(
              filedCalculations?.waccPct ?? audited.costOfCapital.waccMarketValue,
              2,
              '%'
            )}
          </span>
        </div>
        <div>
          <span className="block text-xs text-slate-500 dark:text-slate-400">CCC</span>
          <span className="font-mono tabular-nums font-medium">
            {fmtNum(
              filedCalculations?.cashConversionCycleDays ??
                audited.ratios.cashConversionCycleDays,
              0,
              ' days'
            )}
          </span>
        </div>
      </div>

      {/* Main Builder Body */}
      {activeTab === 'EQUITY_VALUATION' ? (
        <div className="space-y-8 pt-6">
          {/* 01. Macro & Industry Summary */}
          <section className="space-y-3">
            <h3 className={sectionHeadingClass}>01. Macro and Industry Summary</h3>
            <textarea
              rows={3}
              value={macroIndustrySummary}
              onChange={(e) => setMacroIndustrySummary(e.target.value)}
              placeholder="Summarise the macro regime, rate sensitivity, demand drivers, and competitive positioning..."
              className={inputClass}
            />
          </section>

          {/* 02. 3-Year Forecast Assumptions & Method Mix */}
          <section className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className={sectionHeadingClass}>
                02. Three-Year Forecast and Valuation Inputs
              </h3>
              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useDcf}
                    onChange={(e) => setUseDcf(e.target.checked)}
                    className="accent-amber-700"
                  />
                  DCF
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useDdm}
                    onChange={(e) => setUseDdm(e.target.checked)}
                    className="accent-amber-700"
                  />
                  DDM
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useMultiples}
                    onChange={(e) => setUseMultiples(e.target.checked)}
                    className="accent-amber-700"
                  />
                  Multiples
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>Rev Growth Y1 (%)</label>
                <input
                  type="number"
                  step="0.5"
                  value={revG1}
                  onChange={(e) => setRevG1(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Rev Growth Y2 (%)</label>
                <input
                  type="number"
                  step="0.5"
                  value={revG2}
                  onChange={(e) => setRevG2(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Rev Growth Y3 (%)</label>
                <input
                  type="number"
                  step="0.5"
                  value={revG3}
                  onChange={(e) => setRevG3(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Target EBITDA Margin (%)</label>
                <input
                  type="number"
                  step="0.5"
                  value={ebitdaMarginTarget}
                  onChange={(e) => setEbitdaMarginTarget(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Tax Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={taxRatePct}
                  onChange={(e) => setTaxRatePct(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Capex (% of Rev)</label>
                <input
                  type="number"
                  step="0.5"
                  value={capexPctOfRev}
                  onChange={(e) => setCapexPctOfRev(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>WACC (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={waccPct}
                  onChange={(e) => setWaccPct(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Terminal Growth (%)</label>
                <input
                  type="number"
                  step="0.25"
                  value={terminalGrowthPct}
                  onChange={(e) => setTerminalGrowthPct(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>DDM Growth g (%)</label>
                <input
                  type="number"
                  step="0.25"
                  value={ddmGrowthPct}
                  onChange={(e) => setDdmGrowthPct(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Peer P/E (x)</label>
                <input
                  type="number"
                  step="0.5"
                  value={peerPe}
                  onChange={(e) => setPeerPe(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Peer EV/EBITDA (x)</label>
                <input
                  type="number"
                  step="0.5"
                  value={peerEvEbitda}
                  onChange={(e) => setPeerEvEbitda(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>3Y Forecast FCFF (Cr)</label>
                <div className="py-2 text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300">
                  {liveEquity.fcff.map((v) => v.toFixed(0)).join(' / ')}
                </div>
              </div>
            </div>
          </section>

          {/* 03. Valuation Range & Sensitivity Matrix */}
          <section className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className={sectionHeadingClass}>
              03. DCF, DDM and Multiples Range with Sensitivity Matrix
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-sm pb-2">
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  DCF Value / Sh
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {fmtInr(liveEquity.val.dcfIntrinsicValuePerShare, 0)}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  DDM (Gordon) / Sh
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {fmtInr(liveEquity.ddmValue, 0)}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  P/E Implied / Sh
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {fmtInr(liveEquity.val.peValuePerShare, 0)}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  EV/EBITDA / Sh
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {fmtInr(liveEquity.val.evEbitdaValuePerShare, 0)}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Margin of Safety
                </span>
                <span
                  className={`font-mono tabular-nums font-semibold ${
                    (liveEquity.val.marginOfSafetyPct ?? 0) >= 10
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : (liveEquity.val.marginOfSafetyPct ?? 0) <= -10
                        ? 'text-rose-700 dark:text-rose-400'
                        : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {fmtNum(liveEquity.val.marginOfSafetyPct, 1, '%')}
                </span>
              </div>
            </div>

            {liveEquity.combinedRange && (
              <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                Triangulated Valuation Range:{' '}
                <strong className="text-slate-900 dark:text-slate-100">
                  {fmtInr(liveEquity.combinedRange[0])} – {fmtInr(liveEquity.combinedRange[1])}
                </strong>
                <span aria-hidden="true"> · </span>
                Midpoint {fmtInr(liveEquity.combinedMid)} vs CMP {fmtInr(audited.latest.sharePrice)}
              </p>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                    <th className="py-2 pr-3 text-left font-medium">
                      DCF / Share (WACC \ g)
                    </th>
                    {liveEquity.gAxis.map((g) => (
                      <th key={g} className="py-2 px-3 text-right font-medium font-mono">
                        g = {g.toFixed(2)}%
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {liveEquity.waccAxis.map((w, rIdx) => (
                    <tr
                      key={w}
                      className="border-b border-slate-200 dark:border-slate-800"
                    >
                      <td className="py-2 pr-3 font-medium font-mono text-slate-700 dark:text-slate-300">
                        WACC = {w.toFixed(2)}%
                      </td>
                      {liveEquity.sensitivity[rIdx].map((val, cIdx) => {
                        const isCenter = rIdx === 1 && cIdx === 1;
                        return (
                          <td
                            key={`${w}-${cIdx}`}
                            className={`py-2 px-3 text-right font-mono ${
                              isCenter
                                ? 'font-bold text-slate-900 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {fmtInr(val, 0)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 04. Red-Flag Disclosures & Recommendation */}
          <section className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className={sectionHeadingClass}>
              04. Red-Flag Disclosures and Recommendation
            </h3>

            {company.redFlags.visible.length > 0 ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select visible disclosures to cite in your report:
                </p>
                {company.redFlags.visible.map((rf) => (
                  <label
                    key={rf.id}
                    className="flex items-start gap-2.5 text-sm py-1.5 border-b border-slate-100 dark:border-slate-800/70 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={eqRedFlagsCited.includes(rf.id)}
                      onChange={() => toggleItem(eqRedFlagsCited, setEqRedFlagsCited, rf.id)}
                      className="mt-1 accent-amber-700"
                    />
                    <span>
                      <strong className="font-medium text-slate-900 dark:text-slate-100">
                        {rf.headline}
                      </strong>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        {rf.severity} · {rf.evidenceSource}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No visible red flags published in primary summaries. Document any analytical concerns below.
              </p>
            )}

            {company.messyDataDiscrepancies.length > 0 && (
              <div className="space-y-1.5 pt-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Data discrepancies reconciled:
                </p>
                {company.messyDataDiscrepancies.map((d) => (
                  <label
                    key={d.id}
                    className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={eqDiscrepanciesCaught.includes(d.id)}
                      onChange={() =>
                        toggleItem(eqDiscrepanciesCaught, setEqDiscrepanciesCaught, d.id)
                      }
                      className="accent-amber-700"
                    />
                    {d.fiscalYear} · {d.metric} ({d.severity})
                  </label>
                ))}
              </div>
            )}

            <div>
              <label className={labelClass}>Additional Red-Flag / Risk Disclosure</label>
              <input
                type="text"
                value={customRedFlagNote}
                onChange={(e) => setCustomRedFlagNote(e.target.value)}
                placeholder="Optional note on working capital, FX exposure, pledge risk, or terminal value weight..."
                className={inputClass}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Recommendation:
              </span>
              <div className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
                {(['BUY', 'HOLD', 'SELL'] as const).map((rec) => (
                  <button
                    key={rec}
                    type="button"
                    onClick={() => setRecommendation(rec)}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      recommendation === rec
                        ? rec === 'BUY'
                          ? 'bg-emerald-700 text-white'
                          : rec === 'SELL'
                            ? 'bg-rose-700 text-white'
                            : 'bg-slate-900 dark:bg-amber-600 text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {rec}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>Investment Thesis Summary</label>
              <textarea
                rows={3}
                value={eqThesisSummary}
                onChange={(e) => setEqThesisSummary(e.target.value)}
                placeholder="State your core thesis, key catalysts, why your valuation differs from market price, and downside exit trigger..."
                className={inputClass}
              />
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-8 pt-6">
          {/* 01. Business Risk Assessment */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className={sectionHeadingClass}>01. Business Risk Profile</h3>
              <div className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
                {(['LOW', 'MODERATE', 'HIGH', 'CRITICAL'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setBusinessRiskLevel(lvl)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      businessRiskLevel === lvl
                        ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={3}
              value={businessRiskSummary}
              onChange={(e) => setBusinessRiskSummary(e.target.value)}
              placeholder="Assess cyclicality, customer concentration, pricing power, regulatory exposure, and promoter track record..."
              className={inputClass}
            />
          </section>

          {/* 02. Financial Risk, Liquidity & Covenant Headroom */}
          <section className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className={sectionHeadingClass}>
              02. Liquidity, Working Capital and Covenant Headroom
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Current Ratio
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {fmtNum(audited.ratios.currentRatio, 2, 'x')}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Quick Ratio
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {fmtNum(audited.ratios.quickRatio, 2, 'x')}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  CFO / PAT
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {fmtNum(audited.ratios.cfoToPatRatio, 2, 'x')}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Cash Balance
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {fmtInr(audited.latest.cash)} Cr
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Max D/E Covenant (x)</label>
                <input
                  type="number"
                  step="0.05"
                  value={maxDebtEquityCovenant}
                  onChange={(e) => setMaxDebtEquityCovenant(Number(e.target.value))}
                  className={inputClass}
                />
                <span
                  className={`block text-xs mt-1 tabular-nums ${
                    liveCredit.deHeadroom >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  Headroom: {liveCredit.deHeadroom.toFixed(2)}x
                </span>
              </div>
              <div>
                <label className={labelClass}>Min ICR Covenant (x)</label>
                <input
                  type="number"
                  step="0.1"
                  value={minIcrCovenant}
                  onChange={(e) => setMinIcrCovenant(Number(e.target.value))}
                  className={inputClass}
                />
                <span
                  className={`block text-xs mt-1 tabular-nums ${
                    liveCredit.icrHeadroom >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  Headroom: {liveCredit.icrHeadroom.toFixed(2)}x
                </span>
              </div>
              <div>
                <label className={labelClass}>Min DSCR Covenant (x)</label>
                <input
                  type="number"
                  step="0.05"
                  value={minDscrCovenant}
                  onChange={(e) => setMinDscrCovenant(Number(e.target.value))}
                  className={inputClass}
                />
                <span
                  className={`block text-xs mt-1 tabular-nums ${
                    liveCredit.dscrHeadroom >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  Headroom: {liveCredit.dscrHeadroom.toFixed(2)}x
                </span>
              </div>
            </div>

            <div>
              <label className={labelClass}>Liquidity and Working Capital Adequacy Note</label>
              <textarea
                rows={2}
                value={liquidityAdequacySummary}
                onChange={(e) => setLiquidityAdequacySummary(e.target.value)}
                placeholder="Evaluate cash buffer vs near-term debt maturities, receivable ageing, and working-capital drawing power..."
                className={inputClass}
              />
            </div>
          </section>

          {/* 03. Downside Stress Scenario */}
          <section className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className={sectionHeadingClass}>03. Downside Stress Scenario</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Revenue Shock (%)</label>
                <input
                  type="number"
                  step="1"
                  value={revenueShockPct}
                  onChange={(e) => setRevenueShockPct(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Margin Compression (bps)</label>
                <input
                  type="number"
                  step="25"
                  value={marginCompressionBps}
                  onChange={(e) => setMarginCompressionBps(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Interest Rate Hike (bps)</label>
                <input
                  type="number"
                  step="25"
                  value={rateHikeBps}
                  onChange={(e) => setRateHikeBps(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 border-y border-slate-200 dark:border-slate-800 text-sm tabular-nums">
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Stressed EBITDA
                </span>
                <span className="font-mono font-semibold">
                  {fmtInr(liveCredit.stressedEbitda)} Cr ({liveCredit.stressedMarginPct}%)
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Stressed Interest
                </span>
                <span className="font-mono font-semibold">
                  {fmtInr(liveCredit.stressedInterest)} Cr
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Stressed ICR
                </span>
                <span
                  className={`font-mono font-semibold ${
                    liveCredit.stressedIcr < minIcrCovenant
                      ? 'text-rose-700 dark:text-rose-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {liveCredit.stressedIcr.toFixed(2)}x
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Stressed DSCR
                </span>
                <span
                  className={`font-mono font-semibold ${
                    liveCredit.stressedDscr < minDscrCovenant
                      ? 'text-rose-700 dark:text-rose-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {liveCredit.stressedDscr.toFixed(2)}x
                </span>
              </div>
            </div>

            <div>
              <label className={labelClass}>Stress Outcome Commentary</label>
              <input
                type="text"
                value={stressConclusion}
                onChange={(e) => setStressConclusion(e.target.value)}
                placeholder="Note whether covenants breach and what refinancing or collateral mitigations exist..."
                className={inputClass}
              />
            </div>
          </section>

          {/* 04. Red Flags & Internal Credit Rating */}
          <section className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className={sectionHeadingClass}>
              04. Red Flags and Internal Credit Rating
            </h3>

            {company.redFlags.visible.length > 0 && (
              <div className="space-y-2">
                {company.redFlags.visible.map((rf) => (
                  <label
                    key={rf.id}
                    className="flex items-start gap-2.5 text-sm py-1.5 border-b border-slate-100 dark:border-slate-800/70 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={crRedFlagsCited.includes(rf.id)}
                      onChange={() => toggleItem(crRedFlagsCited, setCrRedFlagsCited, rf.id)}
                      className="mt-1 accent-amber-700"
                    />
                    <span>
                      <strong className="font-medium text-slate-900 dark:text-slate-100">
                        {rf.headline}
                      </strong>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        {rf.severity} · {rf.evidenceSource}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            )}

            {company.messyDataDiscrepancies.length > 0 && (
              <div className="space-y-1.5">
                {company.messyDataDiscrepancies.map((d) => (
                  <label
                    key={d.id}
                    className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={crDiscrepanciesCaught.includes(d.id)}
                      onChange={() =>
                        toggleItem(crDiscrepanciesCaught, setCrDiscrepanciesCaught, d.id)
                      }
                      className="accent-amber-700"
                    />
                    {d.fiscalYear} · {d.metric} ({d.severity})
                  </label>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Internal Credit Rating:
              </span>
              <div className="inline-flex flex-wrap items-center p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg">
                {CREDIT_RATINGS.map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setCreditRating(rating)}
                    className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                      creditRating === rating
                        ? RATING_INDEX[rating] <= 2
                          ? 'bg-emerald-700 text-white'
                          : RATING_INDEX[rating] <= 4
                            ? 'bg-slate-900 dark:bg-amber-600 text-white'
                            : 'bg-rose-700 text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>Credit Committee Summary</label>
              <textarea
                rows={3}
                value={crThesisSummary}
                onChange={(e) => setCrThesisSummary(e.target.value)}
                placeholder="Justify your internal credit rating, key upgrade/downgrade triggers, and recommended exposure stance..."
                className={inputClass}
              />
            </div>
          </section>
        </div>
      )}

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-8 border-t border-slate-200 dark:border-slate-800">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Rubric weights: Calculation 25% · Method 20% · Evidence 20% · Decision 20% · Book 15%
        </p>
        <div className="flex items-center gap-3">
          {onSaveDraft && (
            <button
              type="button"
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Save Draft
            </button>
          )}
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
      </div>

      {savedNotice && (
        <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">{savedNotice}</p>
      )}

      {/* Auto-Graded Scorecard Output */}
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
              <div className="text-2xl font-mono font-bold text-slate-900 dark:text-slate-50">
                {lastGrade.totalScore}/100
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Reputation {lastGrade.reputationDelta >= 0 ? '+' : ''}
                {lastGrade.reputationDelta}
                <span aria-hidden="true"> · </span>
                +{lastGrade.promotionPointsAwarded} PP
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
                  <th className="py-2 pl-3 text-left font-medium">Reviewer Feedback</th>
                </tr>
              </thead>
              <tbody>
                {lastGrade.dimensions.map((d) => (
                  <tr
                    key={d.key}
                    className="border-b border-slate-200 dark:border-slate-800"
                  >
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-100">
                      {d.label}
                    </td>
                    <td className="py-2 px-3 text-right font-mono">{d.weightPct}%</td>
                    <td className="py-2 px-3 text-right font-mono">{d.score}</td>
                    <td className="py-2 px-3 text-right font-mono font-semibold">
                      {d.weightedContribution.toFixed(2)}
                    </td>
                    <td className="py-2 pl-3 text-slate-600 dark:text-slate-400">
                      {d.score < 60 && (
                        <AlertTriangle className="w-3.5 h-3.5 inline mr-1 text-amber-700 dark:text-amber-400" />
                      )}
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

export default DeliverableEquityCredit;
