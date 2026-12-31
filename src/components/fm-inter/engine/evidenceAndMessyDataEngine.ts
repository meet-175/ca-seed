/**
 * Minimum Evidence Gate, Messy Multi-Source Data & Red-Flag Evaluation Engine
 * for the CA Inter Financial Management Simulator (`fmInter`).
 *
 * Notice: Never exposes hidden answer-key fields (`latentQuality`,
 * `baseOutcomeDistribution`, `turnaroundQuality`) to UI views.
 */

import type {
  AnnualFinancials,
  CareerLevel,
  CompanyRecord,
  FinancialMetricKey,
  MessyDataDiscrepancy,
  RedFlagItem,
} from '../../../types/fmInter/core';
import type { InfoQualityTier } from './careerStore';
import { hashString, mulberry32 } from './outcomeEngine';

// ---------------------------------------------------------------------------
// 1. Minimum Evidence Gate
// ---------------------------------------------------------------------------

export type EvidenceGateCategory =
  | 'VALUATION'
  | 'RISK_LEVERAGE'
  | 'LIQUIDITY_WC'
  | 'CALCULATION_CHAIN';

export interface FiledEvidenceIndicator {
  key: string;
  label?: string;
  value?: number | string | null;
  category?: EvidenceGateCategory;
  /** True when the student has attached/submitted step-by-step working steps. */
  hasCalculationChain?: boolean;
}

export interface EvidenceGateBypassPenalty {
  reputationPenalty: number;
  cleanBookPenalty: number;
  biasTriggered: 'OVERCONFIDENCE' | 'CONFIRMATION_BIAS' | 'NONE';
  note: string;
}

export interface EvidenceGateResult {
  unlocked: boolean;
  missingCategories: string[];
  satisfiedCategories: EvidenceGateCategory[];
  penaltyIfBypassed: EvidenceGateBypassPenalty;
}

const VALUATION_KEYS = new Set([
  'dcf',
  'dcfintrinsicvaluepershare',
  'ddm',
  'gordon',
  'gordonmodelprice',
  'walter',
  'waltermodelprice',
  'pe',
  'pevaluepershare',
  'evebitda',
  'evebitdavaluepershare',
  'multiples',
  'blendedintrinsicvaluepershare',
  'valuation',
  'marginofsafetypct',
]);

const RISK_LEVERAGE_KEYS = new Set([
  'wacc',
  'waccmarketvalue',
  'roce',
  'rocepct',
  'evaspread',
  'waccvsroce',
  'de',
  'debtequity',
  'icr',
  'interestcoverage',
  'dscr',
  'dol',
  'dfl',
  'dcl',
  'leverage',
]);

const LIQUIDITY_WC_KEYS = new Set([
  'currentratio',
  'quickratio',
  'operatingcycle',
  'operatingcycledays',
  'ccc',
  'cashconversioncycledays',
  'debtordays',
  'inventorydays',
  'payabledays',
  'cfopat',
  'cfotopatratio',
  'workingcapital',
  'liquidity',
]);

function normalizeKey(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function classifyIndicator(ind: FiledEvidenceIndicator): EvidenceGateCategory | null {
  if (ind.category) return ind.category;
  const k = normalizeKey(ind.key);
  if (k === 'calculationchain' || k === 'calcchain' || k === 'workings') {
    return 'CALCULATION_CHAIN';
  }
  if (VALUATION_KEYS.has(k) || k.includes('dcf') || k.includes('ddm') || k.includes('valuation')) {
    return 'VALUATION';
  }
  if (
    RISK_LEVERAGE_KEYS.has(k) ||
    k.includes('wacc') ||
    k.includes('leverage') ||
    k.includes('coverage')
  ) {
    return 'RISK_LEVERAGE';
  }
  if (
    LIQUIDITY_WC_KEYS.has(k) ||
    k.includes('liquidity') ||
    k.includes('cycle') ||
    k.includes('cfopat')
  ) {
    return 'LIQUIDITY_WC';
  }
  return null;
}

const REQUIRED_CATEGORY_LABELS: Readonly<Record<EvidenceGateCategory, string>> = {
  VALUATION: 'Valuation indicator (DCF / DDM / Multiples)',
  RISK_LEVERAGE: 'Risk / Leverage indicator (WACC vs ROCE, D/E, ICR, or DOL/DFL)',
  LIQUIDITY_WC: 'Liquidity / Working Capital indicator (Current Ratio, Operating Cycle, CCC, or CFO/PAT)',
  CALCULATION_CHAIN: 'Filed calculation chain (step-by-step workings)',
};

/**
 * Enforces the minimum analytical evidence gate before unlocking INVEST.
 */
export function checkMinimumEvidenceGate(
  filedIndicators: readonly FiledEvidenceIndicator[]
): EvidenceGateResult {
  const satisfied = new Set<EvidenceGateCategory>();

  for (const ind of filedIndicators) {
    const hasMeaningfulValue =
      ind.value === undefined ||
      (ind.value !== null && String(ind.value).trim() !== '');
    const cat = classifyIndicator(ind);
    if (cat && hasMeaningfulValue) {
      satisfied.add(cat);
    }
    if (ind.hasCalculationChain) {
      satisfied.add('CALCULATION_CHAIN');
    }
  }

  const requiredOrder: EvidenceGateCategory[] = [
    'VALUATION',
    'RISK_LEVERAGE',
    'LIQUIDITY_WC',
    'CALCULATION_CHAIN',
  ];

  const missingCategories = requiredOrder
    .filter((cat) => !satisfied.has(cat))
    .map((cat) => REQUIRED_CATEGORY_LABELS[cat]);

  const unlocked = missingCategories.length === 0;
  const missingCount = missingCategories.length;

  return {
    unlocked,
    missingCategories,
    satisfiedCategories: Array.from(satisfied),
    penaltyIfBypassed: unlocked
      ? {
          reputationPenalty: 0,
          cleanBookPenalty: 0,
          biasTriggered: 'NONE',
          note: 'All minimum evidence gates cleared. INVEST action is unlocked.',
        }
      : {
          reputationPenalty: 3 + missingCount * 3,
          cleanBookPenalty: 4 + missingCount * 4,
          biasTriggered: satisfied.has('VALUATION') ? 'CONFIRMATION_BIAS' : 'OVERCONFIDENCE',
          note: `Bypassing ${missingCount} missing gate(s) penalizes reputation and Clean Book integrity for unsubstantiated conviction.`,
        },
  };
}

// ---------------------------------------------------------------------------
// 2. Messy Multi-Source Data Views
// ---------------------------------------------------------------------------

export interface DataSourceNote {
  id: string;
  heading: string;
  body: string;
  buriedInFootnote: boolean;
  requiresTier: InfoQualityTier;
}

export interface DataSourceView {
  sourceLabel: string;
  asOfLabel: string;
  reliabilityNote: string;
  financials3Y: [AnnualFinancials, AnnualFinancials, AnnualFinancials];
  notes: DataSourceNote[];
  /** Metrics adjusted away from audited statements in this view. */
  adjustedMetrics: Array<{
    fiscalYear: string;
    metric: FinancialMetricKey;
    displayValue: number;
    varianceNote: string;
  }>;
}

export interface CompanyDataSourcesBundle {
  infoTier: InfoQualityTier;
  hasDiscrepancies: boolean;
  auditedFinancials: DataSourceView;
  managementPresentation: DataSourceView;
  thirdPartyScreener: DataSourceView;
  /** Discrepancy count players should investigate & reconcile. */
  materialDiscrepancyCount: number;
  infoTierAccessSummary: string;
}

const INFO_TIER_RANK: Readonly<Record<InfoQualityTier, number>> = {
  PUBLIC: 1,
  PAID_DATA: 2,
  MGMT_CALLS: 3,
  CHANNEL_CHECKS: 4,
  FULL_DATAROOM: 5,
  BOARD_ACCESS: 6,
};

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function cloneFinancials3Y(
  src: [AnnualFinancials, AnnualFinancials, AnnualFinancials]
): [AnnualFinancials, AnnualFinancials, AnnualFinancials] {
  return [{ ...src[0] }, { ...src[1] }, { ...src[2] }];
}

function buildSyntheticDiscrepancies(company: CompanyRecord): MessyDataDiscrepancy[] {
  // Only synthesize intentional 10–15% distortions on companies with risk signals
  const totalFlags =
    company.redFlags.visible.length + company.redFlags.hiddenUntilAnalysis.length;
  if (totalFlags === 0 && company.messyDataDiscrepancies.length === 0) {
    return [];
  }
  if (company.messyDataDiscrepancies.length > 0) {
    return company.messyDataDiscrepancies;
  }

  const rng = mulberry32(hashString(`messy:${company.id}`));
  const latest = company.financials3Y[2];
  const mgmtEbitdaFactor = 1.1 + rng() * 0.05; // +10% to +15%
  const screenerPatLagFactor = 0.86 + rng() * 0.04; // -10% to -14% lagged restatement
  const mgmtDebtFactor = 0.85 + rng() * 0.04; // -11% to -15% off-BS leases/advances excluded

  return [
    {
      id: `SYN-DISC-${company.id}-EBITDA`,
      fiscalYear: latest.fiscalYear,
      metric: 'ebitda',
      audited: latest.ebitda,
      managementDeck: round2(latest.ebitda * mgmtEbitdaFactor),
      screener: round2(latest.ebitda * (0.98 + rng() * 0.04)),
      severity: 'MATERIAL',
      rootCauseNote:
        'Management deck presents “Adjusted EBITDA” adding back recurring restructuring & marketing costs as one-time items.',
      suspectSource: 'MANAGEMENT_DECK',
    },
    {
      id: `SYN-DISC-${company.id}-PAT`,
      fiscalYear: latest.fiscalYear,
      metric: 'pat',
      audited: latest.pat,
      managementDeck: round2(latest.pat * (1.06 + rng() * 0.06)),
      screener: round2(latest.pat * screenerPatLagFactor),
      severity: 'MATERIAL',
      rootCauseNote:
        'Third-party screener lagged a post-audit restatement while the investor deck cites pre-provision profit.',
      suspectSource: 'BOTH',
    },
    {
      id: `SYN-DISC-${company.id}-DEBT`,
      fiscalYear: latest.fiscalYear,
      metric: 'totalDebt',
      audited: latest.totalDebt,
      managementDeck: round2(latest.totalDebt * mgmtDebtFactor),
      screener: latest.totalDebt,
      severity: 'MATERIAL',
      rootCauseNote:
        'Management deck excludes supplier bill discounting and current maturities of long-term debt.',
      suspectSource: 'MANAGEMENT_DECK',
    },
  ];
}

/**
 * Returns 3 distinct, potentially conflicting views of a company's financials
 * (`auditedFinancials`, `managementPresentation`, `thirdPartyScreener`), gated
 * cleanly by the player's `InfoQualityTier`.
 */
export function getCompanyDataSources(
  company: CompanyRecord,
  playerInfoTier: InfoQualityTier
): CompanyDataSourcesBundle {
  const rank = INFO_TIER_RANK[playerInfoTier] ?? 1;
  const discrepancies = buildSyntheticDiscrepancies(company);

  const audited3Y = cloneFinancials3Y(company.financials3Y);
  const mgmt3Y = cloneFinancials3Y(company.financials3Y);
  const screener3Y = cloneFinancials3Y(company.financials3Y);

  const mgmtAdjustments: DataSourceView['adjustedMetrics'] = [];
  const screenerAdjustments: DataSourceView['adjustedMetrics'] = [];

  for (const disc of discrepancies) {
    const fyIdx = audited3Y.findIndex((row) => row.fiscalYear === disc.fiscalYear);
    const targetIdx = fyIdx >= 0 ? fyIdx : 2;

    if (Math.abs(disc.managementDeck - disc.audited) > 0.01) {
      mgmt3Y[targetIdx][disc.metric] = disc.managementDeck;
      mgmtAdjustments.push({
        fiscalYear: audited3Y[targetIdx].fiscalYear,
        metric: disc.metric,
        displayValue: disc.managementDeck,
        varianceNote:
          rank >= 3
            ? disc.rootCauseNote
            : 'Differs from primary filing — reconcile Schedule III notes.',
      });
    }

    if (Math.abs(disc.screener - disc.audited) > 0.01) {
      screener3Y[targetIdx][disc.metric] = disc.screener;
      screenerAdjustments.push({
        fiscalYear: audited3Y[targetIdx].fiscalYear,
        metric: disc.metric,
        displayValue: disc.screener,
        varianceNote:
          rank >= 2
            ? disc.rootCauseNote
            : 'Possible feed lag or unadjusted reclassification — verify audited report.',
      });
    }
  }

  // Build notes (including buried related-party footnotes gated by tier)
  const auditedNotes: DataSourceNote[] = [
    {
      id: `NOTE-${company.id}-BASIS`,
      heading: 'Basis of Preparation',
      body: 'Standalone/Consolidated audited figures prepared under Schedule III & applicable AS/Ind AS.',
      buriedInFootnote: false,
      requiresTier: 'PUBLIC',
    },
  ];

  // Surface buried RPT / hidden flag clues gradually as player's info tier climbs
  if (company.redFlags.hiddenUntilAnalysis.length > 0) {
    const firstHidden = company.redFlags.hiddenUntilAnalysis[0];
    auditedNotes.push({
      id: `NOTE-${company.id}-BURIED-RPT`,
      heading: rank >= 4 ? `Footnote Extract · ${firstHidden.evidenceSource}` : 'Note 24 · Contingent & Related Disclosures (Dense Footnote)',
      body:
        rank >= 4
          ? `${firstHidden.headline}: ${firstHidden.detail}`
          : 'Cross-referenced annexures list balances with promoter-associated entities and off-balance-sheet guarantees. Upgrade diligence or open primary schedules to inspect full amounts.',
      buriedInFootnote: true,
      requiresTier: 'CHANNEL_CHECKS',
    });
  }

  const mgmtNotes: DataSourceNote[] = [
    {
      id: `MGMT-${company.id}-ADJ`,
      heading: 'Non-GAAP Adjustments Disclaimer',
      body:
        mgmtAdjustments.length > 0
          ? 'Investor presentation reports Adjusted EBITDA/Net Debt excluding certain items classified by management as “non-recurring”.'
          : 'Investor presentation mirrors reported statutory totals with forward guidance commentary.',
      buriedInFootnote: false,
      requiresTier: 'PUBLIC',
    },
  ];

  if (rank >= 3) {
    mgmtNotes.push({
      id: `MGMT-${company.id}-CALL`,
      heading: 'Management Call Transcript Snippet',
      body:
        mgmtAdjustments.length > 0
          ? 'CFO attributes variance to temporary plant transition costs and delayed customer sign-offs.'
          : 'CFO reiterates capex discipline and steady receivable collection trends.',
      buriedInFootnote: false,
      requiresTier: 'MGMT_CALLS',
    });
  }

  const screenerNotes: DataSourceNote[] = [
    {
      id: `SCR-${company.id}-FEED`,
      heading: 'Aggregator Data Freshness',
      body:
        screenerAdjustments.length > 0
          ? 'Automated screener feed may lag recent audit restatements or misclassify exceptional items.'
          : 'Automated feed reconciled against latest quarterly filing.',
      buriedInFootnote: false,
      requiresTier: 'PUBLIC',
    },
  ];

  const materialDiscrepancyCount = discrepancies.filter(
    (d) => d.severity === 'MATERIAL' || d.severity === 'CRITICAL'
  ).length;

  const infoTierAccessSummary =
    rank >= 6
      ? 'Board Access active: full statutory schedules, audit committee minutes & buried notes visible.'
      : rank >= 5
        ? 'Full Dataroom active: bank covenants, debt schedules & raw RPT ledgers visible.'
        : rank >= 4
          ? 'Channel Checks active: buried footnote warnings and counterparty checks unlocked.'
          : rank >= 3
            ? 'Management Calls active: CFO commentary & variance explanations unlocked.'
            : rank >= 2
              ? 'Paid Data active: screener restatement lag hints unlocked.'
              : 'Public Filings only: manually cross-check all 3 sources to catch discrepancies.';

  return {
    infoTier: playerInfoTier,
    hasDiscrepancies: discrepancies.length > 0,
    auditedFinancials: {
      sourceLabel: 'Audited Annual Report (Primary Filing)',
      asOfLabel: `FY ${audited3Y[2].fiscalYear}`,
      reliabilityNote: 'Highest authority — statutory audited figures with dense footnotes.',
      financials3Y: audited3Y,
      notes: auditedNotes,
      adjustedMetrics: [],
    },
    managementPresentation: {
      sourceLabel: 'Management Investor Presentation',
      asOfLabel: `Investor Deck · ${mgmt3Y[2].fiscalYear}`,
      reliabilityNote: 'Potential framing bias — check “one-time” add-backs and net debt exclusions.',
      financials3Y: mgmt3Y,
      notes: mgmtNotes,
      adjustedMetrics: mgmtAdjustments,
    },
    thirdPartyScreener: {
      sourceLabel: 'Third-Party Financial Screener',
      asOfLabel: 'Automated Aggregator Feed',
      reliabilityNote: 'Convenient snapshot — may lag audit restatements or corporate actions.',
      financials3Y: screener3Y,
      notes: screenerNotes,
      adjustedMetrics: screenerAdjustments,
    },
    materialDiscrepancyCount,
    infoTierAccessSummary,
  };
}

// ---------------------------------------------------------------------------
// 3. Red-Flag Detection Evaluation (True Positives + False Positives)
// ---------------------------------------------------------------------------

export interface RedFlagEvaluationResult {
  truePositives: RedFlagItem[];
  falseNegatives: RedFlagItem[];
  falsePositiveIds: string[];
  precisionPct: number;
  recallPct: number;
  f1Score: number;
  /** Penalty applied when player cries wolf / flags benign items ("flag everything" defense). */
  missedOpportunityPenalty: number;
  /** Penalty applied when material/critical real risks go unflagged. */
  riskBlindspotPenalty: number;
  netDetectionScore: number; // 0–100
  reputationDelta: number;
  strategyWarning: 'NONE' | 'FLAG_EVERYTHING' | 'MISSED_CRITICAL_RISK';
  feedbackLines: string[];
}

/**
 * Evaluates player-flagged red flag IDs against both visible AND hidden actual
 * company red flags. Penalizes false positives so "flag everything" strategies
 * lose opportunity-cost and detection credit.
 */
export function evaluateRedFlagDetection(
  company: CompanyRecord,
  playerFlaggedIds: readonly string[]
): RedFlagEvaluationResult {
  const actualFlags: RedFlagItem[] = [
    ...company.redFlags.visible,
    ...company.redFlags.hiddenUntilAnalysis,
  ];
  const actualById = new Map<string, RedFlagItem>(actualFlags.map((f) => [f.id, f]));
  const uniquePlayerIds = Array.from(new Set(playerFlaggedIds.map((id) => id.trim()).filter(Boolean)));
  const playerSet = new Set(uniquePlayerIds);

  const truePositives = actualFlags.filter((f) => playerSet.has(f.id));
  const falseNegatives = actualFlags.filter((f) => !playerSet.has(f.id));
  const falsePositiveIds = uniquePlayerIds.filter((id) => !actualById.has(id));

  const tp = truePositives.length;
  const fn = falseNegatives.length;
  const fp = falsePositiveIds.length;

  const precisionPct =
    tp + fp > 0 ? round2((tp / (tp + fp)) * 100) : actualFlags.length === 0 ? 100 : 0;
  const recallPct =
    tp + fn > 0 ? round2((tp / (tp + fn)) * 100) : fp === 0 ? 100 : 0;
  const f1Score =
    precisionPct + recallPct > 0
      ? round2((2 * precisionPct * recallPct) / (precisionPct + recallPct))
      : 0;

  // Missed opportunity penalty stops "flag everything" gaming
  const missedOpportunityPenalty = fp * 8 + (fp >= 3 && fp > tp ? 10 : 0);

  // Risk blindspot penalty weighted by severity of missed actual flags
  const riskBlindspotPenalty = falseNegatives.reduce((sum, f) => {
    const sevWeight =
      f.severity === 'CRITICAL' ? 18 : f.severity === 'HIGH' ? 12 : f.severity === 'MEDIUM' ? 7 : 4;
    return sum + sevWeight;
  }, 0);

  const rawScore =
    actualFlags.length === 0
      ? 100 - missedOpportunityPenalty
      : f1Score - Math.min(35, fp * 5) - Math.min(20, falseNegatives.filter((f) => f.severity === 'CRITICAL').length * 10);
  const netDetectionScore = Math.max(0, Math.min(100, Math.round(rawScore)));

  const missedCritical = falseNegatives.some(
    (f) => f.severity === 'CRITICAL' || f.severity === 'HIGH'
  );
  const isFlagEverything = fp >= 2 && fp >= tp;

  const strategyWarning: RedFlagEvaluationResult['strategyWarning'] = isFlagEverything
    ? 'FLAG_EVERYTHING'
    : missedCritical
      ? 'MISSED_CRITICAL_RISK'
      : 'NONE';

  const reputationDelta = isFlagEverything
    ? -4
    : missedCritical
      ? -6
      : netDetectionScore >= 80
        ? 5
        : netDetectionScore >= 60
          ? 2
          : -1;

  const feedbackLines: string[] = [];
  if (actualFlags.length === 0 && fp === 0) {
    feedbackLines.push('Clean screen: no real red flags present and zero false alarms raised.');
  } else {
    feedbackLines.push(
      `Detected ${tp}/${actualFlags.length} real red flag(s) (Recall ${recallPct.toFixed(0)}%, Precision ${precisionPct.toFixed(0)}%).`
    );
  }
  if (fp > 0) {
    feedbackLines.push(
      `${fp} false positive(s) triggered a missed-opportunity penalty (-${missedOpportunityPenalty} pts) — avoid flagging benign items.`
    );
  }
  if (missedCritical) {
    feedbackLines.push(
      `Missed high/critical risk(s): ${falseNegatives
        .filter((f) => f.severity === 'CRITICAL' || f.severity === 'HIGH')
        .map((f) => `${f.headline} [${f.evidenceSource}]`)
        .join('; ')}.`
    );
  }

  return {
    truePositives,
    falseNegatives,
    falsePositiveIds,
    precisionPct,
    recallPct,
    f1Score,
    missedOpportunityPenalty,
    riskBlindspotPenalty,
    netDetectionScore,
    reputationDelta,
    strategyWarning,
    feedbackLines,
  };
}

/**
 * Returns the red flags visible to the player for a company based on career
 * level, info-quality tier, and investigative actions taken this cycle.
 */
export function getVisibleRedFlags(
  company: CompanyRecord,
  playerLevel: CareerLevel,
  playerInfoTier: string,
  actionsThisCycle: {
    managementCall: boolean;
    channelCheck: boolean;
    screeningDone: boolean;
  }
): RedFlagItem[] {
  const visible: RedFlagItem[] = [...company.redFlags.visible];

  // hiddenUntilAnalysis flags become visible based on info tier & actions
  const canSeeHidden =
    (playerLevel >= 3 && actionsThisCycle.managementCall) ||
    (playerLevel >= 4 && actionsThisCycle.channelCheck) ||
    (playerInfoTier === 'CHANNEL_CHECKS' && actionsThisCycle.screeningDone) ||
    playerInfoTier === 'FULL_DATAROOM' ||
    playerInfoTier === 'BOARD_ACCESS';

  if (canSeeHidden) {
    visible.push(...company.redFlags.hiddenUntilAnalysis);
  }
  return visible;
}
