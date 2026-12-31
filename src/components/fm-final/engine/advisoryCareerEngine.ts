/**
 * Advisory Career Engine & Privilege Escalation Layer
 * for the CA Final AFM Advisory Desk Simulator (`fmFinal`).
 *
 * Extends `advisoryCareerStore.ts` with:
 *   1. Weighted advisory promotion points (`computeAdvisoryPromotionPoints`)
 *   2. Promotion gates, demotion, exit & stagnation review (`evaluateAdvisoryCycleReview`)
 *   3. Complete L1–L8 Privilege Escalation Table (`ADVISORY_PRIVILEGE_TABLE`)
 *   4. Firm switch decision engine with non-compete & portable book (`evaluateFirmSwitch`, `applyFirmSwitch`)
 *   5. Built-in 40-cycle L1→L8 & per-level firm-switch self-test (`selfTestAdvisoryCareerEngine`)
 *
 * Canonical Time Model: 1 cycle = 1 quarter (4 cycles/year).
 * Decoupling Note: Zero imports from or edits to CA Inter FM files.
 */

import {
  type AdvisoryCareerLevel,
  type AdvisoryDeskState,
  type AdvisoryFirmTier,
} from '../../../types/fmFinal/core';
import {
  ADVISORY_FIRM_TIER_CONFIG,
  ADVISORY_LEVEL_CONFIG,
  createNewAdvisoryCareer,
} from './advisoryCareerStore';

// ---------------------------------------------------------------------------
// 1. Privilege Escalation Table (L1–L8)
// ---------------------------------------------------------------------------

export interface AdvisoryPrivilegeProfile {
  level: AdvisoryCareerLevel;
  title: string;
  reportsTo: string;
  clientCallsPerMandate: '0' | '1' | '2-3' | 'UNLIMITED';
  signingAuthority:
    | 'NONE'
    | 'DRAFT_ONLY'
    | 'WORKPAPER_CHAIN'
    | 'SECTION_LEVEL'
    | 'FULL_DELIVERABLE';
  canRejectMandates: boolean;
  canRequestFollowUps: boolean;
  partnerApprovesFollowUps: boolean;
  canStaffAnalysts: boolean;
  canAttendPartnerReview: boolean;
  canNegotiateScope: boolean;
  canDefendAtSeniorMgmt: boolean;
  canHandleChallenges: boolean;
  ownsMandateEndToEnd: boolean;
  canHireFireAnalysts: boolean;
  canAllocatePipeline: boolean;
  managesDeskPnl: boolean;
  originatesDeals: boolean;
  approvesMandatesAtIntake: boolean;
  receivesCarry: boolean;
  setsFirmStrategy: boolean;
  managesCapitalAllocation: boolean;
  resolvesPartnerDisputes: boolean;
  ownsSuccessionPlanning: boolean;
  privileges: string[];
}

export const ADVISORY_PRIVILEGE_TABLE: Readonly<
  Record<AdvisoryCareerLevel, AdvisoryPrivilegeProfile>
> = {
  1: {
    level: 1,
    title: 'Analyst',
    reportsTo: 'L3 Manager',
    clientCallsPerMandate: '0',
    signingAuthority: 'NONE',
    canRejectMandates: false,
    canRequestFollowUps: false,
    partnerApprovesFollowUps: true,
    canStaffAnalysts: false,
    canAttendPartnerReview: false,
    canNegotiateScope: false,
    canDefendAtSeniorMgmt: false,
    canHandleChallenges: false,
    ownsMandateEndToEnd: false,
    canHireFireAnalysts: false,
    canAllocatePipeline: false,
    managesDeskPnl: false,
    originatesDeals: false,
    approvesMandatesAtIntake: false,
    receivesCarry: false,
    setsFirmStrategy: false,
    managesCapitalAllocation: false,
    resolvesPartnerDisputes: false,
    ownsSuccessionPlanning: false,
    privileges: [
      'Cannot reject mandates',
      'Cannot sign deliverables (senior partner must sign)',
      '0 client calls',
      'Reports to L3',
    ],
  },
  2: {
    level: 2,
    title: 'Senior Analyst',
    reportsTo: 'L3 Manager or L4 Senior Manager / VP',
    clientCallsPerMandate: '1',
    signingAuthority: 'DRAFT_ONLY',
    canRejectMandates: false,
    canRequestFollowUps: true,
    partnerApprovesFollowUps: true,
    canStaffAnalysts: false,
    canAttendPartnerReview: false,
    canNegotiateScope: false,
    canDefendAtSeniorMgmt: false,
    canHandleChallenges: false,
    ownsMandateEndToEnd: false,
    canHireFireAnalysts: false,
    canAllocatePipeline: false,
    managesDeskPnl: false,
    originatesDeals: false,
    approvesMandatesAtIntake: false,
    receivesCarry: false,
    setsFirmStrategy: false,
    managesCapitalAllocation: false,
    resolvesPartnerDisputes: false,
    ownsSuccessionPlanning: false,
    privileges: [
      'Can request follow-up questions (partner approves)',
      'Can draft deliverables (partner signs)',
      '1 client call per mandate',
      'Reports to L3 or L4',
    ],
  },
  3: {
    level: 3,
    title: 'Manager',
    reportsTo: 'L5 Director',
    clientCallsPerMandate: '2-3',
    signingAuthority: 'WORKPAPER_CHAIN',
    canRejectMandates: false,
    canRequestFollowUps: true,
    partnerApprovesFollowUps: false,
    canStaffAnalysts: true,
    canAttendPartnerReview: true,
    canNegotiateScope: false,
    canDefendAtSeniorMgmt: false,
    canHandleChallenges: false,
    ownsMandateEndToEnd: false,
    canHireFireAnalysts: false,
    canAllocatePipeline: false,
    managesDeskPnl: false,
    originatesDeals: false,
    approvesMandatesAtIntake: false,
    receivesCarry: false,
    setsFirmStrategy: false,
    managesCapitalAllocation: false,
    resolvesPartnerDisputes: false,
    ownsSuccessionPlanning: false,
    privileges: [
      'Owns workstream',
      'Can staff analysts (assign team)',
      'Signs workpaper-level calculation chains',
      '2-3 client calls per mandate',
      'Attends partner review',
    ],
  },
  4: {
    level: 4,
    title: 'Senior Manager / VP',
    reportsTo: 'L5 Director or L6 Department Head',
    clientCallsPerMandate: '2-3',
    signingAuthority: 'SECTION_LEVEL',
    canRejectMandates: false,
    canRequestFollowUps: true,
    partnerApprovesFollowUps: false,
    canStaffAnalysts: true,
    canAttendPartnerReview: true,
    canNegotiateScope: true,
    canDefendAtSeniorMgmt: true,
    canHandleChallenges: true,
    ownsMandateEndToEnd: false,
    canHireFireAnalysts: false,
    canAllocatePipeline: false,
    managesDeskPnl: false,
    originatesDeals: false,
    approvesMandatesAtIntake: false,
    receivesCarry: false,
    setsFirmStrategy: false,
    managesCapitalAllocation: false,
    resolvesPartnerDisputes: false,
    ownsSuccessionPlanning: false,
    privileges: [
      'Negotiates scope with client',
      'Defends recommendation at client senior management',
      'Handles client challenges',
      'Signs section-level deliverables',
    ],
  },
  5: {
    level: 5,
    title: 'Director',
    reportsTo: 'L6 Department Head / L7 Partner',
    clientCallsPerMandate: 'UNLIMITED',
    signingAuthority: 'FULL_DELIVERABLE',
    canRejectMandates: true,
    canRequestFollowUps: true,
    partnerApprovesFollowUps: false,
    canStaffAnalysts: true,
    canAttendPartnerReview: true,
    canNegotiateScope: true,
    canDefendAtSeniorMgmt: true,
    canHandleChallenges: true,
    ownsMandateEndToEnd: true,
    canHireFireAnalysts: false,
    canAllocatePipeline: false,
    managesDeskPnl: false,
    originatesDeals: false,
    approvesMandatesAtIntake: false,
    receivesCarry: false,
    setsFirmStrategy: false,
    managesCapitalAllocation: false,
    resolvesPartnerDisputes: false,
    ownsSuccessionPlanning: false,
    privileges: [
      'End-to-end mandate ownership',
      'Signs full deliverable',
      'Responsible for client outcome',
      'Can reject mandates with client relationship reasons',
    ],
  },
  6: {
    level: 6,
    title: 'Department Head',
    reportsTo: 'L7 Partner / MD',
    clientCallsPerMandate: 'UNLIMITED',
    signingAuthority: 'FULL_DELIVERABLE',
    canRejectMandates: true,
    canRequestFollowUps: true,
    partnerApprovesFollowUps: false,
    canStaffAnalysts: true,
    canAttendPartnerReview: true,
    canNegotiateScope: true,
    canDefendAtSeniorMgmt: true,
    canHandleChallenges: true,
    ownsMandateEndToEnd: true,
    canHireFireAnalysts: true,
    canAllocatePipeline: true,
    managesDeskPnl: true,
    originatesDeals: false,
    approvesMandatesAtIntake: false,
    receivesCarry: false,
    setsFirmStrategy: false,
    managesCapitalAllocation: false,
    resolvesPartnerDisputes: false,
    ownsSuccessionPlanning: false,
    privileges: [
      'Runs desk',
      'Hires/fires analysts',
      'Allocates mandate pipeline',
      'Manages desk P&L',
    ],
  },
  7: {
    level: 7,
    title: 'Partner / MD',
    reportsTo: 'L8 Managing Partner',
    clientCallsPerMandate: 'UNLIMITED',
    signingAuthority: 'FULL_DELIVERABLE',
    canRejectMandates: true,
    canRequestFollowUps: true,
    partnerApprovesFollowUps: false,
    canStaffAnalysts: true,
    canAttendPartnerReview: true,
    canNegotiateScope: true,
    canDefendAtSeniorMgmt: true,
    canHandleChallenges: true,
    ownsMandateEndToEnd: true,
    canHireFireAnalysts: true,
    canAllocatePipeline: true,
    managesDeskPnl: true,
    originatesDeals: true,
    approvesMandatesAtIntake: true,
    receivesCarry: true,
    setsFirmStrategy: false,
    managesCapitalAllocation: false,
    resolvesPartnerDisputes: false,
    ownsSuccessionPlanning: false,
    privileges: [
      'Originates deals (mandates arrive via referrals)',
      'Manages key relationships',
      'Approves mandates at intake',
      'Receives carry',
    ],
  },
  8: {
    level: 8,
    title: 'Managing Partner',
    reportsTo: 'Partnership Board',
    clientCallsPerMandate: 'UNLIMITED',
    signingAuthority: 'FULL_DELIVERABLE',
    canRejectMandates: true,
    canRequestFollowUps: true,
    partnerApprovesFollowUps: false,
    canStaffAnalysts: true,
    canAttendPartnerReview: true,
    canNegotiateScope: true,
    canDefendAtSeniorMgmt: true,
    canHandleChallenges: true,
    ownsMandateEndToEnd: true,
    canHireFireAnalysts: true,
    canAllocatePipeline: true,
    managesDeskPnl: true,
    originatesDeals: true,
    approvesMandatesAtIntake: true,
    receivesCarry: true,
    setsFirmStrategy: true,
    managesCapitalAllocation: true,
    resolvesPartnerDisputes: true,
    ownsSuccessionPlanning: true,
    privileges: [
      'Firm strategy',
      'Capital allocation across desks',
      'Partner disputes',
      'Succession planning',
    ],
  },
};

export function getPrivilegesForLevel(level: AdvisoryCareerLevel): AdvisoryPrivilegeProfile {
  return ADVISORY_PRIVILEGE_TABLE[level];
}

// ---------------------------------------------------------------------------
// 2. Promotion Points Calculation (Weights Sum = 100%)
// ---------------------------------------------------------------------------

export const ADVISORY_PP_WEIGHTS = {
  processQuality: 0.25,
  clientSatisfactionDelta: 0.2,
  bookQuality: 0.15,
  complianceRecord: 0.15,
  revenueContribution: 0.1,
  teamManagement: 0.1,
  reputationDelta: 0.05,
} as const;

export interface AdvisoryCycleEvaluationInput {
  /** 0–100 calculation accuracy + method appropriateness score. */
  processQualityScore: number;
  /** Cycle delta in client satisfaction (-20..+20 typical). */
  clientSatisfactionDelta: number;
  /** 0–100 mandate book documentation quality. */
  bookQualityScore: number;
  /** 0–100 compliance & clean-book record. */
  complianceScore: number;
  /** Revenue contributed relative to cycle target (0–100 normalized, or Cr converted). */
  revenueContributionScore: number;
  /** 0–100 team culture & senior review outcome score. */
  teamManagementScore: number;
  /** Cycle delta in reputation (-20..+20 typical). */
  reputationDelta: number;
}

export interface AdvisoryPromotionPointsResult {
  totalPoints: number;
  weightedScore0to100: number;
  breakdown: Record<keyof typeof ADVISORY_PP_WEIGHTS, number>;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function computeAdvisoryPromotionPoints(
  cycleEvaluation: AdvisoryCycleEvaluationInput
): AdvisoryPromotionPointsResult {
  const procNorm = clamp(cycleEvaluation.processQualityScore, 0, 100);
  // Map delta [-20, +20] to [0, 100]
  const satNorm = clamp(50 + cycleEvaluation.clientSatisfactionDelta * 2.5, 0, 100);
  const bookNorm = clamp(cycleEvaluation.bookQualityScore, 0, 100);
  const compNorm = clamp(cycleEvaluation.complianceScore, 0, 100);
  const revNorm = clamp(cycleEvaluation.revenueContributionScore, 0, 100);
  const teamNorm = clamp(cycleEvaluation.teamManagementScore, 0, 100);
  const repNorm = clamp(50 + cycleEvaluation.reputationDelta * 2.5, 0, 100);

  const breakdown = {
    processQuality: Number((procNorm * ADVISORY_PP_WEIGHTS.processQuality).toFixed(2)),
    clientSatisfactionDelta: Number(
      (satNorm * ADVISORY_PP_WEIGHTS.clientSatisfactionDelta).toFixed(2)
    ),
    bookQuality: Number((bookNorm * ADVISORY_PP_WEIGHTS.bookQuality).toFixed(2)),
    complianceRecord: Number((compNorm * ADVISORY_PP_WEIGHTS.complianceRecord).toFixed(2)),
    revenueContribution: Number(
      (revNorm * ADVISORY_PP_WEIGHTS.revenueContribution).toFixed(2)
    ),
    teamManagement: Number((teamNorm * ADVISORY_PP_WEIGHTS.teamManagement).toFixed(2)),
    reputationDelta: Number((repNorm * ADVISORY_PP_WEIGHTS.reputationDelta).toFixed(2)),
  };

  const weightedScore0to100 = Number(
    (
      breakdown.processQuality +
      breakdown.clientSatisfactionDelta +
      breakdown.bookQuality +
      breakdown.complianceRecord +
      breakdown.revenueContribution +
      breakdown.teamManagement +
      breakdown.reputationDelta
    ).toFixed(2)
  );

  // Direct 1:1 point grant per cycle (e.g. 85 weighted score → 85 PP)
  const totalPoints = Math.round(weightedScore0to100);

  return { totalPoints, weightedScore0to100, breakdown };
}

// ---------------------------------------------------------------------------
// 3. Cycle Review: Promotion Gates, Demotion, Exit & Stagnation
// ---------------------------------------------------------------------------

export interface PromotionGateCheck {
  gate:
    | 'MIN_TENURE'
    | 'PP_THRESHOLD'
    | 'BOOK_REQUIREMENT'
    | 'SPONSORSHIP'
    | 'COMPLIANCE_RECORD'
    | 'REPUTATION_FLOOR';
  passed: boolean;
  required: string;
  actual: string;
}

export interface AdvisoryCycleReviewResult {
  nextState: AdvisoryDeskState;
  ppAwarded: number;
  weightedScore0to100: number;
  promotionEligible: boolean;
  promoted: boolean;
  demoted: boolean;
  exited: boolean;
  exitReason: string | null;
  stagnationFlag: boolean;
  warningsAdded: number;
  gates: PromotionGateCheck[];
  privilegeProfile: AdvisoryPrivilegeProfile;
  notes: string[];
}

function requiredBookMandatesForLevel(targetNextLevel: AdvisoryCareerLevel): number {
  if (targetNextLevel >= 5) return 4;
  if (targetNextLevel >= 3) return 2;
  return 0;
}

function reputationFloorForLevel(level: AdvisoryCareerLevel): number {
  return Math.min(70, 35 + level * 4);
}

function deriveCycleEvalFromState(state: AdvisoryDeskState): AdvisoryCycleEvaluationInput {
  const cycle = state.currentCycle;
  const recentCompleted = state.completedMandates.filter(
    (m) => m.resolvedCycle === cycle
  );
  const pool = recentCompleted.length > 0 ? recentCompleted : state.completedMandates.slice(-2);

  const avgProcess =
    pool.length > 0
      ? pool.reduce((a, m) => a + m.processQualityScore, 0) / pool.length
      : 50;
  const avgSatDelta =
    pool.length > 0
      ? pool.reduce((a, m) => a + m.clientSatisfactionDelta, 0) / pool.length
      : 0;

  const bookAvg =
    state.bookOfMandates.length > 0
      ? state.bookOfMandates.reduce((a, m) => a + m.qualityScore, 0) /
        state.bookOfMandates.length
      : 40;

  const econ = state.firmEconomicsHistory.find((e) => e.cycle === cycle);
  const targetRev = Math.max(0.5, state.career.level * 1.2);
  const revScore = econ ? clamp((econ.grossFeeCr / targetRev) * 100, 0, 100) : 50;

  const acceptedReviews = pool.filter((m) => m.seniorReviewOutcome === 'ACCEPTED').length;
  const reviewBonus = pool.length > 0 ? (acceptedReviews / pool.length) * 20 : 0;
  const teamScore = clamp(state.firmCultureScore * 0.8 + reviewBonus, 0, 100);

  return {
    processQualityScore: avgProcess,
    clientSatisfactionDelta: avgSatDelta,
    bookQualityScore: bookAvg,
    complianceScore: state.career.cleanBookScore,
    revenueContributionScore: revScore,
    teamManagementScore: teamScore,
    reputationDelta: avgSatDelta * 0.4,
  };
}

function computeConsecutiveNoCompletionCycles(state: AdvisoryDeskState): number {
  const completedCycles = new Set(
    state.completedMandates
      .map((m) => m.resolvedCycle)
      .filter((c): c is number => typeof c === 'number')
  );
  let streak = 0;
  for (let c = state.currentCycle; c >= Math.max(1, state.currentCycle - 10); c--) {
    if (completedCycles.has(c)) break;
    streak += 1;
  }
  return streak;
}

export function evaluateAdvisoryCycleReview(
  state: AdvisoryDeskState,
  evaluationOverride?: Partial<AdvisoryCycleEvaluationInput>
): AdvisoryCycleReviewResult {
  const cycle = state.currentCycle;
  const currentLevel = state.career.level;
  const levelCfg = ADVISORY_LEVEL_CONFIG[currentLevel];
  const tierCfg = ADVISORY_FIRM_TIER_CONFIG[state.career.firm];
  const notes: string[] = [];

  const derived = deriveCycleEvalFromState(state);
  const evalInput: AdvisoryCycleEvaluationInput = { ...derived, ...evaluationOverride };
  const ppResult = computeAdvisoryPromotionPoints(evalInput);

  // Speed multiplier from firm tier (boutique = 1.15x faster)
  const effectivePpAwarded = Math.round(
    ppResult.totalPoints * tierCfg.promotionSpeedMultiplier
  );

  let nextTenure = state.career.tenureCycles + 1;
  const nextPp = state.career.promotionPoints + effectivePpAwarded;
  let nextWarnings = state.career.warnings;
  let nextLevel: AdvisoryCareerLevel = currentLevel;
  let warningsAdded = 0;
  let demoted = false;
  let promoted = false;
  let exited = false;
  let exitReason: string | null = null;

  // --- Demotion, Warning & Exit Rules ---
  const cycleCompleted = state.completedMandates.filter((m) => m.resolvedCycle === cycle);
  const poorFailure = cycleCompleted.some(
    (m) => m.processQualityScore < 30 && m.feeWriteOffCr > 0
  );
  if (poorFailure) {
    warningsAdded += 1;
    nextWarnings += 1;
    notes.push('Warning issued: mandate failure with processQuality < 30.');
  }

  const cycleFailures = state.failureLog.filter((f) => f.cycle === cycle);
  const hasClientLoss = cycleFailures.some((f) => f.type === 'CLIENT_LOSS');
  if (hasClientLoss) {
    warningsAdded += 1;
    nextWarnings += 1;
    notes.push('Warning issued: client loss recorded this cycle.');
  }

  const hasIndemnityClaim = cycleFailures.some((f) => f.type === 'INDEMNITY_CLAIM');
  if (hasIndemnityClaim && nextLevel > 1) {
    nextLevel = (nextLevel - 1) as AdvisoryCareerLevel;
    nextTenure = 0;
    demoted = true;
    notes.push('Demoted 1 level: fairness opinion indemnity claim filed.');
  } else if (hasIndemnityClaim) {
    warningsAdded += 1;
    nextWarnings += 1;
    notes.push('Warning issued: fairness opinion indemnity claim at L1.');
  }

  const activeBreachCount =
    state.regulatoryLog.filter((e) => e.severity === 'BREACH' && e.cycle >= cycle - 4).length +
    state.failureLog.filter((f) => f.type === 'COMPLIANCE_BREACH' && !f.resolved).length;

  const newComplianceBreach =
    cycleFailures.some((f) => f.type === 'COMPLIANCE_BREACH') ||
    state.regulatoryLog.some((e) => e.severity === 'BREACH' && e.cycle === cycle);

  if (newComplianceBreach) {
    if (activeBreachCount >= 2 || nextWarnings >= 2) {
      exited = true;
      exitReason = 'Severe or repeat compliance breach triggered firm exit.';
      notes.push(exitReason);
    } else if (nextLevel > 1) {
      nextLevel = (nextLevel - 1) as AdvisoryCareerLevel;
      nextTenure = 0;
      demoted = true;
      notes.push('Demoted 1 level: compliance breach recorded.');
    } else {
      warningsAdded += 1;
      nextWarnings += 1;
      notes.push('Warning issued: compliance breach at L1.');
    }
  }

  if (!exited && nextWarnings >= 3) {
    exited = true;
    exitReason = 'Accumulated 3+ active warnings — partnership review voted exit.';
    notes.push(exitReason);
  }

  // --- Stagnation Detection ---
  const noCompletionStreak = computeConsecutiveNoCompletionCycles(state);
  const stagnationFlag = cycle >= 3 && noCompletionStreak >= 3;
  if (stagnationFlag) {
    notes.push(
      `Stagnation flag: ${noCompletionStreak} consecutive cycles without a completed mandate.`
    );
  }

  // --- Promotion Gates ---
  const targetNextLevel = (Math.min(8, currentLevel + 1) as AdvisoryCareerLevel);
  const bookRequired = requiredBookMandatesForLevel(targetNextLevel);
  const repFloor = reputationFloorForLevel(currentLevel);
  const complianceClean = activeBreachCount === 0 && state.career.cleanBookScore >= 50;
  const sponsorshipRequired = currentLevel >= 4; // Promoting into L5+ requires partner sponsorship

  const gates: PromotionGateCheck[] = [
    {
      gate: 'MIN_TENURE',
      passed: currentLevel < 8 && nextTenure >= levelCfg.minTenureCycles,
      required: `${levelCfg.minTenureCycles} cycles`,
      actual: `${nextTenure} cycles`,
    },
    {
      gate: 'PP_THRESHOLD',
      passed: currentLevel < 8 && nextPp >= levelCfg.ppThreshold,
      required: `${levelCfg.ppThreshold} PP`,
      actual: `${nextPp} PP`,
    },
    {
      gate: 'BOOK_REQUIREMENT',
      passed: state.bookOfMandates.length >= bookRequired,
      required: `${bookRequired} memos`,
      actual: `${state.bookOfMandates.length} memos`,
    },
    {
      gate: 'SPONSORSHIP',
      passed: !sponsorshipRequired || state.career.sponsorshipPledged,
      required: sponsorshipRequired ? 'Partner sponsorship' : 'Not required',
      actual: state.career.sponsorshipPledged ? 'Pledged' : 'Missing',
    },
    {
      gate: 'COMPLIANCE_RECORD',
      passed: complianceClean,
      required: '0 active breaches & cleanBook ≥ 50',
      actual: `${activeBreachCount} breaches, cleanBook ${state.career.cleanBookScore}`,
    },
    {
      gate: 'REPUTATION_FLOOR',
      passed: state.career.reputation >= repFloor,
      required: `Reputation ≥ ${repFloor}`,
      actual: `Reputation ${state.career.reputation}`,
    },
  ];

  const promotionEligible =
    currentLevel < 8 && !demoted && !exited && !stagnationFlag && gates.every((g) => g.passed);

  if (promotionEligible) {
    nextLevel = targetNextLevel;
    nextTenure = 0;
    promoted = true;
    notes.push(
      `Promoted from L${currentLevel} (${ADVISORY_PRIVILEGE_TABLE[currentLevel].title}) to L${nextLevel} (${ADVISORY_PRIVILEGE_TABLE[nextLevel].title})!`
    );
  }

  const nextPrivilege = ADVISORY_PRIVILEGE_TABLE[nextLevel];

  const nextState: AdvisoryDeskState = {
    ...state,
    career: {
      ...state.career,
      level: nextLevel,
      title: nextPrivilege.title,
      tenureCycles: nextTenure,
      promotionPoints: nextPp,
      warnings: nextWarnings,
      // Sponsorship must be re-earned for subsequent senior jumps after promoting
      sponsorshipPledged: promoted && nextLevel >= 5 ? false : state.career.sponsorshipPledged,
    },
    caInterExtensionHooks: {
      ...state.caInterExtensionHooks,
      stagnationFlag,
      lastExitReason: exitReason,
    },
  };

  return {
    nextState,
    ppAwarded: effectivePpAwarded,
    weightedScore0to100: ppResult.weightedScore0to100,
    promotionEligible,
    promoted,
    demoted,
    exited,
    exitReason,
    stagnationFlag,
    warningsAdded,
    gates,
    privilegeProfile: nextPrivilege,
    notes,
  };
}

// ---------------------------------------------------------------------------
// 4. Firm Switch Decision Engine
// ---------------------------------------------------------------------------

const FIRM_TIER_RANK: Readonly<Record<AdvisoryFirmTier, number>> = {
  T1_BOUTIQUE_ADVISORY: 1,
  T6_CFO_ADVISORY: 2,
  T5_RISK_CONSULTING: 2,
  T2_MID_DOMESTIC_IB: 3,
  T3_LARGE_DOMESTIC_IB: 4,
  T4_GLOBAL_BIG4_CORP_FIN: 5,
};

export interface FirmSwitchOptions {
  /** Whether the destination firm is a direct competitor (default true). */
  isDirectCompetitor?: boolean;
  /** Choose 'WAIT' to sit out non-compete or 'FORFEIT_SIGN_ON' to move immediately. */
  nonCompeteChoice?: 'WAIT' | 'FORFEIT_SIGN_ON';
}

export interface FirmSwitchEvaluation {
  allowedImmediately: boolean;
  fromTier: AdvisoryFirmTier;
  toTier: AdvisoryFirmTier;
  moveDirection: 'UP_TIER' | 'DOWN_TIER' | 'BOUTIQUE' | 'LATERAL';
  fromLevel: AdvisoryCareerLevel;
  toLevel: AdvisoryCareerLevel;
  levelDelta: number;
  tenureReset: boolean;
  reputationDelta: number;
  newMaxMandateSizeCr: number;
  promotionSpeedMultiplier: number;
  strongBookJumpApplied: boolean;
  nonCompeteActive: boolean;
  waitCyclesRequired: number;
  forfeitedSignOnCr: number;
  portableBookCount: number;
  notes: string[];
}

function hasStrongPortableBook(state: AdvisoryDeskState): boolean {
  if (state.bookOfMandates.length < 4) return false;
  const avg =
    state.bookOfMandates.reduce((a, m) => a + m.qualityScore, 0) /
    state.bookOfMandates.length;
  return avg >= 75;
}

export function evaluateFirmSwitch(
  state: AdvisoryDeskState,
  targetTier: AdvisoryFirmTier,
  options: FirmSwitchOptions = {}
): FirmSwitchEvaluation {
  const fromTier = state.career.firm;
  const fromLevel = state.career.level;
  const fromRank = FIRM_TIER_RANK[fromTier];
  const toRank = FIRM_TIER_RANK[targetTier];
  const rankDelta = toRank - fromRank;
  const isBoutique = targetTier === 'T1_BOUTIQUE_ADVISORY';
  const strongBook = hasStrongPortableBook(state);
  const notes: string[] = [];

  let moveDirection: FirmSwitchEvaluation['moveDirection'] = 'LATERAL';
  let levelDelta = 0;
  let reputationDelta = 0;
  let strongBookJumpApplied = false;

  if (isBoutique && fromTier !== 'T1_BOUTIQUE_ADVISORY') {
    moveDirection = 'BOUTIQUE';
    levelDelta = strongBook ? 1 : 0;
    if (strongBook) strongBookJumpApplied = true;
    reputationDelta = -2;
    notes.push(
      'Moving to boutique preserves level and unlocks faster partner track (1.15× PP speed).'
    );
  } else if (rankDelta > 0) {
    moveDirection = 'UP_TIER';
    levelDelta = rankDelta >= 2 ? -2 : -1;
    reputationDelta = Math.min(10, 4 + rankDelta * 2);
    notes.push(
      `Moving up ${rankDelta} tier(s): ${levelDelta} level adjustment, tenure reset, larger mandate access, +${reputationDelta} reputation.`
    );
  } else if (rankDelta < 0) {
    moveDirection = 'DOWN_TIER';
    levelDelta = strongBook ? 1 : 0;
    if (strongBook) {
      strongBookJumpApplied = true;
      notes.push('Strong portable book bought +1 lateral jump at lower tier.');
    } else {
      notes.push('Moving down a tier preserves current level.');
    }
    reputationDelta = -2;
  } else {
    moveDirection = 'LATERAL';
    levelDelta = 0;
    reputationDelta = 0;
    notes.push('Lateral switch within equivalent tier preserves level.');
  }

  const toLevel = clamp(fromLevel + levelDelta, 1, 8) as AdvisoryCareerLevel;
  const isCompetitor = options.isDirectCompetitor !== false;
  const nonCompeteCycles = state.career.compensation.nonCompeteRemainingCycles;
  const nonCompeteActive = isCompetitor && nonCompeteCycles > 0;
  const signOn = state.career.compensation.signOnBonusCr;

  const waitCyclesRequired =
    nonCompeteActive && options.nonCompeteChoice === 'WAIT' ? nonCompeteCycles : 0;
  const forfeitedSignOnCr =
    nonCompeteActive && options.nonCompeteChoice === 'FORFEIT_SIGN_ON' ? signOn : 0;
  const allowedImmediately = !nonCompeteActive || options.nonCompeteChoice === 'FORFEIT_SIGN_ON';

  if (nonCompeteActive) {
    notes.push(
      `Non-compete active (${nonCompeteCycles} cycles remaining): wait ${nonCompeteCycles} cycles or forfeit ₹${signOn.toFixed(2)} Cr sign-on bonus.`
    );
  }

  const toTierCfg = ADVISORY_FIRM_TIER_CONFIG[targetTier];
  const newMaxMandateSizeCr = Math.min(
    ADVISORY_LEVEL_CONFIG[toLevel].maxMandateSizeCr,
    toTierCfg.mandateSizeRange.max
  );

  return {
    allowedImmediately,
    fromTier,
    toTier: targetTier,
    moveDirection,
    fromLevel,
    toLevel,
    levelDelta: toLevel - fromLevel,
    tenureReset: moveDirection === 'UP_TIER',
    reputationDelta,
    newMaxMandateSizeCr,
    promotionSpeedMultiplier: toTierCfg.promotionSpeedMultiplier,
    strongBookJumpApplied,
    nonCompeteActive,
    waitCyclesRequired,
    forfeitedSignOnCr,
    portableBookCount: state.bookOfMandates.length,
    notes,
  };
}

export function applyFirmSwitch(
  state: AdvisoryDeskState,
  targetTier: AdvisoryFirmTier,
  options: FirmSwitchOptions = {}
): { nextState: AdvisoryDeskState; evaluation: FirmSwitchEvaluation } {
  const evaluation = evaluateFirmSwitch(state, targetTier, options);
  const nextPrivilege = ADVISORY_PRIVILEGE_TABLE[evaluation.toLevel];

  const nextState: AdvisoryDeskState = {
    ...state,
    currentCycle: state.currentCycle + evaluation.waitCyclesRequired,
    career: {
      ...state.career,
      firm: targetTier,
      level: evaluation.toLevel,
      title: nextPrivilege.title,
      tenureCycles: evaluation.tenureReset ? 0 : state.career.tenureCycles,
      reputation: clamp(state.career.reputation + evaluation.reputationDelta, 0, 100),
      compensation: {
        ...state.career.compensation,
        signOnBonusCr:
          evaluation.forfeitedSignOnCr > 0 ? 0 : state.career.compensation.signOnBonusCr,
        nonCompeteRemainingCycles: evaluation.waitCyclesRequired > 0 ? 0 : state.career.compensation.nonCompeteRemainingCycles,
      },
    },
    // Book of mandates is always portable across firm switches
    bookOfMandates: [...state.bookOfMandates],
  };

  return { nextState, evaluation };
}

// ---------------------------------------------------------------------------
// 5. Built-in Self-Test Suite (L1→L8 40-Cycle Sim + Switches at Every Level)
// ---------------------------------------------------------------------------

export interface AdvisoryCareerSelfTestReport {
  passed: boolean;
  finalLevelReached: AdvisoryCareerLevel;
  cyclesSimulated: number;
  promotionsCount: number;
  switchesTested: number;
  failures: string[];
}

export function selfTestAdvisoryCareerEngine(): AdvisoryCareerSelfTestReport {
  const failures: string[] = [];
  let state = createNewAdvisoryCareer({
    startLevel: 1,
    firmTier: 'T1_BOUTIQUE_ADVISORY',
    firmName: 'Test Boutique Advisory',
    customSeed: 'self-test-career-engine',
  });

  // Ensure privileges match spec
  if (ADVISORY_PRIVILEGE_TABLE[1].canRejectMandates) failures.push('L1 should not reject mandates');
  if (ADVISORY_PRIVILEGE_TABLE[1].signingAuthority !== 'NONE') failures.push('L1 should not sign deliverables');
  if (!ADVISORY_PRIVILEGE_TABLE[3].canStaffAnalysts) failures.push('L3 must staff analysts');
  if (ADVISORY_PRIVILEGE_TABLE[5].signingAuthority !== 'FULL_DELIVERABLE') {
    failures.push('L5 must sign full deliverables');
  }
  if (!ADVISORY_PRIVILEGE_TABLE[7].receivesCarry) failures.push('L7 must receive carry');
  if (!ADVISORY_PRIVILEGE_TABLE[8].ownsSuccessionPlanning) failures.push('L8 must own succession planning');

  // Test weight sum = 1.0
  const weightSum = Object.values(ADVISORY_PP_WEIGHTS).reduce((a, b) => a + b, 0);
  if (Math.abs(weightSum - 1.0) > 1e-9) {
    failures.push(`PP weights sum to ${weightSum}, expected 1.0`);
  }

  let promotionsCount = 0;

  // Simulate 40 high-performing cycles from L1 → L8
  for (let c = 1; c <= 40; c++) {
    state = {
      ...state,
      currentCycle: c,
      career: {
        ...state.career,
        reputation: Math.min(95, state.career.reputation + 1.5),
        cleanBookScore: 92,
        sponsorshipPledged: state.career.level >= 4 ? true : state.career.sponsorshipPledged,
      },
      completedMandates: [
        ...state.completedMandates,
        {
          mandateId: `M-SIM-${c}`,
          status: 'RESOLVED',
          enteredCycle: Math.max(1, c - 1),
          resolvedCycle: c,
          clientId: 'CLI-SEED-001',
          chapterTag: 10,
          processQualityScore: 88,
          recommendationQualityScore: 86,
          clientSatisfactionDelta: 8,
          feeEarnedCr: 2.5,
          feePendingCr: 0,
          commissionSplitCr: 0,
          feeWriteOffCr: 0,
          teamAssigned: [],
          seniorReviewOutcome: 'ACCEPTED',
        },
      ],
      bookOfMandates:
        c <= 6
          ? [
              ...state.bookOfMandates,
              {
                memoId: `MEMO-SIM-${c}`,
                mandateId: `M-SIM-${c}`,
                cycle: c,
                type: 'FOREX_HEDGE_POLICY',
                content: {},
                qualityScore: 86,
                rubricBreakdown: {
                  calculationAccuracy: 18,
                  methodAppropriateness: 18,
                  clientFit: 17,
                  recommendation: 17,
                  documentation: 16,
                },
                clientSatisfactionImpact: 8,
              },
            ]
          : state.bookOfMandates,
    };

    const review = evaluateAdvisoryCycleReview(state, {
      processQualityScore: 90,
      clientSatisfactionDelta: 10,
      bookQualityScore: 88,
      complianceScore: 95,
      revenueContributionScore: 88,
      teamManagementScore: 85,
      reputationDelta: 8,
    });
    if (review.promoted) promotionsCount += 1;
    state = review.nextState;
  }

  if (state.career.level !== 8) {
    failures.push(`Expected L8 after 40 cycles, reached L${state.career.level}`);
  }
  if (promotionsCount < 7) {
    failures.push(`Expected 7 promotions (L1→L8), got ${promotionsCount}`);
  }

  // Test stagnation flag (3 cycles without completions)
  const stagnantBase: AdvisoryDeskState = {
    ...createNewAdvisoryCareer({ startLevel: 2, firmTier: 'T2_MID_DOMESTIC_IB', firmName: 'Stag Test', hasPriorCareerOverride: true }),
    currentCycle: 5,
    completedMandates: [],
  };
  const stagRes = evaluateAdvisoryCycleReview(stagnantBase);
  if (!stagRes.stagnationFlag) {
    failures.push('Expected stagnationFlag after 3+ consecutive cycles with no mandate completions');
  }

  // Test firm switch at every level L1..L8
  let switchesTested = 0;
  for (let lvl = 1 as AdvisoryCareerLevel; lvl <= 8; lvl = (lvl + 1) as AdvisoryCareerLevel) {
    const baseAtLvl: AdvisoryDeskState = {
      ...state,
      career: {
        ...state.career,
        level: lvl,
        firm: 'T2_MID_DOMESTIC_IB',
        tenureCycles: 3,
        compensation: {
          ...state.career.compensation,
          signOnBonusCr: 2.5,
          nonCompeteRemainingCycles: 2,
        },
      },
    };

    // Up-tier switch (T2 → T4 = +2 tiers → -2 levels, tenure reset, non-compete forfeit)
    const up = evaluateFirmSwitch(baseAtLvl, 'T4_GLOBAL_BIG4_CORP_FIN', {
      isDirectCompetitor: true,
      nonCompeteChoice: 'FORFEIT_SIGN_ON',
    });
    if (up.moveDirection !== 'UP_TIER' || !up.tenureReset || up.forfeitedSignOnCr !== 2.5) {
      failures.push(`Up-tier switch failed at L${lvl}`);
    }
    if (lvl >= 3 && up.toLevel !== lvl - 2) {
      failures.push(`Expected L${lvl}→L${lvl - 2} on +2 tier jump, got L${up.toLevel}`);
    }

    // Boutique switch with strong book (L1..L7 should get +1 jump)
    const bout = evaluateFirmSwitch(baseAtLvl, 'T1_BOUTIQUE_ADVISORY', {
      isDirectCompetitor: false,
    });
    if (bout.moveDirection !== 'BOUTIQUE' || !bout.strongBookJumpApplied) {
      failures.push(`Boutique switch with strong book failed at L${lvl}`);
    }
    if (bout.portableBookCount !== baseAtLvl.bookOfMandates.length) {
      failures.push(`Portable book lost during switch at L${lvl}`);
    }

    switchesTested += 2;
  }

  return {
    passed: failures.length === 0,
    finalLevelReached: state.career.level,
    cyclesSimulated: 40,
    promotionsCount,
    switchesTested,
    failures,
  };
}
