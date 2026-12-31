/**
 * Market Microstructure & Real-World Execution Cost Engine
 * for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Bridges "textbook" arbitrage-free rates (e.g., FX Forward 84.50) to realistic
 * desk execution rates (e.g., 84.15–84.35 after bid-ask, market impact, CVA,
 * and event-window timing costs).
 *
 * Zero modifications to CA Inter files.
 */

import { type Mandate, type MandateType } from '../../../types/fmFinal/core';

// ---------------------------------------------------------------------------
// Public Types
// ---------------------------------------------------------------------------

export const EXECUTION_COST_MANDATE_TYPES: ReadonlySet<MandateType> = new Set([
  'HEDGE_FOREX',
  'HEDGE_INTEREST_RATE',
  'DERIVATIVES_STRATEGY',
  'SECURITIZATION_DEAL',
]);

export type LiquidityTier = 'HIGH' | 'MEDIUM' | 'LOW';
export type CounterpartyTier = 'T1' | 'T2' | 'SUB_IG';
export type ExecutionWindow =
  | 'NORMAL'
  | 'END_OF_WEEK'
  | 'RBI_POLICY'
  | 'CPI_PRINT'
  | 'US_FED';

export interface MarketContext {
  /** Textbook / mid-market reference rate (e.g. 84.50 for USD/INR, or 0.0685 for IRS). */
  baseRate: number;
  /** Direction determines whether costs lower (RECEIVABLE) or raise (PAYABLE) effective rate. */
  direction?: 'RECEIVABLE' | 'PAYABLE';
  /** Tenor in years (used for swaps, options, and unwinds). */
  tenorYears?: number;
  /** Average daily market volume in INR Cr. */
  marketADV: number;
  liquidityTier: LiquidityTier;
  counterpartyTier: CounterpartyTier;
  executionWindow: ExecutionWindow;
  /** Volatility regime multiplier (0.5–2.0, default 1.0). */
  volatilityMultiplier?: number;
}

export interface BidAskCostResult {
  spreadBps: number;
  spreadCostCr: number;
  effectiveRateAfterSpread: number;
  note: string;
}

export interface MarketImpactResult {
  advPct: number;
  impactCostCr: number;
  impactBps: number;
  affectedRate: number;
  note: string;
}

export interface CounterpartyRiskResult {
  creditChargeBps: number;
  creditChargePct: number;
  creditCostCr: number;
  csaNote: string;
}

export interface UnwindCostResult {
  unwindCostCr: number;
  netRealisationCr: number;
  note: string;
}

export interface TimingRiskResult {
  timingCostCr: number;
  timingRiskBps: number;
  note: string;
}

export interface TotalExecutionCostResult {
  totalCostCr: number;
  totalCostBps: number;
  effectiveRateAfterAllCosts: number;
  breakdown: {
    bidAsk: BidAskCostResult;
    marketImpact: MarketImpactResult;
    counterparty: CounterpartyRiskResult;
    timing: TimingRiskResult;
  };
  workingNotes: string[];
}

// ---------------------------------------------------------------------------
// Internal Helpers
// ---------------------------------------------------------------------------

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function liquidityFactor(tier: LiquidityTier): number {
  if (tier === 'HIGH') return 0.7;
  if (tier === 'LOW') return 1.45;
  return 1.0;
}

function isFxQuoteStyle(baseRate: number, instrument: string): boolean {
  const inst = instrument.toUpperCase();
  return baseRate > 5 || inst.includes('FX') || inst === 'FORWARD' || inst === 'FUTURES';
}

function applyBpsToRate(
  baseRate: number,
  bps: number,
  direction: 'RECEIVABLE' | 'PAYABLE',
  instrument: string
): number {
  const delta = isFxQuoteStyle(baseRate, instrument)
    ? baseRate * (bps / 10000)
    : bps / 10000;
  return Number((direction === 'PAYABLE' ? baseRate + delta : baseRate - delta).toFixed(6));
}

function normInst(instrument: string): string {
  return (instrument ?? '').trim().toUpperCase();
}

// ---------------------------------------------------------------------------
// 1. Bid-Ask Spread Cost
// ---------------------------------------------------------------------------

export function computeBidAskCost(
  instrument: string,
  notionalCr: number,
  marketContext: MarketContext
): BidAskCostResult {
  const inst = normInst(instrument);
  const tenor = Math.max(0.25, marketContext.tenorYears ?? 0.5);
  const liq = liquidityFactor(marketContext.liquidityTier);
  const volMult = clamp(marketContext.volatilityMultiplier ?? 1, 0.5, 2.0);
  const direction = marketContext.direction ?? 'RECEIVABLE';

  let spreadBps: number;
  let rationale: string;

  if (inst === 'FORWARD' || inst === 'FUTURES' || inst.includes('FX_FORWARD')) {
    spreadBps = clamp(9 * liq * volMult, 5, 15);
    rationale = 'FX forward spot-equivalent bid-ask (5–15 bps band)';
  } else if (inst === 'CALL' || inst === 'PUT' || inst === 'COLLAR' || inst.includes('OPTION')) {
    spreadBps = clamp(50 * liq * volMult, 30, 80);
    rationale = 'FX/OTC option premium + bid-ask spread (30–80 bps band)';
  } else if (inst.includes('SWAP') || inst === 'SWAP_IRS' || inst === 'SWAP_CCS') {
    const perYearBps = clamp(3.2 * liq * volMult, 2, 5);
    spreadBps = perYearBps * tenor;
    rationale = `Interest rate swap spread (${perYearBps.toFixed(1)} bps/yr × ${tenor.toFixed(2)}y)`;
  } else if (inst === 'FRA' || inst === 'CAP_FLOOR') {
    spreadBps = clamp(1.9 * liq * volMult, 1, 3);
    rationale = 'FRA money-market bid-ask (1–3 bps band)';
  } else {
    spreadBps = clamp(24 * liq * volMult, 12, 45);
    rationale = 'Structured/securitized instrument indicative spread';
  }

  const spreadCostCr = Number((Math.max(0, notionalCr) * (spreadBps / 10000)).toFixed(4));
  const effectiveRateAfterSpread = applyBpsToRate(marketContext.baseRate, spreadBps, direction, inst);

  return {
    spreadBps: Number(spreadBps.toFixed(2)),
    spreadCostCr,
    effectiveRateAfterSpread,
    note: `${rationale}: ${spreadBps.toFixed(1)} bps (₹${spreadCostCr.toFixed(4)} Cr).`,
  };
}

// ---------------------------------------------------------------------------
// 2. Market Impact Cost
// ---------------------------------------------------------------------------

export function computeMarketImpact(
  instrument: string,
  notionalCr: number,
  marketADV: number,
  liquidityTier: LiquidityTier,
  baseRate = 84.5,
  direction: 'RECEIVABLE' | 'PAYABLE' = 'RECEIVABLE'
): MarketImpactResult {
  const safeAdv = Math.max(1, marketADV);
  const advPct = (Math.max(0, notionalCr) / safeAdv) * 100;
  const liq = liquidityFactor(liquidityTier);

  let impactBps = 0;
  if (advPct < 5) {
    impactBps = 0;
  } else if (advPct <= 15) {
    const ratio = (advPct - 5) / 10; // 0..1
    impactBps = clamp((5 + ratio * 15) * (0.8 + 0.25 * liq), 5, 20);
  } else {
    const excessRatio = Math.min(1, (advPct - 15) / 35); // 15%..50%+
    impactBps = clamp((20 + excessRatio * 80) * (0.85 + 0.2 * liq), 20, 100);
  }

  const impactCostCr = Number((Math.max(0, notionalCr) * (impactBps / 10000)).toFixed(4));
  const affectedRate = applyBpsToRate(baseRate, impactBps, direction, instrument);

  return {
    advPct: Number(advPct.toFixed(2)),
    impactCostCr,
    impactBps: Number(impactBps.toFixed(2)),
    affectedRate,
    note: `Order size ${advPct.toFixed(1)}% of ADV (tier ${liquidityTier}): ${impactBps.toFixed(1)} bps impact (₹${impactCostCr.toFixed(4)} Cr).`,
  };
}

// ---------------------------------------------------------------------------
// 3. Counterparty Credit Risk (CVA / CSA)
// ---------------------------------------------------------------------------

export function computeCounterpartyRisk(
  instrument: string,
  counterpartyTier: CounterpartyTier,
  notionalCr = 0
): CounterpartyRiskResult {
  const inst = normInst(instrument);
  const isLongOtc = inst.includes('SWAP') || inst === 'COLLAR' || inst === 'PTC_TRANCHE';

  let creditChargeBps: number;
  let csaNote: string;

  if (counterpartyTier === 'T1') {
    creditChargeBps = isLongOtc ? 4 : 2;
    csaNote = 'Top-tier bank (T1): standard bilateral netting; minimal CVA buffer (0–5 bps).';
  } else if (counterpartyTier === 'T2') {
    creditChargeBps = isLongOtc ? 13 : 9;
    csaNote = 'Mid-tier bank (T2): periodic MTM margin review recommended (5–15 bps CVA).';
  } else {
    creditChargeBps = isLongOtc ? 36 : 24;
    csaNote =
      'Sub-investment grade counterparty: MANDATORY Credit Support Annex (CSA) with daily variation margin and initial collateral haircut.';
  }

  const creditChargePct = Number((creditChargeBps / 100).toFixed(4));
  const creditCostCr = Number((Math.max(0, notionalCr) * (creditChargeBps / 10000)).toFixed(4));

  return {
    creditChargeBps,
    creditChargePct,
    creditCostCr,
    csaNote,
  };
}

// ---------------------------------------------------------------------------
// 4. Early Unwind / Close-Out Cost
// ---------------------------------------------------------------------------

export function computeUnwindCost(
  instrument: string,
  remainingTenorYears: number,
  currentMtm: number,
  spread: number,
  notionalCr = 0
): UnwindCostResult {
  const inst = normInst(instrument);
  const safeTenor = Math.max(0, remainingTenorYears);
  // Accept spread either as bps (> 0.1) or decimal (<= 0.1)
  const spreadDecimal = spread > 0.1 ? spread / 10000 : Math.max(0, spread);
  const spreadCostCr =
    notionalCr > 0
      ? notionalCr * spreadDecimal * (inst.includes('SWAP') ? Math.max(1, safeTenor) : 1)
      : Math.abs(currentMtm) * spreadDecimal;

  if (inst === 'CALL' || inst === 'PUT' || inst === 'COLLAR' || inst.includes('OPTION')) {
    // Unwinding an option pays remaining market value minus bid haircut
    const netRealisationCr = Number((currentMtm - spreadCostCr).toFixed(4));
    const unwindCostCr = Number(spreadCostCr.toFixed(4));
    return {
      unwindCostCr,
      netRealisationCr,
      note: `Option close-out: MTM ${currentMtm.toFixed(4)} Cr minus bid-ask haircut ${unwindCostCr.toFixed(4)} Cr = ${netRealisationCr.toFixed(4)} Cr.`,
    };
  }

  // Swap / forward close-out: MTM settlement + exit spread
  const exitPenalty = Number(spreadCostCr.toFixed(4));
  const netRealisationCr = Number((currentMtm - exitPenalty).toFixed(4));
  const unwindCostCr = Number((Math.max(0, -currentMtm) + exitPenalty).toFixed(4));

  return {
    unwindCostCr,
    netRealisationCr,
    note: `Swap/Forward unwind (${safeTenor.toFixed(2)}y rem): MTM ${currentMtm.toFixed(4)} Cr, exit spread ${exitPenalty.toFixed(4)} Cr → net ${netRealisationCr.toFixed(4)} Cr.`,
  };
}

// ---------------------------------------------------------------------------
// 5. Timing & Event-Window Risk
// ---------------------------------------------------------------------------

export function computeTimingRisk(
  instrument: string,
  executionWindow: ExecutionWindow,
  notionalCr = 0
): TimingRiskResult {
  const inst = normInst(instrument);
  const isRatesOrFx = inst.includes('FORWARD') || inst.includes('SWAP') || inst === 'FRA' || inst === 'CALL' || inst === 'PUT';

  let timingRiskBps: number;
  let note: string;

  switch (executionWindow) {
    case 'RBI_POLICY':
      timingRiskBps = isRatesOrFx ? 22 : 15;
      note = 'Scheduled RBI MPC policy announcement — elevated intraday gap risk.';
      break;
    case 'US_FED':
      timingRiskBps = isRatesOrFx ? 28 : 18;
      note = 'FOMC / US Fed rate decision window — high USD/INR & global yield volatility.';
      break;
    case 'CPI_PRINT':
      timingRiskBps = isRatesOrFx ? 16 : 10;
      note = 'CPI inflation release window — moderate short-term widening in spreads.';
      break;
    case 'END_OF_WEEK':
      timingRiskBps = isRatesOrFx ? 9 : 6;
      note = 'Friday / end-of-week thin liquidity — wider dealer inventory skew.';
      break;
    case 'NORMAL':
    default:
      timingRiskBps = 0;
      note = 'Standard mid-week trading session — negligible event timing cost.';
      break;
  }

  const timingCostCr = Number((Math.max(0, notionalCr) * (timingRiskBps / 10000)).toFixed(4));
  return { timingCostCr, timingRiskBps, note };
}

// ---------------------------------------------------------------------------
// 6. Total Combined Execution Cost
// ---------------------------------------------------------------------------

export function computeTotalExecutionCost(
  instrument: string,
  notionalCr: number,
  marketContext: MarketContext
): TotalExecutionCostResult {
  const direction = marketContext.direction ?? 'RECEIVABLE';
  const bidAsk = computeBidAskCost(instrument, notionalCr, marketContext);
  const marketImpact = computeMarketImpact(
    instrument,
    notionalCr,
    marketContext.marketADV,
    marketContext.liquidityTier,
    marketContext.baseRate,
    direction
  );
  const counterparty = computeCounterpartyRisk(instrument, marketContext.counterpartyTier, notionalCr);
  const timing = computeTimingRisk(instrument, marketContext.executionWindow, notionalCr);

  const totalCostBps = Number(
    (
      bidAsk.spreadBps +
      marketImpact.impactBps +
      counterparty.creditChargeBps +
      timing.timingRiskBps
    ).toFixed(2)
  );
  const totalCostCr = Number(
    (
      bidAsk.spreadCostCr +
      marketImpact.impactCostCr +
      counterparty.creditCostCr +
      timing.timingCostCr
    ).toFixed(4)
  );
  const effectiveRateAfterAllCosts = applyBpsToRate(
    marketContext.baseRate,
    totalCostBps,
    direction,
    instrument
  );

  const workingNotes = [
    `1. Reference textbook rate (${instrument}, ${direction}): ${marketContext.baseRate.toFixed(4)}`,
    `2. Bid-Ask Spread: ${bidAsk.note}`,
    `3. Market Impact: ${marketImpact.note}`,
    `4. Counterparty Credit: ${counterparty.creditChargeBps.toFixed(1)} bps (₹${counterparty.creditCostCr.toFixed(4)} Cr) — ${counterparty.csaNote}`,
    `5. Timing Risk: ${timing.timingRiskBps.toFixed(1)} bps (₹${timing.timingCostCr.toFixed(4)} Cr) — ${timing.note}`,
    `6. Total Execution Drag = ${totalCostBps.toFixed(1)} bps (₹${totalCostCr.toFixed(4)} Cr) → Effective Rate = ${effectiveRateAfterAllCosts.toFixed(4)}`,
  ];

  return {
    totalCostCr,
    totalCostBps,
    effectiveRateAfterAllCosts,
    breakdown: { bidAsk, marketImpact, counterparty, timing },
    workingNotes,
  };
}

// ---------------------------------------------------------------------------
// 7. Integration with Mandate Outcome
// ---------------------------------------------------------------------------

export interface ExecutionCostOutcomeAdjustment {
  applied: boolean;
  executionCost: TotalExecutionCostResult | null;
  executionCostAcknowledged: boolean;
  processQualityPenalty: number;
  adjustedProcessQualityScore: number;
  note: string;
}

const EXECUTION_KEYWORDS = [
  'bid-ask',
  'bid ask',
  'spread',
  'slippage',
  'market impact',
  'execution cost',
  'transaction cost',
  'csa',
  'cva',
  'timing risk',
  'brokerage',
];

export function applyExecutionCostToMandateOutcome(
  mandate: Mandate,
  instrument: string,
  notionalCr: number,
  marketContext: MarketContext,
  playerWorkingNotes: string
): ExecutionCostOutcomeAdjustment {
  if (!EXECUTION_COST_MANDATE_TYPES.has(mandate.type)) {
    return {
      applied: false,
      executionCost: null,
      executionCostAcknowledged: true,
      processQualityPenalty: 0,
      adjustedProcessQualityScore: mandate.processQualityScore,
      note: 'Execution microstructure costs do not apply to this advisory mandate type.',
    };
  }

  const executionCost = computeTotalExecutionCost(instrument, notionalCr, marketContext);
  const lower = (playerWorkingNotes ?? '').toLowerCase();
  const acknowledged = EXECUTION_KEYWORDS.some((kw) => lower.includes(kw));

  // Deduct 5–15 points when execution costs are ignored in working notes
  let penalty = 0;
  if (!acknowledged) {
    if (executionCost.totalCostBps >= 50) penalty = 15;
    else if (executionCost.totalCostBps >= 25) penalty = 10;
    else penalty = 5;
  }

  const adjustedProcessQualityScore = Math.max(0, Math.min(100, mandate.processQualityScore - penalty));
  const note = acknowledged
    ? `Execution costs accounted for (${executionCost.totalCostBps.toFixed(1)} bps → effective ${executionCost.effectiveRateAfterAllCosts.toFixed(4)}).`
    : `Working notes omitted execution costs (${executionCost.totalCostBps.toFixed(1)} bps drag). Process quality reduced by ${penalty} pts.`;

  return {
    applied: true,
    executionCost,
    executionCostAcknowledged: acknowledged,
    processQualityPenalty: penalty,
    adjustedProcessQualityScore,
    note,
  };
}

// ---------------------------------------------------------------------------
// Built-in Self-Test (5 Notional-ADV Combinations + Rule Checks)
// ---------------------------------------------------------------------------

export interface MicrostructureSelfTestReport {
  passed: boolean;
  combinationsTested: number;
  failures: string[];
}

export function selfTestMarketMicrostructure(): MicrostructureSelfTestReport {
  const failures: string[] = [];
  const check = (cond: boolean, label: string) => {
    if (!cond) failures.push(label);
  };

  // 5 Notional-ADV combinations: 2%, 8%, 13%, 20%, 40% of ADV
  const combos: Array<{ notional: number; adv: number; expectZero: boolean; minBps: number; maxBps: number }> = [
    { notional: 20, adv: 1000, expectZero: true, minBps: 0, maxBps: 0 },
    { notional: 80, adv: 1000, expectZero: false, minBps: 5, maxBps: 20 },
    { notional: 130, adv: 1000, expectZero: false, minBps: 5, maxBps: 20 },
    { notional: 200, adv: 1000, expectZero: false, minBps: 20, maxBps: 100 },
    { notional: 400, adv: 1000, expectZero: false, minBps: 20, maxBps: 100 },
  ];

  combos.forEach((c, idx) => {
    const res = computeMarketImpact('FORWARD', c.notional, c.adv, 'MEDIUM', 84.5, 'RECEIVABLE');
    if (c.expectZero) {
      check(res.impactBps === 0 && res.impactCostCr === 0, `Combo ${idx + 1}: <5% ADV should have 0 impact`);
    } else {
      check(
        res.impactBps >= c.minBps && res.impactBps <= c.maxBps,
        `Combo ${idx + 1}: ${res.impactBps} bps outside [${c.minBps}, ${c.maxBps}]`
      );
    }
  });

  // Verify FX receivable textbook 84.50 -> realistic ~84.15-84.35
  const totalFx = computeTotalExecutionCost('FORWARD', 100, {
    baseRate: 84.5,
    direction: 'RECEIVABLE',
    tenorYears: 0.5,
    marketADV: 1500,
    liquidityTier: 'MEDIUM',
    counterpartyTier: 'T2',
    executionWindow: 'END_OF_WEEK',
  });
  check(
    totalFx.effectiveRateAfterAllCosts < 84.5 && totalFx.effectiveRateAfterAllCosts >= 84.0,
    `FX effective rate realistic (${totalFx.effectiveRateAfterAllCosts})`
  );

  // Bid-ask ranges
  const baFwd = computeBidAskCost('FORWARD', 100, { baseRate: 84.5, marketADV: 1000, liquidityTier: 'MEDIUM', counterpartyTier: 'T1', executionWindow: 'NORMAL' });
  const baOpt = computeBidAskCost('CALL', 100, { baseRate: 84.5, marketADV: 1000, liquidityTier: 'MEDIUM', counterpartyTier: 'T1', executionWindow: 'NORMAL' });
  const baFra = computeBidAskCost('FRA', 100, { baseRate: 0.06, marketADV: 1000, liquidityTier: 'MEDIUM', counterpartyTier: 'T1', executionWindow: 'NORMAL' });
  check(baFwd.spreadBps >= 5 && baFwd.spreadBps <= 15, 'FX forward spread 5-15 bps');
  check(baOpt.spreadBps >= 30 && baOpt.spreadBps <= 80, 'FX option spread 30-80 bps');
  check(baFra.spreadBps >= 1 && baFra.spreadBps <= 3, 'FRA spread 1-3 bps');

  // Counterparty risk CSA note
  const cpSub = computeCounterpartyRisk('SWAP_IRS', 'SUB_IG', 100);
  check(cpSub.creditChargeBps >= 15 && cpSub.creditChargeBps <= 40 && cpSub.csaNote.includes('CSA'), 'SUB_IG requires CSA');

  // Unwind cost
  const unw = computeUnwindCost('CALL', 0.5, 2.5, 0.01, 100);
  check(unw.netRealisationCr < 2.5, 'Option unwind deducts spread');

  // Timing risk
  const tr = computeTimingRisk('FORWARD', 'US_FED', 100);
  check(tr.timingRiskBps >= 5 && tr.timingRiskBps <= 30, 'US Fed window timing 5-30 bps');

  return { passed: failures.length === 0, combinationsTested: combos.length, failures };
}
