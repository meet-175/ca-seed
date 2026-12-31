/**
 * Deterministic Outcome & Post-Mortem Resolution Engine
 * for the CA Inter Financial Management Simulator (`fmInter`).
 *
 * Security / spoiler boundary:
 *   Hidden attributes (`latentQuality`, `baseOutcomeDistribution`,
 *   `turnaroundQuality`, and `redFlags.hiddenUntilAnalysis`) are accessed
 *   strictly inside private resolution helpers. Use `stripHiddenCompanyData`
 *   before passing any `CompanyRecord` into pre-resolution UI components.
 */

import {
  CYCLES_PER_YEAR,
  type CompanyRecord,
  type FactorTag,
  type HoldMemo,
  type HoldOutcomeState,
  type LatentQuality,
  type MacroRegimeName,
  type OutcomeDistribution,
  type OutcomeState,
  type PortfolioPosition,
  type RedFlagItem,
  type TurnaroundQuality,
} from '../../../types/fmInter/core';

export type { HoldOutcomeState };

// ---------------------------------------------------------------------------
// Public Types
// ---------------------------------------------------------------------------

export type OutcomeMacroRegime = 'BULL' | 'BEAR' | 'SIDEWAYS';

export interface PostMortemSignal {
  code: string;
  label: string;
  impact: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  detail: string;
}

export interface InvestmentOutcomeOptions {
  /** Lagged (cycle-1) sector momentum return % (+0.05 / -0.05 SUPER_RETURN weight). */
  sectorMomentumPct?: number;
  /** Optional override for company market cap (INR Cr). */
  marketCapCr?: number;
  /** Optional override for liquidity score (1–100). */
  liquidityScore?: number;
  /** Total fund capital pool (INR Cr). */
  totalCapitalPoolCr?: number;
  /** If true, deduct exit slippage cost (`exitCostPct`) in addition to entry impact. */
  isExit?: boolean;
  /** Personal co-investment committed alongside desk trade (INR Cr). */
  personalCoInvestCr?: number;
  /** Player's personal net worth before this trade resolves (INR Cr). */
  personalNetWorthCr?: number;
}

export interface InvestmentOutcomeResult {
  outcome: OutcomeState;
  returnPct: number;
  fraudRevealed: boolean;
  reputationDelta: number;
  partialCreditAwarded: boolean;
  accumulatedDividendsCr: number;
  /** Market impact percentage deducted on entry. */
  entryImpactPct: number;
  /** Exit slippage percentage deducted on exit (0 if not exiting). */
  exitCostPct: number;
  /** Combined market impact cost in INR Cr (`allocationCr * totalImpactPct / 100`). */
  marketImpactCostCr: number;
  /** Personal co-investment profit or loss (INR Cr). */
  personalPnlCr: number;
  /** Updated running personal net worth (INR Cr) if supplied. */
  updatedPersonalNetWorthCr?: number;
  /** Updated personal drawdown % relative to starting personal net worth. */
  personalDrawdownPct: number;
  /** True if personal net worth fell below 0 (triggers bankruptcy penalties). */
  personalBankruptcyTriggered: boolean;
  postMortemSignals: PostMortemSignal[];
}

export interface HoldOutcomeResult {
  outcome: HoldOutcomeState;
  returnPct: number;
  benchmarkReturnPct: number;
  /** `returnPct - benchmarkReturnPct` (negative means lagged the benchmark). */
  opportunityCostPct: number;
  /** INR Cr opportunity cost/alpha computed on `holding.investedCr`. */
  opportunityCostCr: number;
  thesisValidated: boolean;
  milestoneCompletionPct: number;
  reputationDelta: number;
  postMortemSignals: PostMortemSignal[];
}

export interface HoldResolutionOptions {
  company?: CompanyRecord;
  cycle?: number;
  benchmarkReturnPct?: number;
}

export interface OutcomeEngineSelfTestResult {
  passed: boolean;
  checksRun: number;
  failures: string[];
}

/**
 * UI-safe projection of `CompanyRecord` with all hidden answer-key fields
 * removed so screens cannot accidentally leak latent quality pre-resolution.
 */
export type PublicCompanyView = Omit<
  CompanyRecord,
  'latentQuality' | 'baseOutcomeDistribution' | 'turnaroundQuality' | 'redFlags'
> & {
  redFlags: {
    visible: RedFlagItem[];
    hiddenCount: number;
  };
};

// ---------------------------------------------------------------------------
// Deterministic Hashing & PRNG (mulberry32)
// ---------------------------------------------------------------------------

/** FNV-1a 32-bit string hash returning an unsigned 32-bit integer seed. */
export function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Deterministic `mulberry32` PRNG producing floats in `[0, 1)`.
 * Seeded cleanly from `hashString(randomSeed + ':' + companyId + ':' + cycle)`.
 */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createScopedRng(
  randomSeed: string,
  companyId: string,
  cycle: number
): () => number {
  return mulberry32(hashString(`${randomSeed}:${companyId}:${cycle}`));
}

/** Maps a granular `MacroRegimeName` from `core.ts` into the 3 outcome bands. */
export function mapMacroRegimeToOutcomeBand(
  regime: MacroRegimeName | OutcomeMacroRegime
): OutcomeMacroRegime {
  switch (regime) {
    case 'BULL':
    case 'EXPANSION':
    case 'GOLDILOCKS':
      return 'BULL';
    case 'BEAR':
    case 'RECESSION':
    case 'CREDIT_CRUNCH':
    case 'STAGFLATION':
      return 'BEAR';
    case 'SIDEWAYS':
    case 'TIGHTENING':
    default:
      return 'SIDEWAYS';
  }
}

// ---------------------------------------------------------------------------
// Private Hidden-Data Segregation Helpers
// ---------------------------------------------------------------------------

interface HiddenCompanyTruth {
  latentQuality: LatentQuality;
  baseOutcomeDistribution: OutcomeDistribution;
  turnaroundQuality: TurnaroundQuality;
  visibleRedFlags: RedFlagItem[];
  hiddenRedFlags: RedFlagItem[];
}

const OUTCOME_KEYS: readonly OutcomeState[] = [
  'SUPER_RETURN',
  'EXPECTED_RETURN',
  'BELOW_EXPECTED',
  'FRAUD',
];

const HOLD_OUTCOME_KEYS: readonly HoldOutcomeState[] = [
  'TURNAROUND',
  'SLOW_RECOVERY',
  'DEAD_MONEY',
  'VALUE_TRAP_OR_FRAUD',
];

const RETURN_BANDS_BY_REGIME: Readonly<
  Record<OutcomeMacroRegime, Readonly<Record<OutcomeState, [number, number]>>>
> = {
  BULL: {
    SUPER_RETURN: [28, 68],
    EXPECTED_RETURN: [10, 26],
    BELOW_EXPECTED: [-16, 4],
    FRAUD: [-78, -32],
  },
  SIDEWAYS: {
    SUPER_RETURN: [18, 46],
    EXPECTED_RETURN: [3, 16],
    BELOW_EXPECTED: [-24, -2],
    FRAUD: [-84, -40],
  },
  BEAR: {
    SUPER_RETURN: [8, 28],
    EXPECTED_RETURN: [-6, 10],
    BELOW_EXPECTED: [-38, -8],
    FRAUD: [-92, -52],
  },
};

const BENCHMARK_RETURN_BANDS: Readonly<Record<OutcomeMacroRegime, [number, number]>> = {
  BULL: [12, 22],
  SIDEWAYS: [4, 10],
  BEAR: [-14, -2],
};

export const BASE_REPUTATION_DELTA: Record<OutcomeState, number> = {
  SUPER_RETURN: +5,
  EXPECTED_RETURN: 0,
  BELOW_EXPECTED: -3,
  FRAUD: -10,
};

export const MACRO_SHIFT = {
  BULL:     { super: +0.15, expected: +0.05, below: -0.10, fraud: -0.05 },
  BEAR:     { super: -0.15, expected: -0.05, below: +0.15, fraud: +0.05 },
  SIDEWAYS: { super:  0,    expected:  0,    below:  0,    fraud:  0   },
} as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Private accessor keeping hidden answer-key fields confined to the engine. */
function readHiddenCompanyTruth(company: CompanyRecord): HiddenCompanyTruth {
  return {
    latentQuality: company.latentQuality,
    baseOutcomeDistribution: company.baseOutcomeDistribution,
    turnaroundQuality: company.turnaroundQuality,
    visibleRedFlags: company.redFlags.visible,
    hiddenRedFlags: company.redFlags.hiddenUntilAnalysis,
  };
}

/**
 * Strips latent quality, base outcome probabilities, turnaround quality, and
 * unrevealed red flags before passing a company record to UI components.
 */
export function stripHiddenCompanyData(company: CompanyRecord): PublicCompanyView {
  const {
    latentQuality: _lq,
    baseOutcomeDistribution: _bod,
    turnaroundQuality: _tq,
    redFlags,
    ...rest
  } = company;
  return {
    ...rest,
    redFlags: {
      visible: redFlags.visible,
      hiddenCount: redFlags.hiddenUntilAnalysis.length,
    },
  };
}

/**
 * Normalizes a probability distribution while enforcing strict tail-risk floors
 * and a maximum certainty ceiling so no state ever hits 0% or 100%.
 */
function normalizeWithTailRisk(
  raw: Record<OutcomeState, number>,
  floors: Readonly<Record<OutcomeState, number>>,
  maxSingleProb = 0.84
): OutcomeDistribution {
  const clamped: Record<OutcomeState, number> = {
    SUPER_RETURN: Math.max(floors.SUPER_RETURN, raw.SUPER_RETURN),
    EXPECTED_RETURN: Math.max(floors.EXPECTED_RETURN, raw.EXPECTED_RETURN),
    BELOW_EXPECTED: Math.max(floors.BELOW_EXPECTED, raw.BELOW_EXPECTED),
    FRAUD: Math.max(floors.FRAUD, raw.FRAUD),
  };

  let sum =
    clamped.SUPER_RETURN +
    clamped.EXPECTED_RETURN +
    clamped.BELOW_EXPECTED +
    clamped.FRAUD;

  if (sum <= 0 || !Number.isFinite(sum)) {
    return {
      SUPER_RETURN: 0.15,
      EXPECTED_RETURN: 0.45,
      BELOW_EXPECTED: 0.3,
      FRAUD: 0.1,
    };
  }

  for (const key of OUTCOME_KEYS) {
    clamped[key] /= sum;
  }

  // Cap any runaway dominant outcome and redistribute excess proportionally
  let overflow = 0;
  for (const key of OUTCOME_KEYS) {
    if (clamped[key] > maxSingleProb) {
      overflow += clamped[key] - maxSingleProb;
      clamped[key] = maxSingleProb;
    }
  }
  if (overflow > 0) {
    const adjustable = OUTCOME_KEYS.filter((k) => clamped[k] < maxSingleProb);
    const adjustableSum = adjustable.reduce((acc, k) => acc + clamped[k], 0);
    for (const key of adjustable) {
      const share = adjustableSum > 0 ? clamped[key] / adjustableSum : 1 / adjustable.length;
      clamped[key] += overflow * share;
    }
  }

  // Re-enforce floors and normalize without pushing any floored key below its floor
  for (const key of OUTCOME_KEYS) {
    clamped[key] = Math.max(floors[key], clamped[key]);
  }
  for (let iter = 0; iter < 4; iter++) {
    sum =
      clamped.SUPER_RETURN +
      clamped.EXPECTED_RETURN +
      clamped.BELOW_EXPECTED +
      clamped.FRAUD;
    const diff = sum - 1;
    if (Math.abs(diff) <= 1e-12) break;

    if (diff > 0) {
      // Shed excess only from keys with headroom above their floor
      const slackKeys = OUTCOME_KEYS.filter((k) => clamped[k] > floors[k] + 1e-12);
      const totalSlack = slackKeys.reduce((acc, k) => acc + (clamped[k] - floors[k]), 0);
      if (totalSlack <= 1e-12) break;
      for (const key of slackKeys) {
        const slack = clamped[key] - floors[key];
        clamped[key] -= Math.min(slack, diff * (slack / totalSlack));
      }
    } else {
      // Add deficit only to keys with headroom below maxSingleProb
      const deficit = -diff;
      const roomKeys = OUTCOME_KEYS.filter((k) => clamped[k] < maxSingleProb - 1e-12);
      const totalRoom = roomKeys.reduce((acc, k) => acc + (maxSingleProb - clamped[k]), 0);
      if (totalRoom <= 1e-12) break;
      for (const key of roomKeys) {
        const room = maxSingleProb - clamped[key];
        clamped[key] += Math.min(room, deficit * (room / totalRoom));
      }
    }
  }

  return {
    SUPER_RETURN: clamped.SUPER_RETURN,
    EXPECTED_RETURN: clamped.EXPECTED_RETURN,
    BELOW_EXPECTED: clamped.BELOW_EXPECTED,
    FRAUD: clamped.FRAUD,
  };
}

function sampleFromDistribution<K extends string>(
  rng: () => number,
  keys: readonly K[],
  dist: Readonly<Record<K, number>>
): K {
  const roll = rng();
  let cumulative = 0;
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    cumulative += dist[key];
    if (roll <= cumulative || i === keys.length - 1) {
      return key;
    }
  }
  return keys[keys.length - 1];
}

// ---------------------------------------------------------------------------
// 2. Probability Distribution Shifting
// ---------------------------------------------------------------------------

/**
 * Computes a shifted outcome probability distribution reflecting:
 * - Analysis quality score (0–100) shifting mass toward upside outcomes
 *   without ever eliminating realistic tail risk.
 * - Flagged vs ignored red flags (ignored flags sharply raise FRAUD and
 *   BELOW_EXPECTED probability; caught flags reduce shock risk).
 * - Macro regime (`BULL` | `BEAR` | `SIDEWAYS`).
 * - Optional turnaround quality (`RECOVERABLE` | `UNCERTAIN` | `VALUE_TRAP`).
 */
export interface DistributionShiftOptions {
  factorTags?: readonly FactorTag[];
  shockType?: 'RATE_HIKE' | 'RATE_CUT' | null;
  latentQuality?: LatentQuality;
  /** Lagged (cycle-1) sector momentum return %. Positive adds +0.05 to SUPER_RETURN; negative subtracts 0.05. */
  sectorMomentumPct?: number;
}

export function computeShiftedDistribution(
  baseDist: OutcomeDistribution,
  analysisQualityScore: number,
  flaggedRedFlagCount: number,
  totalRedFlagCount: number,
  macroRegime: OutcomeMacroRegime | MacroRegimeName,
  turnaroundQuality?: TurnaroundQuality,
  options?: DistributionShiftOptions
): OutcomeDistribution {
  const regime = mapMacroRegimeToOutcomeBand(macroRegime);
  const qualityNorm = clamp(analysisQualityScore, 0, 100) / 100;
  const totalFlags = Math.max(0, Math.floor(totalRedFlagCount));
  const caughtFlags = clamp(Math.floor(flaggedRedFlagCount), 0, totalFlags);
  const missedFlags = totalFlags - caughtFlags;
  const flagCoverage = totalFlags > 0 ? caughtFlags / totalFlags : 1;

  // Start from sanitized non-negative base probabilities
  const raw: Record<OutcomeState, number> = {
    SUPER_RETURN: Math.max(0.01, baseDist.SUPER_RETURN),
    EXPECTED_RETURN: Math.max(0.01, baseDist.EXPECTED_RETURN),
    BELOW_EXPECTED: Math.max(0.01, baseDist.BELOW_EXPECTED),
    FRAUD: Math.max(0.005, baseDist.FRAUD),
  };

  // Analysis quality shift: -1 (poor diligence) to +1 (thorough diligence)
  const qualityTilt = (qualityNorm - 0.5) * 2;
  if (qualityTilt >= 0) {
    const pullFromBelow = raw.BELOW_EXPECTED * (0.42 * qualityTilt);
    const pullFromFraud = raw.FRAUD * (0.35 * qualityTilt);
    raw.BELOW_EXPECTED -= pullFromBelow;
    raw.FRAUD -= pullFromFraud;
    raw.SUPER_RETURN += (pullFromBelow + pullFromFraud) * 0.42;
    raw.EXPECTED_RETURN += (pullFromBelow + pullFromFraud) * 0.58;
  } else {
    const penalty = -qualityTilt;
    const pullFromSuper = raw.SUPER_RETURN * (0.45 * penalty);
    const pullFromExpected = raw.EXPECTED_RETURN * (0.3 * penalty);
    raw.SUPER_RETURN -= pullFromSuper;
    raw.EXPECTED_RETURN -= pullFromExpected;
    raw.BELOW_EXPECTED += (pullFromSuper + pullFromExpected) * 0.68;
    raw.FRAUD += (pullFromSuper + pullFromExpected) * 0.32;
  }

  // Red flag effect: ignored flags sharply elevate fraud & downside risk
  if (totalFlags > 0) {
    const missedRatio = 1 - flagCoverage;
    if (missedFlags > 0) {
      const fraudSurge = Math.min(0.42, missedRatio * 0.22 + missedFlags * 0.045);
      const belowSurge = Math.min(0.28, missedRatio * 0.14 + missedFlags * 0.025);
      raw.FRAUD += fraudSurge;
      raw.BELOW_EXPECTED += belowSurge;
      raw.SUPER_RETURN = Math.max(0.02, raw.SUPER_RETURN * (1 - missedRatio * 0.55));
      raw.EXPECTED_RETURN = Math.max(0.05, raw.EXPECTED_RETURN * (1 - missedRatio * 0.35));
    } else {
      // Every red flag caught lowers unmitigated fraud shock but retains tail risk
      raw.FRAUD *= 0.62;
      raw.EXPECTED_RETURN += 0.06;
      raw.SUPER_RETURN += 0.03;
    }
  }

  // Numeric macro regime shift
  const shift = MACRO_SHIFT[regime];
  raw.SUPER_RETURN = Math.max(0.01, raw.SUPER_RETURN + shift.super);
  raw.EXPECTED_RETURN = Math.max(0.01, raw.EXPECTED_RETURN + shift.expected);
  raw.BELOW_EXPECTED = Math.max(0.01, raw.BELOW_EXPECTED + shift.below);
  raw.FRAUD = Math.max(0.01, raw.FRAUD + shift.fraud);

  // Multiplicative factor-level boosts applied before normalization
  const tags = options?.factorTags ?? [];
  if (tags.length > 0) {
    let upsideFactorMult = 1.0;
    if (regime === 'BULL') {
      if (tags.includes('CYCLICAL')) upsideFactorMult *= 1.3;
      if (tags.includes('SMALL_CAP')) upsideFactorMult *= 1.3;
      if (tags.includes('DEFENSIVE')) upsideFactorMult *= 0.85;
      if (options?.shockType === 'RATE_CUT') {
        if (tags.includes('RATE_SENSITIVE')) upsideFactorMult *= 1.3;
        if (tags.includes('LEVERAGED')) upsideFactorMult *= 1.3;
      }
    } else if (regime === 'BEAR') {
      if (tags.includes('DEFENSIVE')) upsideFactorMult *= 1.3;
      if (tags.includes('CYCLICAL')) upsideFactorMult *= 0.85;
      if (tags.includes('SMALL_CAP')) upsideFactorMult *= 0.85;
      if (options?.shockType === 'RATE_HIKE') {
        if (tags.includes('RATE_SENSITIVE')) upsideFactorMult *= 0.7;
        if (tags.includes('LEVERAGED')) upsideFactorMult *= 0.7;
      }
    }
    raw.SUPER_RETURN *= upsideFactorMult;
    raw.EXPECTED_RETURN *= 1 + (upsideFactorMult - 1) * 0.5;
  }

  // Lagged (cycle-1) sector momentum weight nudge
  if (typeof options?.sectorMomentumPct === 'number' && options.sectorMomentumPct !== 0) {
    raw.SUPER_RETURN = Math.max(
      0.01,
      raw.SUPER_RETURN + (options.sectorMomentumPct > 0 ? 0.05 : -0.05)
    );
  }

  // Optional turnaround quality adjustment (used primarily on distressed/hold names)
  if (turnaroundQuality === 'RECOVERABLE') {
    raw.SUPER_RETURN *= 1.22;
    raw.EXPECTED_RETURN *= 1.18;
    raw.BELOW_EXPECTED *= 0.8;
    raw.FRAUD *= 0.72;
  } else if (turnaroundQuality === 'VALUE_TRAP') {
    raw.SUPER_RETURN *= 0.55;
    raw.EXPECTED_RETURN *= 0.72;
    raw.BELOW_EXPECTED *= 1.35;
    raw.FRAUD *= 1.45;
  }

  // Hard FRAUD tail-risk floor of 0.02 (unless GOOD quality with all red flags caught)
  const allFlagsCaughtOnGood =
    options?.latentQuality === 'GOOD' && totalFlags > 0 && caughtFlags === totalFlags;
  const fraudFloor = allFlagsCaughtOnGood ? 0.005 : 0.02;

  return normalizeWithTailRisk(
    raw,
    {
      SUPER_RETURN: 0.02,
      EXPECTED_RETURN: 0.08,
      BELOW_EXPECTED: 0.05,
      FRAUD: fraudFloor,
    },
    0.82
  );
}

// ---------------------------------------------------------------------------
// 3. Investment Outcome Resolution
// ---------------------------------------------------------------------------

function computeFlagSummary(
  truth: HiddenCompanyTruth,
  flaggedRedFlags: readonly string[] | number
): {
  totalFlags: number;
  caughtCount: number;
  missedFlags: RedFlagItem[];
  matchedFlags: RedFlagItem[];
} {
  const allFlags = [...truth.visibleRedFlags, ...truth.hiddenRedFlags];
  const totalFlags = allFlags.length;

  if (typeof flaggedRedFlags === 'number') {
    const caughtCount = clamp(Math.floor(flaggedRedFlags), 0, totalFlags);
    return {
      totalFlags,
      caughtCount,
      matchedFlags: allFlags.slice(0, caughtCount),
      missedFlags: allFlags.slice(caughtCount),
    };
  }

  const flaggedSet = new Set(flaggedRedFlags);
  const matchedFlags = allFlags.filter((f) => flaggedSet.has(f.id));
  const missedFlags = allFlags.filter((f) => !flaggedSet.has(f.id));
  return {
    totalFlags,
    caughtCount: matchedFlags.length,
    matchedFlags,
    missedFlags,
  };
}

/**
 * Deterministically resolves an investment decision outcome using the
 * player's seed, company hidden truth, diligence quality, flagged red flags,
 * and macro regime.
 */
export function resolveInvestmentOutcome(
  seed: string,
  company: CompanyRecord,
  analysisScore: number,
  flaggedRedFlags: readonly string[] | number,
  macroRegime: OutcomeMacroRegime | MacroRegimeName,
  cycle = 1,
  allocationCr = 0,
  holdingCycles = 2,
  options: InvestmentOutcomeOptions = {}
): InvestmentOutcomeResult {
  const regime = mapMacroRegimeToOutcomeBand(macroRegime);
  const truth = readHiddenCompanyTruth(company);
  const rng = createScopedRng(seed, company.id, cycle);

  const clampedScore = clamp(analysisScore, 0, 100);
  const { totalFlags, caughtCount, matchedFlags, missedFlags } = computeFlagSummary(
    truth,
    flaggedRedFlags
  );
  const flagCoverage = totalFlags > 0 ? caughtCount / totalFlags : 1;

  const shiftedDist = computeShiftedDistribution(
    truth.baseOutcomeDistribution,
    clampedScore,
    caughtCount,
    totalFlags,
    regime,
    truth.turnaroundQuality,
    {
      factorTags: company.factorTags,
      latentQuality: truth.latentQuality,
      sectorMomentumPct: options.sectorMomentumPct,
    }
  );

  const outcome = sampleFromDistribution(rng, OUTCOME_KEYS, shiftedDist);
  const [lowRet, highRet] = RETURN_BANDS_BY_REGIME[regime][outcome];
  let returnPct = lowRet + rng() * (highRet - lowRet);

  // Market impact slippage (acyclic formula matching macroAndPortfolioEngine.computeMarketImpact)
  const effectiveMcapCr = Math.max(1, options.marketCapCr ?? company.marketCapCr);
  const effectiveLiquidity = clamp(options.liquidityScore ?? company.liquidityScore, 0, 100);
  let entryImpactPct = 0;
  let exitCostPct = 0;
  if (allocationCr > 0) {
    const sizePct = (allocationCr / effectiveMcapCr) * 100;
    const illiquidity = (100 - effectiveLiquidity) / 100;
    entryImpactPct = round2(Math.min(15, sizePct * 0.1 * (1 + illiquidity * 2)));
    exitCostPct = options.isExit ? round2(entryImpactPct * 1.5) : 0;
    returnPct -= entryImpactPct + exitCostPct;
  }
  const marketImpactCostCr = round2(
    allocationCr > 0 ? (allocationCr * (entryImpactPct + exitCostPct)) / 100 : 0
  );

  // Flagging red flags trims fraud drawdown slightly (earlier risk controls / sizing)
  const fraudRevealed =
    outcome === 'FRAUD' ||
    (truth.latentQuality === 'FRAUDULENT' && flagCoverage >= 0.5);

  if (outcome === 'FRAUD' && flagCoverage > 0) {
    returnPct = Math.min(-18, returnPct * (1 - flagCoverage * 0.25));
  }

  // Reputation delta + partial credit logic (BASE_REPUTATION_DELTA)
  let reputationDelta = BASE_REPUTATION_DELTA[outcome];
  let partialCreditAwarded = false;
  const fraudCausedByFlaggedRedFlag = outcome === 'FRAUD' && matchedFlags.length > 0;

  // Bonus: player flagged the specific red flag that caused the fraud
  if (outcome === 'FRAUD' && fraudCausedByFlaggedRedFlag) {
    reputationDelta += 3; // partial reputation protection
    partialCreditAwarded = true;
  }

  // Bonus: thesis held despite weak company quality (good process / resilient outcome)
  if (
    outcome === 'EXPECTED_RETURN' &&
    truth.latentQuality === 'WEAK' &&
    matchedFlags.length > 0
  ) {
    reputationDelta += 2;
    partialCreditAwarded = true;
  }

  // Penalty: player got lucky on a bad thesis
  if (outcome === 'SUPER_RETURN' && clampedScore < 50) {
    reputationDelta -= 2;
  }

  // Build educational post-mortem signals (safe to reveal after resolution)
  const postMortemSignals: PostMortemSignal[] = [];

  if (outcome === 'FRAUD' || truth.latentQuality === 'FRAUDULENT') {
    postMortemSignals.push({
      code: 'LATENT_FRAUD',
      label: 'Governance / Fraud Uncovered',
      impact: 'NEGATIVE',
      detail: fraudRevealed
        ? `${company.name} suffered a governance or reporting breakdown consistent with its latent risk profile.`
        : `Post-cycle review surfaced irregularities that remained unflagged during entry diligence.`,
    });
  } else if (outcome === 'SUPER_RETURN' && truth.latentQuality === 'GOOD') {
    postMortemSignals.push({
      code: 'QUALITY_COMPOUNDER',
      label: 'Underlying Quality Validated',
      impact: 'POSITIVE',
      detail: `${company.name} converted operating discipline and cash flows into above-band returns.`,
    });
  }

  if (matchedFlags.length > 0) {
    postMortemSignals.push({
      code: 'FLAGS_CAUGHT',
      label: `${matchedFlags.length}/${totalFlags} Red Flags Identified`,
      impact: 'POSITIVE',
      detail: `Flagged cues (${matchedFlags.map((f) => f.category).join(', ')}) earned risk-management credit.`,
    });
  }

  if (missedFlags.length > 0) {
    postMortemSignals.push({
      code: 'FLAGS_MISSED',
      label: `${missedFlags.length} Red Flag(s) Missed`,
      impact: 'NEGATIVE',
      detail: `Unflagged risks included ${missedFlags
        .slice(0, 3)
        .map((f) => `${f.headline} (${f.evidenceSource})`)
        .join('; ')}.`,
    });
  }

  if (partialCreditAwarded) {
    postMortemSignals.push({
      code: 'PARTIAL_CREDIT',
      label: 'Process Over Outcome Credit',
      impact: 'POSITIVE',
      detail: 'Sound primary-source diligence softened the reputation hit despite an adverse outcome.',
    });
  }

  postMortemSignals.push({
    code: 'MACRO_CONTEXT',
    label: `Macro Regime: ${regime}`,
    impact: regime === 'BULL' ? 'POSITIVE' : regime === 'BEAR' ? 'NEGATIVE' : 'NEUTRAL',
    detail:
      regime === 'BULL'
        ? 'Supportive liquidity and earnings tailwinds lifted expected return bands.'
        : regime === 'BEAR'
          ? 'Tight conditions compressed multiples and widened downside risk.'
          : 'Range-bound markets rewarded stock selection and disciplined valuation.',
  });

  const latestFin = company.financials3Y[2];
  let accumulatedDividendsCr = 0;
  if (allocationCr > 0 && latestFin.dividendPaid > 0 && latestFin.sharePrice > 0) {
    const dps =
      latestFin.sharesCr > 0
        ? latestFin.dividendPaid / latestFin.sharesCr
        : company.dividendPolicy.lastDpsInr;
    if (dps > 0) {
      const prorateYears = Math.max(0, holdingCycles) / CYCLES_PER_YEAR;
      accumulatedDividendsCr = round2(
        allocationCr * (dps / latestFin.sharePrice) * prorateYears
      );
    }
  }

  // Personal co-investment P&L, drawdown, and bankruptcy detection
  const personalCoInvestCr = Math.max(0, options.personalCoInvestCr ?? 0);
  const personalPnlCr = round2((personalCoInvestCr * returnPct) / 100);
  const updatedPersonalNetWorthCr =
    typeof options.personalNetWorthCr === 'number'
      ? round2(options.personalNetWorthCr + personalPnlCr)
      : undefined;
  const personalDrawdownPct =
    typeof options.personalNetWorthCr === 'number' && options.personalNetWorthCr > 0 && personalPnlCr < 0
      ? round2((personalPnlCr / options.personalNetWorthCr) * 100)
      : 0;
  const personalBankruptcyTriggered =
    typeof updatedPersonalNetWorthCr === 'number' && updatedPersonalNetWorthCr < 0;

  if (personalBankruptcyTriggered) {
    reputationDelta -= 20;
    postMortemSignals.push({
      code: 'PERSONAL_BANKRUPTCY',
      label: 'Personal Co-Invest Bankruptcy Triggered',
      impact: 'NEGATIVE',
      detail: 'Personal net worth dropped below ₹0 Cr: reputation −20, borrowing line cut 50%, and LP fundraising frozen for 4 cycles.',
    });
  }

  return {
    outcome,
    returnPct: round2(returnPct),
    fraudRevealed,
    reputationDelta,
    partialCreditAwarded,
    accumulatedDividendsCr,
    entryImpactPct,
    exitCostPct,
    marketImpactCostCr,
    personalPnlCr,
    updatedPersonalNetWorthCr,
    personalDrawdownPct,
    personalBankruptcyTriggered,
    postMortemSignals,
  };
}

// ---------------------------------------------------------------------------
// 4. Hold / Turnaround Outcome Resolution
// ---------------------------------------------------------------------------

/**
 * Resolves a locked `HOLD` position against its `HoldMemo`, milestone
 * execution, macro regime, and hidden turnaround quality, returning an
 * explicit opportunity-cost comparison against the cycle's market benchmark.
 */
export function resolveHoldOutcome(
  seed: string,
  holding: PortfolioPosition,
  holdMemo: HoldMemo,
  holdQualityScore: number,
  macroRegime: OutcomeMacroRegime | MacroRegimeName,
  options: HoldResolutionOptions = {}
): HoldOutcomeResult {
  const regime = mapMacroRegimeToOutcomeBand(macroRegime);
  const cycle = options.cycle ?? holdMemo.lockedAtCycle + Math.max(1, holdMemo.horizonCycles);
  const rng = createScopedRng(seed, `${holding.companyId}:HOLD`, cycle);

  const truth = options.company ? readHiddenCompanyTruth(options.company) : undefined;
  const turnaroundQuality: TurnaroundQuality = truth?.turnaroundQuality ?? 'UNCERTAIN';
  const isFraudulent = truth?.latentQuality === 'FRAUDULENT';

  const qualityNorm = clamp(holdQualityScore, 0, 100) / 100;
  const totalMilestones = holdMemo.milestones.length;
  const metMilestones = holdMemo.milestones.filter((m) => m.met).length;
  const milestoneRatio = totalMilestones > 0 ? metMilestones / totalMilestones : qualityNorm;
  const triggersFired = holdMemo.forcedTriggersFired.length;

  // Base hold probabilities shaped by turnaround quality
  const raw: Record<HoldOutcomeState, number> =
    turnaroundQuality === 'RECOVERABLE'
      ? { TURNAROUND: 0.44, SLOW_RECOVERY: 0.34, DEAD_MONEY: 0.16, VALUE_TRAP_OR_FRAUD: 0.06 }
      : turnaroundQuality === 'VALUE_TRAP'
        ? { TURNAROUND: 0.07, SLOW_RECOVERY: 0.16, DEAD_MONEY: 0.31, VALUE_TRAP_OR_FRAUD: 0.46 }
        : { TURNAROUND: 0.22, SLOW_RECOVERY: 0.32, DEAD_MONEY: 0.3, VALUE_TRAP_OR_FRAUD: 0.16 };

  if (isFraudulent) {
    raw.VALUE_TRAP_OR_FRAUD += 0.35;
    raw.TURNAROUND *= 0.3;
  }

  // Player hold memo quality + milestone execution shift mass
  const executionScore = 0.55 * qualityNorm + 0.45 * milestoneRatio;
  if (executionScore >= 0.6) {
    const lift = (executionScore - 0.5) * 0.5;
    raw.TURNAROUND += lift * 0.65;
    raw.SLOW_RECOVERY += lift * 0.35;
    raw.DEAD_MONEY = Math.max(0.05, raw.DEAD_MONEY - lift * 0.5);
    raw.VALUE_TRAP_OR_FRAUD = Math.max(0.03, raw.VALUE_TRAP_OR_FRAUD - lift * 0.5);
  } else {
    const drag = (0.5 - executionScore) * 0.5;
    raw.DEAD_MONEY += drag * 0.55;
    raw.VALUE_TRAP_OR_FRAUD += drag * 0.45;
    raw.TURNAROUND = Math.max(0.03, raw.TURNAROUND - drag * 0.6);
  }

  if (triggersFired > 0) {
    raw.DEAD_MONEY += Math.min(0.18, triggersFired * 0.06);
    raw.VALUE_TRAP_OR_FRAUD += Math.min(0.22, triggersFired * 0.08);
  }

  if (regime === 'BULL') {
    raw.TURNAROUND *= 1.28;
    raw.SLOW_RECOVERY *= 1.12;
    raw.DEAD_MONEY *= 0.85;
  } else if (regime === 'BEAR') {
    raw.TURNAROUND *= 0.62;
    raw.DEAD_MONEY *= 1.25;
    raw.VALUE_TRAP_OR_FRAUD *= 1.3;
  }

  // Normalize with strict tail-risk floors (no 100% certainty)
  const floors: Record<HoldOutcomeState, number> = {
    TURNAROUND: 0.02,
    SLOW_RECOVERY: 0.06,
    DEAD_MONEY: 0.05,
    VALUE_TRAP_OR_FRAUD: 0.02,
  };
  for (const key of HOLD_OUTCOME_KEYS) {
    raw[key] = Math.max(floors[key], raw[key]);
  }
  const sum =
    raw.TURNAROUND + raw.SLOW_RECOVERY + raw.DEAD_MONEY + raw.VALUE_TRAP_OR_FRAUD;
  const dist: Record<HoldOutcomeState, number> = {
    TURNAROUND: raw.TURNAROUND / sum,
    SLOW_RECOVERY: raw.SLOW_RECOVERY / sum,
    DEAD_MONEY: raw.DEAD_MONEY / sum,
    VALUE_TRAP_OR_FRAUD: raw.VALUE_TRAP_OR_FRAUD / sum,
  };

  const outcome = sampleFromDistribution(rng, HOLD_OUTCOME_KEYS, dist);

  const [benchLow, benchHigh] = BENCHMARK_RETURN_BANDS[regime];
  const benchmarkReturnPct =
    options.benchmarkReturnPct !== undefined
      ? round2(options.benchmarkReturnPct)
      : round2(benchLow + rng() * (benchHigh - benchLow));

  let holdReturnBand: [number, number];
  switch (outcome) {
    case 'TURNAROUND':
      holdReturnBand = regime === 'BEAR' ? [12, 34] : [26, 62];
      break;
    case 'SLOW_RECOVERY':
      holdReturnBand = regime === 'BEAR' ? [-4, 10] : [6, 19];
      break;
    case 'DEAD_MONEY':
      holdReturnBand = regime === 'BEAR' ? [-18, -3] : [-6, 5];
      break;
    case 'VALUE_TRAP_OR_FRAUD':
    default:
      holdReturnBand = regime === 'BEAR' ? [-82, -38] : [-68, -24];
      break;
  }

  const returnPct = round2(
    holdReturnBand[0] + rng() * (holdReturnBand[1] - holdReturnBand[0])
  );
  const opportunityCostPct = round2(returnPct - benchmarkReturnPct);
  const opportunityCostCr = round2((holding.investedCr * opportunityCostPct) / 100);

  const thesisValidated =
    outcome === 'TURNAROUND' || (outcome === 'SLOW_RECOVERY' && opportunityCostPct >= -3);

  let reputationDelta = 0;
  if (outcome === 'TURNAROUND') {
    reputationDelta = holdQualityScore >= 70 ? 7 : 4;
  } else if (outcome === 'SLOW_RECOVERY') {
    reputationDelta = opportunityCostPct >= 0 ? 2 : 0;
  } else if (outcome === 'DEAD_MONEY') {
    reputationDelta = -3;
  } else {
    reputationDelta = holdMemo.exitTriggers.length > 0 && holdQualityScore >= 70 ? -6 : -11;
  }

  const postMortemSignals: PostMortemSignal[] = [
    {
      code: 'HOLD_RESULT',
      label: `Hold Resolution: ${outcome.replace(/_/g, ' ')}`,
      impact:
        outcome === 'TURNAROUND'
          ? 'POSITIVE'
          : outcome === 'SLOW_RECOVERY'
            ? 'NEUTRAL'
            : 'NEGATIVE',
      detail: `${holding.companyName} delivered ${returnPct.toFixed(2)}% vs. market benchmark ${benchmarkReturnPct.toFixed(2)}% (${opportunityCostPct >= 0 ? '+' : ''}${opportunityCostPct.toFixed(2)}% relative).`,
    },
    {
      code: 'MILESTONES',
      label: `Milestones Met: ${metMilestones}/${totalMilestones}`,
      impact: milestoneRatio >= 0.65 ? 'POSITIVE' : milestoneRatio >= 0.35 ? 'NEUTRAL' : 'NEGATIVE',
      detail:
        totalMilestones > 0
          ? `Tracked thesis milestones finished at ${Math.round(milestoneRatio * 100)}% completion.`
          : 'No formal quantitative milestones were locked inside the Hold Memo.',
    },
    {
      code: 'OPPORTUNITY_COST',
      label: opportunityCostPct >= 0 ? 'Positive Alpha vs Benchmark' : 'Opportunity Cost Drag',
      impact: opportunityCostPct >= 0 ? 'POSITIVE' : 'NEGATIVE',
      detail: `Capital tied up generated ${opportunityCostCr >= 0 ? '+' : ''}₹${opportunityCostCr.toFixed(2)} Cr relative to deploying into the market benchmark.`,
    },
  ];

  if (triggersFired > 0) {
    postMortemSignals.push({
      code: 'FORCED_TRIGGERS',
      label: `${triggersFired} Forced Exit Trigger(s) Fired`,
      impact: 'NEGATIVE',
      detail: 'Holding past pre-defined exit triggers amplified downside and dead-money drag.',
    });
  }

  return {
    outcome,
    returnPct,
    benchmarkReturnPct,
    opportunityCostPct,
    opportunityCostCr,
    thesisValidated,
    milestoneCompletionPct: Math.round(milestoneRatio * 100),
    reputationDelta,
    postMortemSignals,
  };
}

// ---------------------------------------------------------------------------
// 5. Built-in Self Test Helper
// ---------------------------------------------------------------------------

export function selfTestOutcomeEngine(): OutcomeEngineSelfTestResult {
  const failures: string[] = [];
  let checksRun = 0;

  const assert = (condition: boolean, message: string) => {
    checksRun += 1;
    if (!condition) failures.push(message);
  };

  // 1. PRNG reproducibility & cross-seed divergence
  const r1 = createScopedRng('seed-alpha', 'CO-001', 1);
  const r2 = createScopedRng('seed-alpha', 'CO-001', 1);
  const r3 = createScopedRng('seed-beta', 'CO-001', 1);
  const v1 = r1();
  const v2 = r2();
  const v3 = r3();
  assert(v1 === v2, 'Same seed/company/cycle must reproduce identical PRNG draw');
  assert(v1 !== v3, 'Different player seeds should produce different PRNG draws');
  assert(v1 >= 0 && v1 < 1 && v3 >= 0 && v3 < 1, 'PRNG outputs must lie in [0, 1)');

  // 2. Shifted distribution normalization & tail-risk invariants
  const baseDist: OutcomeDistribution = {
    SUPER_RETURN: 0.2,
    EXPECTED_RETURN: 0.45,
    BELOW_EXPECTED: 0.25,
    FRAUD: 0.1,
  };

  const strongDist = computeShiftedDistribution(baseDist, 95, 3, 3, 'BULL', 'RECOVERABLE');
  const weakDist = computeShiftedDistribution(baseDist, 15, 0, 3, 'BEAR', 'VALUE_TRAP');

  const sumStrong =
    strongDist.SUPER_RETURN +
    strongDist.EXPECTED_RETURN +
    strongDist.BELOW_EXPECTED +
    strongDist.FRAUD;
  const sumWeak =
    weakDist.SUPER_RETURN +
    weakDist.EXPECTED_RETURN +
    weakDist.BELOW_EXPECTED +
    weakDist.FRAUD;

  assert(Math.abs(sumStrong - 1) < 1e-6, `strongDist must sum to 1 (got ${sumStrong})`);
  assert(Math.abs(sumWeak - 1) < 1e-6, `weakDist must sum to 1 (got ${sumWeak})`);
  assert(
    strongDist.SUPER_RETURN < 1 && strongDist.FRAUD > 0 && strongDist.BELOW_EXPECTED > 0,
    'Strong diligence must preserve tail risk and never reach 100% certainty'
  );
  assert(
    strongDist.SUPER_RETURN + strongDist.EXPECTED_RETURN >
      weakDist.SUPER_RETURN + weakDist.EXPECTED_RETURN,
    'High analysis + caught flags in BULL must outperform weak analysis + missed flags in BEAR'
  );
  assert(
    weakDist.FRAUD > strongDist.FRAUD,
    'Ignored red flags must sharply raise FRAUD weight vs caught red flags'
  );

  // 3. Synthetic company fixture for resolveInvestmentOutcome & redaction test
  const sampleFinancial = {
    fiscalYear: 'FY2025-26',
    revenue: 500,
    ebitda: 90,
    ebit: 70,
    interest: 15,
    pat: 42,
    cfo: 55,
    capex: 20,
    totalDebt: 120,
    cash: 45,
    equity: 310,
    currentAssets: 190,
    currentLiabilities: 110,
    receivables: 75,
    inventory: 60,
    payables: 55,
    dividendPaid: 10,
    sharesCr: 5,
    sharePrice: 120,
  };

  const sampleCompany: CompanyRecord = {
    id: 'CO-SELFTEST-01',
    name: 'Testcraft Engineering Ltd.',
    ticker: 'TESTCRAFT',
    sector: 'Industrials',
    marketCapCr: 600,
    capBucket: 'SMALL',
    factorTags: ['CYCLICAL', 'SMALL_CAP'],
    leverageType: 'MIXED',
    liquidityScore: 62,
    financials3Y: [sampleFinancial, sampleFinancial, sampleFinancial],
    messyDataDiscrepancies: [],
    redFlags: {
      visible: [
        {
          id: 'RF-V1',
          category: 'RECEIVABLES_BLOAT',
          headline: 'Receivable days jumped 42%',
          detail: 'Trade receivables outpaced revenue growth.',
          severity: 'MEDIUM',
          evidenceSource: 'Schedule III Trade Receivables',
          impactWeight: 2,
        },
      ],
      hiddenUntilAnalysis: [
        {
          id: 'RF-H1',
          category: 'RELATED_PARTY',
          headline: 'Unsecured loan to promoter entity',
          detail: 'Zero-interest advance routed through subsidiary.',
          severity: 'HIGH',
          evidenceSource: 'Note 22 · RPT',
          impactWeight: 3,
        },
      ],
    },
    capexProposal: {
      id: 'CAP-1',
      title: 'Pune Plant Expansion',
      outlayCr: 40,
      durationYears: 5,
      annualIncrementalCashFlowsCr: [12, 14, 16, 16, 15],
      salvageValueCr: 5,
      workingCapitalOutlayCr: 4,
      expectedIrrPct: 16.2,
      hurdleWaccPct: 12.5,
      fundingMix: 'MIXED_DEBT_EQUITY',
      isStrategicNecessity: false,
      executionRisk: 'MEDIUM',
    },
    dividendPolicy: {
      policyType: 'STABLE_PAYOUT',
      targetPayoutRatioPct: 24,
      trailing3YPayoutRatiosPct: [22, 24, 24],
      lastDpsInr: 2,
      roePct: 13.5,
      costOfEquityPct: 14.0,
      walterModelSignal: 'DISTRIBUTE',
      gordonGrowthPct: 6.5,
      debtFundedWarning: false,
    },
    latentQuality: 'AVERAGE',
    baseOutcomeDistribution: baseDist,
    turnaroundQuality: 'UNCERTAIN',
    corporateEvents: [],
  };

  const publicView = stripHiddenCompanyData(sampleCompany) as unknown as Record<string, unknown>;
  assert(!('latentQuality' in publicView), 'Public view must hide latentQuality');
  assert(
    !('baseOutcomeDistribution' in publicView),
    'Public view must hide baseOutcomeDistribution'
  );
  assert(!('turnaroundQuality' in publicView), 'Public view must hide turnaroundQuality');

  const outA1 = resolveInvestmentOutcome('player-1', sampleCompany, 80, ['RF-V1', 'RF-H1'], 'BULL', 2);
  const outA2 = resolveInvestmentOutcome('player-1', sampleCompany, 80, ['RF-V1', 'RF-H1'], 'BULL', 2);
  assert(
    outA1.outcome === outA2.outcome && outA1.returnPct === outA2.returnPct,
    'resolveInvestmentOutcome must be deterministic for same inputs'
  );

  // Confirm multiple different player seeds produce non-identical return outcomes
  const distinctReturns = new Set<number>();
  for (let i = 0; i < 20; i++) {
    const res = resolveInvestmentOutcome(`player-${i}`, sampleCompany, 55, ['RF-V1'], 'SIDEWAYS', 1);
    distinctReturns.add(res.returnPct);
  }
  assert(
    distinctReturns.size >= 5,
    'Different player seeds must produce diverse outcome returns for the same company'
  );

  // 4. Hold outcome resolution & opportunity cost math
  const sampleHolding: PortfolioPosition = {
    positionId: 'POS-1',
    companyId: sampleCompany.id,
    ticker: sampleCompany.ticker,
    companyName: sampleCompany.name,
    status: 'ACTIVE',
    entryCycle: 1,
    lastActionCycle: 2,
    investedCr: 10,
    currentValueCr: 8.5,
    averageEntryPrice: 120,
    unitsCr: 0.0833,
    ownershipPct: 1.67,
    unrealisedPnlCr: -1.5,
    realisedPnlCr: 0,
    dividendsReceivedCr: 0.1,
    diligenceCompleted: true,
    discoveredRedFlagIds: ['RF-V1'],
    reconciledDiscrepancyIds: [],
    actionHistory: [],
  };

  const sampleMemo: HoldMemo = {
    thesis: 'Working capital normalises once OEM schedule resets.',
    milestones: [
      { description: 'DSO below 60 days', dueCycle: 3, metric: 'DSO', met: true },
      { description: 'CFO/PAT > 1.0', dueCycle: 4, metric: 'CFO_PAT', met: false },
    ],
    horizonCycles: 2,
    runwayMonths: 18,
    fundingPath: 'Internal accruals',
    exitTriggers: ['Debt/EBITDA > 3.5x'],
    opportunityCostNote: 'Beats passive index if recovery hits target margin.',
    maxExposureCapPct: 8,
    lockedAtCycle: 2,
    convictionScore: 72,
    forcedTriggersFired: [],
  };

  const holdRes = resolveHoldOutcome('player-1', sampleHolding, sampleMemo, 75, 'SIDEWAYS', {
    company: sampleCompany,
    benchmarkReturnPct: 8,
  });

  assert(
    HOLD_OUTCOME_KEYS.includes(holdRes.outcome),
    `Invalid hold outcome: ${holdRes.outcome}`
  );
  assert(
    Math.abs(holdRes.opportunityCostPct - round2(holdRes.returnPct - holdRes.benchmarkReturnPct)) <
      1e-6,
    'opportunityCostPct must equal returnPct - benchmarkReturnPct'
  );
  assert(
    Math.abs(
      holdRes.opportunityCostCr - round2((sampleHolding.investedCr * holdRes.opportunityCostPct) / 100)
    ) < 1e-6,
    'opportunityCostCr must match investedCr * opportunityCostPct / 100'
  );

  // 5. Sample 10 synthetic factor profiles across BULL, BEAR, SIDEWAYS (+ rate shocks)
  const sampleTagSets: ReadonlyArray<readonly FactorTag[]> = [
    ['CYCLICAL', 'SMALL_CAP'],
    ['DEFENSIVE'],
    ['RATE_SENSITIVE', 'LEVERAGED'],
    ['EXPORT'],
    ['CYCLICAL', 'LEVERAGED'],
    ['SMALL_CAP', 'DEFENSIVE'],
    ['RATE_SENSITIVE'],
    ['LEVERAGED'],
    ['CYCLICAL', 'EXPORT'],
    ['DEFENSIVE', 'EXPORT'],
  ];
  const sampleRegimes: ReadonlyArray<{
    regime: OutcomeMacroRegime;
    shockType: 'RATE_HIKE' | 'RATE_CUT' | null;
  }> = [
    { regime: 'BULL', shockType: 'RATE_CUT' },
    { regime: 'BEAR', shockType: 'RATE_HIKE' },
    { regime: 'SIDEWAYS', shockType: null },
  ];
  for (const r of sampleRegimes) {
    for (let i = 0; i < sampleTagSets.length; i++) {
      const shifted = computeShiftedDistribution(
        baseDist,
        40 + i * 6,
        i % 3,
        4,
        r.regime,
        i % 2 === 0 ? 'RECOVERABLE' : 'VALUE_TRAP',
        { factorTags: sampleTagSets[i], shockType: r.shockType }
      );
      const sum =
        shifted.SUPER_RETURN +
        shifted.EXPECTED_RETURN +
        shifted.BELOW_EXPECTED +
        shifted.FRAUD;
      assert(
        Math.abs(sum - 1.0) < 1e-6,
        `Sample #${i} under ${r.regime} (${r.shockType}) must sum to 1.0, got ${sum}`
      );
      assert(
        shifted.FRAUD >= 0.02 - 1e-9,
        `Sample #${i} under ${r.regime} (${r.shockType}) FRAUD floor violated: ${shifted.FRAUD}`
      );
    }
  }

  return {
    passed: failures.length === 0,
    checksRun,
    failures,
  };
}
