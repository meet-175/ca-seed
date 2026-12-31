/**
 * CA Final Advanced Financial Management (AFM) — Pure Audited Math Engine.
 *
 * Design rules:
 * - Zero side effects, zero external runtime dependencies, zero CA Inter imports.
 * - Every calculation accepts a structured input object and returns:
 *     { ok: boolean, result?: T, error?: string, workingNotes: string[] }
 * - Rate convention:
 *     - Fields ending in `Pct` are percentages (e.g. `12` = 12%).
 *     - Fields without `Pct` (e.g. `rDomestic`, `rForeign`, `vol`, `r`,
 *       `fixedRate`, `discountRate`, `dividendYield`) are decimals
 *       (e.g. `0.07` = 7%, `0.25` = 25%).
 */

import { CYCLE_MONTHS, CYCLES_PER_YEAR } from '../../../types/fmFinal/core';

// ---------------------------------------------------------------------------
// Shared Result Envelope & Math Helpers
// ---------------------------------------------------------------------------

export interface AfmCalcResult<T> {
  ok: boolean;
  result?: T;
  error?: string;
  workingNotes: string[];
}

function fail<T>(error: string, workingNotes: string[] = []): AfmCalcResult<T> {
  return { ok: false, error, workingNotes: workingNotes.length > 0 ? workingNotes : [`Error: ${error}`] };
}

function succeed<T>(result: T, workingNotes: string[]): AfmCalcResult<T> {
  return { ok: true, result, workingNotes };
}

function isFiniteNum(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

function fmt(n: number, decimals = 4): string {
  return Number.isFinite(n) ? n.toFixed(decimals) : 'NaN';
}

function fmtPct(decimalRate: number, decimals = 2): string {
  return `${(decimalRate * 100).toFixed(decimals)}%`;
}

/** Standard normal probability density function φ(x). */
function normPdf(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

/**
 * Standard normal cumulative distribution function Φ(x).
 * Uses Abramowitz & Stegun 7.1.26 erf approximation (max error < 1.5e-7).
 */
function normCdf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * absX);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-absX * absX);
  return 0.5 * (1 + sign * erf);
}

function confidenceToZ(confidence: 0.95 | 0.99): number {
  return confidence === 0.99 ? 2.3263478740408408 : 1.6448536269514722;
}

// ---------------------------------------------------------------------------
// 1. Black-Scholes (Garman-Kohlhagen Extension for FX / Continuous Dividend)
// ---------------------------------------------------------------------------

export interface BlackScholesInput {
  spot: number;
  strike: number;
  tenorYears: number;
  rDomestic: number;
  rForeign?: number;
  vol: number;
}

export interface BlackScholesOutput {
  callPrice: number;
  putPrice: number;
  d1: number;
  d2: number;
  nd1: number;
  nd2: number;
  pvStrike: number;
  spotPv: number;
}

export function computeBlackScholes(input: BlackScholesInput): AfmCalcResult<BlackScholesOutput> {
  const { spot, strike, tenorYears, rDomestic, vol } = input;
  const rForeign = input.rForeign ?? 0;

  if (!isFiniteNum(spot) || spot <= 0) return fail('spot must be > 0');
  if (!isFiniteNum(strike) || strike <= 0) return fail('strike must be > 0');
  if (!isFiniteNum(tenorYears) || tenorYears <= 0) return fail('tenorYears must be > 0');
  if (!isFiniteNum(vol) || vol <= 0) return fail('vol must be > 0');
  if (!isFiniteNum(rDomestic) || !isFiniteNum(rForeign)) {
    return fail('rDomestic and rForeign must be finite numbers');
  }

  const sqrtT = Math.sqrt(tenorYears);
  const d1 = (Math.log(spot / strike) + (rDomestic - rForeign + 0.5 * vol * vol) * tenorYears) / (vol * sqrtT);
  const d2 = d1 - vol * sqrtT;
  const nd1 = normCdf(d1);
  const nd2 = normCdf(d2);
  const nNegD1 = normCdf(-d1);
  const nNegD2 = normCdf(-d2);
  const spotPv = spot * Math.exp(-rForeign * tenorYears);
  const pvStrike = strike * Math.exp(-rDomestic * tenorYears);
  const callPrice = spotPv * nd1 - pvStrike * nd2;
  const putPrice = pvStrike * nNegD2 - spotPv * nNegD1;

  const workingNotes = [
    `1. Inputs: S=${fmt(spot)}, K=${fmt(strike)}, T=${fmt(tenorYears)}y (${fmt(tenorYears * CYCLES_PER_YEAR, 2)} cycles / ${fmt(tenorYears * CYCLES_PER_YEAR * CYCLE_MONTHS, 1)}m), rD=${fmtPct(rDomestic)}, rF=${fmtPct(rForeign)}, σ=${fmtPct(vol)}`,
    `2. d1 = [ln(${fmt(spot)}/${fmt(strike)}) + (${fmt(rDomestic)} - ${fmt(rForeign)} + 0.5×${fmt(vol)}²)×${fmt(tenorYears)}] / (${fmt(vol)}×√${fmt(tenorYears)}) = ${fmt(d1, 6)}`,
    `3. d2 = d1 - σ√T = ${fmt(d1, 6)} - ${fmt(vol * sqrtT, 6)} = ${fmt(d2, 6)}`,
    `4. N(d1) = ${fmt(nd1, 6)}, N(d2) = ${fmt(nd2, 6)}, N(-d1) = ${fmt(nNegD1, 6)}, N(-d2) = ${fmt(nNegD2, 6)}`,
    `5. S·e^(-rF·T) = ${fmt(spotPv)}, K·e^(-rD·T) = ${fmt(pvStrike)}`,
    `6. Call = S·e^(-rF·T)·N(d1) - K·e^(-rD·T)·N(d2) = ${fmt(callPrice)}`,
    `7. Put  = K·e^(-rD·T)·N(-d2) - S·e^(-rF·T)·N(-d1) = ${fmt(putPrice)}`,
  ];

  return succeed({ callPrice, putPrice, d1, d2, nd1, nd2, pvStrike, spotPv }, workingNotes);
}

// ---------------------------------------------------------------------------
// 2. Binomial Option Pricing (1-step & n-step CRR)
// ---------------------------------------------------------------------------

export interface BinomialOptionInput {
  spot: number;
  strike: number;
  tenorYears: number;
  r: number;
  vol: number;
  steps?: number;
  dividendYield?: number;
}

export interface BinomialTreeNode {
  step: number;
  state: number;
  stockPrice: number;
  callValue: number;
  putValue: number;
}

export interface BinomialTree {
  steps: number;
  dt: number;
  upFactor: number;
  downFactor: number;
  riskNeutralProb: number;
  nodes: BinomialTreeNode[][];
}

export interface BinomialOptionOutput {
  callPrice: number;
  putPrice: number;
  tree: BinomialTree;
}

export function computeBinomialOption(input: BinomialOptionInput): AfmCalcResult<BinomialOptionOutput> {
  const { spot, strike, tenorYears, r, vol } = input;
  const steps = input.steps ?? 2;
  const q = input.dividendYield ?? 0;

  if (!isFiniteNum(spot) || spot <= 0) return fail('spot must be > 0');
  if (!isFiniteNum(strike) || strike <= 0) return fail('strike must be > 0');
  if (!isFiniteNum(tenorYears) || tenorYears <= 0) return fail('tenorYears must be > 0');
  if (!isFiniteNum(vol) || vol <= 0) return fail('vol must be > 0');
  if (!Number.isInteger(steps) || steps < 1 || steps > 100) {
    return fail('steps must be an integer between 1 and 100');
  }
  if (!isFiniteNum(r) || !isFiniteNum(q)) return fail('r and dividendYield must be finite numbers');

  const dt = tenorYears / steps;
  const u = Math.exp(vol * Math.sqrt(dt));
  const d = 1 / u;
  const growth = Math.exp((r - q) * dt);
  const p = (growth - d) / (u - d);

  if (!(p > 0 && p < 1)) {
    return fail(`Arbitrage violated: risk-neutral probability p=${fmt(p)} is outside (0, 1). Increase steps or vol.`);
  }

  const discount = Math.exp(-r * dt);
  const nodes: BinomialTreeNode[][] = [];

  for (let i = 0; i <= steps; i++) {
    const level: BinomialTreeNode[] = [];
    for (let j = 0; j <= i; j++) {
      const stockPrice = spot * Math.pow(u, j) * Math.pow(d, i - j);
      level.push({ step: i, state: j, stockPrice, callValue: 0, putValue: 0 });
    }
    nodes.push(level);
  }

  // Terminal payoffs
  for (let j = 0; j <= steps; j++) {
    const sT = nodes[steps][j].stockPrice;
    nodes[steps][j].callValue = Math.max(0, sT - strike);
    nodes[steps][j].putValue = Math.max(0, strike - sT);
  }

  // Backward induction
  for (let i = steps - 1; i >= 0; i--) {
    for (let j = 0; j <= i; j++) {
      const up = nodes[i + 1][j + 1];
      const down = nodes[i + 1][j];
      nodes[i][j].callValue = discount * (p * up.callValue + (1 - p) * down.callValue);
      nodes[i][j].putValue = discount * (p * up.putValue + (1 - p) * down.putValue);
    }
  }

  const callPrice = nodes[0][0].callValue;
  const putPrice = nodes[0][0].putValue;

  const workingNotes = [
    `1. CRR Binomial (${steps}-step): dt = T/n = ${fmt(dt, 6)}y, σ=${fmtPct(vol)}, r=${fmtPct(r)}, q=${fmtPct(q)}`,
    `2. u = e^(σ√dt) = ${fmt(u, 6)}, d = 1/u = ${fmt(d, 6)}`,
    `3. Risk-neutral prob p = (e^((r-q)dt) - d) / (u - d) = (${fmt(growth, 6)} - ${fmt(d, 6)}) / (${fmt(u - d, 6)}) = ${fmt(p, 6)}`,
    `4. Terminal stock prices: min=${fmt(nodes[steps][0].stockPrice)}, max=${fmt(nodes[steps][steps].stockPrice)}`,
    `5. Backward induction at discount e^(-r·dt)=${fmt(discount, 6)} yields Call=${fmt(callPrice)}, Put=${fmt(putPrice)}`,
  ];

  return succeed(
    {
      callPrice,
      putPrice,
      tree: { steps, dt, upFactor: u, downFactor: d, riskNeutralProb: p, nodes },
    },
    workingNotes
  );
}

// ---------------------------------------------------------------------------
// 3. Option Greeks (Black-Scholes)
// ---------------------------------------------------------------------------

export interface SingleSideGreeks {
  delta: number;
  gamma: number;
  vega: number;
  theta: number;
  rho: number;
}

export interface OptionGreeksOutput {
  call: SingleSideGreeks;
  put: SingleSideGreeks;
}

export function computeOptionGreeks(input: BlackScholesInput): AfmCalcResult<OptionGreeksOutput> {
  const bs = computeBlackScholes(input);
  if (!bs.ok || !bs.result) {
    return fail(bs.error ?? 'Failed Black-Scholes prerequisite', bs.workingNotes);
  }

  const { spot, strike, tenorYears, rDomestic, vol } = input;
  const rForeign = input.rForeign ?? 0;
  const { d1, d2, nd1, nd2 } = bs.result;
  const sqrtT = Math.sqrt(tenorYears);
  const pdfD1 = normPdf(d1);
  const expF = Math.exp(-rForeign * tenorYears);
  const expD = Math.exp(-rDomestic * tenorYears);

  const callDelta = expF * nd1;
  const putDelta = expF * (nd1 - 1);
  const gamma = (expF * pdfD1) / (spot * vol * sqrtT);
  // Vega per 1% volatility change; Rho per 1% interest rate change; Theta per calendar day
  const vega = (spot * expF * pdfD1 * sqrtT) / 100;
  const thetaCommon = -(spot * expF * pdfD1 * vol) / (2 * sqrtT);
  const callTheta = (thetaCommon - rDomestic * strike * expD * nd2 + rForeign * spot * expF * nd1) / 365;
  const putTheta = (thetaCommon + rDomestic * strike * expD * normCdf(-d2) - rForeign * spot * expF * normCdf(-d1)) / 365;
  const callRho = (strike * tenorYears * expD * nd2) / 100;
  const putRho = (-strike * tenorYears * expD * normCdf(-d2)) / 100;

  const workingNotes = [
    ...bs.workingNotes,
    `8. n(d1) = ${fmt(pdfD1, 6)}`,
    `9. Delta: Call = ${fmt(callDelta)}, Put = ${fmt(putDelta)} (Put-Call Δ diff = e^(-rF·T) = ${fmt(expF)})`,
    `10. Gamma (Call & Put) = e^(-rF·T)·n(d1)/(S·σ·√T) = ${fmt(gamma, 6)}`,
    `11. Vega (per +1% vol) = ${fmt(vega)}`,
    `12. Theta (per day): Call = ${fmt(callTheta)}, Put = ${fmt(putTheta)}`,
    `13. Rho (per +1% rD): Call = ${fmt(callRho)}, Put = ${fmt(putRho)}`,
  ];

  return succeed(
    {
      call: { delta: callDelta, gamma, vega, theta: callTheta, rho: callRho },
      put: { delta: putDelta, gamma, vega, theta: putTheta, rho: putRho },
    },
    workingNotes
  );
}

// ---------------------------------------------------------------------------
// 4. Interest Rate Swap Valuation
// ---------------------------------------------------------------------------

export interface SwapValuationInput {
  notional: number;
  fixedRate: number;
  floatingRateCurve: number[];
  payFixed: boolean;
  tenorYears: number;
  paymentFreq: number;
  discountCurve: number[];
}

export interface SwapValuationOutput {
  fixedLegPv: number;
  floatingLegPv: number;
  swapValue: number;
  parRate: number;
}

export function computeSwapValuation(input: SwapValuationInput): AfmCalcResult<SwapValuationOutput> {
  const { notional, fixedRate, floatingRateCurve, payFixed, tenorYears, paymentFreq, discountCurve } = input;

  if (!isFiniteNum(notional) || notional <= 0) return fail('notional must be > 0');
  if (!isFiniteNum(fixedRate)) return fail('fixedRate must be finite');
  if (!isFiniteNum(tenorYears) || tenorYears <= 0) return fail('tenorYears must be > 0');
  if (!Number.isInteger(paymentFreq) || paymentFreq <= 0) return fail('paymentFreq must be a positive integer');

  const n = Math.round(tenorYears * paymentFreq);
  if (n <= 0) return fail('tenorYears * paymentFreq must yield at least 1 payment period');
  if (floatingRateCurve.length < n || discountCurve.length < n) {
    return fail(`floatingRateCurve and discountCurve must each have at least ${n} entries`);
  }

  const dt = 1 / paymentFreq;
  let fixedCouponsPv = 0;
  let floatingCouponsPv = 0;
  let sumDf = 0;

  for (let i = 0; i < n; i++) {
    const df = discountCurve[i];
    const flt = floatingRateCurve[i];
    if (!isFiniteNum(df) || df <= 0 || df > 1.5) return fail(`Invalid discount factor at period ${i + 1}`);
    if (!isFiniteNum(flt)) return fail(`Invalid floating rate at period ${i + 1}`);
    fixedCouponsPv += notional * fixedRate * dt * df;
    floatingCouponsPv += notional * flt * dt * df;
    sumDf += df;
  }

  const finalDf = discountCurve[n - 1];
  const fixedLegPv = fixedCouponsPv + notional * finalDf;
  const floatingLegPv = floatingCouponsPv + notional * finalDf;
  const parRate = (1 - finalDf) / (dt * sumDf);
  const swapValue = payFixed ? floatingLegPv - fixedLegPv : fixedLegPv - floatingLegPv;

  const workingNotes = [
    `1. IRS: Notional=${fmt(notional, 2)}, Fixed=${fmtPct(fixedRate)}, Tenor=${fmt(tenorYears, 2)}y, Freq=${paymentFreq}/yr (${n} periods, dt=${fmt(dt)})`,
    `2. Position: ${payFixed ? 'Pay Fixed / Receive Floating' : 'Receive Fixed / Pay Floating'}`,
    `3. Fixed Leg PV = ${fmt(fixedCouponsPv, 4)} (coupons) + ${fmt(notional * finalDf, 4)} (principal) = ${fmt(fixedLegPv, 4)}`,
    `4. Floating Leg PV = ${fmt(floatingCouponsPv, 4)} (coupons) + ${fmt(notional * finalDf, 4)} (principal) = ${fmt(floatingLegPv, 4)}`,
    `5. Par Swap Rate = (1 - DF_n) / (dt · ΣDF_i) = (1 - ${fmt(finalDf, 5)}) / (${fmt(dt)} × ${fmt(sumDf, 5)}) = ${fmtPct(parRate)}`,
    `6. Swap Value = ${fmt(swapValue, 4)}`,
  ];

  return succeed({ fixedLegPv, floatingLegPv, swapValue, parRate }, workingNotes);
}

// ---------------------------------------------------------------------------
// 5. FRA (Forward Rate Agreement) Valuation
// ---------------------------------------------------------------------------

export interface FraValuationInput {
  notional: number;
  contractRate: number;
  marketRateAtExpiry: number;
  daysToExpiry: number;
  daysInPeriod: number;
  discountRate: number;
  dayCountBasis?: 360 | 365;
}

export interface FraValuationOutput {
  fraValue: number;
  settlementAmount: number;
}

export function computeFraValuation(input: FraValuationInput): AfmCalcResult<FraValuationOutput> {
  const { notional, contractRate, marketRateAtExpiry, daysToExpiry, daysInPeriod, discountRate } = input;
  const basis = input.dayCountBasis ?? 360;

  if (!isFiniteNum(notional) || notional <= 0) return fail('notional must be > 0');
  if (!isFiniteNum(contractRate) || !isFiniteNum(marketRateAtExpiry) || !isFiniteNum(discountRate)) {
    return fail('Rates must be finite numbers');
  }
  if (!isFiniteNum(daysToExpiry) || daysToExpiry < 0) return fail('daysToExpiry must be >= 0');
  if (!isFiniteNum(daysInPeriod) || daysInPeriod <= 0) return fail('daysInPeriod must be > 0');

  const accrual = daysInPeriod / basis;
  const numerator = notional * (marketRateAtExpiry - contractRate) * accrual;
  const denomExpiry = 1 + marketRateAtExpiry * accrual;
  if (denomExpiry <= 0) return fail('Invalid marketRateAtExpiry causing non-positive discount denominator');

  const settlementAmount = numerator / denomExpiry;
  const denomToday = 1 + discountRate * (daysToExpiry / basis);
  if (denomToday <= 0) return fail('Invalid discountRate causing non-positive PV denominator');
  const fraValue = settlementAmount / denomToday;

  const workingNotes = [
    `1. FRA Inputs: N=${fmt(notional, 2)}, K=${fmtPct(contractRate)}, R_mkt=${fmtPct(marketRateAtExpiry)}, daysToExpiry=${daysToExpiry}, daysInPeriod=${daysInPeriod}, basis=${basis}`,
    `2. Accrual factor α = ${daysInPeriod}/${basis} = ${fmt(accrual, 6)}`,
    `3. Settlement at Expiry (payer perspective) = N·(R - K)·α / (1 + R·α) = ${fmt(numerator, 4)} / ${fmt(denomExpiry, 6)} = ${fmt(settlementAmount, 4)}`,
    `4. PV Today = Settlement / (1 + r_disc × ${daysToExpiry}/${basis}) = ${fmt(fraValue, 4)}`,
  ];

  return succeed({ fraValue, settlementAmount }, workingNotes);
}

// ---------------------------------------------------------------------------
// 6. European Swaption (Black-76 Model)
// ---------------------------------------------------------------------------

export interface SwaptionBlackInput {
  swapRate: number;
  strike: number;
  vol: number;
  tenorYears: number;
  discountRate: number;
  notional?: number;
  annuityFactor?: number;
}

export interface SwaptionBlackOutput {
  payerSwaptionPrice: number;
  receiverSwaptionPrice: number;
}

export function computeSwaptionBlack(input: SwaptionBlackInput): AfmCalcResult<SwaptionBlackOutput> {
  const { swapRate, strike, vol, tenorYears, discountRate } = input;
  const notional = input.notional ?? 1;
  const annuity = input.annuityFactor ?? Math.exp(-discountRate * tenorYears);

  if (!isFiniteNum(swapRate) || swapRate <= 0) return fail('swapRate must be > 0');
  if (!isFiniteNum(strike) || strike <= 0) return fail('strike must be > 0');
  if (!isFiniteNum(vol) || vol <= 0) return fail('vol must be > 0');
  if (!isFiniteNum(tenorYears) || tenorYears <= 0) return fail('tenorYears must be > 0');
  if (!isFiniteNum(discountRate) || !isFiniteNum(annuity) || annuity <= 0) {
    return fail('Invalid discountRate or annuityFactor');
  }

  const sqrtT = Math.sqrt(tenorYears);
  const d1 = (Math.log(swapRate / strike) + 0.5 * vol * vol * tenorYears) / (vol * sqrtT);
  const d2 = d1 - vol * sqrtT;
  const payerSwaptionPrice = notional * annuity * (swapRate * normCdf(d1) - strike * normCdf(d2));
  const receiverSwaptionPrice = notional * annuity * (strike * normCdf(-d2) - swapRate * normCdf(-d1));

  const workingNotes = [
    `1. Black-76 Swaption: F=${fmtPct(swapRate)}, K=${fmtPct(strike)}, σ=${fmtPct(vol)}, T=${fmt(tenorYears)}y, r=${fmtPct(discountRate)}, A=${fmt(annuity, 6)}, N=${fmt(notional, 2)}`,
    `2. d1 = [ln(F/K) + 0.5·σ²·T] / (σ√T) = ${fmt(d1, 6)}, d2 = ${fmt(d2, 6)}`,
    `3. Payer Swaption    = N·A·[F·N(d1) - K·N(d2)] = ${fmt(payerSwaptionPrice, 6)}`,
    `4. Receiver Swaption = N·A·[K·N(-d2) - F·N(-d1)] = ${fmt(receiverSwaptionPrice, 6)}`,
  ];

  return succeed({ payerSwaptionPrice, receiverSwaptionPrice }, workingNotes);
}

// ---------------------------------------------------------------------------
// 7. Value at Risk (Historical & Parametric) + Expected Shortfall
// ---------------------------------------------------------------------------

export interface HistoricalVaRInput {
  mode: 'historical';
  returns: number[];
  confidence: 0.95 | 0.99;
  portfolioValue?: number;
}

export interface ParametricVaRInput {
  mode: 'parametric';
  mean: number;
  stdDev: number;
  confidence: 0.95 | 0.99;
  holdingPeriodDays?: number;
  portfolioValue?: number;
}

export type VaRInput = HistoricalVaRInput | ParametricVaRInput;

export interface VaROutput {
  varPct: number;
  varAmount: number;
  expectedShortfall: number;
}

export function computeVaR(input: VaRInput): AfmCalcResult<VaROutput> {
  const portfolioValue = input.portfolioValue ?? 100;
  if (!isFiniteNum(portfolioValue) || portfolioValue <= 0) return fail('portfolioValue must be > 0');
  if (input.confidence !== 0.95 && input.confidence !== 0.99) {
    return fail('confidence must be 0.95 or 0.99');
  }

  if (input.mode === 'historical') {
    if (!Array.isArray(input.returns) || input.returns.length < 5) {
      return fail('Historical VaR requires at least 5 return observations');
    }
    if (!input.returns.every(isFiniteNum)) return fail('All returns must be finite numbers');

    const sorted = [...input.returns].sort((a, b) => a - b);
    const tailProb = 1 - input.confidence;
    const rawIdx = Math.floor(tailProb * sorted.length);
    const idx = Math.max(0, Math.min(sorted.length - 1, rawIdx));
    const cutoffReturn = sorted[idx];
    const varPct = Math.max(0, -cutoffReturn);
    const tailReturns = sorted.slice(0, Math.max(1, idx + 1));
    const tailMean = tailReturns.reduce((acc, v) => acc + v, 0) / tailReturns.length;
    const expectedShortfall = Math.max(varPct, -tailMean);
    const varAmount = portfolioValue * varPct;

    return succeed(
      { varPct, varAmount, expectedShortfall },
      [
        `1. Historical VaR (${(input.confidence * 100).toFixed(0)}%): n=${sorted.length} sorted returns`,
        `2. Tail index = floor((1 - ${input.confidence}) × ${sorted.length}) = ${idx} → cutoff return = ${fmtPct(cutoffReturn)}`,
        `3. VaR (%) = ${fmtPct(varPct)}, VaR Amount (on ${fmt(portfolioValue, 2)}) = ${fmt(varAmount, 4)}`,
        `4. Expected Shortfall (CVaR) = avg worst ${tailReturns.length} obs = ${fmtPct(expectedShortfall)}`,
      ]
    );
  }

  const { mean, stdDev, confidence } = input;
  const holdingDays = input.holdingPeriodDays ?? 1;
  if (!isFiniteNum(mean) || !isFiniteNum(stdDev) || stdDev < 0) {
    return fail('mean must be finite and stdDev must be >= 0');
  }
  if (!isFiniteNum(holdingDays) || holdingDays <= 0) return fail('holdingPeriodDays must be > 0');

  const z = confidenceToZ(confidence);
  const scaledMean = mean * holdingDays;
  const scaledStd = stdDev * Math.sqrt(holdingDays);
  const varPct = Math.max(0, -(scaledMean - z * scaledStd));
  const tailRatio = normPdf(z) / (1 - confidence);
  const expectedShortfall = Math.max(0, -(scaledMean - scaledStd * tailRatio));
  const varAmount = portfolioValue * varPct;

  return succeed(
    { varPct, varAmount, expectedShortfall },
    [
      `1. Parametric VaR (${(confidence * 100).toFixed(0)}%, ${holdingDays}d): μ=${fmtPct(mean)}, σ=${fmtPct(stdDev)}, z=${fmt(z, 4)}`,
      `2. Scaled: μ_h = ${fmtPct(scaledMean)}, σ_h = σ·√${holdingDays} = ${fmtPct(scaledStd)}`,
      `3. VaR (%) = max(0, -(μ_h - z·σ_h)) = ${fmtPct(varPct)}, VaR Amount = ${fmt(varAmount, 4)}`,
      `4. Expected Shortfall = max(0, -(μ_h - σ_h·φ(z)/(1-c))) = ${fmtPct(expectedShortfall)}`,
    ]
  );
}

// ---------------------------------------------------------------------------
// 8. Forex Hedge Rates (Forward, Money Market, Futures, Options)
// ---------------------------------------------------------------------------

export interface ForexHedgeInput {
  spot: number;
  rDomestic: number;
  rForeign: number;
  tenorYears: number;
  direction?: 'RECEIVABLE' | 'PAYABLE';
  compounding?: 'DISCRETE' | 'CONTINUOUS';
  futuresPrice?: number;
  expectedBasisAtExpiry?: number;
  optionStrike?: number;
  optionPremium?: number;
  /** Optional bid/ask spot quotes (default to `spot`). */
  spotBid?: number;
  spotAsk?: number;
  /** Optional split borrowing / deposit rates (default to `rDomestic` / `rForeign`). */
  rDomesticBorrow?: number;
  rDomesticDeposit?: number;
  rForeignBorrow?: number;
  rForeignDeposit?: number;
  /** When true, `optionFloorReceivable` / `optionCapPayable` include premium financing cost (default false). */
  includePremiumFinancingCost?: boolean;
}

export interface ForexHedgeOutput {
  forwardRate: number;
  moneyMarketEffectiveRate: number;
  futuresEffectiveRate: number;
  optionFloorReceivable: number;
  optionCapPayable: number;
  optionFloorReceivableWithFinancing: number;
  optionCapPayableWithFinancing: number;
}

export function computeForexHedgeRates(input: ForexHedgeInput): AfmCalcResult<ForexHedgeOutput> {
  const { spot, rDomestic, rForeign, tenorYears } = input;
  const direction = input.direction ?? 'RECEIVABLE';
  const compounding = input.compounding ?? 'DISCRETE';

  if (!isFiniteNum(spot) || spot <= 0) return fail('spot must be > 0');
  if (!isFiniteNum(tenorYears) || tenorYears <= 0) return fail('tenorYears must be > 0');
  if (!isFiniteNum(rDomestic) || !isFiniteNum(rForeign)) return fail('Interest rates must be finite');

  const spotBid = input.spotBid ?? spot;
  const spotAsk = input.spotAsk ?? spot;
  const rdBorrow = input.rDomesticBorrow ?? rDomestic;
  const rdDeposit = input.rDomesticDeposit ?? rDomestic;
  const rfBorrow = input.rForeignBorrow ?? rForeign;
  const rfDeposit = input.rForeignDeposit ?? rForeign;

  if (!isFiniteNum(spotBid) || spotBid <= 0 || !isFiniteNum(spotAsk) || spotAsk <= 0) {
    return fail('spotBid and spotAsk must be > 0');
  }
  if (
    !isFiniteNum(rdBorrow) ||
    !isFiniteNum(rdDeposit) ||
    !isFiniteNum(rfBorrow) ||
    !isFiniteNum(rfDeposit)
  ) {
    return fail('Borrow/deposit interest rates must be finite');
  }

  const forwardRate =
    compounding === 'CONTINUOUS'
      ? spot * Math.exp((rDomestic - rForeign) * tenorYears)
      : spot * ((1 + rDomestic * tenorYears) / (1 + rForeign * tenorYears));

  // Money-market hedge per 1 unit of foreign currency exposure using direction-specific quotes
  let pvForeign: number;
  let domesticToday: number;
  let moneyMarketEffectiveRate: number;
  let mmNote: string;

  if (direction === 'RECEIVABLE') {
    pvForeign = 1 / (1 + rfBorrow * tenorYears);
    domesticToday = pvForeign * spotBid;
    moneyMarketEffectiveRate = domesticToday * (1 + rdDeposit * tenorYears);
    mmNote = `3. Money Market Hedge (RECEIVABLE — borrow FC @ ${fmtPct(rfBorrow)}, convert @ Bid ${fmt(spotBid)}, invest DC @ ${fmtPct(rdDeposit)}): PV(1 FC)=${fmt(pvForeign, 6)} → DC today=${fmt(domesticToday)} → effective=${fmt(moneyMarketEffectiveRate)}`;
  } else {
    pvForeign = 1 / (1 + rfDeposit * tenorYears);
    domesticToday = pvForeign * spotAsk;
    moneyMarketEffectiveRate = domesticToday * (1 + rdBorrow * tenorYears);
    mmNote = `3. Money Market Hedge (PAYABLE — invest FC @ ${fmtPct(rfDeposit)}, buy spot @ Ask ${fmt(spotAsk)}, borrow DC @ ${fmtPct(rdBorrow)}): PV(1 FC)=${fmt(pvForeign, 6)} → DC today=${fmt(domesticToday)} → effective=${fmt(moneyMarketEffectiveRate)}`;
  }

  const basis = input.expectedBasisAtExpiry ?? 0;
  const futuresEffectiveRate = (input.futuresPrice ?? forwardRate) + basis;

  const strike = input.optionStrike ?? spot;
  const premium = input.optionPremium ?? 0;
  if (strike <= 0 || premium < 0) return fail('optionStrike must be > 0 and optionPremium >= 0');

  const premiumWithInterest = premium * (1 + rdBorrow * tenorYears);
  const optionFloorReceivableWithFinancing = strike - premiumWithInterest;
  const optionCapPayableWithFinancing = strike + premiumWithInterest;
  const includeFinancing = input.includePremiumFinancingCost ?? false;

  const optionFloorReceivable = includeFinancing
    ? optionFloorReceivableWithFinancing
    : strike - premium;
  const optionCapPayable = includeFinancing
    ? optionCapPayableWithFinancing
    : strike + premium;

  const workingNotes = [
    `1. FX Hedge (${direction}, ${compounding}): Spot=${fmt(spot)} (Bid=${fmt(spotBid)}, Ask=${fmt(spotAsk)}), rD=${fmtPct(rDomestic)} (B:${fmtPct(rdBorrow)}/D:${fmtPct(rdDeposit)}), rF=${fmtPct(rForeign)} (B:${fmtPct(rfBorrow)}/D:${fmtPct(rfDeposit)}), T=${fmt(tenorYears)}y`,
    compounding === 'CONTINUOUS'
      ? `2. Forward (CIP continuous) = S·e^((rD-rF)·T) = ${fmt(forwardRate)}`
      : `2. Forward (IRP discrete) = S·(1+rD·T)/(1+rF·T) = ${fmt(forwardRate)}`,
    mmNote,
    `4. Futures Hedge: F_fut (${fmt(input.futuresPrice ?? forwardRate)}) + basis (${fmt(basis)}) = ${fmt(futuresEffectiveRate)}`,
    `5. Option Hedge (ex-financing): Receivable Floor = K - P = ${fmt(strike)} - ${fmt(premium)} = ${fmt(strike - premium)}; Payable Cap = K + P = ${fmt(strike)} + ${fmt(premium)} = ${fmt(strike + premium)}`,
    `6. Option Hedge (incl. premium financing @ ${fmtPct(rdBorrow)}): P·(1+rD_borrow·T) = ${fmt(premiumWithInterest)} → Floor = ${fmt(optionFloorReceivableWithFinancing)}; Cap = ${fmt(optionCapPayableWithFinancing)}${includeFinancing ? ' [applied to primary output]' : ''}`,
  ];

  return succeed(
    {
      forwardRate,
      moneyMarketEffectiveRate,
      futuresEffectiveRate,
      optionFloorReceivable,
      optionCapPayable,
      optionFloorReceivableWithFinancing,
      optionCapPayableWithFinancing,
    },
    workingNotes
  );
}

// ---------------------------------------------------------------------------
// 9. DCF Valuation (FCFF)
// ---------------------------------------------------------------------------

export interface DcfValuationInput {
  fcffProjections: number[];
  waccPct: number;
  terminalGrowthPct: number;
  netDebtCr: number;
  sharesCr: number;
  currentPrice: number;
  longRunGdpPct?: number;
}

export interface DcfValuationOutput {
  enterpriseValue: number;
  equityValue: number;
  intrinsicPerShare: number;
  marginOfSafety: number;
  terminalValuePct: number;
  terminalGrowthFlag: boolean;
}

export function computeDcfValuation(input: DcfValuationInput): AfmCalcResult<DcfValuationOutput> {
  const { fcffProjections, waccPct, terminalGrowthPct, netDebtCr, sharesCr, currentPrice } = input;
  const longRunGdpPct = input.longRunGdpPct ?? 7;

  if (!Array.isArray(fcffProjections) || fcffProjections.length === 0) {
    return fail('fcffProjections must contain at least 1 year');
  }
  if (!fcffProjections.every(isFiniteNum)) return fail('All FCFF projections must be finite');
  if (!isFiniteNum(waccPct) || !isFiniteNum(terminalGrowthPct)) return fail('WACC and terminal growth must be finite');
  if (waccPct <= terminalGrowthPct) return fail('waccPct must be strictly greater than terminalGrowthPct');
  if (!isFiniteNum(sharesCr) || sharesCr <= 0) return fail('sharesCr must be > 0');
  if (!isFiniteNum(currentPrice) || currentPrice < 0) return fail('currentPrice must be >= 0');

  const wacc = waccPct / 100;
  const g = terminalGrowthPct / 100;

  let pvExplicit = 0;
  const pvTerms: string[] = [];
  fcffProjections.forEach((cf, i) => {
    const t = i + 1;
    const pv = cf / Math.pow(1 + wacc, t);
    pvExplicit += pv;
    pvTerms.push(`Y${t}:${fmt(pv, 2)}`);
  });

  const lastFcff = fcffProjections[fcffProjections.length - 1];
  const terminalValue = (lastFcff * (1 + g)) / (wacc - g);
  const pvTerminal = terminalValue / Math.pow(1 + wacc, fcffProjections.length);
  const enterpriseValue = pvExplicit + pvTerminal;
  const equityValue = enterpriseValue - netDebtCr;
  const intrinsicPerShare = equityValue / sharesCr;
  const marginOfSafety = intrinsicPerShare > 0 ? (intrinsicPerShare - currentPrice) / intrinsicPerShare : -1;
  const terminalValuePct = enterpriseValue > 0 ? (pvTerminal / enterpriseValue) * 100 : 0;
  const terminalGrowthFlag = terminalGrowthPct > longRunGdpPct;

  const workingNotes = [
    `1. WACC=${waccPct.toFixed(2)}%, g=${terminalGrowthPct.toFixed(2)}%, Long-run GDP=${longRunGdpPct.toFixed(2)}%${terminalGrowthFlag ? ' [FLAG: g > long-run GDP!]' : ''}`,
    `2. PV of Explicit FCFF (${pvTerms.join(', ')}) = ₹${fmt(pvExplicit, 2)} Cr`,
    `3. TV = FCFF_n×(1+g)/(WACC-g) = ${fmt(lastFcff, 2)}×(1+${fmt(g, 4)})/(${fmt(wacc - g, 4)}) = ₹${fmt(terminalValue, 2)} Cr`,
    `4. PV(TV) = ₹${fmt(pvTerminal, 2)} Cr (${fmt(terminalValuePct, 1)}% of EV)`,
    `5. EV = ₹${fmt(enterpriseValue, 2)} Cr; Equity Value = EV - Net Debt (${fmt(netDebtCr, 2)}) = ₹${fmt(equityValue, 2)} Cr`,
    `6. Intrinsic/Share = ₹${fmt(intrinsicPerShare, 2)} vs CMP ₹${fmt(currentPrice, 2)} → Margin of Safety = ${fmtPct(marginOfSafety)}`,
  ];

  return succeed(
    {
      enterpriseValue,
      equityValue,
      intrinsicPerShare,
      marginOfSafety,
      terminalValuePct,
      terminalGrowthFlag,
    },
    workingNotes
  );
}

// ---------------------------------------------------------------------------
// 10. Adjusted Present Value (APV)
// ---------------------------------------------------------------------------

export interface ApvInput {
  unleveredCashFlows: number[];
  unleveredCostEquityPct: number;
  debtSchedule: number[];
  taxRatePct: number;
  distressCostPct: number;
  costOfDebtPct?: number;
}

export interface ApvOutput {
  unleveredNpv: number;
  taxShieldPv: number;
  distressCostPv: number;
  apv: number;
}

export function computeApv(input: ApvInput): AfmCalcResult<ApvOutput> {
  const { unleveredCashFlows, unleveredCostEquityPct, debtSchedule, taxRatePct, distressCostPct } = input;
  if (!Array.isArray(unleveredCashFlows) || unleveredCashFlows.length === 0) {
    return fail('unleveredCashFlows must be non-empty');
  }
  if (!isFiniteNum(unleveredCostEquityPct) || unleveredCostEquityPct <= -100) {
    return fail('Invalid unleveredCostEquityPct');
  }
  if (!isFiniteNum(taxRatePct) || taxRatePct < 0 || taxRatePct >= 100) {
    return fail('taxRatePct must be in [0, 100)');
  }
  if (!isFiniteNum(distressCostPct) || distressCostPct < 0 || distressCostPct > 100) {
    return fail('distressCostPct must be in [0, 100]');
  }

  const keU = unleveredCostEquityPct / 100;
  const tax = taxRatePct / 100;
  const kdPct = input.costOfDebtPct ?? Math.max(1, unleveredCostEquityPct * 0.7);
  const kd = kdPct / 100;

  let unleveredNpv = 0;
  unleveredCashFlows.forEach((cf, i) => {
    unleveredNpv += cf / Math.pow(1 + keU, i + 1);
  });

  let taxShieldPv = 0;
  debtSchedule.forEach((debt, i) => {
    const interest = debt * kd;
    const shield = interest * tax;
    taxShieldPv += shield / Math.pow(1 + kd, i + 1);
  });

  const baseFirmValue = Math.max(0, unleveredNpv + taxShieldPv);
  const distressCostPv = baseFirmValue * (distressCostPct / 100);
  const apv = unleveredNpv + taxShieldPv - distressCostPv;

  const workingNotes = [
    `1. Unlevered NPV @ KeU=${unleveredCostEquityPct.toFixed(2)}% = ₹${fmt(unleveredNpv, 2)} Cr`,
    `2. PV(Interest Tax Shield) @ Kd=${kdPct.toFixed(2)}%, Tax=${taxRatePct.toFixed(1)}% = ₹${fmt(taxShieldPv, 2)} Cr`,
    `3. PV(Financial Distress Cost) = ${distressCostPct.toFixed(2)}% × ₹${fmt(baseFirmValue, 2)} Cr = ₹${fmt(distressCostPv, 2)} Cr`,
    `4. APV = Base NPV + PV(Tax Shield) - PV(Distress) = ₹${fmt(apv, 2)} Cr`,
  ];

  return succeed({ unleveredNpv, taxShieldPv, distressCostPv, apv }, workingNotes);
}

// ---------------------------------------------------------------------------
// 11. Synergy Valuation
// ---------------------------------------------------------------------------

export interface SynergySource {
  type: string;
  pvCr: number;
}

export interface SynergyValuationInput {
  acquirerValueCr: number;
  targetValueCr: number;
  synergySources: SynergySource[];
  integrationCostCr: number;
  targetShareOfSynergyPct?: number;
}

export interface SynergyValuationOutput {
  grossSynergyPv: number;
  netSynergyPv: number;
  combinedValue: number;
  shareSplitEstimate: {
    acquirerSharePct: number;
    targetSharePct: number;
    acquirerImpliedValueCr: number;
    targetImpliedValueCr: number;
  };
}

export function computeSynergyValuation(input: SynergyValuationInput): AfmCalcResult<SynergyValuationOutput> {
  const { acquirerValueCr, targetValueCr, synergySources, integrationCostCr } = input;
  if (!isFiniteNum(acquirerValueCr) || acquirerValueCr <= 0) return fail('acquirerValueCr must be > 0');
  if (!isFiniteNum(targetValueCr) || targetValueCr <= 0) return fail('targetValueCr must be > 0');
  if (!isFiniteNum(integrationCostCr) || integrationCostCr < 0) return fail('integrationCostCr must be >= 0');

  const grossSynergyPv = synergySources.reduce((acc, s) => acc + (isFiniteNum(s.pvCr) ? s.pvCr : 0), 0);
  const netSynergyPv = grossSynergyPv - integrationCostCr;
  const combinedValue = acquirerValueCr + targetValueCr + netSynergyPv;

  const targetSynPct = Math.max(0, Math.min(100, input.targetShareOfSynergyPct ?? 35));
  const targetImpliedValueCr = targetValueCr + netSynergyPv * (targetSynPct / 100);
  const acquirerImpliedValueCr = combinedValue - targetImpliedValueCr;
  const acquirerSharePct = combinedValue > 0 ? (acquirerImpliedValueCr / combinedValue) * 100 : 50;
  const targetSharePct = 100 - acquirerSharePct;

  const workingNotes = [
    `1. Standalone Values: Acquirer = ₹${fmt(acquirerValueCr, 2)} Cr, Target = ₹${fmt(targetValueCr, 2)} Cr`,
    `2. Gross Synergy PV (${synergySources.map((s) => `${s.type}: ${fmt(s.pvCr, 1)}`).join(', ') || 'none'}) = ₹${fmt(grossSynergyPv, 2)} Cr`,
    `3. Net Synergy PV = Gross (${fmt(grossSynergyPv, 2)}) - Integration (${fmt(integrationCostCr, 2)}) = ₹${fmt(netSynergyPv, 2)} Cr`,
    `4. Combined Value = ₹${fmt(combinedValue, 2)} Cr`,
    `5. Implied Split (${targetSynPct.toFixed(1)}% synergy to target): Acquirer ${fmt(acquirerSharePct, 2)}% (₹${fmt(acquirerImpliedValueCr, 2)} Cr), Target ${fmt(targetSharePct, 2)}% (₹${fmt(targetImpliedValueCr, 2)} Cr)`,
  ];

  return succeed(
    {
      grossSynergyPv,
      netSynergyPv,
      combinedValue,
      shareSplitEstimate: {
        acquirerSharePct,
        targetSharePct,
        acquirerImpliedValueCr,
        targetImpliedValueCr,
      },
    },
    workingNotes
  );
}

// ---------------------------------------------------------------------------
// 12. Share Swap Ratio (M&A Exchange Ratio & EPS Accretion/Dilution)
// ---------------------------------------------------------------------------

export interface SwapRatioInput {
  acquirerPrice: number;
  targetPrice: number;
  acquirerEps: number;
  targetEps: number;
  synergiesNetCr: number;
  acquirerSharesCr: number;
  targetSharesCr: number;
  chosenRatio?: number;
}

export interface SwapRatioOutput {
  epsBasedRatio: number;
  mpsBasedRatio: number;
  synergyAdjustedRatio: number;
  proFormaEps: number;
  accretionDilutionPct: number;
}

export function computeSwapRatio(input: SwapRatioInput): AfmCalcResult<SwapRatioOutput> {
  const { acquirerPrice, targetPrice, acquirerEps, targetEps, synergiesNetCr, acquirerSharesCr, targetSharesCr } = input;
  if (!isFiniteNum(acquirerPrice) || acquirerPrice <= 0) return fail('acquirerPrice must be > 0');
  if (!isFiniteNum(acquirerEps) || acquirerEps <= 0) return fail('acquirerEps must be > 0');
  if (!isFiniteNum(acquirerSharesCr) || acquirerSharesCr <= 0) return fail('acquirerSharesCr must be > 0');
  if (!isFiniteNum(targetSharesCr) || targetSharesCr <= 0) return fail('targetSharesCr must be > 0');

  const epsBasedRatio = targetEps / acquirerEps;
  const mpsBasedRatio = targetPrice / acquirerPrice;
  const combinedEarnings = acquirerEps * acquirerSharesCr + targetEps * targetSharesCr + synergiesNetCr;
  // Max EPS-neutral exchange ratio including net synergies
  const synergyAdjustedRatio = (targetEps * targetSharesCr + synergiesNetCr) / (acquirerEps * targetSharesCr);

  const activeRatio = input.chosenRatio ?? mpsBasedRatio;
  if (activeRatio <= 0) return fail('chosenRatio must be > 0');
  const newSharesIssued = activeRatio * targetSharesCr;
  const totalSharesPost = acquirerSharesCr + newSharesIssued;
  const proFormaEps = combinedEarnings / totalSharesPost;
  const accretionDilutionPct = ((proFormaEps - acquirerEps) / acquirerEps) * 100;

  const workingNotes = [
    `1. EPS-Based Swap Ratio = Target EPS / Acquirer EPS = ${fmt(targetEps, 2)} / ${fmt(acquirerEps, 2)} = ${fmt(epsBasedRatio, 4)}`,
    `2. MPS-Based Swap Ratio = Target MPS / Acquirer MPS = ${fmt(targetPrice, 2)} / ${fmt(acquirerPrice, 2)} = ${fmt(mpsBasedRatio, 4)}`,
    `3. Synergy-Adjusted Max Ratio (EPS-neutral) = ${fmt(synergyAdjustedRatio, 4)}`,
    `4. At ratio ${fmt(activeRatio, 4)}: new shares = ${fmt(newSharesIssued, 3)} Cr, total = ${fmt(totalSharesPost, 3)} Cr`,
    `5. Combined Earnings = ₹${fmt(combinedEarnings, 2)} Cr → Pro Forma EPS = ₹${fmt(proFormaEps, 2)} (${accretionDilutionPct >= 0 ? '+' : ''}${fmt(accretionDilutionPct, 2)}% ${accretionDilutionPct >= 0 ? 'accretion' : 'dilution'})`,
  ];

  return succeed(
    {
      epsBasedRatio,
      mpsBasedRatio,
      synergyAdjustedRatio,
      proFormaEps,
      accretionDilutionPct,
    },
    workingNotes
  );
}

// ---------------------------------------------------------------------------
// 13. Replacement Cycle (Equivalent Annual Cost — EAC)
// ---------------------------------------------------------------------------

export interface ReplacementCycleInput {
  purchaseCost: number;
  annualOperatingCost: number[];
  salvageValues: number[];
  discountRate: number;
  maxLife: number;
}

export interface ReplacementCycleOutput {
  optimalLife: number;
  eacAtOptimalLife: number;
  allEac: { life: number; pvCost: number; eac: number }[];
}

export function computeReplacementCycle(input: ReplacementCycleInput): AfmCalcResult<ReplacementCycleOutput> {
  const { purchaseCost, annualOperatingCost, salvageValues, discountRate, maxLife } = input;
  if (!isFiniteNum(purchaseCost) || purchaseCost <= 0) return fail('purchaseCost must be > 0');
  if (!Number.isInteger(maxLife) || maxLife <= 0) return fail('maxLife must be a positive integer');
  if (annualOperatingCost.length < maxLife || salvageValues.length < maxLife) {
    return fail(`annualOperatingCost and salvageValues must each contain at least ${maxLife} entries`);
  }
  if (!isFiniteNum(discountRate) || discountRate < 0) return fail('discountRate must be >= 0');

  const allEac: { life: number; pvCost: number; eac: number }[] = [];
  let runningOpPv = 0;

  for (let life = 1; life <= maxLife; life++) {
    runningOpPv += annualOperatingCost[life - 1] / Math.pow(1 + discountRate, life);
    const salvagePv = salvageValues[life - 1] / Math.pow(1 + discountRate, life);
    const pvCost = purchaseCost + runningOpPv - salvagePv;
    const pvaf = discountRate === 0 ? life : (1 - Math.pow(1 + discountRate, -life)) / discountRate;
    const eac = pvCost / pvaf;
    allEac.push({ life, pvCost, eac });
  }

  let best = allEac[0];
  for (const row of allEac) {
    if (row.eac < best.eac) best = row;
  }

  const workingNotes = [
    `1. Replacement Analysis: Cost=${fmt(purchaseCost, 2)}, r=${fmtPct(discountRate)}, MaxLife=${maxLife}y`,
    ...allEac.map((r) => `   Life ${r.life}y: PV(Cost)=${fmt(r.pvCost, 2)}, EAC=${fmt(r.eac, 2)}${r.life === best.life ? ' ← OPTIMAL' : ''}`),
    `2. Optimal Replacement Cycle = ${best.life} year(s) at EAC = ${fmt(best.eac, 2)}`,
  ];

  return succeed({ optimalLife: best.life, eacAtOptimalLife: best.eac, allEac }, workingNotes);
}

// ---------------------------------------------------------------------------
// 14. Economic Value Added (EVA) & Market Value Added (MVA)
// ---------------------------------------------------------------------------

export interface EvaMvaInput {
  investedCapital: number;
  nopat: number;
  waccPct: number;
  marketCapitalisation: number;
  debtMarketValue: number;
  priorEva?: number;
}

export interface EvaMvaOutput {
  eva: number;
  mva: number;
  evaMomentum: number;
}

export function computeEvaMva(input: EvaMvaInput): AfmCalcResult<EvaMvaOutput> {
  const { investedCapital, nopat, waccPct, marketCapitalisation, debtMarketValue, priorEva } = input;
  if (!isFiniteNum(investedCapital) || investedCapital <= 0) return fail('investedCapital must be > 0');
  if (!isFiniteNum(nopat) || !isFiniteNum(waccPct)) return fail('nopat and waccPct must be finite');
  if (!isFiniteNum(marketCapitalisation) || !isFiniteNum(debtMarketValue)) {
    return fail('marketCapitalisation and debtMarketValue must be finite');
  }

  const capitalCharge = investedCapital * (waccPct / 100);
  const eva = nopat - capitalCharge;
  const totalMarketValue = marketCapitalisation + debtMarketValue;
  const mva = totalMarketValue - investedCapital;
  const evaMomentum = priorEva !== undefined ? eva - priorEva : (eva / investedCapital) * 100;

  const workingNotes = [
    `1. Capital Charge = IC × WACC = ${fmt(investedCapital, 2)} × ${waccPct.toFixed(2)}% = ${fmt(capitalCharge, 2)}`,
    `2. EVA = NOPAT - Capital Charge = ${fmt(nopat, 2)} - ${fmt(capitalCharge, 2)} = ${fmt(eva, 2)}`,
    `3. MVA = (Mkt Cap + Debt MV) - IC = (${fmt(marketCapitalisation, 2)} + ${fmt(debtMarketValue, 2)}) - ${fmt(investedCapital, 2)} = ${fmt(mva, 2)}`,
    priorEva !== undefined
      ? `4. EVA Momentum (ΔEVA) = ${fmt(eva, 2)} - ${fmt(priorEva, 2)} = ${fmt(evaMomentum, 2)}`
      : `4. EVA Momentum (Spread % = EVA/IC) = ${fmt(evaMomentum, 2)}%`,
  ];

  return succeed({ eva, mva, evaMomentum }, workingNotes);
}

// ---------------------------------------------------------------------------
// 15. Real Options (Abandonment & Expansion)
// ---------------------------------------------------------------------------

export interface RealOptionInput {
  baseNpv: number;
  optionType: 'ABANDONMENT' | 'EXPANSION';
  upsideValue: number;
  probability: number;
  abandonmentValue: number;
  discountRate: number;
  expansionCost?: number;
  periods?: number;
}

export interface RealOptionOutput {
  optionValue: number;
  adjustedNpv: number;
}

export function computeRealOption(input: RealOptionInput): AfmCalcResult<RealOptionOutput> {
  const { baseNpv, optionType, upsideValue, probability, abandonmentValue, discountRate } = input;
  const periods = input.periods ?? 1;
  const expansionCost = input.expansionCost ?? 0;

  if (!isFiniteNum(probability) || probability < 0 || probability > 1) {
    return fail('probability must be within [0, 1]');
  }
  if (!isFiniteNum(discountRate) || discountRate <= -1) return fail('discountRate must be > -1');
  if (!isFiniteNum(periods) || periods <= 0) return fail('periods must be > 0');

  const df = 1 / Math.pow(1 + discountRate, periods);
  let optionValue = 0;
  let adjustedNpv = baseNpv;
  const workingNotes: string[] = [];

  if (optionType === 'ABANDONMENT') {
    const withoutOption = (probability * upsideValue + (1 - probability) * baseNpv) * df;
    const withOption =
      (probability * Math.max(upsideValue, abandonmentValue) +
        (1 - probability) * Math.max(baseNpv, abandonmentValue)) *
      df;
    optionValue = Math.max(0, withOption - withoutOption);
    adjustedNpv = baseNpv + optionValue;
    workingNotes.push(
      `1. Abandonment Option: Base NPV=${fmt(baseNpv, 2)}, Upside=${fmt(upsideValue, 2)}, Salvage=${fmt(abandonmentValue, 2)}, p=${fmt(probability, 2)}`,
      `2. PV without option = ${fmt(withoutOption, 2)}; PV with abandonment floor = ${fmt(withOption, 2)}`,
      `3. Option Value = ${fmt(optionValue, 2)} → Adjusted NPV = Base + Option = ${fmt(adjustedNpv, 2)}`
    );
  } else {
    const netExpansionPayoff = Math.max(0, upsideValue - expansionCost);
    optionValue = probability * netExpansionPayoff * df;
    adjustedNpv = baseNpv + optionValue;
    workingNotes.push(
      `1. Expansion Option: Base NPV=${fmt(baseNpv, 2)}, Expansion Gain=${fmt(upsideValue, 2)}, Cost=${fmt(expansionCost, 2)}, p=${fmt(probability, 2)}`,
      `2. Option Value = p · max(0, Upside - Cost) / (1+r)^T = ${fmt(optionValue, 2)}`,
      `3. Adjusted NPV = Base + Option = ${fmt(adjustedNpv, 2)}`
    );
  }

  return succeed({ optionValue, adjustedNpv }, workingNotes);
}

// ---------------------------------------------------------------------------
// 16. Additional Utilities
// ---------------------------------------------------------------------------

export interface EffectiveAnnualRateInput {
  periodicRate: number;
  periodsPerYear: number;
}

export function computeEffectiveAnnualRate(input: EffectiveAnnualRateInput): AfmCalcResult<{ ear: number }> {
  const { periodicRate, periodsPerYear } = input;
  if (!isFiniteNum(periodicRate) || periodicRate <= -1) return fail('periodicRate must be > -1');
  if (!isFiniteNum(periodsPerYear) || periodsPerYear <= 0) return fail('periodsPerYear must be > 0');

  const ear = Math.pow(1 + periodicRate, periodsPerYear) - 1;
  return succeed({ ear }, [
    `1. EAR = (1 + ${fmt(periodicRate, 6)})^${periodsPerYear} - 1 = ${fmtPct(ear, 4)}`,
  ]);
}

export interface DiscountCurvePoint {
  tenor: number;
  rate: number;
}

export interface InterpolateDiscountCurveInput {
  curve: DiscountCurvePoint[];
  tenor: number;
}

export function interpolateDiscountCurve(
  input: InterpolateDiscountCurveInput
): AfmCalcResult<{ rate: number; discountFactor: number }> {
  const { curve, tenor } = input;
  if (!Array.isArray(curve) || curve.length === 0) return fail('curve must contain at least 1 point');
  if (!isFiniteNum(tenor) || tenor < 0) return fail('tenor must be >= 0');

  const sorted = [...curve].sort((a, b) => a.tenor - b.tenor);
  let rate: number;
  let note: string;

  if (tenor <= sorted[0].tenor) {
    rate = sorted[0].rate;
    note = `Flat extrapolate left at t=${sorted[0].tenor}y → r=${fmtPct(rate)}`;
  } else if (tenor >= sorted[sorted.length - 1].tenor) {
    rate = sorted[sorted.length - 1].rate;
    note = `Flat extrapolate right at t=${sorted[sorted.length - 1].tenor}y → r=${fmtPct(rate)}`;
  } else {
    let low = sorted[0];
    let high = sorted[sorted.length - 1];
    for (let i = 0; i < sorted.length - 1; i++) {
      if (tenor >= sorted[i].tenor && tenor <= sorted[i + 1].tenor) {
        low = sorted[i];
        high = sorted[i + 1];
        break;
      }
    }
    const weight = (tenor - low.tenor) / (high.tenor - low.tenor);
    rate = low.rate + weight * (high.rate - low.rate);
    note = `Linear interp between (${low.tenor}y, ${fmtPct(low.rate)}) and (${high.tenor}y, ${fmtPct(high.rate)}) → r=${fmtPct(rate)}`;
  }

  const discountFactor = 1 / Math.pow(1 + rate, tenor);
  return succeed({ rate, discountFactor }, [
    `1. ${note}`,
    `2. Discount Factor DF(${fmt(tenor, 2)}y) = 1 / (1 + r)^${fmt(tenor, 2)} = ${fmt(discountFactor, 6)}`,
  ]);
}

export interface PortfolioVaRPosition {
  id: string;
  valueCr: number;
}

export interface PortfolioVaRInput {
  positions: PortfolioVaRPosition[];
  covarianceMatrix: number[][];
  confidence: 0.95 | 0.99;
  holdingPeriodDays?: number;
}

export function computePortfolioVaR(input: PortfolioVaRInput): AfmCalcResult<VaROutput> {
  const { positions, covarianceMatrix, confidence } = input;
  const holdingDays = input.holdingPeriodDays ?? 1;
  const n = positions.length;

  if (n === 0) return fail('positions must be non-empty');
  if (covarianceMatrix.length !== n || covarianceMatrix.some((row) => row.length !== n)) {
    return fail(`covarianceMatrix must be ${n}×${n}`);
  }
  if (!isFiniteNum(holdingDays) || holdingDays <= 0) return fail('holdingPeriodDays must be > 0');

  const values = positions.map((p) => p.valueCr);
  const totalValue = values.reduce((acc, v) => acc + Math.abs(v), 0);
  if (totalValue <= 0) return fail('Total absolute portfolio value must be > 0');

  let variance = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      variance += values[i] * covarianceMatrix[i][j] * values[j];
    }
  }
  if (variance < -1e-12) return fail('Covariance matrix produced negative variance');
  const clampedVar = Math.max(0, variance);
  const portfolioStd = Math.sqrt(clampedVar) * Math.sqrt(holdingDays);
  const z = confidenceToZ(confidence);
  const varAmount = z * portfolioStd;
  const varPct = varAmount / totalValue;
  const expectedShortfall = (portfolioStd * normPdf(z)) / ((1 - confidence) * totalValue);

  return succeed({ varPct, varAmount, expectedShortfall }, [
    `1. Portfolio Variance v^T·Σ·v = ${fmt(clampedVar, 6)} → σ_p (${holdingDays}d) = ₹${fmt(portfolioStd, 4)} Cr`,
    `2. VaR (${(confidence * 100).toFixed(0)}%, z=${fmt(z, 4)}) = ₹${fmt(varAmount, 4)} Cr (${fmtPct(varPct)} of gross ₹${fmt(totalValue, 2)} Cr)`,
    `3. Expected Shortfall = ${fmtPct(expectedShortfall)}`,
  ]);
}

// ---------------------------------------------------------------------------
// Built-in Self-Test Suite (40+ Audited Assertions)
// ---------------------------------------------------------------------------

export interface SelfTestReport {
  passed: boolean;
  checksRun: number;
  failures: string[];
}

export function selfTestAfmMath(): SelfTestReport {
  let checksRun = 0;
  const failures: string[] = [];

  const assert = (cond: boolean, label: string) => {
    checksRun += 1;
    if (!cond) failures.push(label);
  };

  const near = (a: number, b: number, tol: number, label: string) => {
    assert(Math.abs(a - b) <= tol, `${label}: expected ~${b}, got ${a} (tol ${tol})`);
  };

  // 1. Black-Scholes & Garman-Kohlhagen
  const bs1 = computeBlackScholes({ spot: 100, strike: 100, tenorYears: 1, rDomestic: 0.05, rForeign: 0, vol: 0.2 });
  assert(bs1.ok && !!bs1.result, 'BS standard ok');
  if (bs1.result) {
    near(bs1.result.callPrice, 10.4506, 0.01, 'BS ATM call price');
    near(bs1.result.putPrice, 5.5735, 0.01, 'BS ATM put price');
    // Put-call parity
    near(bs1.result.callPrice - bs1.result.putPrice, bs1.result.spotPv - bs1.result.pvStrike, 1e-6, 'BS put-call parity');
  }
  const bsFx = computeBlackScholes({ spot: 83, strike: 84, tenorYears: 0.5, rDomestic: 0.07, rForeign: 0.05, vol: 0.08 });
  assert(bsFx.ok && !!bsFx.result, 'BS FX ok');
  if (bsFx.result) {
    near(bsFx.result.callPrice - bsFx.result.putPrice, bsFx.result.spotPv - bsFx.result.pvStrike, 1e-6, 'BS FX put-call parity');
  }
  assert(!computeBlackScholes({ spot: 100, strike: 100, tenorYears: 0, rDomestic: 0.05, vol: 0.2 }).ok, 'BS rejects zero tenor');
  assert(!computeBlackScholes({ spot: 100, strike: 100, tenorYears: 1, rDomestic: 0.05, vol: 0 }).ok, 'BS rejects zero vol');
  assert(!computeBlackScholes({ spot: -10, strike: 100, tenorYears: 1, rDomestic: 0.05, vol: 0.2 }).ok, 'BS rejects negative spot');

  // 2. Binomial Option Pricing
  const bin1 = computeBinomialOption({ spot: 100, strike: 100, tenorYears: 1, r: 0.05, vol: 0.2, steps: 1 });
  assert(bin1.ok && !!bin1.result, 'Binomial 1-step ok');
  if (bin1.result) {
    assert(bin1.result.tree.nodes.length === 2, 'Binomial 1-step tree depth');
    near(
      bin1.result.callPrice - bin1.result.putPrice,
      100 - 100 * Math.exp(-0.05),
      1e-6,
      'Binomial 1-step put-call parity'
    );
  }
  const bin50 = computeBinomialOption({ spot: 100, strike: 100, tenorYears: 1, r: 0.05, vol: 0.2, steps: 50 });
  assert(bin50.ok && !!bin50.result, 'Binomial 50-step ok');
  if (bin50.result && bs1.result) {
    near(bin50.result.callPrice, bs1.result.callPrice, 0.15, 'Binomial 50-step converges to BS call');
    near(bin50.result.putPrice, bs1.result.putPrice, 0.15, 'Binomial 50-step converges to BS put');
  }
  assert(!computeBinomialOption({ spot: 100, strike: 100, tenorYears: 1, r: 0.05, vol: 0.2, steps: 0 }).ok, 'Binomial rejects 0 steps');

  // 3. Option Greeks
  const gr = computeOptionGreeks({ spot: 100, strike: 100, tenorYears: 1, rDomestic: 0.05, rForeign: 0, vol: 0.2 });
  assert(gr.ok && !!gr.result, 'Greeks ok');
  if (gr.result) {
    assert(gr.result.call.delta > 0.5 && gr.result.call.delta < 1, 'Call delta in (0.5, 1)');
    near(gr.result.call.delta - gr.result.put.delta, 1, 1e-6, 'Delta put-call identity');
    near(gr.result.call.gamma, gr.result.put.gamma, 1e-8, 'Gamma equal call & put');
    assert(gr.result.call.vega > 0 && gr.result.put.vega > 0, 'Vega positive');
    assert(gr.result.call.rho > 0 && gr.result.put.rho < 0, 'Rho signs');
  }

  // 4. Swap Valuation
  const sw = computeSwapValuation({
    notional: 1000,
    fixedRate: 0.06,
    floatingRateCurve: [0.05, 0.06, 0.07, 0.07],
    payFixed: true,
    tenorYears: 2,
    paymentFreq: 2,
    discountCurve: [0.975, 0.95, 0.92, 0.89],
  });
  assert(sw.ok && !!sw.result, 'Swap ok');
  if (sw.result) {
    assert(sw.result.parRate > 0 && sw.result.parRate < 0.2, 'Swap par rate plausible');
    const swRev = computeSwapValuation({
      notional: 1000,
      fixedRate: 0.06,
      floatingRateCurve: [0.05, 0.06, 0.07, 0.07],
      payFixed: false,
      tenorYears: 2,
      paymentFreq: 2,
      discountCurve: [0.975, 0.95, 0.92, 0.89],
    });
    assert(swRev.ok && !!swRev.result, 'Swap reverse ok');
    if (swRev.result) near(sw.result.swapValue + swRev.result.swapValue, 0, 1e-6, 'Swap symmetry pay vs receive');
  }
  assert(!computeSwapValuation({ notional: 100, fixedRate: 0.05, floatingRateCurve: [0.05], payFixed: true, tenorYears: 2, paymentFreq: 1, discountCurve: [0.95] }).ok, 'Swap rejects short curve');

  // 5. FRA Valuation
  const fra = computeFraValuation({
    notional: 1_000_000,
    contractRate: 0.06,
    marketRateAtExpiry: 0.07,
    daysToExpiry: 90,
    daysInPeriod: 90,
    discountRate: 0.065,
  });
  assert(fra.ok && !!fra.result, 'FRA ok');
  if (fra.result) {
    assert(fra.result.settlementAmount > 0 && fra.result.fraValue > 0, 'FRA positive when R > K');
    assert(fra.result.fraValue < fra.result.settlementAmount, 'FRA PV < expiry settlement');
  }
  const fraZero = computeFraValuation({
    notional: 1_000_000,
    contractRate: 0.06,
    marketRateAtExpiry: 0.06,
    daysToExpiry: 0,
    daysInPeriod: 180,
    discountRate: 0.06,
  });
  assert(fraZero.ok && fraZero.result?.fraValue === 0, 'FRA zero at par');

  // 6. Swaption Black-76
  const swp = computeSwaptionBlack({ swapRate: 0.07, strike: 0.07, vol: 0.2, tenorYears: 1, discountRate: 0.06 });
  assert(swp.ok && !!swp.result, 'Swaption ok');
  if (swp.result) {
    near(swp.result.payerSwaptionPrice, swp.result.receiverSwaptionPrice, 1e-6, 'ATM swaption payer == receiver');
    assert(swp.result.payerSwaptionPrice > 0, 'Swaption positive');
  }

  // 7. VaR (Historical & Parametric)
  const hVar = computeVaR({
    mode: 'historical',
    returns: [-0.08, -0.05, -0.03, -0.02, -0.01, 0, 0.01, 0.02, 0.03, 0.04],
    confidence: 0.95,
    portfolioValue: 100,
  });
  assert(hVar.ok && !!hVar.result, 'Historical VaR ok');
  if (hVar.result) {
    assert(hVar.result.varPct > 0, 'Historical VaR positive');
    assert(hVar.result.expectedShortfall >= hVar.result.varPct, 'Historical ES >= VaR');
  }
  const pVar = computeVaR({
    mode: 'parametric',
    mean: 0,
    stdDev: 0.02,
    confidence: 0.99,
    holdingPeriodDays: 4,
    portfolioValue: 1000,
  });
  assert(pVar.ok && !!pVar.result, 'Parametric VaR ok');
  if (pVar.result) {
    near(pVar.result.varPct, 2.326348 * 0.04, 1e-4, 'Parametric 99% 4d VaR');
    assert(pVar.result.expectedShortfall > pVar.result.varPct, 'Parametric ES > VaR');
  }
  assert(!computeVaR({ mode: 'historical', returns: [-0.01], confidence: 0.95 }).ok, 'Historical VaR rejects tiny sample');

  // 8. Forex Hedge Rates
  const fx = computeForexHedgeRates({
    spot: 83,
    rDomestic: 0.07,
    rForeign: 0.05,
    tenorYears: 0.5,
    compounding: 'DISCRETE',
    futuresPrice: 83.75,
    expectedBasisAtExpiry: 0.05,
    optionStrike: 83.5,
    optionPremium: 0.8,
  });
  assert(fx.ok && !!fx.result, 'FX hedge ok');
  if (fx.result) {
    near(fx.result.forwardRate, fx.result.moneyMarketEffectiveRate, 1e-6, 'FX Forward == Money Market under discrete IRP');
    near(fx.result.futuresEffectiveRate, 83.8, 1e-6, 'FX futures effective');
    near(fx.result.optionFloorReceivable, 82.7, 1e-6, 'FX option floor receivable');
    near(fx.result.optionCapPayable, 84.3, 1e-6, 'FX option cap payable');
  }
  const fxCont = computeForexHedgeRates({
    spot: 80,
    rDomestic: 0.08,
    rForeign: 0.04,
    tenorYears: 1,
    compounding: 'CONTINUOUS',
  });
  assert(fxCont.ok && !!fxCont.result, 'FX continuous ok');
  if (fxCont.result) near(fxCont.result.forwardRate, 80 * Math.exp(0.04), 1e-6, 'FX CIP continuous formula');

  const fxRecSpread = computeForexHedgeRates({
    spot: 83,
    spotBid: 82.8,
    spotAsk: 83.2,
    rDomestic: 0.07,
    rDomesticBorrow: 0.08,
    rDomesticDeposit: 0.06,
    rForeign: 0.05,
    rForeignBorrow: 0.055,
    rForeignDeposit: 0.045,
    tenorYears: 0.5,
    direction: 'RECEIVABLE',
    optionStrike: 83.5,
    optionPremium: 0.8,
  });
  const fxPaySpread = computeForexHedgeRates({
    spot: 83,
    spotBid: 82.8,
    spotAsk: 83.2,
    rDomestic: 0.07,
    rDomesticBorrow: 0.08,
    rDomesticDeposit: 0.06,
    rForeign: 0.05,
    rForeignBorrow: 0.055,
    rForeignDeposit: 0.045,
    tenorYears: 0.5,
    direction: 'PAYABLE',
    optionStrike: 83.5,
    optionPremium: 0.8,
  });
  assert(fxRecSpread.ok && !!fxRecSpread.result && fxPaySpread.ok && !!fxPaySpread.result, 'FX bid/ask MMH ok');
  if (fxRecSpread.result && fxPaySpread.result) {
    near(fxRecSpread.result.moneyMarketEffectiveRate, (1 / 1.0275) * 82.8 * 1.03, 1e-6, 'FX receivable MMH uses bid + rfBorrow + rdDeposit');
    near(fxPaySpread.result.moneyMarketEffectiveRate, (1 / 1.0225) * 83.2 * 1.04, 1e-6, 'FX payable MMH uses ask + rfDeposit + rdBorrow');
    near(fxRecSpread.result.optionFloorReceivableWithFinancing, 83.5 - 0.8 * 1.04, 1e-6, 'FX option floor incl. financing');
    near(fxPaySpread.result.optionCapPayableWithFinancing, 83.5 + 0.8 * 1.04, 1e-6, 'FX option cap incl. financing');
  }

  // 9. DCF Valuation
  const dcf = computeDcfValuation({
    fcffProjections: [100, 110, 121],
    waccPct: 12,
    terminalGrowthPct: 5,
    netDebtCr: 200,
    sharesCr: 10,
    currentPrice: 120,
    longRunGdpPct: 7,
  });
  assert(dcf.ok && !!dcf.result, 'DCF ok');
  if (dcf.result) {
    assert(dcf.result.enterpriseValue > 1000, 'DCF EV plausible');
    near(dcf.result.equityValue, dcf.result.enterpriseValue - 200, 1e-6, 'DCF Equity = EV - NetDebt');
    assert(!dcf.result.terminalGrowthFlag, 'DCF g <= GDP not flagged');
  }
  const dcfFlag = computeDcfValuation({
    fcffProjections: [50, 55],
    waccPct: 14,
    terminalGrowthPct: 9,
    netDebtCr: 0,
    sharesCr: 5,
    currentPrice: 100,
    longRunGdpPct: 7,
  });
  assert(dcfFlag.ok && dcfFlag.result?.terminalGrowthFlag === true, 'DCF flags g > GDP');
  assert(!computeDcfValuation({ fcffProjections: [50], waccPct: 8, terminalGrowthPct: 9, netDebtCr: 0, sharesCr: 1, currentPrice: 10 }).ok, 'DCF rejects g >= WACC');

  // 10. APV
  const apv = computeApv({
    unleveredCashFlows: [100, 110, 120],
    unleveredCostEquityPct: 12,
    debtSchedule: [200, 150, 100],
    taxRatePct: 25,
    distressCostPct: 2,
  });
  assert(apv.ok && !!apv.result, 'APV ok');
  if (apv.result) {
    assert(apv.result.taxShieldPv > 0, 'APV tax shield > 0');
    near(apv.result.apv, apv.result.unleveredNpv + apv.result.taxShieldPv - apv.result.distressCostPv, 1e-6, 'APV identity');
  }

  // 11. Synergy Valuation
  const syn = computeSynergyValuation({
    acquirerValueCr: 1000,
    targetValueCr: 400,
    synergySources: [{ type: 'Revenue', pvCr: 80 }, { type: 'Cost', pvCr: 120 }],
    integrationCostCr: 50,
  });
  assert(syn.ok && !!syn.result, 'Synergy ok');
  if (syn.result) {
    near(syn.result.grossSynergyPv, 200, 1e-6, 'Gross synergy 200');
    near(syn.result.netSynergyPv, 150, 1e-6, 'Net synergy 150');
    near(syn.result.combinedValue, 1550, 1e-6, 'Combined value 1550');
  }

  // 12. Swap Ratio
  const sr = computeSwapRatio({
    acquirerPrice: 200,
    targetPrice: 100,
    acquirerEps: 10,
    targetEps: 6,
    synergiesNetCr: 50,
    acquirerSharesCr: 10,
    targetSharesCr: 5,
  });
  assert(sr.ok && !!sr.result, 'Swap ratio ok');
  if (sr.result) {
    near(sr.result.epsBasedRatio, 0.6, 1e-6, 'EPS swap ratio');
    near(sr.result.mpsBasedRatio, 0.5, 1e-6, 'MPS swap ratio');
    assert(sr.result.accretionDilutionPct > 0, 'Accretive deal at 0.5 ratio');
  }

  // 13. Replacement Cycle
  const rep = computeReplacementCycle({
    purchaseCost: 100,
    annualOperatingCost: [20, 30, 50, 80],
    salvageValues: [60, 40, 20, 5],
    discountRate: 0.1,
    maxLife: 4,
  });
  assert(rep.ok && !!rep.result, 'Replacement cycle ok');
  if (rep.result) {
    assert(rep.result.allEac.length === 4, 'All 4 EAC entries returned');
    assert(rep.result.optimalLife >= 1 && rep.result.optimalLife <= 4, 'Optimal life in [1,4]');
  }

  // 14. EVA / MVA
  const eva = computeEvaMva({
    investedCapital: 1000,
    nopat: 180,
    waccPct: 12,
    marketCapitalisation: 1200,
    debtMarketValue: 300,
    priorEva: 40,
  });
  assert(eva.ok && !!eva.result, 'EVA ok');
  if (eva.result) {
    near(eva.result.eva, 60, 1e-6, 'EVA = 180 - 120 = 60');
    near(eva.result.mva, 500, 1e-6, 'MVA = 1500 - 1000 = 500');
    near(eva.result.evaMomentum, 20, 1e-6, 'EVA momentum = 60 - 40 = 20');
  }

  // 15. Real Options
  const roAb = computeRealOption({
    baseNpv: -20,
    optionType: 'ABANDONMENT',
    upsideValue: 120,
    probability: 0.5,
    abandonmentValue: 40,
    discountRate: 0.1,
  });
  assert(roAb.ok && !!roAb.result && roAb.result.optionValue > 0, 'Abandonment option positive');
  const roEx = computeRealOption({
    baseNpv: 10,
    optionType: 'EXPANSION',
    upsideValue: 100,
    probability: 0.4,
    abandonmentValue: 0,
    discountRate: 0.1,
    expansionCost: 40,
  });
  assert(roEx.ok && !!roEx.result, 'Expansion option ok');
  if (roEx.result) near(roEx.result.adjustedNpv, 10 + (0.4 * 60) / 1.1, 1e-6, 'Expansion adjusted NPV');

  // 16. Utilities
  const ear = computeEffectiveAnnualRate({ periodicRate: 0.01, periodsPerYear: 12 });
  assert(ear.ok && !!ear.result, 'EAR ok');
  if (ear.result) near(ear.result.ear, Math.pow(1.01, 12) - 1, 1e-8, 'EAR 1% monthly');

  const interp = interpolateDiscountCurve({
    curve: [{ tenor: 1, rate: 0.06 }, { tenor: 3, rate: 0.08 }],
    tenor: 2,
  });
  assert(interp.ok && !!interp.result, 'Curve interp ok');
  if (interp.result) near(interp.result.rate, 0.07, 1e-8, 'Curve midpoint 7%');

  const portVar = computePortfolioVaR({
    positions: [{ id: 'A', valueCr: 100 }, { id: 'B', valueCr: 100 }],
    covarianceMatrix: [[0.0004, 0.0001], [0.0001, 0.0004]],
    confidence: 0.95,
  });
  assert(portVar.ok && !!portVar.result, 'Portfolio VaR ok');
  if (portVar.result) {
    near(portVar.result.varAmount, 1.644853627 * Math.sqrt(10), 1e-4, 'Portfolio 95% VaR');
  }

  // Every successful result carries non-empty working notes
  assert(
    [bs1, bin1, gr, sw, fra, swp, hVar, pVar, fx, dcf, apv, syn, sr, rep, eva, roAb, roEx, ear, interp, portVar].every(
      (r) => r.workingNotes.length > 0
    ),
    'All calculations emit step-by-step workingNotes'
  );

  return {
    passed: failures.length === 0,
    checksRun,
    failures,
  };
}
