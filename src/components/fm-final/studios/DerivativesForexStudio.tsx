/**
 * Interactive Derivatives, Forex & Rates Calculation Studio
 * for CA Final AFM Chapters 9, 10 (and 12 Swap/FRA/Swaption).
 *
 * Integrates:
 *   - `afmMathEngine.ts` (FX hedges, Black-Scholes, CRR Binomial, Greeks, IRS, FRA, Swaption)
 *   - `marketMicrostructureEngine.ts` (bid-ask spread, market impact, CVA/CSA, timing risk)
 *
 * Action Slot Contract:
 *   - 1 slot to Lock Calculation Chain (working notes + numerical snapshots)
 *   - 1 slot to Submit Final Recommendation (scored 25/20/25/15/15)
 *
 * Decoupling Note:
 *   - Purely within `fmFinal`; zero imports from or edits to CA Inter FM files.
 *   - Tailwind CSS only (zero inline styles, zero separate CSS files).
 */

import { Fragment, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRightLeft,
  BarChart3,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Lock,
  Scale,
  Send,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AFM_CHAPTER_LABELS,
  CYCLE_MONTHS,
  type ClientRiskProfile,
  type ClientType,
  type Mandate,
} from '../../../types/fmFinal/core';
import {
  computeBinomialOption,
  computeBlackScholes,
  computeForexHedgeRates,
  computeFraValuation,
  computeOptionGreeks,
  computeSwapValuation,
  computeSwaptionBlack,
} from '../engine/afmMathEngine';
import {
  computeTotalExecutionCost,
  type CounterpartyTier,
  type ExecutionWindow,
  type LiquidityTier,
  type TotalExecutionCostResult,
} from '../engine/marketMicrostructureEngine';

// ---------------------------------------------------------------------------
// 1. Public Studio Contracts
// ---------------------------------------------------------------------------

export type StudioTab = 'fx' | 'options' | 'swap' | 'recommend';

export interface ScoreCategory {
  key: 'formulaAccuracy' | 'methodAppropriateness' | 'clientFit' | 'executionCost' | 'documentation';
  label: string;
  weightPct: number;
  score: number;
  maxScore: number;
  note: string;
}

export interface RecommendationScoreBreakdown {
  totalScore: number;
  formulaAccuracy: number;
  methodAppropriateness: number;
  clientFit: number;
  executionCost: number;
  documentation: number;
  categories: ScoreCategory[];
  riskProfileCited: boolean;
  executionCostCited: boolean;
}

export interface FxHedgeComparisonRow {
  id: 'FORWARD' | 'FUTURES' | 'OPTION' | 'MONEY_MARKET';
  label: string;
  instrumentCode: string;
  textbookRate: number;
  effectiveRateAfterAllCosts: number;
  executionCost: TotalExecutionCostResult;
  workingNotes: string[];
  summary: string;
}

export interface CalculationChainPayload {
  mandateId: string;
  lockedAtIso: string;
  actionSlotsSpent: 1;
  fxComparison: FxHedgeComparisonRow[];
  optionPricing: {
    spot: number;
    strike: number;
    tenorYears: number;
    rDomestic: number;
    rForeign: number;
    vol: number;
    binomialSteps: number;
    blackScholesCall: number | null;
    blackScholesPut: number | null;
    binomialCall: number | null;
    binomialPut: number | null;
  };
  ratesPricing: {
    parRatePct: number | null;
    swapValueCr: number | null;
    fraSettlementCr: number | null;
    payerSwaptionCr: number | null;
    receiverSwaptionCr: number | null;
  };
  workingNotes: string[];
  validFormulaCount: number;
  totalFormulaCount: number;
}

export interface RecommendationSubmissionPayload {
  mandateId: string;
  submittedAtIso: string;
  actionSlotsSpent: 1;
  selectedInstrument: string;
  justification: string;
  calculationChain: CalculationChainPayload;
  scoreBreakdown: RecommendationScoreBreakdown;
}

export interface DerivativesForexStudioProps {
  mandate: Mandate;
  /** Remaining action slots available this cycle (defaults to 2 standalone). */
  actionSlotsRemaining?: number;
  /** Invoked when player spends 1 slot to lock the calculation chain. */
  onLockCalculationChain?: (payload: CalculationChainPayload) => void;
  /** Invoked when player spends 1 slot to submit final recommendation. */
  onSubmitRecommendation?: (payload: RecommendationSubmissionPayload) => void;
  /** Optional override for the initially displayed studio tab. */
  initialTab?: StudioTab;
}

// ---------------------------------------------------------------------------
// 2. Parsing & Client-Fit Helpers
// ---------------------------------------------------------------------------

function readNum(obj: Record<string, unknown> | undefined, key: string, fallback: number): number {
  const val = obj?.[key];
  return typeof val === 'number' && Number.isFinite(val) ? val : fallback;
}

function readStr(obj: Record<string, unknown> | undefined, key: string, fallback: string): string {
  const val = obj?.[key];
  return typeof val === 'string' && val.trim().length > 0 ? val : fallback;
}

function isFxUnderlying(underlying: string, chapterTag: number): boolean {
  if (chapterTag === 10) return true;
  const u = underlying.toUpperCase();
  return u.includes('/INR') || u.includes('USD') || u.includes('EUR') || u.includes('GBP') || u.includes('JPY');
}

function inferFxDirection(directionRaw: string): 'RECEIVABLE' | 'PAYABLE' {
  const d = directionRaw.toUpperCase();
  if (
    d.includes('PAYABLE') ||
    d.includes('IMPORT') ||
    d.includes('OUTFLOW') ||
    d.includes('LIABILITY') ||
    d.includes('ECB') ||
    d.includes('ROYALTY')
  ) {
    return 'PAYABLE';
  }
  return 'RECEIVABLE';
}

function fmt(n: number | null | undefined, digits = 4): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—';
  return n.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function fmtPct(decimal: number | null | undefined, digits = 2): string {
  if (decimal === null || decimal === undefined || !Number.isFinite(decimal)) return '—';
  return `${(decimal * 100).toFixed(digits)}%`;
}

function fmtCr(val: number | null | undefined, digits = 2): string {
  if (val === null || val === undefined || !Number.isFinite(val)) return '—';
  return `₹${val.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })} Cr`;
}

interface ClientOptimalGuidance {
  recommendedInstrument: string;
  secondaryOption: string;
  rationale: string;
  avoidNote: string;
  policyAlignedInstruments: string[];
}

function getClientOptimalHedgeGuidance(
  clientType: ClientType,
  riskProfile: ClientRiskProfile,
  direction: 'RECEIVABLE' | 'PAYABLE',
  prescribedInstruments: string[] | null
): ClientOptimalGuidance {
  const optionLabel = direction === 'RECEIVABLE' ? 'Protective Put / Collar' : 'Call Option / Collar';

  if (riskProfile === 'HEDGE_MANDATED') {
    return {
      recommendedInstrument: 'FORWARD',
      secondaryOption: 'MONEY_MARKET',
      rationale:
        'Board-mandated hedging policy prioritizes certainty of cash flows, auditability (Ind AS 109), and zero upfront premium leakage.',
      avoidNote: 'Avoid unhedged or speculative positions that breach treasury policy limits.',
      policyAlignedInstruments:
        prescribedInstruments && prescribedInstruments.length > 0
          ? prescribedInstruments
          : ['FORWARD', 'MONEY_MARKET', 'FUTURES'],
    };
  }

  if (riskProfile === 'RISK_AVERSE') {
    return {
      recommendedInstrument: 'FORWARD',
      secondaryOption: 'MONEY_MARKET',
      rationale:
        'Eliminates downside variance completely; compares directly against IRP-implied money-market hedge when dealer forward spreads widen.',
      avoidNote: 'Avoid leaving core cash flows exposed or selling naked volatility.',
      policyAlignedInstruments: ['FORWARD', 'MONEY_MARKET', 'FUTURES', 'PUT_OPTION', 'CALL_OPTION'],
    };
  }

  if (riskProfile === 'SPECULATIVE' || riskProfile === 'RISK_TAKING') {
    return {
      recommendedInstrument: direction === 'RECEIVABLE' ? 'PUT_OPTION' : 'CALL_OPTION',
      secondaryOption: 'COLLAR',
      rationale:
        `${clientType.replace(/_/g, ' ')} tolerates option premium drag to preserve favorable directional upside while capping tail losses.`,
      avoidNote: 'Avoid locking 100% in rigid forwards if upside participation is central to the mandate.',
      policyAlignedInstruments: ['CALL_OPTION', 'PUT_OPTION', 'CALL', 'PUT', 'COLLAR', 'INDEX_OPTIONS'],
    };
  }

  // BALANCED
  return {
    recommendedInstrument: 'COLLAR',
    secondaryOption: optionLabel,
    rationale:
      'Balances protection and participation; a zero-cost collar or staged forward + option blend lowers net premium and execution drag.',
    avoidNote: 'Avoid overpaying option bid-ask spreads during high-volatility policy windows.',
    policyAlignedInstruments: ['COLLAR', 'PUT_OPTION', 'CALL_OPTION', 'FORWARD', 'FUTURES', 'CALL', 'PUT'],
  };
}

const RISK_KEYWORDS = [
  'risk profile',
  'risk-averse',
  'risk averse',
  'balanced',
  'speculative',
  'risk taking',
  'risk-taking',
  'hedge mandated',
  'hedge-mandated',
  'board policy',
  'mandate policy',
  'downside',
  'upside',
  'certainty',
  'volatility tolerance',
  'treasury policy',
  'policy limit',
];

const EXECUTION_KEYWORDS = [
  'execution cost',
  'bid-ask',
  'bid ask',
  'spread',
  'bps',
  'basis point',
  'market impact',
  'adv',
  'liquidity',
  'cva',
  'csa',
  'counterparty',
  'slippage',
  'timing risk',
  'rbi policy',
  'fomc',
  'fed',
  'cpi',
  'transaction cost',
  'roll cost',
];

function normalizeInstrumentToken(raw: string): string {
  const s = raw.trim().toUpperCase();
  if (s === 'PUT_OPTION' || s === 'INDEX_OPTIONS') return 'PUT';
  if (s === 'CALL_OPTION') return 'CALL';
  if (s === 'INDEX_FUTURES') return 'FUTURES';
  if (s === 'IRS' || s === 'INTEREST_RATE_SWAP') return 'SWAP_IRS';
  if (s === 'CURRENCY_SWAP') return 'SWAP_CCS';
  return s;
}

export function evaluateDerivativesRecommendation(params: {
  mandate: Mandate;
  selectedInstrument: string;
  justification: string;
  fxDirection: 'RECEIVABLE' | 'PAYABLE';
  chainLocked: boolean;
  validFormulaCount: number;
  totalFormulaCount: number;
  microstructureReviewed: boolean;
}): RecommendationScoreBreakdown {
  const {
    mandate,
    selectedInstrument,
    justification,
    fxDirection,
    chainLocked,
    validFormulaCount,
    totalFormulaCount,
    microstructureReviewed,
  } = params;

  const text = justification.trim().toLowerCase();
  const wordCount = text.length === 0 ? 0 : text.split(/\s+/).length;
  const selNorm = normalizeInstrumentToken(selectedInstrument);
  const selUpper = selectedInstrument.trim().toUpperCase();
  const methodUpper = mandate.hiddenCorrectMethod.toUpperCase();
  const recUpper = mandate.hiddenCorrectRecommendation.toUpperCase();

  // 1. Formula accuracy (25%)
  const ratio = totalFormulaCount > 0 ? validFormulaCount / totalFormulaCount : 0;
  let formulaAccuracy = Math.round(ratio * 19);
  if (chainLocked) formulaAccuracy += 6;
  formulaAccuracy = Math.min(25, formulaAccuracy);

  // 2. Method appropriateness (20%)
  let methodAppropriateness = 8;
  const matchesToken =
    (selNorm === 'FORWARD' && (methodUpper.includes('FORWARD') || recUpper.includes('FORWARD'))) ||
    (selNorm === 'FUTURES' && (methodUpper.includes('FUTURES') || methodUpper.includes('BETA') || recUpper.includes('FUTURES'))) ||
    ((selNorm === 'PUT' || selNorm === 'CALL') &&
      (methodUpper.includes('OPTION') || methodUpper.includes('BLACK_SCHOLES') || methodUpper.includes('BINOMIAL') || recUpper.includes('OPTION') || recUpper.includes('PUT') || recUpper.includes('CALL'))) ||
    (selNorm === 'COLLAR' && (methodUpper.includes('COLLAR') || methodUpper.includes('OPTION') || recUpper.includes('COLLAR'))) ||
    (selNorm === 'MONEY_MARKET' && (methodUpper.includes('MONEY_MARKET') || methodUpper.includes('IRP') || recUpper.includes('MONEY'))) ||
    (selNorm === 'SWAP_IRS' && (methodUpper.includes('SWAP') || methodUpper.includes('IRS') || recUpper.includes('SWAP'))) ||
    (selNorm === 'FRA' && (methodUpper.includes('FRA') || recUpper.includes('FRA'))) ||
    (selNorm === 'CAP_FLOOR' && (methodUpper.includes('SWAPTION') || methodUpper.includes('CAP') || recUpper.includes('SWAPTION') || recUpper.includes('CAP')));

  if (matchesToken) {
    methodAppropriateness = 20;
  } else if (mandate.availableInstruments.some((inst) => inst.toUpperCase() === selUpper)) {
    methodAppropriateness = 13;
  }

  // 3. Client fit (25%)
  const guidance = getClientOptimalHedgeGuidance(
    mandate.client.clientType,
    mandate.client.riskProfile,
    fxDirection,
    mandate.client.hedgingPolicy?.prescribedInstruments ?? null
  );
  const riskProfileCited = RISK_KEYWORDS.some((kw) => text.includes(kw));
  const alignedWithPolicy = guidance.policyAlignedInstruments.some(
    (inst) => normalizeInstrumentToken(inst) === selNorm || inst.toUpperCase() === selUpper
  );
  const policyOk =
    !mandate.client.hedgingPolicy ||
    mandate.client.hedgingPolicy.prescribedInstruments.length === 0 ||
    mandate.client.hedgingPolicy.prescribedInstruments.some(
      (inst) => normalizeInstrumentToken(inst) === selNorm || inst.toUpperCase() === selUpper
    );

  let clientFit = 5;
  if (alignedWithPolicy) clientFit += 10;
  else if (policyOk) clientFit += 6;
  if (riskProfileCited) clientFit += 10;
  if (mandate.client.riskProfile === 'HEDGE_MANDATED' && selUpper === 'WAIT_OR_NO_HEDGE') {
    clientFit = Math.max(0, clientFit - 12);
  }
  clientFit = Math.min(25, clientFit);

  // 4. Execution cost consideration (15%)
  const executionCostCited = EXECUTION_KEYWORDS.some((kw) => text.includes(kw));
  let executionCost = 0;
  if (microstructureReviewed) executionCost += 5;
  if (executionCostCited) executionCost += 10;
  executionCost = Math.min(15, executionCost);

  // 5. Documentation (15%)
  let documentation = 0;
  if (chainLocked) documentation += 5;
  if (wordCount >= 40) documentation += 7;
  else if (wordCount >= 22) documentation += 5;
  else if (wordCount >= 10) documentation += 3;
  if (text.includes('because') || text.includes('whereas') || text.includes('after') || text.includes('compared')) {
    documentation += 3;
  }
  documentation = Math.min(15, documentation);

  const totalScore =
    formulaAccuracy + methodAppropriateness + clientFit + executionCost + documentation;

  const categories: ScoreCategory[] = [
    {
      key: 'formulaAccuracy',
      label: 'Formula Accuracy',
      weightPct: 25,
      score: formulaAccuracy,
      maxScore: 25,
      note: chainLocked
        ? `${validFormulaCount}/${totalFormulaCount} models verified and locked in calculation chain.`
        : 'Calculation chain was not locked before submission.',
    },
    {
      key: 'methodAppropriateness',
      label: 'Method Appropriateness',
      weightPct: 20,
      score: methodAppropriateness,
      maxScore: 20,
      note: matchesToken
        ? 'Selected instrument aligns with the optimal analytical method for this mandate.'
        : 'Instrument is feasible but diverges from the benchmark analytical structure.',
    },
    {
      key: 'clientFit',
      label: 'Client Fit & Policy',
      weightPct: 25,
      score: clientFit,
      maxScore: 25,
      note: riskProfileCited
        ? `Addresses ${mandate.client.riskProfile} profile${policyOk ? ' within policy.' : ' (check board policy limits).'}`
        : `Justification did not explicitly address the client's ${mandate.client.riskProfile} risk profile.`,
    },
    {
      key: 'executionCost',
      label: 'Execution Cost Awareness',
      weightPct: 15,
      score: executionCost,
      maxScore: 15,
      note: executionCostCited
        ? 'Explicitly factors in bid-ask spread, market impact, CVA, or event-window timing.'
        : 'Missing explicit reference to execution costs (spread, impact, bps, CVA, or timing risk).',
    },
    {
      key: 'documentation',
      label: 'Working Notes & Documentation',
      weightPct: 15,
      score: documentation,
      maxScore: 15,
      note: `${wordCount} words provided; ${chainLocked ? 'working notes attached.' : 'no locked working notes.'}`,
    },
  ];

  return {
    totalScore,
    formulaAccuracy,
    methodAppropriateness,
    clientFit,
    executionCost,
    documentation,
    categories,
    riskProfileCited,
    executionCostCited,
  };
}

// ---------------------------------------------------------------------------
// 3. Component Implementation
// ---------------------------------------------------------------------------

export default function DerivativesForexStudio({
  mandate,
  actionSlotsRemaining,
  onLockCalculationChain,
  onSubmitRecommendation,
  initialTab,
}: DerivativesForexStudioProps) {
  const exposures = mandate.dataRoom.exposures;
  const marketData = mandate.dataRoom.marketData;
  const financials = mandate.dataRoom.financials;

  const underlying = readStr(exposures, 'underlying', readStr(marketData, 'underlying', 'USD/INR'));
  const directionRaw = readStr(exposures, 'direction', 'EXPORT_RECEIVABLE');
  const notionalCr = readNum(exposures, 'notionalCr', readNum(financials, 'notionalCr', 250));
  const fxAmountLabel =
    typeof exposures?.fxAmountLabel === 'string' && exposures.fxAmountLabel.trim().length > 0
      ? exposures.fxAmountLabel
      : null;
  const tenorMonths = Math.max(
    1,
    readNum(exposures, 'tenorMonths', readNum(marketData, 'tenorMonths', 6))
  );
  const tenorYearsDefault = Number((tenorMonths / 12).toFixed(4));
  const isFxMandate = isFxUnderlying(underlying, mandate.chapterTag);

  const seedSpot = readNum(marketData, 'spotOrCurrentRate', isFxMandate ? 84.0 : 24000);
  const seedForward = readNum(marketData, 'forwardOrBenchmarkRate', seedSpot);
  const seedVolPct = readNum(marketData, 'impliedVolPct', isFxMandate ? 6.0 : 14.5);
  const seedDomesticPct = readNum(marketData, 'domesticRatePct', 6.9);
  const seedForeignPct = readNum(
    marketData,
    'foreignRatePct',
    isFxMandate ? 4.8 : 1.2
  );

  // Determine default tab based on mandate chapter
  const defaultTab: StudioTab =
    initialTab ??
    (mandate.chapterTag === 9 ? 'options' : mandate.chapterTag === 12 ? 'swap' : 'fx');

  const [activeTab, setActiveTab] = useState<StudioTab>(defaultTab);
  const [expandedNoteId, setExpandedNoteId] = useState<string | null>('FORWARD');

  // --- Shared Action Slot State ---
  const [slotsLeftLocal, setSlotsLeftLocal] = useState<number>(actionSlotsRemaining ?? 2);
  const [chainLocked, setChainLocked] = useState(false);
  const [lockedPayload, setLockedPayload] = useState<CalculationChainPayload | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<RecommendationSubmissionPayload | null>(
    null
  );
  const [slotBanner, setSlotBanner] = useState<string | null>(null);

  const availableSlots = actionSlotsRemaining ?? slotsLeftLocal;

  // --- Panel 1: FX Hedge & Microstructure State ---
  const [fxSpot, setFxSpot] = useState<number>(isFxMandate && seedSpot > 5 ? seedSpot : 84.0);
  const [fxDirection, setFxDirection] = useState<'RECEIVABLE' | 'PAYABLE'>(
    inferFxDirection(directionRaw)
  );
  const [fxTenorYears, setFxTenorYears] = useState<number>(tenorYearsDefault);
  const [fxDomRatePct, setFxDomRatePct] = useState<number>(seedDomesticPct);
  const [fxForRatePct, setFxForRatePct] = useState<number>(isFxMandate ? seedForeignPct : 4.8);
  const [fxVolPct, setFxVolPct] = useState<number>(isFxMandate ? seedVolPct : 6.2);
  const [fxCompounding, setFxCompounding] = useState<'DISCRETE' | 'CONTINUOUS'>('DISCRETE');
  const [fxFuturesPrice, setFxFuturesPrice] = useState<number>(
    isFxMandate && seedForward > 5 ? seedForward : 84.85
  );
  const [fxBasis, setFxBasis] = useState<number>(0.05);
  const [fxOptionStrike, setFxOptionStrike] = useState<number>(
    isFxMandate && seedSpot > 5 ? seedSpot : 84.0
  );

  // Market Microstructure controls
  const [marketAdvCr, setMarketAdvCr] = useState<number>(Math.max(500, Math.round(notionalCr * 6)));
  const [liquidityTier, setLiquidityTier] = useState<LiquidityTier>('MEDIUM');
  const [counterpartyTier, setCounterpartyTier] = useState<CounterpartyTier>('T1');
  const [executionWindow, setExecutionWindow] = useState<ExecutionWindow>('NORMAL');
  const [volMultiplier, setVolMultiplier] = useState<number>(1.0);
  const [microstructureReviewed, setMicrostructureReviewed] = useState<boolean>(true);

  // --- Panel 2: Option Pricing State ---
  const [optSpot, setOptSpot] = useState<number>(seedSpot > 0 ? seedSpot : 84.0);
  const [optStrike, setOptStrike] = useState<number>(
    seedForward > 0 && Math.abs(seedForward - seedSpot) / Math.max(1, seedSpot) < 0.35
      ? seedForward
      : seedSpot
  );
  const [optTenorYears, setOptTenorYears] = useState<number>(tenorYearsDefault);
  const [optRDomPct, setOptRDomPct] = useState<number>(seedDomesticPct);
  const [optRForPct, setOptRForPct] = useState<number>(seedForeignPct);
  const [optVolPct, setOptVolPct] = useState<number>(seedVolPct);
  const [binomialSteps, setBinomialSteps] = useState<number>(6);

  // --- Panel 3: Swap / FRA / Swaption State ---
  const irSeedRatePct =
    mandate.chapterTag === 12 && seedSpot > 0 && seedSpot < 25 ? seedSpot : seedDomesticPct;
  const irBenchmarkPct =
    mandate.chapterTag === 12 && seedForward > 0 && seedForward < 25
      ? seedForward
      : Number((irSeedRatePct + 0.15).toFixed(2));

  const [swapNotionalCr, setSwapNotionalCr] = useState<number>(notionalCr);
  const [swapFixedPct, setSwapFixedPct] = useState<number>(irBenchmarkPct);
  const [swapBaseFloatPct, setSwapBaseFloatPct] = useState<number>(irSeedRatePct);
  const [swapCurveSlopeBps, setSwapCurveSlopeBps] = useState<number>(18);
  const [swapTenorYears, setSwapTenorYears] = useState<number>(
    mandate.chapterTag === 12 ? Math.max(1, Math.min(5, Math.round(tenorMonths / 12) || 2)) : 2
  );
  const [swapPayFreq, setSwapPayFreq] = useState<1 | 2 | 4>(2);
  const [swapPayFixed, setSwapPayFixed] = useState<boolean>(true);

  const [fraContractPct, setFraContractPct] = useState<number>(irBenchmarkPct);
  const [fraMarketPct, setFraMarketPct] = useState<number>(
    Number((irBenchmarkPct + 0.45).toFixed(2))
  );
  const [fraDaysToExpiry, setFraDaysToExpiry] = useState<number>(90);
  const [fraDaysInPeriod, setFraDaysInPeriod] = useState<number>(180);
  const [fraDayCount, setFraDayCount] = useState<360 | 365>(365);

  const [swaptionStrikePct, setSwaptionStrikePct] = useState<number>(irBenchmarkPct);
  const [swaptionVolPct, setSwaptionVolPct] = useState<number>(
    mandate.chapterTag === 12 ? Math.max(10, seedVolPct) : 18
  );
  const [swaptionExpiryYears, setSwaptionExpiryYears] = useState<number>(1);

  // --- Panel 4: Recommendation State ---
  const instrumentChoices = useMemo(() => {
    const base = new Set<string>([
      ...mandate.availableInstruments,
      'FORWARD',
      'FUTURES',
      'PUT_OPTION',
      'CALL_OPTION',
      'COLLAR',
      'MONEY_MARKET',
      'SWAP_IRS',
      'FRA',
      'CAP_FLOOR',
    ]);
    return Array.from(base);
  }, [mandate.availableInstruments]);

  const [selectedInstrument, setSelectedInstrument] = useState<string>(
    mandate.availableInstruments[0] ?? 'FORWARD'
  );
  const [justification, setJustification] = useState<string>('');

  // ---------------------------------------------------------------------------
  // 4. Live Engine Computations
  // ---------------------------------------------------------------------------

  const fxOptionBs = useMemo(
    () =>
      computeBlackScholes({
        spot: fxSpot,
        strike: fxOptionStrike,
        tenorYears: fxTenorYears,
        rDomestic: fxDomRatePct / 100,
        rForeign: fxForRatePct / 100,
        vol: fxVolPct / 100,
      }),
    [fxSpot, fxOptionStrike, fxTenorYears, fxDomRatePct, fxForRatePct, fxVolPct]
  );

  const fxPremium = useMemo(() => {
    if (!fxOptionBs.ok || !fxOptionBs.result) return 0;
    return fxDirection === 'PAYABLE'
      ? fxOptionBs.result.callPrice
      : fxOptionBs.result.putPrice;
  }, [fxOptionBs, fxDirection]);

  const fxHedgeResult = useMemo(
    () =>
      computeForexHedgeRates({
        spot: fxSpot,
        rDomestic: fxDomRatePct / 100,
        rForeign: fxForRatePct / 100,
        tenorYears: fxTenorYears,
        direction: fxDirection,
        compounding: fxCompounding,
        futuresPrice: fxFuturesPrice,
        expectedBasisAtExpiry: fxBasis,
        optionStrike: fxOptionStrike,
        optionPremium: fxPremium,
      }),
    [
      fxSpot,
      fxDomRatePct,
      fxForRatePct,
      fxTenorYears,
      fxDirection,
      fxCompounding,
      fxFuturesPrice,
      fxBasis,
      fxOptionStrike,
      fxPremium,
    ]
  );

  const fxComparisonRows = useMemo<FxHedgeComparisonRow[]>(() => {
    if (!fxHedgeResult.ok || !fxHedgeResult.result) return [];
    const r = fxHedgeResult.result;
    const optionTextbook =
      fxDirection === 'RECEIVABLE' ? r.optionFloorReceivable : r.optionCapPayable;
    const optionInst = fxDirection === 'RECEIVABLE' ? 'PUT' : 'CALL';

    const specs: Array<{
      id: FxHedgeComparisonRow['id'];
      label: string;
      instrumentCode: string;
      textbookRate: number;
      summary: string;
      notes: string[];
    }> = [
      {
        id: 'FORWARD',
        label: 'FX Forward (OTC Bank)',
        instrumentCode: 'FORWARD',
        textbookRate: r.forwardRate,
        summary: `Locks exact ${fxDirection.toLowerCase()} rate via ${fxCompounding === 'CONTINUOUS' ? 'CIP' : 'IRP'} parity with zero upfront premium.`,
        notes: [
          fxHedgeResult.workingNotes[0] ?? '',
          fxHedgeResult.workingNotes[1] ?? '',
        ].filter(Boolean),
      },
      {
        id: 'FUTURES',
        label: 'Currency Futures (Exchange)',
        instrumentCode: 'FUTURES',
        textbookRate: r.futuresEffectiveRate,
        summary: `Standardized exchange contract; subject to MTM margin & basis (${fmt(fxBasis, 2)}).`,
        notes: [
          fxHedgeResult.workingNotes[0] ?? '',
          fxHedgeResult.workingNotes[3] ?? '',
        ].filter(Boolean),
      },
      {
        id: 'OPTION',
        label: fxDirection === 'RECEIVABLE' ? 'Protective Put Option' : 'Call Option Cap',
        instrumentCode: optionInst,
        textbookRate: optionTextbook,
        summary: `BS premium ${fmt(fxPremium, 4)} per unit; ${fxDirection === 'RECEIVABLE' ? 'sets floor while retaining upside.' : 'caps outflow while keeping downside benefit.'}`,
        notes: [
          fxHedgeResult.workingNotes[4] ?? '',
          ...(fxOptionBs.ok ? fxOptionBs.workingNotes.slice(0, 4) : []),
        ].filter(Boolean),
      },
      {
        id: 'MONEY_MARKET',
        label: 'Money Market Hedge',
        instrumentCode: 'MONEY_MARKET',
        textbookRate: r.moneyMarketEffectiveRate,
        summary:
          fxDirection === 'RECEIVABLE'
            ? 'Borrow FC today, convert at spot, deposit DC to replicate forward.'
            : 'Borrow DC today, convert at spot, deposit FC to retire payable.',
        notes: [
          fxHedgeResult.workingNotes[0] ?? '',
          fxHedgeResult.workingNotes[2] ?? '',
        ].filter(Boolean),
      },
    ];

    return specs.map((spec) => {
      const executionCost = computeTotalExecutionCost(spec.instrumentCode, notionalCr, {
        baseRate: spec.textbookRate,
        direction: fxDirection,
        tenorYears: fxTenorYears,
        marketADV: marketAdvCr,
        liquidityTier,
        counterpartyTier,
        executionWindow,
        volatilityMultiplier: volMultiplier,
      });

      return {
        id: spec.id,
        label: spec.label,
        instrumentCode: spec.instrumentCode,
        textbookRate: spec.textbookRate,
        effectiveRateAfterAllCosts: executionCost.effectiveRateAfterAllCosts,
        executionCost,
        summary: spec.summary,
        workingNotes: [...spec.notes, ...executionCost.workingNotes],
      };
    });
  }, [
    fxHedgeResult,
    fxOptionBs,
    fxDirection,
    fxCompounding,
    fxBasis,
    fxPremium,
    notionalCr,
    fxTenorYears,
    marketAdvCr,
    liquidityTier,
    counterpartyTier,
    executionWindow,
    volMultiplier,
  ]);

  const bestFxRowId = useMemo(() => {
    if (fxComparisonRows.length === 0) return null;
    const sorted = [...fxComparisonRows].sort((a, b) =>
      fxDirection === 'RECEIVABLE'
        ? b.effectiveRateAfterAllCosts - a.effectiveRateAfterAllCosts
        : a.effectiveRateAfterAllCosts - b.effectiveRateAfterAllCosts
    );
    return sorted[0].id;
  }, [fxComparisonRows, fxDirection]);

  // --- Option Pricing Engine ---
  const optBs = useMemo(
    () =>
      computeBlackScholes({
        spot: optSpot,
        strike: optStrike,
        tenorYears: optTenorYears,
        rDomestic: optRDomPct / 100,
        rForeign: optRForPct / 100,
        vol: optVolPct / 100,
      }),
    [optSpot, optStrike, optTenorYears, optRDomPct, optRForPct, optVolPct]
  );

  const optBinomial = useMemo(
    () =>
      computeBinomialOption({
        spot: optSpot,
        strike: optStrike,
        tenorYears: optTenorYears,
        r: optRDomPct / 100,
        dividendYield: optRForPct / 100,
        vol: optVolPct / 100,
        steps: binomialSteps,
      }),
    [optSpot, optStrike, optTenorYears, optRDomPct, optRForPct, optVolPct, binomialSteps]
  );

  const optGreeks = useMemo(
    () =>
      computeOptionGreeks({
        spot: optSpot,
        strike: optStrike,
        tenorYears: optTenorYears,
        rDomestic: optRDomPct / 100,
        rForeign: optRForPct / 100,
        vol: optVolPct / 100,
      }),
    [optSpot, optStrike, optTenorYears, optRDomPct, optRForPct, optVolPct]
  );

  // --- Swap / FRA / Swaption Engine ---
  const swapPeriodCount = Math.max(1, Math.round(swapTenorYears * swapPayFreq));
  const swapCurves = useMemo(() => {
    const floating: number[] = [];
    const discount: number[] = [];
    const dt = 1 / swapPayFreq;
    let cumDf = 1;
    const rows: Array<{
      period: string;
      years: number;
      forwardPct: number;
      fixedPct: number;
      discountFactor: number;
    }> = [];

    for (let i = 0; i < swapPeriodCount; i++) {
      const t = (i + 1) * dt;
      const fwdRate = Math.max(0.005, swapBaseFloatPct / 100 + (i * swapCurveSlopeBps) / 10000);
      cumDf = cumDf / (1 + fwdRate * dt);
      floating.push(fwdRate);
      discount.push(cumDf);
      rows.push({
        period: `P${i + 1} (${t.toFixed(2)}y)`,
        years: t,
        forwardPct: Number((fwdRate * 100).toFixed(2)),
        fixedPct: Number(swapFixedPct.toFixed(2)),
        discountFactor: Number(cumDf.toFixed(4)),
      });
    }
    return { floating, discount, rows };
  }, [swapPeriodCount, swapPayFreq, swapBaseFloatPct, swapCurveSlopeBps, swapFixedPct]);

  const swapResult = useMemo(
    () =>
      computeSwapValuation({
        notional: swapNotionalCr,
        fixedRate: swapFixedPct / 100,
        floatingRateCurve: swapCurves.floating,
        payFixed: swapPayFixed,
        tenorYears: swapTenorYears,
        paymentFreq: swapPayFreq,
        discountCurve: swapCurves.discount,
      }),
    [swapNotionalCr, swapFixedPct, swapCurves, swapPayFixed, swapTenorYears, swapPayFreq]
  );

  const fraResult = useMemo(
    () =>
      computeFraValuation({
        notional: swapNotionalCr,
        contractRate: fraContractPct / 100,
        marketRateAtExpiry: fraMarketPct / 100,
        daysToExpiry: fraDaysToExpiry,
        daysInPeriod: fraDaysInPeriod,
        discountRate: fraMarketPct / 100,
        dayCountBasis: fraDayCount,
      }),
    [swapNotionalCr, fraContractPct, fraMarketPct, fraDaysToExpiry, fraDaysInPeriod, fraDayCount]
  );

  const swaptionBaseRate = useMemo(() => {
    if (swapResult.ok && swapResult.result && swapResult.result.parRate > 0) {
      return swapResult.result.parRate;
    }
    return Math.max(0.01, swapFixedPct / 100);
  }, [swapResult, swapFixedPct]);

  const swaptionAnnuity = useMemo(() => {
    const dt = 1 / swapPayFreq;
    return swapCurves.discount.reduce((acc, df) => acc + dt * df, 0);
  }, [swapCurves.discount, swapPayFreq]);

  const swaptionResult = useMemo(
    () =>
      computeSwaptionBlack({
        swapRate: swaptionBaseRate,
        strike: swaptionStrikePct / 100,
        vol: swaptionVolPct / 100,
        tenorYears: swaptionExpiryYears,
        discountRate: swapBaseFloatPct / 100,
        notional: swapNotionalCr,
        annuityFactor: swaptionAnnuity,
      }),
    [
      swaptionBaseRate,
      swaptionStrikePct,
      swaptionVolPct,
      swaptionExpiryYears,
      swapBaseFloatPct,
      swapNotionalCr,
      swaptionAnnuity,
    ]
  );

  const clientGuidance = useMemo(
    () =>
      getClientOptimalHedgeGuidance(
        mandate.client.clientType,
        mandate.client.riskProfile,
        fxDirection,
        mandate.client.hedgingPolicy?.prescribedInstruments ?? null
      ),
    [mandate.client.clientType, mandate.client.riskProfile, fxDirection, mandate.client.hedgingPolicy]
  );

  const validFormulaCount = [
    fxHedgeResult.ok,
    optBs.ok,
    optBinomial.ok,
    optGreeks.ok,
    swapResult.ok,
    fraResult.ok,
    swaptionResult.ok,
  ].filter(Boolean).length;
  const totalFormulaCount = 7;

  const liveReadiness = useMemo(
    () =>
      evaluateDerivativesRecommendation({
        mandate,
        selectedInstrument,
        justification,
        fxDirection,
        chainLocked,
        validFormulaCount,
        totalFormulaCount,
        microstructureReviewed,
      }),
    [
      mandate,
      selectedInstrument,
      justification,
      fxDirection,
      chainLocked,
      validFormulaCount,
      totalFormulaCount,
      microstructureReviewed,
    ]
  );

  const justificationWordCount =
    justification.trim().length === 0 ? 0 : justification.trim().split(/\s+/).length;

  // ---------------------------------------------------------------------------
  // 5. Action Slot Handlers
  // ---------------------------------------------------------------------------

  const handleLockChain = () => {
    if (chainLocked || submittedPayload) return;
    if (availableSlots < 1) {
      setSlotBanner('No action slots remaining this cycle to lock the calculation chain.');
      return;
    }

    const workingNotes: string[] = [
      ...fxHedgeResult.workingNotes,
      ...optBs.workingNotes,
      ...optBinomial.workingNotes,
      ...optGreeks.workingNotes,
      ...swapResult.workingNotes,
      ...fraResult.workingNotes,
      ...swaptionResult.workingNotes,
    ];

    const payload: CalculationChainPayload = {
      mandateId: mandate.mandateId,
      lockedAtIso: new Date().toISOString(),
      actionSlotsSpent: 1,
      fxComparison: fxComparisonRows,
      optionPricing: {
        spot: optSpot,
        strike: optStrike,
        tenorYears: optTenorYears,
        rDomestic: optRDomPct / 100,
        rForeign: optRForPct / 100,
        vol: optVolPct / 100,
        binomialSteps,
        blackScholesCall: optBs.ok && optBs.result ? optBs.result.callPrice : null,
        blackScholesPut: optBs.ok && optBs.result ? optBs.result.putPrice : null,
        binomialCall: optBinomial.ok && optBinomial.result ? optBinomial.result.callPrice : null,
        binomialPut: optBinomial.ok && optBinomial.result ? optBinomial.result.putPrice : null,
      },
      ratesPricing: {
        parRatePct: swapResult.ok && swapResult.result ? swapResult.result.parRate * 100 : null,
        swapValueCr: swapResult.ok && swapResult.result ? swapResult.result.swapValue : null,
        fraSettlementCr: fraResult.ok && fraResult.result ? fraResult.result.settlementAmount : null,
        payerSwaptionCr:
          swaptionResult.ok && swaptionResult.result
            ? swaptionResult.result.payerSwaptionPrice
            : null,
        receiverSwaptionCr:
          swaptionResult.ok && swaptionResult.result
            ? swaptionResult.result.receiverSwaptionPrice
            : null,
      },
      workingNotes,
      validFormulaCount,
      totalFormulaCount,
    };

    setLockedPayload(payload);
    setChainLocked(true);
    if (actionSlotsRemaining === undefined) {
      setSlotsLeftLocal((s) => Math.max(0, s - 1));
    }
    setSlotBanner('Calculation chain locked (1 action slot spent). Proceed to submit your recommendation.');
    onLockCalculationChain?.(payload);
  };

  const handleSubmit = () => {
    if (submittedPayload) return;
    if (!chainLocked || !lockedPayload) {
      setSlotBanner('Lock the calculation chain first (1 action slot) before submitting the final recommendation.');
      return;
    }
    if (availableSlots < 1) {
      setSlotBanner('No action slots remaining this cycle to submit the recommendation.');
      return;
    }
    if (justificationWordCount < 8) {
      setSlotBanner('Provide a brief advisory justification (at least 8 words) referencing client risk profile and execution costs.');
      return;
    }

    const scoreBreakdown = evaluateDerivativesRecommendation({
      mandate,
      selectedInstrument,
      justification,
      fxDirection,
      chainLocked: true,
      validFormulaCount: lockedPayload.validFormulaCount,
      totalFormulaCount: lockedPayload.totalFormulaCount,
      microstructureReviewed,
    });

    const payload: RecommendationSubmissionPayload = {
      mandateId: mandate.mandateId,
      submittedAtIso: new Date().toISOString(),
      actionSlotsSpent: 1,
      selectedInstrument,
      justification: justification.trim(),
      calculationChain: lockedPayload,
      scoreBreakdown,
    };

    setSubmittedPayload(payload);
    if (actionSlotsRemaining === undefined) {
      setSlotsLeftLocal((s) => Math.max(0, s - 1));
    }
    setSlotBanner(`Final recommendation filed (${scoreBreakdown.totalScore}/100). 1 action slot spent.`);
    onSubmitRecommendation?.(payload);
  };

  // ---------------------------------------------------------------------------
  // 6. Render Helpers
  // ---------------------------------------------------------------------------

  const tabs: Array<{ id: StudioTab; label: string; icon: typeof ArrowRightLeft; badge?: string }> = [
    { id: 'fx', label: 'FX Hedge Comparison', icon: ArrowRightLeft, badge: '4 hedges' },
    { id: 'options', label: 'Option Pricing & Greeks', icon: Calculator, badge: 'BS + CRR' },
    { id: 'swap', label: 'Swap / FRA / Swaption', icon: BarChart3, badge: 'Black-76' },
    {
      id: 'recommend',
      label: 'Recommendation',
      icon: ClipboardCheck,
      badge: submittedPayload ? `${submittedPayload.scoreBreakdown.totalScore}/100` : chainLocked ? 'Ready' : 'Lock 1st',
    },
  ];

  const greekMeta = optGreeks.ok && optGreeks.result
    ? [
        {
          name: 'Delta (Δ)',
          call: fmt(optGreeks.result.call.delta, 4),
          put: fmt(optGreeks.result.put.delta, 4),
          note: 'Change in option value per 1-unit rise in underlying spot; also approximates hedge ratio.',
        },
        {
          name: 'Gamma (Γ)',
          call: fmt(optGreeks.result.call.gamma, 5),
          put: fmt(optGreeks.result.put.gamma, 5),
          note: 'Rate of change of Delta per 1-unit spot move; measures convexity & rebalancing frequency.',
        },
        {
          name: 'Vega (ν)',
          call: fmt(optGreeks.result.call.vega, 4),
          put: fmt(optGreeks.result.put.vega, 4),
          note: 'Price sensitivity per 1% shift in implied volatility; elevated for ATM long-tenor options.',
        },
        {
          name: 'Theta (Θ / day)',
          call: fmt(optGreeks.result.call.theta, 4),
          put: fmt(optGreeks.result.put.theta, 4),
          note: 'Daily time decay eroding option extrinsic value; accelerates sharply in final 30 days.',
        },
        {
          name: 'Rho (ρ / 1%)',
          call: fmt(optGreeks.result.call.rho, 4),
          put: fmt(optGreeks.result.put.rho, 4),
          note: 'Price impact per 1% move in domestic risk-free rate; relevant for long-dated FX/rates.',
        },
      ]
    : [];

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-sm">
      {/* Studio Header */}
      <div className="border-b border-slate-800 bg-slate-900 px-5 py-4 text-slate-100 rounded-t-xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-slate-300 uppercase">
              <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300 ring-1 ring-amber-400/30">
                Ch {mandate.chapterTag} · {AFM_CHAPTER_LABELS[mandate.chapterTag]}
              </span>
              <span className="font-mono text-slate-400">{mandate.mandateId}</span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {mandate.client.name} — Derivatives & Forex Advisory Studio
            </h2>
            <p className="text-xs text-slate-300 max-w-3xl">
              {underlying} · {directionRaw.replace(/_/g, ' ')} · Notional{' '}
              <span className="font-mono text-white">{fmtCr(notionalCr, 1)}</span>
              {fxAmountLabel ? ` (${fxAmountLabel})` : ''} · Tenor{' '}
              <span className="font-mono text-white">
                {tenorMonths}m ({Math.max(1, Math.ceil(tenorMonths / CYCLE_MONTHS))} cycles)
              </span>{' '}
              · Profile:{' '}
              <span className="font-semibold text-emerald-300">
                {mandate.client.riskProfile}
              </span>
            </p>
          </div>

          {/* Action Slot Tracker */}
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-right">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Action Slots</div>
              <div className="mt-0.5 flex items-center justify-end gap-2 font-mono text-sm font-semibold text-white">
                <span>{availableSlots} left</span>
                <span className="text-xs font-normal text-slate-400">
                  (1 Lock · 1 Submit)
                </span>
              </div>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-right">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Models Live</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-emerald-400">
                {validFormulaCount}/{totalFormulaCount} OK
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive ? 'bg-slate-900 text-slate-100' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Notification Banner */}
      {slotBanner && (
        <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs text-amber-900">
          <div className="flex items-center gap-2 font-medium">
            {submittedPayload ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            )}
            <span>{slotBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setSlotBanner(null)}
            className="text-amber-700 underline hover:text-amber-950"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <div className="p-5">
        {/* ================================================================= */}
        {/* TAB 1: FX HEDGE COMPARISON                                        */}
        {/* ================================================================= */}
        {activeTab === 'fx' && (
          <div className="space-y-5">
            {!isFxMandate && (
              <div className="flex items-start gap-2.5 rounded-lg border border-sky-200 bg-sky-50 p-3 text-xs text-sky-900">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <span>
                  This mandate is primarily <strong>{underlying}</strong> (Ch {mandate.chapterTag}).
                  FX comparison uses editable USD/INR proxy parameters alongside the mandate notional (
                  {fmtCr(notionalCr, 1)}) so you can cross-check parity & microstructure drag.
                </span>
              </div>
            )}

            {/* Exposure + Market Inputs */}
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  FX Exposure & Parity Inputs
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Exposure Direction</span>
                    <select
                      value={fxDirection}
                      onChange={(e) => setFxDirection(e.target.value as 'RECEIVABLE' | 'PAYABLE')}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-800"
                    >
                      <option value="RECEIVABLE">USD Receivable (Inflow)</option>
                      <option value="PAYABLE">USD Payable (Outflow)</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Parity Basis</span>
                    <select
                      value={fxCompounding}
                      onChange={(e) => setFxCompounding(e.target.value as 'DISCRETE' | 'CONTINUOUS')}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-800"
                    >
                      <option value="DISCRETE">Discrete (IRP)</option>
                      <option value="CONTINUOUS">Continuous (CIP)</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Spot Rate</span>
                    <input
                      type="number"
                      step="0.05"
                      value={fxSpot}
                      onChange={(e) => setFxSpot(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Tenor (Years)</span>
                    <input
                      type="number"
                      step="0.05"
                      min="0.05"
                      value={fxTenorYears}
                      onChange={(e) => setFxTenorYears(Math.max(0.05, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">rD Domestic (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={fxDomRatePct}
                      onChange={(e) => setFxDomRatePct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">rF Foreign (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={fxForRatePct}
                      onChange={(e) => setFxForRatePct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Futures Quote</span>
                    <input
                      type="number"
                      step="0.05"
                      value={fxFuturesPrice}
                      onChange={(e) => setFxFuturesPrice(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Expiry Basis</span>
                    <input
                      type="number"
                      step="0.01"
                      value={fxBasis}
                      onChange={(e) => setFxBasis(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Option Strike</span>
                    <input
                      type="number"
                      step="0.1"
                      value={fxOptionStrike}
                      onChange={(e) => setFxOptionStrike(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Implied Vol (%)</span>
                    <input
                      type="number"
                      step="0.25"
                      min="0.5"
                      value={fxVolPct}
                      onChange={(e) => setFxVolPct(Math.max(0.5, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>
              </div>

              {/* Microstructure Context */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Execution Microstructure Parameters (Desk Costs)
                  </h3>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                    Notional {fmtCr(notionalCr, 1)}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                  <label className="block">
                    <span className="text-slate-500">Market ADV (₹ Cr)</span>
                    <input
                      type="number"
                      min="10"
                      step="100"
                      value={marketAdvCr}
                      onChange={(e) => {
                        setMarketAdvCr(Math.max(10, Number(e.target.value)));
                        setMicrostructureReviewed(true);
                      }}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Liquidity Tier</span>
                    <select
                      value={liquidityTier}
                      onChange={(e) => {
                        setLiquidityTier(e.target.value as LiquidityTier);
                        setMicrostructureReviewed(true);
                      }}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5"
                    >
                      <option value="HIGH">HIGH (Deep interbank)</option>
                      <option value="MEDIUM">MEDIUM (Standard)</option>
                      <option value="LOW">LOW (Thin/off-run)</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Counterparty Tier</span>
                    <select
                      value={counterpartyTier}
                      onChange={(e) => {
                        setCounterpartyTier(e.target.value as CounterpartyTier);
                        setMicrostructureReviewed(true);
                      }}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5"
                    >
                      <option value="T1">T1 (Top Bank / Minimal CVA)</option>
                      <option value="T2">T2 (Mid-Tier Bank)</option>
                      <option value="SUB_IG">SUB_IG (Mandatory CSA)</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Execution Window</span>
                    <select
                      value={executionWindow}
                      onChange={(e) => {
                        setExecutionWindow(e.target.value as ExecutionWindow);
                        setMicrostructureReviewed(true);
                      }}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5"
                    >
                      <option value="NORMAL">Normal Mid-Week</option>
                      <option value="END_OF_WEEK">End of Week</option>
                      <option value="CPI_PRINT">CPI Print Window</option>
                      <option value="RBI_POLICY">RBI MPC Policy</option>
                      <option value="US_FED">US Fed / FOMC</option>
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="flex justify-between text-slate-500">
                      <span>Volatility Regime Multiplier</span>
                      <span className="font-mono font-semibold text-slate-800">
                        {volMultiplier.toFixed(2)}×
                      </span>
                    </span>
                    <input
                      type="range"
                      min="0.5"
                      max="2.0"
                      step="0.05"
                      value={volMultiplier}
                      onChange={(e) => {
                        setVolMultiplier(Number(e.target.value));
                        setMicrostructureReviewed(true);
                      }}
                      className="mt-2.5 w-full accent-slate-900"
                    />
                  </label>
                </div>

                {/* Quick Summary Strip */}
                <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-xs sm:grid-cols-4 border border-slate-200">
                  <div>
                    <div className="text-slate-500">Order / ADV Ratio</div>
                    <div className="font-mono text-sm font-semibold text-slate-900">
                      {((notionalCr / Math.max(1, marketAdvCr)) * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">BS Option Premium</div>
                    <div className="font-mono text-sm font-semibold text-slate-900">
                      {fmt(fxPremium, 4)}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Client Policy Limit</div>
                    <div className="truncate font-semibold text-slate-900">
                      {mandate.client.hedgingPolicy
                        ? `Max ${mandate.client.hedgingPolicy.maxTenorMonths}m`
                        : 'Flexible'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Best Net Rate</div>
                    <div className="font-mono text-sm font-semibold text-emerald-700">
                      {bestFxRowId ?? '—'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Hedge Comparison Table */}
            {!fxHedgeResult.ok ? (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
                <ShieldAlert className="mr-1.5 inline h-4 w-4" />
                {fxHedgeResult.error}
              </div>
            ) : (
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-100 text-[11px] uppercase tracking-wider text-slate-600">
                      <tr>
                        <th className="px-4 py-3">Hedge Instrument</th>
                        <th className="px-3 py-3 text-right">Textbook Rate</th>
                        <th className="px-3 py-3 text-right">Bid-Ask (bps)</th>
                        <th className="px-3 py-3 text-right">Impact (bps)</th>
                        <th className="px-3 py-3 text-right">CVA (bps)</th>
                        <th className="px-3 py-3 text-right">Timing (bps)</th>
                        <th className="px-3 py-3 text-right">Total Cost (₹ Cr)</th>
                        <th className="px-3 py-3 text-right">Effective Rate (All-In)</th>
                        <th className="px-3 py-3 text-center">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {fxComparisonRows.map((row) => {
                        const isBest = row.id === bestFxRowId;
                        const isExpanded = expandedNoteId === row.id;
                        const b = row.executionCost.breakdown;
                        return (
                          <Fragment key={row.id}>
                            <tr
                              className={isBest ? 'bg-emerald-50/60' : 'hover:bg-slate-50'}
                            >
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2 font-semibold text-slate-900">
                                  <span>{row.label}</span>
                                  {isBest && (
                                    <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                                      Best Net
                                    </span>
                                  )}
                                </div>
                                <div className="mt-0.5 text-[11px] text-slate-500">
                                  {row.summary}
                                </div>
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-700">
                                {fmt(row.textbookRate, 4)}
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-600">
                                {b.bidAsk.spreadBps.toFixed(1)}
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-600">
                                {b.marketImpact.impactBps.toFixed(1)}
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-600">
                                {b.counterparty.creditChargeBps.toFixed(1)}
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums text-slate-600">
                                {b.timing.timingRiskBps.toFixed(1)}
                              </td>
                              <td className="px-3 py-3 text-right font-mono tabular-nums text-rose-700">
                                {row.executionCost.totalCostCr.toFixed(3)}
                                <div className="text-[10px] text-slate-400">
                                  ({row.executionCost.totalCostBps.toFixed(1)} bps)
                                </div>
                              </td>
                              <td className="px-3 py-3 text-right font-mono text-sm font-bold tabular-nums text-slate-900">
                                {fmt(row.effectiveRateAfterAllCosts, 4)}
                              </td>
                              <td className="px-3 py-3 text-center">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedNoteId(isExpanded ? null : row.id)
                                  }
                                  className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                                >
                                  {isExpanded ? (
                                    <>
                                      Hide <ChevronUp className="h-3 w-3" />
                                    </>
                                  ) : (
                                    <>
                                      Show <ChevronDown className="h-3 w-3" />
                                    </>
                                  )}
                                </button>
                              </td>
                            </tr>
                            {isExpanded && (
                              <tr key={`${row.id}-notes`} className="bg-slate-50">
                                <td colSpan={9} className="px-5 py-3">
                                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    Working Notes — {row.label}
                                  </div>
                                  <ul className="mt-1.5 space-y-1 font-mono text-[11px] text-slate-700">
                                    {row.workingNotes.map((note, idx) => (
                                      <li key={idx}>{note}</li>
                                    ))}
                                  </ul>
                                </td>
                              </tr>
                            )}
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: OPTION PRICING & GREEKS                                    */}
        {/* ================================================================= */}
        {activeTab === 'options' && (
          <div className="space-y-5">
            {/* Option Inputs */}
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Option Pricing Inputs (Mandate-Seeded)
                </h3>
                <span className="text-xs text-slate-500">
                  Garman-Kohlhagen Black-Scholes + CRR Binomial Tree
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3 lg:grid-cols-7">
                <label className="block">
                  <span className="text-slate-500">Spot (S)</span>
                  <input
                    type="number"
                    step="0.5"
                    value={optSpot}
                    onChange={(e) => setOptSpot(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Strike (K)</span>
                  <input
                    type="number"
                    step="0.5"
                    value={optStrike}
                    onChange={(e) => setOptStrike(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Tenor T (yrs)</span>
                  <input
                    type="number"
                    step="0.05"
                    min="0.05"
                    value={optTenorYears}
                    onChange={(e) => setOptTenorYears(Math.max(0.05, Number(e.target.value)))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">rD / rho (%)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={optRDomPct}
                    onChange={(e) => setOptRDomPct(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">rF / q (%)</span>
                  <input
                    type="number"
                    step="0.1"
                    value={optRForPct}
                    onChange={(e) => setOptRForPct(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Vol σ (%)</span>
                  <input
                    type="number"
                    step="0.25"
                    min="0.5"
                    value={optVolPct}
                    onChange={(e) => setOptVolPct(Math.max(0.5, Number(e.target.value)))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="flex justify-between text-slate-500">
                    <span>CRR Steps</span>
                    <span className="font-mono font-semibold text-slate-900">{binomialSteps}</span>
                  </span>
                  <input
                    type="range"
                    min="1"
                    max="40"
                    step="1"
                    value={binomialSteps}
                    onChange={(e) => setBinomialSteps(Number(e.target.value))}
                    className="mt-2.5 w-full accent-slate-900"
                  />
                </label>
              </div>
            </div>

            {/* Side-by-side Black-Scholes & Binomial Results */}
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Black-Scholes (Continuous)
                </h4>
                {optBs.ok && optBs.result ? (
                  <>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                        <div className="text-[11px] font-medium uppercase text-emerald-700">
                          Call Value
                        </div>
                        <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-900">
                          {fmt(optBs.result.callPrice, 4)}
                        </div>
                      </div>
                      <div className="rounded-lg border border-sky-200 bg-sky-50 p-3">
                        <div className="text-[11px] font-medium uppercase text-sky-700">
                          Put Value
                        </div>
                        <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-sky-900">
                          {fmt(optBs.result.putPrice, 4)}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-4 gap-2 rounded-md bg-slate-50 p-2.5 text-center text-[11px] font-mono text-slate-700">
                      <div>
                        <div className="text-slate-400">d1</div>
                        <div>{fmt(optBs.result.d1, 4)}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">d2</div>
                        <div>{fmt(optBs.result.d2, 4)}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">N(d1)</div>
                        <div>{fmt(optBs.result.nd1, 4)}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">N(d2)</div>
                        <div>{fmt(optBs.result.nd2, 4)}</div>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-1 border-t border-slate-100 pt-2.5 font-mono text-[11px] text-slate-600">
                      {optBs.workingNotes.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-3 text-xs text-rose-700">{optBs.error}</p>
                )}
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  CRR Binomial Model ({binomialSteps} Steps)
                </h4>
                {optBinomial.ok && optBinomial.result ? (
                  <>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                        <div className="flex items-center justify-between text-[11px] font-medium uppercase text-slate-600">
                          <span>Call Value</span>
                          {optBs.ok && optBs.result && (
                            <span className="font-mono text-[10px] text-slate-500">
                              Δ {fmt(optBinomial.result.callPrice - optBs.result.callPrice, 4)}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">
                          {fmt(optBinomial.result.callPrice, 4)}
                        </div>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                        <div className="flex items-center justify-between text-[11px] font-medium uppercase text-slate-600">
                          <span>Put Value</span>
                          {optBs.ok && optBs.result && (
                            <span className="font-mono text-[10px] text-slate-500">
                              Δ {fmt(optBinomial.result.putPrice - optBs.result.putPrice, 4)}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">
                          {fmt(optBinomial.result.putPrice, 4)}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-4 gap-2 rounded-md bg-slate-50 p-2.5 text-center text-[11px] font-mono text-slate-700">
                      <div>
                        <div className="text-slate-400">dt (yr)</div>
                        <div>{fmt(optBinomial.result.tree.dt, 4)}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">u</div>
                        <div>{fmt(optBinomial.result.tree.upFactor, 4)}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">d</div>
                        <div>{fmt(optBinomial.result.tree.downFactor, 4)}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">p</div>
                        <div>{fmt(optBinomial.result.tree.riskNeutralProb, 4)}</div>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-1 border-t border-slate-100 pt-2.5 font-mono text-[11px] text-slate-600">
                      {optBinomial.workingNotes.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-3 text-xs text-rose-700">{optBinomial.error}</p>
                )}
              </div>
            </div>

            {/* Greeks Display + Client-Type Fit */}
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Option Greeks & Desk Interpretation
                </h4>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                      <tr>
                        <th className="px-3 py-2">Greek</th>
                        <th className="px-3 py-2 text-right">Call</th>
                        <th className="px-3 py-2 text-right">Put</th>
                        <th className="px-3 py-2">Interpretation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {greekMeta.map((g) => (
                        <tr key={g.name}>
                          <td className="px-3 py-2 font-semibold text-slate-800 whitespace-nowrap">
                            {g.name}
                          </td>
                          <td className="px-3 py-2 text-right font-mono tabular-nums text-emerald-800">
                            {g.call}
                          </td>
                          <td className="px-3 py-2 text-right font-mono tabular-nums text-sky-800">
                            {g.put}
                          </td>
                          <td className="px-3 py-2 text-[11px] text-slate-600">{g.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 lg:col-span-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-900">
                  <TrendingUp className="h-4 w-4 text-emerald-700" />
                  <span>Optimal Hedge Comparison — {mandate.client.clientType}</span>
                </div>
                <div className="mt-2.5 space-y-2.5 text-xs text-slate-800">
                  <div className="rounded-md bg-white p-3 border border-emerald-200">
                    <div className="text-[11px] uppercase text-slate-500">
                      Risk Profile: {mandate.client.riskProfile}
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-semibold text-emerald-800">
                        Primary Fit: {clientGuidance.recommendedInstrument}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Alt: {clientGuidance.secondaryOption}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                      {clientGuidance.rationale}
                    </p>
                  </div>
                  <div className="rounded-md bg-amber-50 p-2.5 text-[11px] text-amber-900 border border-amber-200">
                    <strong>Watch-out:</strong> {clientGuidance.avoidNote}
                  </div>
                  {mandate.client.hedgingPolicy && (
                    <div className="rounded-md bg-white p-2.5 text-[11px] text-slate-700 border border-slate-200">
                      <strong>Board Policy:</strong> Allowed instruments{' '}
                      <span className="font-mono">
                        {mandate.client.hedgingPolicy.prescribedInstruments.join(', ')}
                      </span>{' '}
                      (max tenor {mandate.client.hedgingPolicy.maxTenorMonths}m).
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: SWAP / FRA / SWAPTION                                      */}
        {/* ================================================================= */}
        {activeTab === 'swap' && (
          <div className="space-y-5">
            {/* Swap Inputs & Results */}
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Interest Rate Swap (IRS) & Curve Setup
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Notional (₹ Cr)</span>
                    <input
                      type="number"
                      min="1"
                      step="10"
                      value={swapNotionalCr}
                      onChange={(e) => setSwapNotionalCr(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Position</span>
                    <select
                      value={swapPayFixed ? 'PAY_FIXED' : 'REC_FIXED'}
                      onChange={(e) => setSwapPayFixed(e.target.value === 'PAY_FIXED')}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5"
                    >
                      <option value="PAY_FIXED">Pay Fixed / Rec Float</option>
                      <option value="REC_FIXED">Rec Fixed / Pay Float</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Fixed Rate (%)</span>
                    <input
                      type="number"
                      step="0.05"
                      value={swapFixedPct}
                      onChange={(e) => setSwapFixedPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Base Forward (%)</span>
                    <input
                      type="number"
                      step="0.05"
                      value={swapBaseFloatPct}
                      onChange={(e) => setSwapBaseFloatPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Tenor (Years)</span>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      step="1"
                      value={swapTenorYears}
                      onChange={(e) => setSwapTenorYears(Math.max(1, Math.min(10, Number(e.target.value))))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Payment Freq</span>
                    <select
                      value={swapPayFreq}
                      onChange={(e) => setSwapPayFreq(Number(e.target.value) as 1 | 2 | 4)}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5"
                    >
                      <option value={1}>Annual (1/yr)</option>
                      <option value={2}>Semi-Annual (2/yr)</option>
                      <option value={4}>Quarterly (4/yr)</option>
                    </select>
                  </label>
                  <label className="col-span-2 block">
                    <span className="flex justify-between text-slate-500">
                      <span>Curve Slope (bps / period)</span>
                      <span className="font-mono font-semibold text-slate-800">
                        {swapCurveSlopeBps >= 0 ? `+${swapCurveSlopeBps}` : swapCurveSlopeBps} bps
                      </span>
                    </span>
                    <input
                      type="range"
                      min="-40"
                      max="60"
                      step="2"
                      value={swapCurveSlopeBps}
                      onChange={(e) => setSwapCurveSlopeBps(Number(e.target.value))}
                      className="mt-2 w-full accent-slate-900"
                    />
                  </label>
                </div>

                {swapResult.ok && swapResult.result ? (
                  <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-lg bg-slate-50 p-3 border border-slate-200 text-xs">
                    <div>
                      <div className="text-slate-500">Par Swap Rate</div>
                      <div className="font-mono text-base font-bold text-slate-900">
                        {fmtPct(swapResult.result.parRate, 3)}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Swap Value (MTM)</div>
                      <div
                        className={`font-mono text-base font-bold ${
                          swapResult.result.swapValue >= 0 ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {fmtCr(swapResult.result.swapValue, 3)}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Fixed Leg PV</div>
                      <div className="font-mono text-slate-800">
                        {fmtCr(swapResult.result.fixedLegPv, 2)}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Floating Leg PV</div>
                      <div className="font-mono text-slate-800">
                        {fmtCr(swapResult.result.floatingLegPv, 2)}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-rose-700">{swapResult.error}</p>
                )}
              </div>

              {/* Term Structure Bar Chart */}
              <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Term Structure — Forward Rates vs Par Swap Rate (%)
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500">
                    {swapPeriodCount} periods
                  </span>
                </div>
                <div className="mt-3 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={swapCurves.rows}
                      margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#475569' }} />
                      <YAxis
                        unit="%"
                        tick={{ fontSize: 11, fill: '#475569' }}
                        domain={['auto', 'auto']}
                      />
                      <Tooltip
                        formatter={(val: unknown) =>
                          typeof val === 'number' ? `${val.toFixed(2)}%` : String(val)
                        }
                      />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Bar
                        dataKey="forwardPct"
                        name="Implied Forward Rate (%)"
                        fill="#0f172a"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="fixedPct"
                        name="Contract Fixed Rate (%)"
                        fill="#10b981"
                        radius={[4, 4, 0, 0]}
                      />
                      {swapResult.ok && swapResult.result && (
                        <ReferenceLine
                          y={Number((swapResult.result.parRate * 100).toFixed(2))}
                          stroke="#f59e0b"
                          strokeDasharray="4 4"
                          label={{
                            value: `Par ${(swapResult.result.parRate * 100).toFixed(2)}%`,
                            position: 'insideTopRight',
                            fill: '#b45309',
                            fontSize: 11,
                          }}
                        />
                      )}
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                {swapResult.ok && (
                  <ul className="mt-2 space-y-0.5 border-t border-slate-100 pt-2 font-mono text-[11px] text-slate-600">
                    {swapResult.workingNotes.slice(2, 6).map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* FRA + Swaption Side-by-Side */}
            <div className="grid gap-4 lg:grid-cols-2">
              {/* FRA Card */}
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Forward Rate Agreement (FRA) Settlement
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                  <label className="block">
                    <span className="text-slate-500">Contract K (%)</span>
                    <input
                      type="number"
                      step="0.05"
                      value={fraContractPct}
                      onChange={(e) => setFraContractPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Market R (%)</span>
                    <input
                      type="number"
                      step="0.05"
                      value={fraMarketPct}
                      onChange={(e) => setFraMarketPct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Day Count</span>
                    <select
                      value={fraDayCount}
                      onChange={(e) => setFraDayCount(Number(e.target.value) as 360 | 365)}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 font-mono"
                    >
                      <option value={365}>ACT/365</option>
                      <option value={360}>ACT/360</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Days to Expiry</span>
                    <input
                      type="number"
                      min="0"
                      value={fraDaysToExpiry}
                      onChange={(e) => setFraDaysToExpiry(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Period Days</span>
                    <input
                      type="number"
                      min="1"
                      value={fraDaysInPeriod}
                      onChange={(e) => setFraDaysInPeriod(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>
                {fraResult.ok && fraResult.result ? (
                  <>
                    <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 border border-slate-200">
                      <div>
                        <div className="text-[11px] uppercase text-slate-500">
                          Settlement at Expiry
                        </div>
                        <div
                          className={`mt-0.5 font-mono text-lg font-bold ${
                            fraResult.result.settlementAmount >= 0
                              ? 'text-emerald-700'
                              : 'text-rose-700'
                          }`}
                        >
                          {fmtCr(fraResult.result.settlementAmount, 4)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] uppercase text-slate-500">PV Today</div>
                        <div className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                          {fmtCr(fraResult.result.fraValue, 4)}
                        </div>
                      </div>
                    </div>
                    <ul className="mt-2.5 space-y-1 font-mono text-[11px] text-slate-600">
                      {fraResult.workingNotes.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-3 text-xs text-rose-700">{fraResult.error}</p>
                )}
              </div>

              {/* Swaption Card */}
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  European Swaption (Black-76)
                </h4>
                <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
                  <label className="block">
                    <span className="text-slate-500">Strike (%)</span>
                    <input
                      type="number"
                      step="0.05"
                      value={swaptionStrikePct}
                      onChange={(e) => setSwaptionStrikePct(Number(e.target.value))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Rate Vol (%)</span>
                    <input
                      type="number"
                      step="0.5"
                      min="1"
                      value={swaptionVolPct}
                      onChange={(e) => setSwaptionVolPct(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="text-slate-500">Option Expiry (y)</span>
                    <input
                      type="number"
                      step="0.25"
                      min="0.25"
                      value={swaptionExpiryYears}
                      onChange={(e) =>
                        setSwaptionExpiryYears(Math.max(0.25, Number(e.target.value)))
                      }
                      className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 font-mono tabular-nums"
                    />
                  </label>
                </div>
                {swaptionResult.ok && swaptionResult.result ? (
                  <>
                    <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 border border-slate-200">
                      <div>
                        <div className="text-[11px] uppercase text-slate-500">Payer Swaption</div>
                        <div className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                          {fmtCr(swaptionResult.result.payerSwaptionPrice, 4)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] uppercase text-slate-500">
                          Receiver Swaption
                        </div>
                        <div className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                          {fmtCr(swaptionResult.result.receiverSwaptionPrice, 4)}
                        </div>
                      </div>
                    </div>
                    <ul className="mt-2.5 space-y-1 font-mono text-[11px] text-slate-600">
                      {swaptionResult.workingNotes.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-3 text-xs text-rose-700">{swaptionResult.error}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: RECOMMENDATION & SCORING                                   */}
        {/* ================================================================= */}
        {activeTab === 'recommend' && (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Input Form */}
            <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Advisory Recommendation Memo
                  </h3>
                  <p className="text-xs text-slate-500">
                    Required Deliverable: {mandate.requiredDeliverable.replace(/_/g, ' ')}
                  </p>
                </div>
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase ${
                    submittedPayload
                      ? 'bg-emerald-100 text-emerald-800'
                      : chainLocked
                        ? 'bg-sky-100 text-sky-800'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {submittedPayload ? 'Filed' : chainLocked ? 'Chain Locked' : 'Draft'}
                </span>
              </div>

              <label className="block text-xs">
                <span className="font-semibold text-slate-700">Recommended Hedge Instrument</span>
                <select
                  value={selectedInstrument}
                  disabled={Boolean(submittedPayload)}
                  onChange={(e) => setSelectedInstrument(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 disabled:bg-slate-100"
                >
                  {instrumentChoices.map((inst) => (
                    <option key={inst} value={inst}>
                      {inst.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs">
                <span className="flex items-center justify-between font-semibold text-slate-700">
                  <span>Advisory Justification</span>
                  <span className="font-mono font-normal text-slate-500">
                    {justificationWordCount} words
                  </span>
                </span>
                <textarea
                  rows={6}
                  disabled={Boolean(submittedPayload)}
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  placeholder={`Reference the client's ${mandate.client.riskProfile} risk profile and specific execution costs (bid-ask spread, market impact, CVA, or event-window timing bps) comparing alternatives...`}
                  className="mt-1.5 w-full rounded-md border border-slate-300 p-3 text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none disabled:bg-slate-100"
                />
              </label>

              {/* Action Buttons (2 Action Slots) */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={chainLocked || Boolean(submittedPayload) || availableSlots < 1}
                  onClick={handleLockChain}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                    chainLocked
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default'
                      : 'bg-slate-900 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  {chainLocked ? 'Calculation Chain Locked' : 'Lock Calculation Chain (1 Slot)'}
                </button>

                <button
                  type="button"
                  disabled={Boolean(submittedPayload) || availableSlots < 1}
                  onClick={handleSubmit}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                    submittedPayload
                      ? 'bg-emerald-600 text-white cursor-default'
                      : chainLocked
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-slate-300'
                        : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                  }`}
                >
                  <Send className="h-3.5 w-3.5" />
                  {submittedPayload ? 'Recommendation Submitted' : 'Submit Recommendation (1 Slot)'}
                </button>
              </div>
            </div>

            {/* Readiness / Post-Submission Rubric */}
            <div className="space-y-4 lg:col-span-5">
              {!submittedPayload ? (
                <div className="rounded-lg border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <BookOpenCheck className="h-4 w-4 text-slate-700" />
                    <span>Pre-Submission Readiness Checklist</span>
                  </div>
                  <ul className="mt-3 space-y-2.5 text-xs">
                    {[
                      {
                        ok: chainLocked,
                        label: 'Calculation chain locked with working notes (1 slot)',
                      },
                      {
                        ok: liveReadiness.riskProfileCited,
                        label: `Justification references ${mandate.client.riskProfile} risk profile`,
                      },
                      {
                        ok: liveReadiness.executionCostCited,
                        label: 'Justification references execution cost / spread / bps / timing',
                      },
                      {
                        ok: justificationWordCount >= 22,
                        label: 'Substantive documentation (22+ words recommended)',
                      },
                      {
                        ok: validFormulaCount === totalFormulaCount,
                        label: `All ${totalFormulaCount} valuation models valid (no input errors)`,
                      },
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                            item.ok
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {item.ok ? '✓' : '•'}
                        </span>
                        <span className={item.ok ? 'text-slate-900 font-medium' : 'text-slate-500'}>
                          {item.label}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-600">
                    <div className="font-semibold text-slate-800">Scoring Weights (100%)</div>
                    <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                      <span>• 25% Formula accuracy</span>
                      <span>• 20% Method fit</span>
                      <span>• 25% Client fit & policy</span>
                      <span>• 15% Execution cost</span>
                      <span className="col-span-2">• 15% Documentation & working notes</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-emerald-200 bg-white p-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        Mandate Evaluation Rubric
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-slate-900">
                        Instrument: {submittedPayload.selectedInstrument.replace(/_/g, ' ')}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-3xl font-bold text-slate-900">
                        {submittedPayload.scoreBreakdown.totalScore}
                        <span className="text-sm font-normal text-slate-400">/100</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2.5 text-xs">
                    {submittedPayload.scoreBreakdown.categories.map((cat) => (
                      <div key={cat.key} className="rounded-md bg-slate-50 p-2.5 border border-slate-100">
                        <div className="flex items-center justify-between font-semibold text-slate-800">
                          <span>
                            {cat.label}{' '}
                            <span className="font-normal text-slate-400">({cat.weightPct}%)</span>
                          </span>
                          <span className="font-mono tabular-nums">
                            {cat.score}/{cat.maxScore}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600">{cat.note}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-900 p-3.5 text-xs text-slate-100">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Benchmark Method & Rationale
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-emerald-300">
                      {mandate.hiddenCorrectMethod}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-200">
                      {mandate.hiddenCorrectRecommendation}
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      {mandate.hiddenMethodRationale}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
