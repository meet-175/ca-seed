/**
 * Career Progression, Firm Configuration & `localStorage` Persistence Store
 * for the CA Inter Financial Management Simulator (`fmInter`).
 *
 * Persists `PlayerDeskState` under `ca_practice_studio_fm_inter_v1` and
 * produces a portable `BookSummaryExport` covering every report, portfolio
 * decision, resolved outcome, and ethical log entry.
 */

import {
  CAREER_LEVEL_TITLES,
  DEFAULT_ACTION_SLOTS_PER_CYCLE,
  type AnalyticalReport,
  type CareerLevel,
  type CareerTrack,
  type CorporateActionType,
  type DeliverableType,
  type DeskTask,
  type EthicalLogEntry,
  type FirmTier,
  type LimitedPartner,
  type LpMandateStyle,
  type MacroRegime,
  type OutcomeState,
  type PlayerDeskState,
} from '../../../types/fmInter/core';
import { hashString, mulberry32 } from './outcomeEngine';

// ---------------------------------------------------------------------------
// Storage Key & Schema Version
// ---------------------------------------------------------------------------

export const FM_INTER_STORAGE_KEY = 'ca_practice_studio_fm_inter_v1';
export const FM_INTER_HISTORY_STORAGE_KEY = 'ca_practice_studio_fm_inter_history_v1';
const STORAGE_SCHEMA_VERSION = 1;
export { DEFAULT_ACTION_SLOTS_PER_CYCLE };

export const ACTION_SLOT_COSTS: Record<string, number> = {
  SCREEN_OPEN_DATA_ROOM: 1,
  MANAGEMENT_CALL: 1,       // L3+
  CHANNEL_CHECK: 1,         // L4+
  CALCULATION_CHAIN: 1,
  DELIVERABLE_SUBMIT: 2,
  CORPORATE_ACTION: 1,
  RESTATEMENT_REVIEW: 0,    // free, forced
  ETHICAL_DILEMMA: 0,       // free, interrupt
  LP_PITCH: 2,
  LP_LETTER: 1,
  TEAM_HIRE: 1,
  TEAM_REVIEW: 0,           // free
};

export function computePersonalExpensesCr(
  level: CareerLevel,
  tier: PlayerDeskState['personalLifestyleTier']
): number {
  const mult = tier === 'FRUGAL' ? 0.5 : tier === 'LUXURY' ? 2.0 : 1.0;
  return round2(mult * level);
}

export function applyEndOfCycleEnergyAndBurnout(
  state: PlayerDeskState
): PlayerDeskState {
  const currentEnergy = clamp(
    typeof state.energyLevel === 'number' ? state.energyLevel : 100,
    0,
    100
  );
  // If player ends the cycle below 20 energy, burnout triggers.
  const triggeredBurnout = currentEnergy < 20;
  const nextEnergy = clamp(currentEnergy + 30, 0, 100);
  return {
    ...state,
    energyLevel: nextEnergy,
    burnoutFlag: triggeredBurnout,
  };
}

export function takeBurnoutLeave(state: PlayerDeskState): PlayerDeskState {
  return {
    ...state,
    actionSlotsRemaining: 0,
    energyLevel: 100,
    burnoutFlag: false,
  };
}

export function consumeActionSlots(
  state: PlayerDeskState,
  actionKey: keyof typeof ACTION_SLOT_COSTS
): { ok: boolean; remaining: number; energyLevel: number } {
  const cost = ACTION_SLOT_COSTS[actionKey] ?? 1;
  if (state.actionSlotsRemaining < cost) {
    return {
      ok: false,
      remaining: state.actionSlotsRemaining,
      energyLevel: typeof state.energyLevel === 'number' ? state.energyLevel : 100,
    };
  }
  state.actionSlotsRemaining -= cost;
  const currentEnergy = typeof state.energyLevel === 'number' ? state.energyLevel : 100;
  state.energyLevel = clamp(currentEnergy - cost * 4, 0, 100);
  return {
    ok: true,
    remaining: state.actionSlotsRemaining,
    energyLevel: state.energyLevel,
  };
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type InfoQualityTier =
  | 'PUBLIC'
  | 'PAID_DATA'
  | 'MGMT_CALLS'
  | 'CHANNEL_CHECKS'
  | 'FULL_DATAROOM'
  | 'BOARD_ACCESS';

export type TrackRoleInput = 'INVESTMENT' | 'ADVISORY';

export interface LevelConfig {
  level: CareerLevel;
  investmentTitle: string;
  advisoryTitle: string;
  startingCapitalCr: number;
  maxMandatePct: number;
  borrowingMultiplier: number;
  unlockedDeliverables: DeliverableType[];
  infoQualityTier: InfoQualityTier;
  teamSlots: number;
  minTenureCycles: number;
  /** Promotion points (PP) threshold required to advance to the next level. */
  ppThreshold: number;
  /** True for L5+ where Partner / IC sponsor endorsement is required. */
  sponsorshipRequired: boolean;
}

export interface FirmTierConfig {
  tier: FirmTier;
  label: string;
  shortLabel: string;
  capitalBaseMultiplier: number;
  promotionSpeedMultiplier: number;
  fraudExposureModifier: number;
  prestigeBonus: number;
  fixedCostCr: number;
}

export interface CreateNewCareerParams {
  startLevel: CareerLevel;
  firmTier: FirmTier;
  trackRole: TrackRoleInput;
  firmName: string;
  customSeed?: string;
  /** Explicit override for prior-career state (defaults to persisted history). */
  hasPriorCareer?: boolean;
  /** Optional seed reputation used for L2 qualification on first career. */
  seed?: { reputation: number };
}

export interface BookSummaryDecisionEntry {
  companyId: string;
  ticker: string;
  companyName: string;
  status: string;
  cycle: number;
  action: CorporateActionType;
  amountCr: number;
  note: string;
  resolvedOutcome?: OutcomeState;
  realisedPnlCr: number;
}

export interface BookSummaryExport {
  schemaVersion: number;
  exportedAt: string;
  gameId: string;
  randomSeed: string;
  career: {
    firmName: string;
    firmTier: FirmTier;
    track: CareerTrack;
    level: CareerLevel;
    currentTitle: string;
    cyclesCompleted: number;
    promotionsEarned: number;
    reputation: number;
    cleanBookScore: number;
  };
  capitalSnapshot: {
    capitalPoolCr: number;
    borrowedAmountCr: number;
    borrowingLineCr: number;
    activePortfolioValueCr: number;
    totalRealisedPnlCr: number;
    totalDividendsCr: number;
  };
  reports: AnalyticalReport[];
  decisions: BookSummaryDecisionEntry[];
  outcomes: Array<{
    companyId: string;
    ticker: string;
    companyName: string;
    outcome: OutcomeState;
    resolvedAtCycle?: number;
    investedCr: number;
    realisedPnlCr: number;
    unrealisedPnlCr: number;
  }>;
  ethicalLog: EthicalLogEntry[];
  pnlHistory: PlayerDeskState['firmPnlHistory'];
}

interface StoredPayload {
  schemaVersion: number;
  savedAt: string;
  state: PlayerDeskState;
}

// ---------------------------------------------------------------------------
// 1. Level Configuration Table (L1–L8)
// ---------------------------------------------------------------------------

export const LEVEL_CONFIG: Readonly<Record<CareerLevel, LevelConfig>> = {
  1: {
    level: 1,
    investmentTitle: CAREER_LEVEL_TITLES[1].investmentTitle,
    advisoryTitle: CAREER_LEVEL_TITLES[1].advisoryCaTitle,
    startingCapitalCr: 12,
    maxMandatePct: 10,
    borrowingMultiplier: 0.1,
    unlockedDeliverables: ['EQUITY_VALUATION', 'CREDIT_RESEARCH'],
    infoQualityTier: 'PUBLIC',
    teamSlots: 1,
    minTenureCycles: 2,
    ppThreshold: 100,
    sponsorshipRequired: false,
  },
  2: {
    level: 2,
    investmentTitle: CAREER_LEVEL_TITLES[2].investmentTitle,
    advisoryTitle: CAREER_LEVEL_TITLES[2].advisoryCaTitle,
    startingCapitalCr: 25,
    maxMandatePct: 12,
    borrowingMultiplier: 0.15,
    unlockedDeliverables: ['EQUITY_VALUATION', 'CREDIT_RESEARCH', 'MACRO_ANALYSIS'],
    infoQualityTier: 'PUBLIC',
    teamSlots: 1,
    minTenureCycles: 2,
    ppThreshold: 150,
    sponsorshipRequired: false,
  },
  3: {
    level: 3,
    investmentTitle: CAREER_LEVEL_TITLES[3].investmentTitle,
    advisoryTitle: CAREER_LEVEL_TITLES[3].advisoryCaTitle,
    startingCapitalCr: 55,
    maxMandatePct: 15,
    borrowingMultiplier: 0.22,
    unlockedDeliverables: ['EQUITY_VALUATION', 'CREDIT_RESEARCH', 'MACRO_ANALYSIS'],
    infoQualityTier: 'PAID_DATA',
    teamSlots: 2,
    minTenureCycles: 3,
    ppThreshold: 220,
    sponsorshipRequired: false,
  },
  4: {
    level: 4,
    investmentTitle: CAREER_LEVEL_TITLES[4].investmentTitle,
    advisoryTitle: CAREER_LEVEL_TITLES[4].advisoryCaTitle,
    startingCapitalCr: 110,
    maxMandatePct: 18,
    borrowingMultiplier: 0.3,
    unlockedDeliverables: [
      'EQUITY_VALUATION',
      'CREDIT_RESEARCH',
      'MACRO_ANALYSIS',
      'REGULATORY_FILING',
    ],
    infoQualityTier: 'MGMT_CALLS',
    teamSlots: 3,
    minTenureCycles: 3,
    ppThreshold: 300,
    sponsorshipRequired: false,
  },
  5: {
    level: 5,
    investmentTitle: CAREER_LEVEL_TITLES[5].investmentTitle,
    advisoryTitle: CAREER_LEVEL_TITLES[5].advisoryCaTitle,
    startingCapitalCr: 220,
    maxMandatePct: 22,
    borrowingMultiplier: 0.38,
    unlockedDeliverables: [
      'EQUITY_VALUATION',
      'CREDIT_RESEARCH',
      'MACRO_ANALYSIS',
      'MA_PITCHBOOK',
      'REGULATORY_FILING',
    ],
    infoQualityTier: 'CHANNEL_CHECKS',
    teamSlots: 4,
    minTenureCycles: 4,
    ppThreshold: 400,
    sponsorshipRequired: true,
  },
  6: {
    level: 6,
    investmentTitle: CAREER_LEVEL_TITLES[6].investmentTitle,
    advisoryTitle: CAREER_LEVEL_TITLES[6].advisoryCaTitle,
    startingCapitalCr: 450,
    maxMandatePct: 26,
    borrowingMultiplier: 0.45,
    unlockedDeliverables: [
      'EQUITY_VALUATION',
      'CREDIT_RESEARCH',
      'MACRO_ANALYSIS',
      'MA_PITCHBOOK',
      'REGULATORY_FILING',
    ],
    infoQualityTier: 'FULL_DATAROOM',
    teamSlots: 5,
    minTenureCycles: 4,
    ppThreshold: 520,
    sponsorshipRequired: true,
  },
  7: {
    level: 7,
    investmentTitle: CAREER_LEVEL_TITLES[7].investmentTitle,
    advisoryTitle: CAREER_LEVEL_TITLES[7].advisoryCaTitle,
    startingCapitalCr: 900,
    maxMandatePct: 30,
    borrowingMultiplier: 0.55,
    unlockedDeliverables: [
      'EQUITY_VALUATION',
      'CREDIT_RESEARCH',
      'MACRO_ANALYSIS',
      'MA_PITCHBOOK',
      'REGULATORY_FILING',
    ],
    infoQualityTier: 'BOARD_ACCESS',
    teamSlots: 6,
    minTenureCycles: 5,
    ppThreshold: 660,
    sponsorshipRequired: true,
  },
  8: {
    level: 8,
    investmentTitle: CAREER_LEVEL_TITLES[8].investmentTitle,
    advisoryTitle: CAREER_LEVEL_TITLES[8].advisoryCaTitle,
    startingCapitalCr: 1800,
    maxMandatePct: 35,
    borrowingMultiplier: 0.65,
    unlockedDeliverables: [
      'EQUITY_VALUATION',
      'CREDIT_RESEARCH',
      'MACRO_ANALYSIS',
      'MA_PITCHBOOK',
      'REGULATORY_FILING',
    ],
    infoQualityTier: 'BOARD_ACCESS',
    teamSlots: 8,
    minTenureCycles: 6,
    ppThreshold: 800,
    sponsorshipRequired: true,
  },
};

// ---------------------------------------------------------------------------
// 2. Firm Tier Configuration (T1–T4)
// ---------------------------------------------------------------------------

export const FIRM_TIER_CONFIG: Readonly<Record<FirmTier, FirmTierConfig>> = {
  T1_BOUTIQUE: {
    tier: 'T1_BOUTIQUE',
    label: 'T1 · Boutique Advisory / PMS',
    shortLabel: 'T1 Boutique',
    capitalBaseMultiplier: 0.75,
    promotionSpeedMultiplier: 1.2,
    fraudExposureModifier: 1.18,
    prestigeBonus: 0,
    fixedCostCr: 0.6,
  },
  T2_MID_DOMESTIC: {
    tier: 'T2_MID_DOMESTIC',
    label: 'T2 · Mid-tier Domestic Fund / CA Firm',
    shortLabel: 'T2 Mid Domestic',
    capitalBaseMultiplier: 1.0,
    promotionSpeedMultiplier: 1.0,
    fraudExposureModifier: 1.0,
    prestigeBonus: 5,
    fixedCostCr: 1.5,
  },
  T3_LARGE_DOMESTIC: {
    tier: 'T3_LARGE_DOMESTIC',
    label: 'T3 · Large Domestic AMC / Big Practice',
    shortLabel: 'T3 Large Domestic',
    capitalBaseMultiplier: 1.8,
    promotionSpeedMultiplier: 0.9,
    fraudExposureModifier: 0.88,
    prestigeBonus: 11,
    fixedCostCr: 4.2,
  },
  T4_GLOBAL: {
    tier: 'T4_GLOBAL',
    label: 'T4 · Global / Bulge Bracket',
    shortLabel: 'T4 Global',
    capitalBaseMultiplier: 3.2,
    promotionSpeedMultiplier: 0.8,
    fraudExposureModifier: 0.75,
    prestigeBonus: 18,
    fixedCostCr: 11.5,
  },
};

// ---------------------------------------------------------------------------
// Internal Builders
// ---------------------------------------------------------------------------

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function generateSeed(): string {
  const randomPart = Math.floor(Math.random() * 0xffffffff)
    .toString(16)
    .padStart(8, '0');
  const timePart = Date.now().toString(36).slice(-5);
  return `fm-${timePart}-${randomPart}`;
}

function buildInitialMacroRegime(rng: () => number): MacroRegime {
  const regimes: Array<{
    name: MacroRegime['name'];
    repoRatePct: number;
    inflationPct: number;
    gdpGrowthPct: number;
    inrPerUsd: number;
    creditSpreadBps: number;
    equityRiskPremiumPct: number;
    narrative: string;
    factorMultipliers: MacroRegime['factorMultipliers'];
  }> = [
    {
      name: 'EXPANSION',
      repoRatePct: 6.25,
      inflationPct: 4.6,
      gdpGrowthPct: 7.1,
      inrPerUsd: 83.4,
      creditSpreadBps: 145,
      equityRiskPremiumPct: 5.8,
      narrative: 'Broad domestic capex momentum with stable credit spreads and steady earnings upgrades.',
      factorMultipliers: {
        CYCLICAL: 1.18,
        RATE_SENSITIVE: 1.08,
        EXPORT: 1.04,
        LEVERAGED: 1.05,
        SMALL_CAP: 1.15,
        DEFENSIVE: 0.96,
      },
    },
    {
      name: 'TIGHTENING',
      repoRatePct: 7.0,
      inflationPct: 5.8,
      gdpGrowthPct: 6.0,
      inrPerUsd: 84.9,
      creditSpreadBps: 215,
      equityRiskPremiumPct: 6.6,
      narrative: 'Sticky core inflation keeps funding costs elevated; cash-generative balance sheets outperform.',
      factorMultipliers: {
        CYCLICAL: 0.88,
        RATE_SENSITIVE: 0.82,
        EXPORT: 1.1,
        LEVERAGED: 0.78,
        SMALL_CAP: 0.86,
        DEFENSIVE: 1.12,
      },
    },
    {
      name: 'GOLDILOCKS',
      repoRatePct: 5.75,
      inflationPct: 3.9,
      gdpGrowthPct: 7.4,
      inrPerUsd: 82.8,
      creditSpreadBps: 120,
      equityRiskPremiumPct: 5.4,
      narrative: 'Benign inflation paired with resilient growth rewards quality reinvestment and disciplined leverage.',
      factorMultipliers: {
        CYCLICAL: 1.14,
        RATE_SENSITIVE: 1.16,
        EXPORT: 1.02,
        LEVERAGED: 1.08,
        SMALL_CAP: 1.2,
        DEFENSIVE: 0.94,
      },
    },
  ];

  const picked = regimes[Math.floor(rng() * regimes.length)] ?? regimes[0];
  return {
    ...picked,
    cycleStarted: 1,
  };
}

function buildInitialLps(
  capitalPoolCr: number,
  firmTier: FirmTier,
  rng: () => number
): LimitedPartner[] {
  const poolTemplates: Array<{
    name: string;
    type: LimitedPartner['type'];
    mandateStyle: LpMandateStyle;
    share: number;
    redLines: string[];
  }> =
    firmTier === 'T4_GLOBAL'
      ? [
          {
            name: 'Meridian Sovereign Endowment',
            type: 'SOVEREIGN',
            mandateStyle: 'VALUE_LONG_TERM',
            share: 0.45,
            redLines: ['No unflagged related-party exposure > 5%', 'Max single-name cap enforced'],
          },
          {
            name: 'Bharata Life Institutional Pool',
            type: 'INSURER',
            mandateStyle: 'CAPITAL_PRESERVATION',
            share: 0.3,
            redLines: ['Interest coverage floor >= 2.5x on credit picks'],
          },
          {
            name: 'Sahyadri Global Pension Trust',
            type: 'PENSION',
            mandateStyle: 'ESG_GOVERNANCE',
            share: 0.25,
            redLines: ['Zero tolerance for window dressing or auditor resignations'],
          },
        ]
      : firmTier === 'T3_LARGE_DOMESTIC'
        ? [
            {
              name: 'Deccan Provident & Pension Fund',
              type: 'PENSION',
              mandateStyle: 'CAPITAL_PRESERVATION',
              share: 0.4,
              redLines: ['Maintain clean book score >= 75', 'Flag debt-funded dividends'],
            },
            {
              name: 'Narmada Endowment Partners',
              type: 'ENDOWMENT',
              mandateStyle: 'VALUE_LONG_TERM',
              share: 0.35,
              redLines: ['Written hold memo mandatory before averaging down'],
            },
            {
              name: 'Vindhya Family Office Syndicate',
              type: 'FAMILY_OFFICE',
              mandateStyle: 'GROWTH_AGGRESSIVE',
              share: 0.25,
              redLines: ['Beat cycle benchmark on 3-cycle rolling basis'],
            },
          ]
        : [
            {
              name: 'Kaveri Promoters Family Office',
              type: 'FAMILY_OFFICE',
              mandateStyle: 'VALUE_LONG_TERM',
              share: 0.5,
              redLines: ['Keep borrowing line disciplined under stress'],
            },
            {
              name: 'Malabar HNI Co-Invest Circle',
              type: 'HNI_POOL',
              mandateStyle: firmTier === 'T1_BOUTIQUE' ? 'GROWTH_AGGRESSIVE' : 'INCOME_YIELD',
              share: 0.5,
              redLines: ['Primary-source reconciliation on material discrepancies'],
            },
          ];

  return poolTemplates.map((tpl, idx) => ({
    lpId: `LP-${idx + 1}`,
    name: tpl.name,
    type: tpl.type,
    committedCapitalCr: round2(capitalPoolCr * tpl.share),
    mandateStyle: tpl.mandateStyle,
    satisfaction: Math.round(72 + rng() * 14),
    redemptionRiskPct: Math.round(6 + rng() * 10),
    patienceCycles: tpl.type === 'HNI_POOL' ? 2 : tpl.type === 'FAMILY_OFFICE' ? 3 : 4,
    redLines: tpl.redLines,
  }));
}

function buildCycleTasks(
  cycle: number,
  levelCfg: LevelConfig,
  firmTierCfg: FirmTierConfig,
  track: CareerTrack
): DeskTask[] {
  const feeScale = round2(firmTierCfg.capitalBaseMultiplier * (0.4 + levelCfg.level * 0.15));
  const isAdvisory = track === 'ADVISORY_CA';

  const tasks: DeskTask[] = [
    {
      taskId: `TASK-C${cycle}-01`,
      title: isAdvisory
        ? `C${cycle} Independent Equity Valuation Memo`
        : `C${cycle} Coverage: Equity Valuation Note`,
      description:
        'Spread 3-year audited financials, reconcile management deck vs. screener gaps, and establish a fair-value range with WACC.',
      deliverableType: 'EQUITY_VALUATION',
      dueCycle: cycle,
      slotCost: 1,
      priority: 'HIGH',
      rewardReputation: 5,
      penaltyReputation: 6,
      rewardFeeCr: round2(feeScale * 1.2),
      status: 'PENDING',
    },
    {
      taskId: `TASK-C${cycle}-02`,
      title: `C${cycle} Credit Coverage & Liquidity Diagnostic`,
      description:
        'Evaluate debt servicing capacity, interest coverage, DSCR, and working capital cycle stress before deploying capital.',
      deliverableType: 'CREDIT_RESEARCH',
      dueCycle: cycle,
      slotCost: 1,
      priority: 'MEDIUM',
      rewardReputation: 4,
      penaltyReputation: 4,
      rewardFeeCr: round2(feeScale * 0.9),
      status: 'PENDING',
    },
  ];

  if (levelCfg.unlockedDeliverables.includes('MACRO_ANALYSIS')) {
    tasks.push({
      taskId: `TASK-C${cycle}-03`,
      title: `C${cycle} Macro Regime & Sector Sensitivity Brief`,
      description:
        'Map portfolio factor tags (rate-sensitive, cyclical, export, leveraged) against the current repo rate and inflation outlook.',
      deliverableType: 'MACRO_ANALYSIS',
      dueCycle: cycle,
      slotCost: 1,
      priority: 'MEDIUM',
      rewardReputation: 4,
      penaltyReputation: 3,
      rewardFeeCr: round2(feeScale * 0.8),
      status: 'PENDING',
    });
  }

  if (levelCfg.unlockedDeliverables.includes('MA_PITCHBOOK')) {
    tasks.push({
      taskId: `TASK-C${cycle}-04`,
      title: `C${cycle} Board Pitchbook: Capital Allocation & M&A Review`,
      description:
        'Assess capex IRR vs. hurdle WACC, strategic alliance options, and divestment candidates across the mandate.',
      deliverableType: 'MA_PITCHBOOK',
      dueCycle: cycle,
      slotCost: 2,
      priority: 'HIGH',
      rewardReputation: 7,
      penaltyReputation: 7,
      rewardFeeCr: round2(feeScale * 2.1),
      status: 'PENDING',
    });
  }

  return tasks;
}

/**
 * Starts a new cycle's task queue:
 * 1. Marks every unfinished task (`PENDING` / `IN_PROGRESS` / `OPEN`) as `MISSED`.
 * 2. Records the count in `missedTasksThisCycle` (feeding `computeCleanBookScore`).
 * 3. Clears `taskQueue = []` and populates fresh tasks for `newCycle`.
 */
export function advanceDeskCycleTasks(
  state: PlayerDeskState,
  newCycle: number
): PlayerDeskState {
  let missedThisCycle = 0;
  for (const task of state.taskQueue) {
    const rawStatus = task.status as string;
    if (rawStatus === 'OPEN' || rawStatus === 'PENDING' || rawStatus === 'IN_PROGRESS') {
      task.status = 'MISSED';
      missedThisCycle += 1;
    } else if (rawStatus === 'MISSED') {
      missedThisCycle += 1;
    }
  }

  state.missedTasksThisCycle = missedThisCycle;
  state.taskQueue = [];

  const levelCfg = LEVEL_CONFIG[state.careerState.level];
  const tierCfg = FIRM_TIER_CONFIG[state.careerState.firmTier];
  state.taskQueue = buildCycleTasks(newCycle, levelCfg, tierCfg, state.careerState.track);
  return state;
}

// ---------------------------------------------------------------------------
// 3. Create New Career Factory
// ---------------------------------------------------------------------------

/**
 * Initializes a brand-new `PlayerDeskState` for the FM Inter desk.
 * First career is locked to L1 (or L2 if `seed.reputation >= 60`).
 * After a career reset/demotion (`hasPriorCareer === true`), L1–L8 are unlocked.
 */
export function createNewCareer(params: CreateNewCareerParams): PlayerDeskState {
  const { startLevel: requestedLevel, firmTier, trackRole, customSeed, seed } = params;
  const persistedHistory = readCareerHistoryMeta();
  const hasPriorCareer = params.hasPriorCareer ?? persistedHistory.hasPriorCareer;

  let startLevel: CareerLevel = requestedLevel;
  if (!hasPriorCareer) {
    if (requestedLevel > 2) {
      throw new Error(
        'First career locked to L1 (or L2 with high reputation seed). ' +
          'Start-anywhere mode unlocks after a career reset.'
      );
    }
    if (requestedLevel === 2) {
      const seedRep = seed?.reputation ?? 0;
      if (seedRep < 60) {
        startLevel = 1;
      }
    }
  }

  const trimmedName = params.firmName.trim() || 'Deshmukh Capital Advisors';
  const randomSeed = customSeed?.trim() || generateSeed();
  const rng = mulberry32(hashString(`${randomSeed}:init:${startLevel}:${firmTier}`));

  const levelCfg = LEVEL_CONFIG[startLevel];
  const tierCfg = FIRM_TIER_CONFIG[firmTier];
  const track: CareerTrack = trackRole === 'ADVISORY' ? 'ADVISORY_CA' : 'INVESTMENT';

  const capitalPoolCr = round2(levelCfg.startingCapitalCr * tierCfg.capitalBaseMultiplier);
  const borrowingLineCr = round2(capitalPoolCr * levelCfg.borrowingMultiplier);
  const macroRegime = buildInitialMacroRegime(rng);

  const borrowingCostPct = round2(
    macroRegime.repoRatePct +
      macroRegime.creditSpreadBps / 100 +
      (firmTier === 'T4_GLOBAL' ? 0.45 : firmTier === 'T3_LARGE_DOMESTIC' ? 0.8 : firmTier === 'T2_MID_DOMESTIC' ? 1.2 : 1.75)
  );

  const baseReputation = clamp(
    seed?.reputation ?? (18 + (startLevel - 1) * 10 + tierCfg.prestigeBonus),
    10,
    95
  );
  const baseCleanBook = clamp(72 + tierCfg.prestigeBonus * 0.4 + startLevel * 1.5, 65, 96);

  return {
    gameId: `fm-inter-${Date.now().toString(36)}`,
    randomSeed,
    currentCycle: 1,
    actionSlotsRemaining: DEFAULT_ACTION_SLOTS_PER_CYCLE,
    capitalPoolCr,
    borrowingLineCr,
    borrowedAmountCr: 0,
    borrowingCostPct,
    reputation: Math.round(baseReputation),
    cleanBookScore: Math.round(baseCleanBook),
    macroRegime,
    portfolio: [],
    bookOfReports: [],
    taskQueue: buildCycleTasks(1, levelCfg, tierCfg, track),
    missedTasksThisCycle: 0,
    team: [],
    firmCultureScore: 70,
    history: {
      hasPriorCareer,
      priorCareersCount: persistedHistory.priorCareersCount ?? (hasPriorCareer ? 1 : 0),
      lastOutcome: persistedHistory.lastOutcome,
    },
    tutorialSeen: false,
    personalNetWorthCr: round2(5 * (startLevel === 1 ? 1 : startLevel)),
    personalCoInvestPct: 5,
    personalDrawdownPct: 0,
    personalCoInvestPnlCr: 0,
    personalExpensesCrPerCycle: computePersonalExpensesCr(startLevel, 'MODERATE'),
    personalLifestyleTier: 'MODERATE',
    energyLevel: 100,
    burnoutFlag: false,
    careerState: {
      level: startLevel,
      track,
      firmTier,
      firmName: trimmedName,
      currentTitle:
        track === 'INVESTMENT' ? levelCfg.investmentTitle : levelCfg.advisoryTitle,
      cyclesAtCurrentLevel: 0,
      promotionsEarned: 0,
      warningsCount: 0,
      probationActive: false,
      promotionStreak: 0,
      ...(startLevel === 8
        ? {
            endGameCycles: 20,
            endGameMetric: 'reputation_and_clean_book' as const,
          }
        : {}),
    },
    firmPnlHistory: [],
    lps: buildInitialLps(capitalPoolCr, firmTier, rng),
    behaviouralBiases: {
      anchoring: 10,
      sunkCostFallacy: 10,
      confirmationBias: 10,
      overconfidence: 10,
      lossAversion: 10,
      herdMentality: 10,
      recencyBias: 10,
      narrativeFallacy: 10,
      incidents: [],
    },
    missedOpportunities: [],
    ethicalLog: [],
  };
}

// ---------------------------------------------------------------------------
// 4. Persistence & Portable Book Summary
// ---------------------------------------------------------------------------

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function saveCareerState(state: PlayerDeskState): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    const payload: StoredPayload = {
      schemaVersion: STORAGE_SCHEMA_VERSION,
      savedAt: new Date().toISOString(),
      state,
    };
    storage.setItem(FM_INTER_STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function readCareerHistoryMeta(): PlayerDeskState['history'] {
  const storage = getStorage();
  if (!storage) return { hasPriorCareer: false, priorCareersCount: 0 };
  try {
    const raw = storage.getItem(FM_INTER_HISTORY_STORAGE_KEY);
    if (!raw) return { hasPriorCareer: false, priorCareersCount: 0 };
    const parsed = JSON.parse(raw) as Partial<PlayerDeskState['history']>;
    return {
      hasPriorCareer: Boolean(parsed.hasPriorCareer),
      priorCareersCount: typeof parsed.priorCareersCount === 'number' ? parsed.priorCareersCount : 0,
      lastOutcome: typeof parsed.lastOutcome === 'string' ? parsed.lastOutcome : undefined,
    };
  } catch {
    return { hasPriorCareer: false, priorCareersCount: 0 };
  }
}

export function markPriorCareerHistory(lastOutcome?: string): PlayerDeskState['history'] {
  const current = readCareerHistoryMeta();
  const next: PlayerDeskState['history'] = {
    hasPriorCareer: true,
    priorCareersCount: (current.priorCareersCount ?? 0) + 1,
    lastOutcome: lastOutcome ?? current.lastOutcome,
  };
  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(FM_INTER_HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }
  return next;
}

export function loadCareerState(): PlayerDeskState | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(FM_INTER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredPayload> | Partial<PlayerDeskState>;
    const candidate =
      parsed && typeof parsed === 'object' && 'state' in parsed && parsed.state
        ? (parsed.state as PlayerDeskState)
        : (parsed as PlayerDeskState);

    if (
      !candidate ||
      typeof candidate.gameId !== 'string' ||
      typeof candidate.randomSeed !== 'string' ||
      typeof candidate.currentCycle !== 'number' ||
      !candidate.careerState
    ) {
      return null;
    }
    const historyMeta = readCareerHistoryMeta();
    const safeLevel = candidate.careerState.level;
    const safeLifestyle: PlayerDeskState['personalLifestyleTier'] =
      candidate.personalLifestyleTier === 'FRUGAL' ||
      candidate.personalLifestyleTier === 'LUXURY' ||
      candidate.personalLifestyleTier === 'MODERATE'
        ? candidate.personalLifestyleTier
        : 'MODERATE';
    return {
      ...candidate,
      missedTasksThisCycle:
        typeof candidate.missedTasksThisCycle === 'number' ? candidate.missedTasksThisCycle : 0,
      team: Array.isArray(candidate.team) ? candidate.team : [],
      firmCultureScore:
        typeof candidate.firmCultureScore === 'number' ? candidate.firmCultureScore : 70,
      history: candidate.history ?? historyMeta,
      personalNetWorthCr:
        typeof candidate.personalNetWorthCr === 'number'
          ? candidate.personalNetWorthCr
          : round2(5 * (safeLevel === 1 ? 1 : safeLevel)),
      personalCoInvestPct:
        typeof candidate.personalCoInvestPct === 'number' ? candidate.personalCoInvestPct : 5,
      personalDrawdownPct:
        typeof candidate.personalDrawdownPct === 'number' ? candidate.personalDrawdownPct : 0,
      personalCoInvestPnlCr:
        typeof candidate.personalCoInvestPnlCr === 'number' ? candidate.personalCoInvestPnlCr : 0,
      personalLifestyleTier: safeLifestyle,
      personalExpensesCrPerCycle:
        typeof candidate.personalExpensesCrPerCycle === 'number'
          ? candidate.personalExpensesCrPerCycle
          : computePersonalExpensesCr(safeLevel, safeLifestyle),
      energyLevel:
        typeof candidate.energyLevel === 'number' ? clamp(candidate.energyLevel, 0, 100) : 100,
      burnoutFlag: Boolean(candidate.burnoutFlag),
    };
  } catch {
    return null;
  }
}

export function resetCareerState(lastOutcome = 'RESET'): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    markPriorCareerHistory(lastOutcome);
    storage.removeItem(FM_INTER_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

/**
 * Generates a portable, self-contained permanent record of the player's
 * Book of Reports, corporate action decisions, resolved outcomes, ethical
 * log, and PnL trajectory.
 */
export function exportBookSummary(state: PlayerDeskState): BookSummaryExport {
  const activePortfolioValueCr = round2(
    state.portfolio
      .filter((p) => p.status === 'ACTIVE')
      .reduce((sum, p) => sum + p.currentValueCr, 0)
  );
  const totalRealisedPnlCr = round2(
    state.portfolio.reduce((sum, p) => sum + p.realisedPnlCr, 0)
  );
  const totalDividendsCr = round2(
    state.portfolio.reduce((sum, p) => sum + p.dividendsReceivedCr, 0)
  );

  const decisions: BookSummaryDecisionEntry[] = state.portfolio.flatMap((pos) =>
    pos.actionHistory.map((entry) => ({
      companyId: pos.companyId,
      ticker: pos.ticker,
      companyName: pos.companyName,
      status: pos.status,
      cycle: entry.cycle,
      action: entry.action,
      amountCr: entry.amountCr,
      note: entry.note,
      resolvedOutcome: pos.resolvedOutcome,
      realisedPnlCr: pos.realisedPnlCr,
    }))
  );

  const outcomes = state.portfolio
    .filter((pos): pos is typeof pos & { resolvedOutcome: OutcomeState } =>
      Boolean(pos.resolvedOutcome)
    )
    .map((pos) => ({
      companyId: pos.companyId,
      ticker: pos.ticker,
      companyName: pos.companyName,
      outcome: pos.resolvedOutcome,
      resolvedAtCycle: pos.resolvedAtCycle,
      investedCr: pos.investedCr,
      realisedPnlCr: pos.realisedPnlCr,
      unrealisedPnlCr: pos.unrealisedPnlCr,
    }));

  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    gameId: state.gameId,
    randomSeed: state.randomSeed,
    career: {
      firmName: state.careerState.firmName,
      firmTier: state.careerState.firmTier,
      track: state.careerState.track,
      level: state.careerState.level,
      currentTitle: state.careerState.currentTitle,
      cyclesCompleted: Math.max(0, state.currentCycle - 1),
      promotionsEarned: state.careerState.promotionsEarned,
      reputation: state.reputation,
      cleanBookScore: state.cleanBookScore,
    },
    capitalSnapshot: {
      capitalPoolCr: state.capitalPoolCr,
      borrowedAmountCr: state.borrowedAmountCr,
      borrowingLineCr: state.borrowingLineCr,
      activePortfolioValueCr,
      totalRealisedPnlCr,
      totalDividendsCr,
    },
    reports: [...state.bookOfReports],
    decisions,
    outcomes,
    ethicalLog: [...state.ethicalLog],
    pnlHistory: [...state.firmPnlHistory],
  };
}
