/**
 * Career Progression, Firm Tier Economics & `localStorage` Persistence Store
 * for the CA Final AFM Advisory Desk Simulator (`fmFinal`).
 *
 * Persistence key: `ca_practice_studio_fm_final_v1`
 * Zero modifications to any CA Inter FM files.
 */

import {
  CYCLES_PER_YEAR,
  type AdvisoryCareerLevel,
  type AdvisoryDeskState,
  type AdvisoryFirmTier,
  type ClientProfile,
  type CompensationStructure,
  type DeliverableType,
  type FailureEvent,
  type FirmEconomicsCycle,
  type Mandate,
  type MandateType,
  type TeamAnalyst,
} from '../../../types/fmFinal/core';
import { hashString, type MandateResolutionResult } from './mandateOutcomeEngine';

// ---------------------------------------------------------------------------
// Storage Keys
// ---------------------------------------------------------------------------

export const FM_FINAL_STORAGE_KEY = 'ca_practice_studio_fm_final_v1';
const INTER_STORAGE_KEY = 'ca_practice_studio_fm_inter_v1';
const INTER_HISTORY_STORAGE_KEY = 'ca_practice_studio_fm_inter_history_v1';

// ---------------------------------------------------------------------------
// 1. Advisory Career Level Configuration (L1–L8)
// ---------------------------------------------------------------------------

export type InfoQualityTier =
  | 'PUBLIC'
  | 'PAID_DATA'
  | 'MGMT_CALLS'
  | 'CHANNEL_CHECKS'
  | 'FULL_DATAROOM'
  | 'BOARD_ACCESS';

export interface AdvisoryLevelConfig {
  level: AdvisoryCareerLevel;
  titleInvestment: string;
  titleAdvisory: string;
  startingCapitalCr: number;
  maxMandateSizeCr: number;
  borrowingMultiplier: number;
  unlockedMandateTypes: MandateType[];
  unlockedDeliverables: DeliverableType[];
  infoQualityTier: InfoQualityTier;
  teamSlots: number;
  minTenureCycles: number;
  ppThreshold: number;
  sponsorshipRequired: boolean;
  privilegeLevel: number;
  canRejectMandates: boolean;
  canSignDeliverable: boolean;
}

const ALL_MANDATE_TYPES: MandateType[] = [
  'DERIVATIVES_STRATEGY',
  'HEDGE_FOREX',
  'HEDGE_INTEREST_RATE',
  'VALUATION_MANDATE',
  'M_A_STRUCTURE',
  'INTERNATIONAL_PROJECT',
  'CAPITAL_BUDGETING_ADV',
  'RISK_REPORT',
  'PORTFOLIO_STRATEGY',
  'SECURITIZATION_DEAL',
  'MUTUAL_FUND_EVAL',
  'STARTUP_FINANCE',
  'FINANCIAL_POLICY',
  'SECURITY_ANALYSIS',
];

const ALL_DELIVERABLES: DeliverableType[] = [
  'DERIVATIVES_STRATEGY_MEMO',
  'FOREX_HEDGE_POLICY',
  'INTEREST_RATE_HEDGE_PROPOSAL',
  'VALUATION_REPORT',
  'MA_STRUCTURE_DECK',
  'INTL_PROJECT_APPRAISAL',
  'CAPITAL_BUDGETING_ADVISORY',
  'RISK_VAR_REPORT',
  'PORTFOLIO_STRATEGY_MEMO',
  'SECURITIZATION_TERM_SHEET',
  'MUTUAL_FUND_EVALUATION',
  'STARTUP_FINANCING_NOTE',
  'FINANCIAL_POLICY_CHARTER',
  'SECURITY_ANALYSIS_REPORT',
];

export const ADVISORY_LEVEL_CONFIG: Readonly<Record<AdvisoryCareerLevel, AdvisoryLevelConfig>> = {
  1: {
    level: 1,
    titleInvestment: 'Research Associate',
    titleAdvisory: 'Analyst',
    startingCapitalCr: 15,
    maxMandateSizeCr: 150,
    borrowingMultiplier: 0.1,
    unlockedMandateTypes: ['MUTUAL_FUND_EVAL', 'SECURITY_ANALYSIS', 'CAPITAL_BUDGETING_ADV'],
    unlockedDeliverables: ['MUTUAL_FUND_EVALUATION', 'SECURITY_ANALYSIS_REPORT', 'CAPITAL_BUDGETING_ADVISORY'],
    infoQualityTier: 'PUBLIC',
    teamSlots: 0,
    minTenureCycles: 3,
    ppThreshold: 120,
    sponsorshipRequired: false,
    privilegeLevel: 1,
    canRejectMandates: false,
    canSignDeliverable: false,
  },
  2: {
    level: 2,
    titleInvestment: 'Equity / Credit Analyst',
    titleAdvisory: 'Senior Analyst',
    startingCapitalCr: 30,
    maxMandateSizeCr: 350,
    borrowingMultiplier: 0.2,
    unlockedMandateTypes: [
      'MUTUAL_FUND_EVAL',
      'SECURITY_ANALYSIS',
      'CAPITAL_BUDGETING_ADV',
      'HEDGE_FOREX',
      'RISK_REPORT',
    ],
    unlockedDeliverables: [
      'MUTUAL_FUND_EVALUATION',
      'SECURITY_ANALYSIS_REPORT',
      'CAPITAL_BUDGETING_ADVISORY',
      'FOREX_HEDGE_POLICY',
      'RISK_VAR_REPORT',
    ],
    infoQualityTier: 'PAID_DATA',
    teamSlots: 0,
    minTenureCycles: 4,
    ppThreshold: 260,
    sponsorshipRequired: false,
    privilegeLevel: 2,
    canRejectMandates: false,
    canSignDeliverable: false,
  },
  3: {
    level: 3,
    titleInvestment: 'Senior Analyst',
    titleAdvisory: 'Associate',
    startingCapitalCr: 60,
    maxMandateSizeCr: 750,
    borrowingMultiplier: 0.35,
    unlockedMandateTypes: [
      'MUTUAL_FUND_EVAL',
      'SECURITY_ANALYSIS',
      'CAPITAL_BUDGETING_ADV',
      'HEDGE_FOREX',
      'HEDGE_INTEREST_RATE',
      'RISK_REPORT',
      'PORTFOLIO_STRATEGY',
      'VALUATION_MANDATE',
    ],
    unlockedDeliverables: [
      'MUTUAL_FUND_EVALUATION',
      'SECURITY_ANALYSIS_REPORT',
      'CAPITAL_BUDGETING_ADVISORY',
      'FOREX_HEDGE_POLICY',
      'INTEREST_RATE_HEDGE_PROPOSAL',
      'RISK_VAR_REPORT',
      'PORTFOLIO_STRATEGY_MEMO',
      'VALUATION_REPORT',
    ],
    infoQualityTier: 'MGMT_CALLS',
    teamSlots: 1,
    minTenureCycles: 4,
    ppThreshold: 440,
    sponsorshipRequired: false,
    privilegeLevel: 3,
    canRejectMandates: false,
    canSignDeliverable: false,
  },
  4: {
    level: 4,
    titleInvestment: 'Associate Vice President',
    titleAdvisory: 'Senior Associate / Manager',
    startingCapitalCr: 120,
    maxMandateSizeCr: 1500,
    borrowingMultiplier: 0.5,
    unlockedMandateTypes: [
      'MUTUAL_FUND_EVAL',
      'SECURITY_ANALYSIS',
      'CAPITAL_BUDGETING_ADV',
      'HEDGE_FOREX',
      'HEDGE_INTEREST_RATE',
      'RISK_REPORT',
      'PORTFOLIO_STRATEGY',
      'VALUATION_MANDATE',
      'DERIVATIVES_STRATEGY',
      'STARTUP_FINANCE',
    ],
    unlockedDeliverables: [
      'MUTUAL_FUND_EVALUATION',
      'SECURITY_ANALYSIS_REPORT',
      'CAPITAL_BUDGETING_ADVISORY',
      'FOREX_HEDGE_POLICY',
      'INTEREST_RATE_HEDGE_PROPOSAL',
      'RISK_VAR_REPORT',
      'PORTFOLIO_STRATEGY_MEMO',
      'VALUATION_REPORT',
      'DERIVATIVES_STRATEGY_MEMO',
      'STARTUP_FINANCING_NOTE',
    ],
    infoQualityTier: 'CHANNEL_CHECKS',
    teamSlots: 2,
    minTenureCycles: 5,
    ppThreshold: 660,
    sponsorshipRequired: false,
    privilegeLevel: 4,
    canRejectMandates: false,
    canSignDeliverable: false,
  },
  5: {
    level: 5,
    titleInvestment: 'Vice President',
    titleAdvisory: 'Vice President (VP)',
    startingCapitalCr: 250,
    maxMandateSizeCr: 3000,
    borrowingMultiplier: 0.75,
    unlockedMandateTypes: [
      ...ALL_MANDATE_TYPES.filter((t) => t !== 'SECURITIZATION_DEAL'),
    ],
    unlockedDeliverables: [
      ...ALL_DELIVERABLES.filter((d) => d !== 'SECURITIZATION_TERM_SHEET'),
    ],
    infoQualityTier: 'CHANNEL_CHECKS',
    teamSlots: 3,
    minTenureCycles: 6,
    ppThreshold: 920,
    sponsorshipRequired: true,
    privilegeLevel: 5,
    canRejectMandates: false,
    canSignDeliverable: true,
  },
  6: {
    level: 6,
    titleInvestment: 'Portfolio Manager / Principal',
    titleAdvisory: 'Director / Principal',
    startingCapitalCr: 500,
    maxMandateSizeCr: 6000,
    borrowingMultiplier: 1.0,
    unlockedMandateTypes: [...ALL_MANDATE_TYPES],
    unlockedDeliverables: [...ALL_DELIVERABLES],
    infoQualityTier: 'FULL_DATAROOM',
    teamSlots: 4,
    minTenureCycles: 6,
    ppThreshold: 1250,
    sponsorshipRequired: true,
    privilegeLevel: 6,
    canRejectMandates: false,
    canSignDeliverable: true,
  },
  7: {
    level: 7,
    titleInvestment: 'Senior PM / Managing Director',
    titleAdvisory: 'Managing Director / Partner',
    startingCapitalCr: 1000,
    maxMandateSizeCr: 12000,
    borrowingMultiplier: 1.25,
    unlockedMandateTypes: [...ALL_MANDATE_TYPES],
    unlockedDeliverables: [...ALL_DELIVERABLES],
    infoQualityTier: 'FULL_DATAROOM',
    teamSlots: 6,
    minTenureCycles: 8,
    ppThreshold: 1650,
    sponsorshipRequired: true,
    privilegeLevel: 7,
    canRejectMandates: true,
    canSignDeliverable: true,
  },
  8: {
    level: 8,
    titleInvestment: 'CIO / Managing Partner',
    titleAdvisory: 'Head of Advisory / Senior Partner',
    startingCapitalCr: 2000,
    maxMandateSizeCr: 25000,
    borrowingMultiplier: 1.5,
    unlockedMandateTypes: [...ALL_MANDATE_TYPES],
    unlockedDeliverables: [...ALL_DELIVERABLES],
    infoQualityTier: 'BOARD_ACCESS',
    teamSlots: 8,
    minTenureCycles: 0,
    ppThreshold: 99999,
    sponsorshipRequired: true,
    privilegeLevel: 8,
    canRejectMandates: true,
    canSignDeliverable: true,
  },
};

// ---------------------------------------------------------------------------
// 2. Advisory Firm Tier Configuration (T1–T6)
// ---------------------------------------------------------------------------

export interface AdvisoryFirmTierConfig {
  tier: AdvisoryFirmTier;
  label: string;
  capitalBaseMultiplier: number;
  promotionSpeedMultiplier: number;
  fraudExposureModifier: number;
  prestigeBonus: number;
  fixedCostCrPerCycle: number;
  retainerBaseCrPerCycle: number;
  successFeeRatePct: number;
  hourlyRateCrPerHour: number;
  mandateSizeRange: { min: number; max: number };
}

export const ADVISORY_FIRM_TIER_CONFIG: Readonly<Record<AdvisoryFirmTier, AdvisoryFirmTierConfig>> = {
  T1_BOUTIQUE_ADVISORY: {
    tier: 'T1_BOUTIQUE_ADVISORY',
    label: 'Boutique Financial Advisory',
    capitalBaseMultiplier: 0.8,
    promotionSpeedMultiplier: 1.15,
    fraudExposureModifier: 1.25,
    prestigeBonus: 0,
    fixedCostCrPerCycle: 0.45,
    retainerBaseCrPerCycle: 0.3,
    successFeeRatePct: 2.0,
    hourlyRateCrPerHour: 0.0,
    mandateSizeRange: { min: 25, max: 350 },
  },
  T2_MID_DOMESTIC_IB: {
    tier: 'T2_MID_DOMESTIC_IB',
    label: 'Mid-Sized Domestic IB',
    capitalBaseMultiplier: 1.0,
    promotionSpeedMultiplier: 1.05,
    fraudExposureModifier: 1.1,
    prestigeBonus: 4,
    fixedCostCrPerCycle: 0.9,
    retainerBaseCrPerCycle: 0.55,
    successFeeRatePct: 1.65,
    hourlyRateCrPerHour: 0.0,
    mandateSizeRange: { min: 100, max: 1200 },
  },
  T3_LARGE_DOMESTIC_IB: {
    tier: 'T3_LARGE_DOMESTIC_IB',
    label: 'Large Domestic IB',
    capitalBaseMultiplier: 1.4,
    promotionSpeedMultiplier: 0.95,
    fraudExposureModifier: 0.95,
    prestigeBonus: 8,
    fixedCostCrPerCycle: 1.6,
    retainerBaseCrPerCycle: 0.95,
    successFeeRatePct: 1.35,
    hourlyRateCrPerHour: 0.0,
    mandateSizeRange: { min: 300, max: 4500 },
  },
  T4_GLOBAL_BIG4_CORP_FIN: {
    tier: 'T4_GLOBAL_BIG4_CORP_FIN',
    label: 'Global Big-4 Corporate Finance',
    capitalBaseMultiplier: 1.75,
    promotionSpeedMultiplier: 0.9,
    fraudExposureModifier: 0.8,
    prestigeBonus: 12,
    fixedCostCrPerCycle: 2.4,
    retainerBaseCrPerCycle: 1.4,
    successFeeRatePct: 1.15,
    hourlyRateCrPerHour: 0.0,
    mandateSizeRange: { min: 500, max: 10000 },
  },
  T5_RISK_CONSULTING: {
    tier: 'T5_RISK_CONSULTING',
    label: 'Specialist Treasury & Risk Consulting',
    capitalBaseMultiplier: 1.1,
    promotionSpeedMultiplier: 1.0,
    fraudExposureModifier: 0.85,
    prestigeBonus: 7,
    fixedCostCrPerCycle: 0.8,
    retainerBaseCrPerCycle: 0.7,
    successFeeRatePct: 0.65,
    hourlyRateCrPerHour: 0.0045,
    mandateSizeRange: { min: 80, max: 2500 },
  },
  T6_CFO_ADVISORY: {
    tier: 'T6_CFO_ADVISORY',
    label: 'Strategic CFO Advisory Practice',
    capitalBaseMultiplier: 0.95,
    promotionSpeedMultiplier: 1.1,
    fraudExposureModifier: 0.9,
    prestigeBonus: 6,
    fixedCostCrPerCycle: 0.65,
    retainerBaseCrPerCycle: 0.85,
    successFeeRatePct: 0.5,
    hourlyRateCrPerHour: 0.006,
    mandateSizeRange: { min: 50, max: 1500 },
  },
};

// ---------------------------------------------------------------------------
// 3. Prior Career / Inter Compatibility Helpers
// ---------------------------------------------------------------------------

export interface PriorCareerFlag {
  hasPriorCareer: boolean;
  interCompletedCycles: number;
  interReputation: number;
}

export function readPlayerPriorCareerFlag(): PriorCareerFlag {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { hasPriorCareer: false, interCompletedCycles: 0, interReputation: 0 };
  }
  try {
    let completedCycles = 0;
    let reputation = 0;

    const rawState = window.localStorage.getItem(INTER_STORAGE_KEY);
    if (rawState) {
      const parsed = JSON.parse(rawState) as Record<string, unknown>;
      const candidate =
        parsed && typeof parsed === 'object' && 'state' in parsed && parsed.state && typeof parsed.state === 'object'
          ? (parsed.state as Record<string, unknown>)
          : parsed;
      const cycleNum = typeof candidate.currentCycle === 'number' ? candidate.currentCycle : 0;
      if (cycleNum > 1) completedCycles = Math.max(completedCycles, cycleNum - 1);
      const careerObj = candidate.careerState as Record<string, unknown> | undefined;
      if (careerObj && typeof careerObj.reputation === 'number') {
        reputation = careerObj.reputation;
      }
    }

    const rawHistory = window.localStorage.getItem(INTER_HISTORY_STORAGE_KEY);
    if (rawHistory) {
      const hist = JSON.parse(rawHistory) as Record<string, unknown>;
      const histCycles =
        typeof hist.completedCycles === 'number'
          ? hist.completedCycles
          : typeof hist.totalCyclesPlayed === 'number'
            ? hist.totalCyclesPlayed
            : 0;
      completedCycles = Math.max(completedCycles, histCycles);
      if (hist.hasPriorCareer === true && completedCycles === 0) {
        completedCycles = 1;
      }
    }

    return {
      hasPriorCareer: completedCycles > 0,
      interCompletedCycles: completedCycles,
      interReputation: reputation,
    };
  } catch {
    return { hasPriorCareer: false, interCompletedCycles: 0, interReputation: 0 };
  }
}

/**
 * Optional hook recording an AFM reputation delta to synchronize back to Inter
 * without directly mutating any CA Inter source file or corrupting its schema.
 */
export function queueInterReputationSyncHook(
  state: AdvisoryDeskState,
  mandateId: string,
  reputationDelta: number
): AdvisoryDeskState {
  const existing = Array.isArray(state.caInterExtensionHooks.pendingReputationSync)
    ? (state.caInterExtensionHooks.pendingReputationSync as { mandateId: string; reputationDelta: number; cycle: number }[])
    : [];
  return {
    ...state,
    caInterExtensionHooks: {
      ...state.caInterExtensionHooks,
      pendingReputationSync: [
        ...existing,
        { mandateId, reputationDelta, cycle: state.currentCycle },
      ],
    },
  };
}

// ---------------------------------------------------------------------------
// 4. Create New Advisory Career
// ---------------------------------------------------------------------------

export interface CreateAdvisoryCareerOptions {
  startLevel: AdvisoryCareerLevel;
  firmTier: AdvisoryFirmTier;
  firmName: string;
  customSeed?: string;
  seedReputation?: number;
  hasPriorCareerOverride?: boolean;
}

const BASE_SALARY_BY_LEVEL: Readonly<Record<AdvisoryCareerLevel, number>> = {
  1: 0.08,
  2: 0.14,
  3: 0.22,
  4: 0.34,
  5: 0.52,
  6: 0.78,
  7: 1.15,
  8: 1.75,
};

function createInitialCompensation(level: AdvisoryCareerLevel): CompensationStructure {
  return {
    baseSalaryCrPerCycle: BASE_SALARY_BY_LEVEL[level],
    bonusPotentialPct: 20 + level * 10,
    bonusAwardedCr: 0,
    deferredBonusCr: 0,
    deferredClawbackCr: 0,
    carrySharePct: level >= 6 ? (level - 5) * 2 : 0,
    coInvestmentCr: 0,
    signOnBonusCr: 0,
    signOnForfeitRemainingCycles: 0,
    nonCompeteRemainingCycles: 0,
  };
}

function seedInitialClients(): ClientProfile[] {
  return [
    {
      clientId: 'CLI-SEED-001',
      name: 'Kalyani Exports Ltd.',
      clientType: 'PROMOTER_FAMILY',
      sector: 'Auto Components',
      size: 'MID_250_TO_1000CR',
      riskProfile: 'RISK_AVERSE',
      decisionCycleCycles: 2,
      relationshipAgeCycles: 6,
      previousMandatesCompleted: 2,
      loyaltyScore: 68,
      hedgingPolicy: { prescribedInstruments: ['FORWARD', 'PUT', 'COLLAR'], maxTenorMonths: 12 },
      isRelatedToFirm: false,
      isAuditClient: false,
    },
    {
      clientId: 'CLI-SEED-002',
      name: 'Narmada InfraCorp',
      clientType: 'LISTED_TREASURY',
      sector: 'Infrastructure',
      size: 'LARGE_1000_TO_5000CR',
      riskProfile: 'HEDGE_MANDATED',
      decisionCycleCycles: 3,
      relationshipAgeCycles: 4,
      previousMandatesCompleted: 1,
      loyaltyScore: 60,
      hedgingPolicy: { prescribedInstruments: ['SWAP_IRS', 'FRA', 'CAP_FLOOR'], maxTenorMonths: 36 },
      isRelatedToFirm: false,
      isAuditClient: false,
    },
    {
      clientId: 'CLI-SEED-003',
      name: 'Aravalli Consumer Ventures',
      clientType: 'PE_VC_FUND',
      sector: 'Consumer Tech',
      size: 'SMALL_50_TO_250CR',
      riskProfile: 'RISK_TAKING',
      decisionCycleCycles: 1,
      relationshipAgeCycles: 2,
      previousMandatesCompleted: 0,
      loyaltyScore: 55,
      hedgingPolicy: null,
      isRelatedToFirm: false,
      isAuditClient: false,
    },
  ];
}

function createJuniorAnalyst(cycle: number): TeamAnalyst {
  return {
    analystId: `ANL-JR-${cycle}-1`,
    name: 'Rohan Kulkarni',
    level: 1,
    sectorSpecialty: 'Corporate Treasury & FX',
    skillScore: 64,
    reliabilityScore: 72,
    salaryCrPerCycle: 0.07,
    delegationCostPerTask: 0.02,
    loyaltyScore: 75,
    hiredAtCycle: cycle,
    status: 'AVAILABLE',
  };
}

export function createNewAdvisoryCareer(options: CreateAdvisoryCareerOptions): AdvisoryDeskState {
  const prior = readPlayerPriorCareerFlag();
  const hasPrior = options.hasPriorCareerOverride ?? prior.hasPriorCareer;
  const seedRep = options.seedReputation ?? prior.interReputation;

  // Enforce Inter first-career lock: L1 only on first career (L2 allowed if seed.reputation >= 60)
  let resolvedLevel: AdvisoryCareerLevel = options.startLevel;
  if (!hasPrior) {
    resolvedLevel = seedRep >= 60 && options.startLevel >= 2 ? 2 : 1;
  }

  const levelCfg = ADVISORY_LEVEL_CONFIG[resolvedLevel];
  const seedStr = options.customSeed?.trim() || `afm-${Date.now()}-${options.firmTier}`;
  const randomSeed = hashString(seedStr);
  const initialTeam: TeamAnalyst[] = resolvedLevel >= 3 ? [createJuniorAnalyst(1)] : [];

  return {
    gameId: `AFM-${randomSeed.toString(36).toUpperCase().slice(0, 8)}`,
    randomSeed,
    currentCycle: 1,
    actionSlotsRemaining: 6,
    career: {
      level: resolvedLevel,
      title: levelCfg.titleAdvisory,
      firm: options.firmTier,
      tenureCycles: 0,
      promotionPoints: 0,
      reputation: 50,
      cleanBookScore: 80,
      warnings: 0,
      sponsorshipPledged: false,
      compensation: createInitialCompensation(resolvedLevel),
    },
    activeMandates: [],
    completedMandates: [],
    mandatePipeline: [],
    clients: seedInitialClients(),
    team: initialTeam,
    firmCultureScore: 60,
    firmEconomicsHistory: [],
    regulatoryLog: [],
    dealFrictionLog: [],
    failureLog: [],
    compensationHistory: [createInitialCompensation(resolvedLevel)],
    bookOfMandates: [],
    macroRegime: 'SIDEWAYS',
    caInterExtensionHooks: {
      firmName: options.firmName.trim() || ADVISORY_FIRM_TIER_CONFIG[options.firmTier].label,
      seedString: seedStr,
      startingCapitalCr: Number(
        (levelCfg.startingCapitalCr * ADVISORY_FIRM_TIER_CONFIG[options.firmTier].capitalBaseMultiplier).toFixed(2)
      ),
      pendingReputationSync: [],
    },
  };
}

// ---------------------------------------------------------------------------
// 5. Firm Economics Tracking
// ---------------------------------------------------------------------------

function getOrCreateCycleEconomics(
  history: FirmEconomicsCycle[],
  cycle: number
): FirmEconomicsCycle {
  const existing = history.find((h) => h.cycle === cycle);
  if (existing) return { ...existing };
  return {
    cycle,
    retainerFeeCr: 0,
    successFeeCr: 0,
    hourlyFeeCr: 0,
    grossFeeCr: 0,
    realizationRatePct: 100,
    utilizationRatePct: 0,
    referralSplitCr: 0,
    salaryCostCr: 0,
    researchCostCr: 0,
    complianceCostCr: 0,
    writeOffCr: 0,
    netPnlCr: 0,
    wcGapCr: 0,
    capitalAdequacyPct: 100,
  };
}

function upsertCycleEconomics(
  history: FirmEconomicsCycle[],
  entry: FirmEconomicsCycle
): FirmEconomicsCycle[] {
  const idx = history.findIndex((h) => h.cycle === entry.cycle);
  if (idx === -1) return [...history, entry].sort((a, b) => a.cycle - b.cycle);
  const next = [...history];
  next[idx] = entry;
  return next;
}

export function computeNetPnl(entry: FirmEconomicsCycle): number {
  return Number(
    (
      entry.grossFeeCr -
      entry.referralSplitCr -
      entry.writeOffCr -
      entry.salaryCostCr -
      entry.researchCostCr -
      entry.complianceCostCr
    ).toFixed(2)
  );
}

export function recordMandateFee(
  state: AdvisoryDeskState,
  cycle: number,
  mandate: Mandate,
  resolution: MandateResolutionResult,
  billedHours = 40
): AdvisoryDeskState {
  const tierCfg = ADVISORY_FIRM_TIER_CONFIG[state.career.firm];
  const entry = getOrCreateCycleEconomics(state.firmEconomicsHistory, cycle);

  const retainerSlice = Number((tierCfg.retainerBaseCrPerCycle / CYCLES_PER_YEAR).toFixed(2));
  const qualifiesSuccessFee =
    resolution.outcome === 'CLOSED_OPTIMAL' ||
    resolution.outcome === 'CLOSED_ACCEPTABLE' ||
    resolution.outcome === 'CLOSED_SUBOPTIMAL' ||
    resolution.outcome === 'FAILED_INTEGRATION';

  const successFeeBooked = qualifiesSuccessFee ? resolution.feeEarnedCr : 0;
  const hourlyFeeBooked =
    tierCfg.tier === 'T5_RISK_CONSULTING' || tierCfg.tier === 'T6_CFO_ADVISORY'
      ? Number((billedHours * tierCfg.hourlyRateCrPerHour).toFixed(2))
      : 0;

  entry.retainerFeeCr = Number((entry.retainerFeeCr + retainerSlice).toFixed(2));
  entry.successFeeCr = Number((entry.successFeeCr + successFeeBooked).toFixed(2));
  entry.hourlyFeeCr = Number((entry.hourlyFeeCr + hourlyFeeBooked).toFixed(2));
  entry.grossFeeCr = Number((entry.retainerFeeCr + entry.successFeeCr + entry.hourlyFeeCr).toFixed(2));
  entry.writeOffCr = Number((entry.writeOffCr + resolution.feeWriteOffCr).toFixed(2));

  if (mandate.engagementChannel === 'PARTNER_REFERRAL' && successFeeBooked > 0) {
    entry.referralSplitCr = Number((entry.referralSplitCr + successFeeBooked * 0.25).toFixed(2));
  }

  const totalBilled = entry.grossFeeCr + entry.writeOffCr;
  entry.realizationRatePct =
    totalBilled > 0 ? Number(((entry.grossFeeCr / totalBilled) * 100).toFixed(1)) : 100;

  const usedSlots = Math.max(1, 6 - state.actionSlotsRemaining);
  const availHours = 6 * 20;
  const estBilledHours = Math.min(availHours, usedSlots * 18 + Math.max(0, billedHours * 0.25));
  entry.utilizationRatePct = Number(((estBilledHours / availHours) * 100).toFixed(1));

  entry.netPnlCr = computeNetPnl(entry);
  const wcGap = computeWcGap(state, cycle);
  entry.wcGapCr = wcGap;

  return {
    ...state,
    firmEconomicsHistory: upsertCycleEconomics(state.firmEconomicsHistory, entry),
  };
}

export function accrueFirmCosts(
  state: AdvisoryDeskState,
  cycle: number,
  researchSlotsUsed = 0
): AdvisoryDeskState {
  const tierCfg = ADVISORY_FIRM_TIER_CONFIG[state.career.firm];
  const entry = getOrCreateCycleEconomics(state.firmEconomicsHistory, cycle);

  const teamSalary = state.team.reduce((acc, a) => acc + a.salaryCrPerCycle, 0);
  entry.salaryCostCr = Number((teamSalary + tierCfg.fixedCostCrPerCycle * 0.5).toFixed(2));
  entry.researchCostCr = Number((Math.max(0, researchSlotsUsed) * 0.08).toFixed(2));

  const recentBreaches = state.regulatoryLog.filter(
    (e) => e.severity === 'BREACH' && e.cycle >= cycle - 4
  ).length;
  entry.complianceCostCr = Number((0.05 + recentBreaches * 0.15).toFixed(2));
  entry.netPnlCr = computeNetPnl(entry);
  entry.wcGapCr = computeWcGap(state, cycle);

  return {
    ...state,
    firmEconomicsHistory: upsertCycleEconomics(state.firmEconomicsHistory, entry),
  };
}

/**
 * Estimates pending fee collection lag over 2–4 cycles, returned as a
 * negative working capital gap (INR Cr).
 */
export function computeWcGap(state: AdvisoryDeskState, cycle: number): number {
  const pendingFromActive = state.activeMandates.reduce((acc, m) => acc + m.feePendingCr, 0);
  const laggedEarned = state.completedMandates
    .filter((m) => m.resolvedCycle !== undefined && m.resolvedCycle >= cycle - 3 && m.resolvedCycle <= cycle)
    .reduce((acc, m) => acc + m.feeEarnedCr * 0.35, 0);
  return Number((-(pendingFromActive + laggedEarned)).toFixed(2));
}

export interface CapitalAdequacyCheck {
  capitalAdequacyPct: number;
  capitalStrainTriggered: boolean;
  failureEvent: FailureEvent | null;
}

export function checkCapitalAdequacy(state: AdvisoryDeskState): CapitalAdequacyCheck {
  const tierCfg = ADVISORY_FIRM_TIER_CONFIG[state.career.firm];
  const baseCap =
    typeof state.caInterExtensionHooks.startingCapitalCr === 'number'
      ? state.caInterExtensionHooks.startingCapitalCr
      : ADVISORY_LEVEL_CONFIG[state.career.level].startingCapitalCr * tierCfg.capitalBaseMultiplier;

  const cumPnl = state.firmEconomicsHistory.reduce((acc, h) => acc + h.netPnlCr, 0);
  const bufferCr = Math.max(0, baseCap + cumPnl);
  const latest = state.firmEconomicsHistory[state.firmEconomicsHistory.length - 1];
  const quarterlyExpense = Math.max(
    tierCfg.fixedCostCrPerCycle,
    latest
      ? latest.salaryCostCr + latest.researchCostCr + latest.complianceCostCr
      : tierCfg.fixedCostCrPerCycle
  );

  const adequacyPct = Number(((bufferCr / quarterlyExpense) * 100).toFixed(1));
  const strained = bufferCr < quarterlyExpense * 0.25;

  const failureEvent: FailureEvent | null = strained
    ? {
        eventId: `CAP-STRAIN-C${state.currentCycle}`,
        cycle: state.currentCycle,
        type: 'FIRM_FAILURE',
        triggeredBy: 'Capital buffer fell below 25% of quarterly firm expense.',
        immediateEffect: 'Partner credit review triggered; discretionary research paused.',
        recoveryPath: 'Close active mandates cleanly, collect pending fees, or raise desk capital.',
        resolved: false,
      }
    : null;

  return {
    capitalAdequacyPct: adequacyPct,
    capitalStrainTriggered: strained,
    failureEvent,
  };
}

// ---------------------------------------------------------------------------
// 6. Persistence & Book Summary Export
// ---------------------------------------------------------------------------

export function saveAdvisoryCareerState(state: AdvisoryDeskState): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    window.localStorage.setItem(FM_FINAL_STORAGE_KEY, JSON.stringify({ version: 1, state }));
    return true;
  } catch {
    return false;
  }
}

export function loadAdvisoryCareerState(): AdvisoryDeskState | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(FM_FINAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { version?: number; state?: AdvisoryDeskState } | AdvisoryDeskState;
    const candidate =
      parsed && typeof parsed === 'object' && 'state' in parsed && parsed.state
        ? parsed.state
        : (parsed as AdvisoryDeskState);
    if (!candidate || typeof candidate.gameId !== 'string' || !candidate.career) {
      return null;
    }
    return candidate;
  } catch {
    return null;
  }
}

export function resetAdvisoryCareerState(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(FM_FINAL_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors in restricted frames
  }
}

export interface MandateBookSummary {
  gameId: string;
  level: AdvisoryCareerLevel;
  title: string;
  firm: AdvisoryFirmTier;
  cyclesPlayed: number;
  completedCount: number;
  memosCount: number;
  totalFeeEarnedCr: number;
  averageMemoQuality: number;
  reputation: number;
  cleanBookScore: number;
}

export function exportMandateBookSummary(state: AdvisoryDeskState): MandateBookSummary {
  const totalFeeEarnedCr = Number(
    state.completedMandates.reduce((acc, m) => acc + m.feeEarnedCr, 0).toFixed(2)
  );
  const averageMemoQuality =
    state.bookOfMandates.length > 0
      ? Number(
          (
            state.bookOfMandates.reduce((acc, m) => acc + m.qualityScore, 0) /
            state.bookOfMandates.length
          ).toFixed(1)
        )
      : 0;

  return {
    gameId: state.gameId,
    level: state.career.level,
    title: state.career.title,
    firm: state.career.firm,
    cyclesPlayed: state.currentCycle,
    completedCount: state.completedMandates.length,
    memosCount: state.bookOfMandates.length,
    totalFeeEarnedCr,
    averageMemoQuality,
    reputation: state.career.reputation,
    cleanBookScore: state.career.cleanBookScore,
  };
}
