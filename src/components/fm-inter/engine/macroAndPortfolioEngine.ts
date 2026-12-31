/**
 * Macro Regime Cycle, Portfolio Risk & Exit Liquidity Engine
 * for the CA Inter Financial Management Simulator (`fmInter`).
 */

import type {
  CompanyRecord,
  FactorTag,
  MacroRegime,
  MacroRegimeName,
  PortfolioPosition,
} from '../../../types/fmInter/core';
import {
  createScopedRng,
  mapMacroRegimeToOutcomeBand,
  type OutcomeMacroRegime,
} from './outcomeEngine';

// ---------------------------------------------------------------------------
// Helpers & Constants
// ---------------------------------------------------------------------------

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

const ALL_FACTORS: readonly FactorTag[] = [
  'CYCLICAL',
  'RATE_SENSITIVE',
  'EXPORT',
  'LEVERAGED',
  'SMALL_CAP',
  'DEFENSIVE',
];

const CORE_SECTORS: readonly string[] = [
  'IT Services',
  'Pharma & Healthcare',
  'FMCG',
  'Auto & Ancillaries',
  'Industrials',
  'Metals & Mining',
  'Energy & Utilities',
  'Financials',
  'Chemicals',
  'Consumer Durables',
  'Logistics & Infra',
  'Textiles & Retail',
];

// ---------------------------------------------------------------------------
// 1. Macro Regime Cycling & Shocks
// ---------------------------------------------------------------------------

export type MacroShockType =
  | 'INFLATION_PRINT'
  | 'RATE_HIKE'
  | 'RATE_CUT'
  | 'GDP_REVISION'
  | 'BUDGET_POLICY_CHANGE';

export interface MacroShockEvent {
  id: string;
  cycle: number;
  type: MacroShockType;
  headline: string;
  description: string;
  repoRateDeltaPct: number;
  inflationDeltaPct: number;
  fxDeltaInr: number;
  /** Positive = earnings/valuation tailwind; negative = headwind. */
  factorImpacts: Record<FactorTag, number>;
}

export interface AdvanceMacroResult {
  macroRegime: MacroRegime;
  outcomeBand: OutcomeMacroRegime;
  previousBand: OutcomeMacroRegime;
  regimeChanged: boolean;
  shockEvent: MacroShockEvent | null;
  /** Delta applied to the player's own floating borrowing cost (percentage points). */
  borrowingCostDeltaPct: number;
  /** Lagged sector momentum scores (-20 to +20) carried into the next cycle. */
  laggedSectorMomentum: Record<string, number>;
  /** Combined score adjustment for leveraged/export/import companies. */
  factorRescoreAdjustments: Record<FactorTag, number>;
  /** Company IDs re-scored by a RATE_HIKE or RATE_CUT shock (FLOATING/MIXED + LEVERAGED only). */
  rateShockRescoredCompanyIds: string[];
  /** Per-company score impact from the rate shock (FIXED and NONE companies are excluded/immune). */
  rateShockCompanyImpacts: Record<string, number>;
}

function buildRegimePreset(
  targetBand: OutcomeMacroRegime,
  cycle: number,
  rng: () => number
): MacroRegime {
  if (targetBand === 'BULL') {
    const name: MacroRegimeName = rng() > 0.45 ? 'EXPANSION' : 'GOLDILOCKS';
    return {
      name,
      cycleStarted: cycle,
      repoRatePct: round2(name === 'GOLDILOCKS' ? 5.5 + rng() * 0.5 : 6.0 + rng() * 0.5),
      inflationPct: round2(name === 'GOLDILOCKS' ? 3.6 + rng() * 0.7 : 4.2 + rng() * 0.9),
      gdpGrowthPct: round2(6.9 + rng() * 1.1),
      inrPerUsd: round2(82.2 + rng() * 1.6),
      creditSpreadBps: Math.round(115 + rng() * 45),
      equityRiskPremiumPct: round2(5.2 + rng() * 0.7),
      factorMultipliers: {
        CYCLICAL: 1.18,
        RATE_SENSITIVE: 1.14,
        EXPORT: 1.04,
        LEVERAGED: 1.07,
        SMALL_CAP: 1.2,
        DEFENSIVE: 0.94,
      },
      narrative:
        name === 'GOLDILOCKS'
          ? 'Soft inflation and resilient demand support valuation expansion and credit availability.'
          : 'Broad-based capex and earnings upgrades lift cyclicals, autos, and quality mid/small caps.',
    };
  }

  if (targetBand === 'BEAR') {
    const roll = rng();
    const name: MacroRegimeName =
      roll < 0.35 ? 'STAGFLATION' : roll < 0.7 ? 'CREDIT_CRUNCH' : 'RECESSION';
    return {
      name,
      cycleStarted: cycle,
      repoRatePct: round2(name === 'STAGFLATION' ? 7.0 + rng() * 0.75 : 6.25 + rng() * 1.0),
      inflationPct: round2(name === 'STAGFLATION' ? 6.4 + rng() * 1.4 : 4.5 + rng() * 1.3),
      gdpGrowthPct: round2(3.8 + rng() * 1.5),
      inrPerUsd: round2(85.2 + rng() * 3.1),
      creditSpreadBps: Math.round(255 + rng() * 95),
      equityRiskPremiumPct: round2(7.0 + rng() * 1.1),
      factorMultipliers: {
        CYCLICAL: 0.78,
        RATE_SENSITIVE: 0.76,
        EXPORT: 1.08,
        LEVERAGED: 0.68,
        SMALL_CAP: 0.74,
        DEFENSIVE: 1.16,
      },
      narrative:
        name === 'STAGFLATION'
          ? 'Elevated CPI forces tighter RBI stance while growth cools, punishing leveraged borrowers.'
          : name === 'CREDIT_CRUNCH'
            ? 'Refinancing spreads widen sharply; balance-sheet liquidity and CFO quality dominate returns.'
            : 'Slowing order books compress margins across cyclical and small-cap issuers.',
    };
  }

  // SIDEWAYS / TIGHTENING
  return {
    name: 'TIGHTENING',
    cycleStarted: cycle,
    repoRatePct: round2(6.5 + rng() * 0.5),
    inflationPct: round2(4.8 + rng() * 0.9),
    gdpGrowthPct: round2(5.9 + rng() * 0.9),
    inrPerUsd: round2(83.6 + rng() * 1.8),
    creditSpreadBps: Math.round(180 + rng() * 55),
    equityRiskPremiumPct: round2(6.1 + rng() * 0.6),
    factorMultipliers: {
      CYCLICAL: 0.95,
      RATE_SENSITIVE: 0.9,
      EXPORT: 1.08,
      LEVERAGED: 0.86,
      SMALL_CAP: 0.92,
      DEFENSIVE: 1.08,
    },
    narrative:
      'Range-bound tape rewards stock picking, cash-conversion discipline, and sensible entry multiples.',
  };
}

function nextRegimeBand(current: OutcomeMacroRegime, rng: () => number): OutcomeMacroRegime {
  if (current === 'BULL') return rng() < 0.7 ? 'SIDEWAYS' : 'BEAR';
  if (current === 'SIDEWAYS') return rng() < 0.5 ? 'BULL' : 'BEAR';
  return rng() < 0.65 ? 'SIDEWAYS' : 'BULL';
}

function maybeGenerateShock(
  cycle: number,
  regime: MacroRegime,
  rng: () => number
): MacroShockEvent | null {
  // ~42% chance of a notable macro shock in any given cycle
  if (rng() > 0.42) return null;

  const shockTypes: MacroShockType[] = [
    'INFLATION_PRINT',
    'RATE_HIKE',
    'RATE_CUT',
    'GDP_REVISION',
    'BUDGET_POLICY_CHANGE',
  ];
  const type = shockTypes[Math.floor(rng() * shockTypes.length)] ?? 'INFLATION_PRINT';

  switch (type) {
    case 'INFLATION_PRINT': {
      const upside = rng() < 0.6;
      return {
        id: `SHOCK-${cycle}-CPI`,
        cycle,
        type,
        headline: upside ? 'Hotter-than-expected CPI Print' : 'Benign CPI Inflation Surprise',
        description: upside
          ? 'Food and core inflation rose above RBI comfort band, pressuring input margins and floating debt rates.'
          : 'Core CPI cooled below consensus, easing margin pressure and supporting rate-sensitive equities.',
        repoRateDeltaPct: upside ? 0.25 : 0,
        inflationDeltaPct: upside ? 0.65 : -0.55,
        fxDeltaInr: upside ? 0.65 : -0.4,
        factorImpacts: upside
          ? { CYCLICAL: -4, RATE_SENSITIVE: -7, EXPORT: 3, LEVERAGED: -8, SMALL_CAP: -5, DEFENSIVE: 3 }
          : { CYCLICAL: 4, RATE_SENSITIVE: 6, EXPORT: -1, LEVERAGED: 5, SMALL_CAP: 4, DEFENSIVE: 1 },
      };
    }
    case 'RATE_HIKE':
      return {
        id: `SHOCK-${cycle}-HIKE`,
        cycle,
        type,
        headline: 'RBI MPC Delivers +50 bps Repo Hike',
        description:
          'Floating-rate corporate borrowing costs reset higher, squeezing ICR on leveraged balance sheets.',
        repoRateDeltaPct: 0.5,
        inflationDeltaPct: -0.2,
        fxDeltaInr: -0.5,
        factorImpacts: {
          CYCLICAL: -5,
          RATE_SENSITIVE: -10,
          EXPORT: -2,
          LEVERAGED: -12,
          SMALL_CAP: -6,
          DEFENSIVE: 2,
        },
      };
    case 'RATE_CUT':
      return {
        id: `SHOCK-${cycle}-CUT`,
        cycle,
        type,
        headline: 'RBI MPC Cuts Repo Rate by 50 bps',
        description:
          'Lower benchmark rates reduce refinancing spreads and lift DCF valuations on long-duration assets.',
        repoRateDeltaPct: -0.5,
        inflationDeltaPct: 0.15,
        fxDeltaInr: 0.55,
        factorImpacts: {
          CYCLICAL: 6,
          RATE_SENSITIVE: 10,
          EXPORT: 3,
          LEVERAGED: 9,
          SMALL_CAP: 7,
          DEFENSIVE: -1,
        },
      };
    case 'GDP_REVISION': {
      const upgrade = regime.gdpGrowthPct >= 5.5 ? rng() < 0.6 : rng() < 0.35;
      return {
        id: `SHOCK-${cycle}-GDP`,
        cycle,
        type,
        headline: upgrade ? 'FY GDP Forecast Revised Upward' : 'FY GDP Forecast Trimmed',
        description: upgrade
          ? 'Strong manufacturing and services prints lift domestic demand expectations.'
          : 'Weak rural and export prints dampen earnings visibility for cyclical sectors.',
        repoRateDeltaPct: 0,
        inflationDeltaPct: upgrade ? 0.1 : -0.15,
        fxDeltaInr: upgrade ? -0.45 : 0.75,
        factorImpacts: upgrade
          ? { CYCLICAL: 8, RATE_SENSITIVE: 4, EXPORT: 1, LEVERAGED: 4, SMALL_CAP: 6, DEFENSIVE: -2 }
          : { CYCLICAL: -8, RATE_SENSITIVE: -4, EXPORT: 2, LEVERAGED: -7, SMALL_CAP: -7, DEFENSIVE: 4 },
      };
    }
    case 'BUDGET_POLICY_CHANGE':
    default: {
      const capexBoost = rng() < 0.55;
      return {
        id: `SHOCK-${cycle}-BUDGET`,
        cycle,
        type,
        headline: capexBoost
          ? 'Union Budget Expands Infrastructure Capex Outlay'
          : 'Union Budget Tightens Fiscal Deficit & Export Duties',
        description: capexBoost
          ? 'Higher public capex and PLI incentives boost industrials, metals, and logistics order books.'
          : 'Export cess / duty adjustments weigh on overseas-revenue issuers and levered contractors.',
        repoRateDeltaPct: capexBoost ? 0.1 : -0.1,
        inflationDeltaPct: capexBoost ? 0.2 : -0.1,
        fxDeltaInr: capexBoost ? 0.15 : 0.45,
        factorImpacts: capexBoost
          ? { CYCLICAL: 9, RATE_SENSITIVE: 2, EXPORT: 2, LEVERAGED: 3, SMALL_CAP: 5, DEFENSIVE: 0 }
          : { CYCLICAL: -4, RATE_SENSITIVE: 1, EXPORT: -8, LEVERAGED: -5, SMALL_CAP: -4, DEFENSIVE: 3 },
      };
    }
  }
}

/**
 * Advances the macro regime deterministically, switching regimes every 4–6
 * cycles and layering probabilistic shocks that re-score factor tags and float
 * the player's borrowing cost.
 */
export function advanceMacroRegime(
  currentMacro: MacroRegime,
  seed: string,
  cycle: number,
  companies?: readonly CompanyRecord[]
): AdvanceMacroResult {
  const rng = createScopedRng(seed, 'MACRO_ENGINE', cycle);
  const previousBand = mapMacroRegimeToOutcomeBand(currentMacro.name);

  // Regime holds for 4–6 cycles before transitioning
  const cyclesElapsed = Math.max(0, cycle - currentMacro.cycleStarted);
  const targetHoldLength = 4 + Math.floor(createScopedRng(seed, 'MACRO_LEN', currentMacro.cycleStarted)() * 3); // 4, 5, or 6
  const regimeChanged = cyclesElapsed >= targetHoldLength;

  const targetBand = regimeChanged ? nextRegimeBand(previousBand, rng) : previousBand;
  const nextMacro: MacroRegime = regimeChanged
    ? buildRegimePreset(targetBand, cycle, rng)
    : {
        ...currentMacro,
        repoRatePct: round2(clamp(currentMacro.repoRatePct + (rng() - 0.5) * 0.2, 4.0, 9.5)),
        inflationPct: round2(clamp(currentMacro.inflationPct + (rng() - 0.5) * 0.35, 2.0, 10.5)),
        gdpGrowthPct: round2(clamp(currentMacro.gdpGrowthPct + (rng() - 0.5) * 0.3, 2.0, 9.5)),
        inrPerUsd: round2(clamp(currentMacro.inrPerUsd + (rng() - 0.45) * 0.75, 76, 96)),
        creditSpreadBps: Math.round(clamp(currentMacro.creditSpreadBps + (rng() - 0.5) * 18, 90, 420)),
        factorMultipliers: { ...currentMacro.factorMultipliers },
      };

  const shockEvent = maybeGenerateShock(cycle, nextMacro, rng);
  const factorRescoreAdjustments: Record<FactorTag, number> = {
    CYCLICAL: 0,
    RATE_SENSITIVE: 0,
    EXPORT: 0,
    LEVERAGED: 0,
    SMALL_CAP: 0,
    DEFENSIVE: 0,
  };

  if (shockEvent) {
    nextMacro.repoRatePct = round2(clamp(nextMacro.repoRatePct + shockEvent.repoRateDeltaPct, 4.0, 9.5));
    nextMacro.inflationPct = round2(clamp(nextMacro.inflationPct + shockEvent.inflationDeltaPct, 2.0, 10.5));
    nextMacro.inrPerUsd = round2(clamp(nextMacro.inrPerUsd + shockEvent.fxDeltaInr, 76, 96));

    for (const tag of ALL_FACTORS) {
      const impact = shockEvent.factorImpacts[tag];
      factorRescoreAdjustments[tag] = impact;
      nextMacro.factorMultipliers[tag] = round2(
        clamp(nextMacro.factorMultipliers[tag] + impact / 100, 0.55, 1.45)
      );
    }
  }

  // FX depreciation tailwind for exporters, mild cost headwind for domestic levered borrowers
  const fxMove = nextMacro.inrPerUsd - currentMacro.inrPerUsd;
  if (Math.abs(fxMove) >= 0.35) {
    factorRescoreAdjustments.EXPORT = round2(factorRescoreAdjustments.EXPORT + fxMove * 1.5);
  }

  // Player's floating borrowing cost tracks repo + spread change
  const repoDelta = nextMacro.repoRatePct - currentMacro.repoRatePct;
  const spreadDeltaPct = (nextMacro.creditSpreadBps - currentMacro.creditSpreadBps) / 100;
  const borrowingCostDeltaPct = round2(repoDelta + spreadDeltaPct * 0.5);

  // 3-cycle trailing sector return momentum published with a 1-cycle lag:
  // players see momentum computed from cycle-1, not the current cycle's print.
  const prevHistory: Record<string, number[]> = { ...(currentMacro.sectorMomentumHistory ?? {}) };
  const laggedSectorMomentum: Record<string, number> = {};
  const nextHistory: Record<string, number[]> = {};
  const currentCycleSectorReturns: Record<string, number> = {};

  for (const sector of CORE_SECTORS) {
    const isDefensive = sector === 'FMCG' || sector === 'Pharma & Healthcare';
    const isExport =
      sector === 'IT Services' || sector === 'Pharma & Healthcare' || sector === 'Chemicals';
    let base = targetBand === 'BULL' ? 5.5 : targetBand === 'BEAR' ? -5.5 : 0.8;
    if (isDefensive && targetBand === 'BEAR') base += 6.5;
    if (isExport && fxMove > 0) base += 3.0;
    const ret = round2(clamp(base + (rng() - 0.5) * 6, -20, 20));
    currentCycleSectorReturns[sector] = ret;

    const existing = prevHistory[sector] ?? [];
    // Compute 1-cycle lagged trailing 3-cycle average (using history BEFORE pushing this cycle)
    if (existing.length > 0) {
      const windowPrev = existing.slice(-3);
      laggedSectorMomentum[sector] = round2(
        windowPrev.reduce((s, v) => s + v, 0) / windowPrev.length
      );
    } else if (currentMacro.sectorMomentum && typeof currentMacro.sectorMomentum[sector] === 'number') {
      laggedSectorMomentum[sector] = currentMacro.sectorMomentum[sector];
    } else {
      // Initial fallback uses outgoing regime baseline
      let initBase = previousBand === 'BULL' ? 4 : previousBand === 'BEAR' ? -4 : 0.5;
      if (isDefensive && previousBand === 'BEAR') initBase += 5;
      laggedSectorMomentum[sector] = round2(initBase);
    }

    nextHistory[sector] = [...existing, ret].slice(-6);
  }

  nextMacro.sectorMomentum = laggedSectorMomentum;
  nextMacro.sectorMomentumHistory = nextHistory;

  // Re-score individual companies on RATE_HIKE / RATE_CUT shocks:
  // only FLOATING (1.0x) or MIXED (0.5x) companies tagged LEVERAGED respond;
  // FIXED and NONE leverage companies are immune.
  const rateShockRescoredCompanyIds: string[] = [];
  const rateShockCompanyImpacts: Record<string, number> = {};
  if (
    companies &&
    shockEvent &&
    (shockEvent.type === 'RATE_HIKE' || shockEvent.type === 'RATE_CUT')
  ) {
    const baseLevImpact = shockEvent.factorImpacts.LEVERAGED;
    for (const company of companies) {
      if (
        (company.leverageType === 'FLOATING' || company.leverageType === 'MIXED') &&
        company.factorTags.includes('LEVERAGED')
      ) {
        const weight = company.leverageType === 'FLOATING' ? 1.0 : 0.5;
        rateShockRescoredCompanyIds.push(company.id);
        rateShockCompanyImpacts[company.id] = round2(baseLevImpact * weight);
      }
    }
  }

  return {
    macroRegime: nextMacro,
    outcomeBand: targetBand,
    previousBand,
    regimeChanged,
    shockEvent,
    borrowingCostDeltaPct,
    laggedSectorMomentum,
    factorRescoreAdjustments,
    rateShockRescoredCompanyIds,
    rateShockCompanyImpacts,
  };
}

// ---------------------------------------------------------------------------
// 2. Portfolio Risk & Factor Concentration Report
// ---------------------------------------------------------------------------

export interface ConcentrationWarning {
  scope: 'FACTOR' | 'SECTOR';
  key: string;
  weightPct: number;
  thresholdPct: number;
  message: string;
}

export interface PortfolioRiskReport {
  totalNavCr: number;
  investedValueCr: number;
  cashCr: number;
  cashPct: number;
  /** Positive % drag estimate during BULL markets when cash exceeds 10%. */
  cashDragPct: number;
  sectorWeightsPct: Record<string, number>;
  factorConcentrationPct: Record<FactorTag, number>;
  estimatedShockDrawdownPct: number;
  estimatedShockDrawdownCr: number;
  diversificationScore: number; // 0–100
  concentrationWarnings: ConcentrationWarning[];
}

function lookupCompany(
  map: ReadonlyMap<string, CompanyRecord> | Readonly<Record<string, CompanyRecord>>,
  companyId: string
): CompanyRecord | undefined {
  if (map instanceof Map) return map.get(companyId);
  return (map as Readonly<Record<string, CompanyRecord>>)[companyId];
}

/**
 * Calculates sector weights, correlated factor concentration, bull-market cash
 * drag, and estimated shock drawdown across all active portfolio holdings.
 * Flags concentration warnings whenever >40% of capital sits in one factor.
 */
export function computePortfolioRiskReport(
  portfolio: readonly PortfolioPosition[],
  companiesMap: ReadonlyMap<string, CompanyRecord> | Readonly<Record<string, CompanyRecord>>,
  capitalPoolCr: number,
  cashCr: number,
  currentMacro?: MacroRegime
): PortfolioRiskReport {
  const activePositions = portfolio.filter((p) => p.status === 'ACTIVE');
  const investedValueCr = round2(
    activePositions.reduce((sum, p) => sum + Math.max(0, p.currentValueCr), 0)
  );
  const safeCash = Math.max(0, cashCr);
  const totalNavCr = round2(Math.max(1, Math.max(capitalPoolCr, investedValueCr + safeCash)));
  const cashPct = round2(clamp((safeCash / totalNavCr) * 100, 0, 100));

  const sectorBuckets: Record<string, number> = {};
  const factorBuckets: Record<FactorTag, number> = {
    CYCLICAL: 0,
    RATE_SENSITIVE: 0,
    EXPORT: 0,
    LEVERAGED: 0,
    SMALL_CAP: 0,
    DEFENSIVE: 0,
  };

  let weightedShockLossCr = 0;

  for (const pos of activePositions) {
    const val = Math.max(0, pos.currentValueCr);
    const company = lookupCompany(companiesMap, pos.companyId);
    const sector = company?.sector ?? 'Unclassified';
    sectorBuckets[sector] = (sectorBuckets[sector] ?? 0) + val;

    const tags = company?.factorTags ?? [];
    for (const tag of tags) {
      factorBuckets[tag] += val;
    }

    // Per-position adverse macro shock estimate
    let posShockPct = 12; // baseline equity drawdown under stress
    if (tags.includes('LEVERAGED')) posShockPct += 9;
    if (tags.includes('SMALL_CAP')) posShockPct += 7;
    if (tags.includes('CYCLICAL')) posShockPct += 6;
    if (tags.includes('RATE_SENSITIVE')) posShockPct += 5;
    if (tags.includes('DEFENSIVE')) posShockPct -= 5;
    if (tags.includes('EXPORT')) posShockPct -= 2;
    if (company && company.liquidityScore < 40) posShockPct += 4;
    weightedShockLossCr += val * (clamp(posShockPct, 5, 45) / 100);
  }

  const sectorWeightsPct: Record<string, number> = {};
  for (const [sector, amt] of Object.entries(sectorBuckets)) {
    sectorWeightsPct[sector] = round2((amt / totalNavCr) * 100);
  }

  const factorConcentrationPct: Record<FactorTag, number> = {
    CYCLICAL: round2((factorBuckets.CYCLICAL / totalNavCr) * 100),
    RATE_SENSITIVE: round2((factorBuckets.RATE_SENSITIVE / totalNavCr) * 100),
    EXPORT: round2((factorBuckets.EXPORT / totalNavCr) * 100),
    LEVERAGED: round2((factorBuckets.LEVERAGED / totalNavCr) * 100),
    SMALL_CAP: round2((factorBuckets.SMALL_CAP / totalNavCr) * 100),
    DEFENSIVE: round2((factorBuckets.DEFENSIVE / totalNavCr) * 100),
  };

  const concentrationWarnings: ConcentrationWarning[] = [];
  const FACTOR_WARNING_THRESHOLD = 40;
  for (const tag of ALL_FACTORS) {
    const pct = factorConcentrationPct[tag];
    if (pct > FACTOR_WARNING_THRESHOLD) {
      concentrationWarnings.push({
        scope: 'FACTOR',
        key: tag,
        weightPct: pct,
        thresholdPct: FACTOR_WARNING_THRESHOLD,
        message: `Correlated factor concentration: ${pct.toFixed(1)}% of capital is exposed to ${tag} (exceeds 40% limit).`,
      });
    }
  }

  for (const [sector, pct] of Object.entries(sectorWeightsPct)) {
    if (pct > 40) {
      concentrationWarnings.push({
        scope: 'SECTOR',
        key: sector,
        weightPct: pct,
        thresholdPct: 40,
        message: `Sector concentration: ${pct.toFixed(1)}% of capital sits in ${sector}.`,
      });
    }
  }

  // Bull-market cash drag: idle cash above 10% lags expected bull equity return minus cash yield
  const band: OutcomeMacroRegime = currentMacro
    ? mapMacroRegimeToOutcomeBand(currentMacro.name)
    : 'SIDEWAYS';
  const excessCashPct = Math.max(0, cashPct - 10);
  const cashDragPct =
    band === 'BULL'
      ? round2((excessCashPct / 100) * 11) // ~11% equity-over-cash spread in bull markets
      : band === 'SIDEWAYS'
        ? round2((excessCashPct / 100) * 2.5)
        : 0; // Cash acts as a buffer in BEAR markets

  const estimatedShockDrawdownCr = round2(weightedShockLossCr);
  const estimatedShockDrawdownPct = round2((weightedShockLossCr / totalNavCr) * 100);

  // Diversification score (0–100) based on Herfindahl-like sector spread & warnings
  const hhi = Object.values(sectorWeightsPct).reduce(
    (sum, pct) => sum + Math.pow(pct / 100, 2),
    0
  );
  const rawDiv = activePositions.length === 0 ? 50 : 100 * (1 - hhi * 0.75) - concentrationWarnings.length * 10;
  const diversificationScore = Math.round(clamp(rawDiv, 5, 100));

  return {
    totalNavCr,
    investedValueCr,
    cashCr: round2(safeCash),
    cashPct,
    cashDragPct,
    sectorWeightsPct,
    factorConcentrationPct,
    estimatedShockDrawdownPct,
    estimatedShockDrawdownCr,
    diversificationScore,
    concentrationWarnings,
  };
}

// ---------------------------------------------------------------------------
// 3. Exit Execution & Market Impact Cost
// ---------------------------------------------------------------------------

export interface ExitExecutionResult {
  positionCr: number;
  liquidityScore: number;
  singleCycleLiquidityCapCr: number;
  impactCostPct: number;
  impactCostCr: number;
  netProceedsCr: number;
  requiresStaggeredExit: boolean;
  recommendedCycles: 1 | 2;
  tranchePlanCr: number[];
  executionNote: string;
}

/**
 * Estimates market impact slippage (%) when exiting a position based on size
 * and trading liquidity (1–100), flagging a 2-cycle staggered exit whenever
 * the position exceeds the single-cycle liquidity threshold.
 */
export function computeExitExecution(
  positionCr: number,
  liquidityScore: number
): ExitExecutionResult {
  const safePos = Math.max(0, positionCr);
  const safeLiq = clamp(liquidityScore, 1, 100);

  // Approximate single-cycle absorption threshold (INR Cr) rising with liquidity
  const singleCycleLiquidityCapCr = round2(2 + Math.pow(safeLiq / 10, 2) * 1.15);
  const sizeRatio = singleCycleLiquidityCapCr > 0 ? safePos / singleCycleLiquidityCapCr : 10;

  // Non-linear slippage model: small liquid exits < 0.25%; oversized illiquid exits climb sharply
  const illiquidityFactor = (105 - safeLiq) / 100;
  const rawImpactPct =
    safePos === 0
      ? 0
      : 0.1 + Math.pow(sizeRatio, 1.35) * illiquidityFactor * 2.1;

  const impactCostPct = round2(clamp(rawImpactPct, 0, 22));
  const impactCostCr = round2((safePos * impactCostPct) / 100);
  const netProceedsCr = round2(Math.max(0, safePos - impactCostCr));

  const requiresStaggeredExit = safePos > singleCycleLiquidityCapCr;
  const recommendedCycles: 1 | 2 = requiresStaggeredExit ? 2 : 1;
  const tranchePlanCr = requiresStaggeredExit
    ? [round2(safePos * 0.5), round2(safePos - round2(safePos * 0.5))]
    : [round2(safePos)];

  const executionNote = requiresStaggeredExit
    ? `Position (₹${safePos.toFixed(2)} Cr) exceeds single-cycle liquidity threshold (₹${singleCycleLiquidityCapCr.toFixed(2)} Cr at liquidity ${safeLiq}/100). Stagger exit across 2 cycles (₹${tranchePlanCr[0].toFixed(2)} Cr + ₹${tranchePlanCr[1].toFixed(2)} Cr) to cap ~${impactCostPct.toFixed(2)}% market impact.`
    : `Liquid exit: clears inside 1 cycle with estimated ${impactCostPct.toFixed(2)}% market impact (₹${impactCostCr.toFixed(2)} Cr).`;

  return {
    positionCr: round2(safePos),
    liquidityScore: safeLiq,
    singleCycleLiquidityCapCr,
    impactCostPct,
    impactCostCr,
    netProceedsCr,
    requiresStaggeredExit,
    recommendedCycles,
    tranchePlanCr,
    executionNote,
  };
}

/**
 * Computes entry price impact and exit slippage percentage based on trade size
 * relative to company market cap and trading liquidity.
 */
export function computeMarketImpact(
  allocationCr: number,
  companyMarketCapCr: number,
  liquidityScore: number,
  _totalCapitalPoolCr: number
): { priceImpactPct: number; exitCostPct: number } {
  if (allocationCr <= 0 || companyMarketCapCr <= 0) {
    return { priceImpactPct: 0, exitCostPct: 0 };
  }
  // Position size as % of market cap
  const sizePct = (allocationCr / companyMarketCapCr) * 100;
  // Base impact: 0.1% per 1% of market cap, scaled by illiquidity
  const illiquidity = (100 - clamp(liquidityScore, 0, 100)) / 100;
  const priceImpactPct = Math.min(15, sizePct * 0.1 * (1 + illiquidity * 2));
  // Exit cost = impact * 1.5 (slippage on way out)
  const exitCostPct = priceImpactPct * 1.5;
  return {
    priceImpactPct: round2(priceImpactPct),
    exitCostPct: round2(exitCostPct),
  };
}
