/**
 * Advisory Team Hierarchy, Delegation, Senior Review Chain & Firm Culture Engine
 * for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Models the real institutional pyramid: Analyst → Associate → Player → VP → MD.
 * Zero modifications to CA Inter files.
 */

import {
  type AdvisoryCareerLevel,
  type AdvisoryDeskState,
  type Mandate,
  type MandateMemo,
  type SeniorReviewOutcome,
  type TeamAnalyst,
} from '../../../types/fmFinal/core';
import { createMandateRng } from './mandateOutcomeEngine';

// ---------------------------------------------------------------------------
// 1. Staffing Pyramid Definitions
// ---------------------------------------------------------------------------

export type StaffingRole =
  | 'ANALYST'
  | 'ASSOCIATE'
  | 'VP'
  | 'MD'
  | 'SECTOR_SPECIALIST';

export interface StaffingRequirement {
  category: 'SMALL_HEDGE' | 'MID_VALUATION' | 'LARGE_MA' | 'CROSS_BORDER';
  roles: StaffingRole[];
  rationale: string;
}

export const STAFFING_PYRAMID: Readonly<Record<StaffingRequirement['category'], StaffingRole[]>> = {
  SMALL_HEDGE: ['ANALYST'],
  MID_VALUATION: ['ANALYST', 'ASSOCIATE'],
  LARGE_MA: ['ANALYST', 'ASSOCIATE', 'VP', 'MD'],
  CROSS_BORDER: ['ANALYST', 'ASSOCIATE', 'VP', 'MD', 'SECTOR_SPECIALIST'],
};

export function getRequiredStaffing(mandate: Mandate): StaffingRequirement {
  if (mandate.type === 'INTERNATIONAL_PROJECT') {
    return {
      category: 'CROSS_BORDER',
      roles: [...STAFFING_PYRAMID.CROSS_BORDER],
      rationale: 'Cross-border mandate requires full deal pyramid plus sector/FEMA specialist.',
    };
  }
  if (mandate.type === 'M_A_STRUCTURE' || mandate.type === 'SECURITIZATION_DEAL') {
    return {
      category: 'LARGE_MA',
      roles: [...STAFFING_PYRAMID.LARGE_MA],
      rationale: 'Complex M&A / structured mandate requires analyst, associate, VP, and MD sign-off.',
    };
  }
  if (
    mandate.type === 'VALUATION_MANDATE' ||
    mandate.type === 'PORTFOLIO_STRATEGY' ||
    mandate.type === 'CAPITAL_BUDGETING_ADV' ||
    mandate.type === 'STARTUP_FINANCE'
  ) {
    return {
      category: 'MID_VALUATION',
      roles: [...STAFFING_PYRAMID.MID_VALUATION],
      rationale: 'Mid-size valuation/advisory mandate requires analyst + associate.',
    };
  }
  return {
    category: 'SMALL_HEDGE',
    roles: [...STAFFING_PYRAMID.SMALL_HEDGE],
    rationale: 'Focused hedging/evaluation mandate staffed with 1 analyst.',
  };
}

function mapLevelToRole(level: AdvisoryCareerLevel): StaffingRole {
  if (level <= 2) return 'ANALYST';
  if (level <= 4) return 'ASSOCIATE';
  if (level <= 6) return 'VP';
  return 'MD';
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

// ---------------------------------------------------------------------------
// 2. Assign Team & Build Review Chain
// ---------------------------------------------------------------------------

export interface ReviewChainStep {
  role: StaffingRole | 'PLAYER';
  memberId: string;
  label: string;
  skillScore: number;
}

export interface AssignTeamResult {
  team: TeamAnalyst[];
  playerRole: StaffingRole;
  reviewChain: ReviewChainStep[];
  understaffed: boolean;
  missingRoles: StaffingRole[];
}

export function assignTeam(
  mandate: Mandate,
  state: AdvisoryDeskState,
  manualAnalystIds?: string[]
): AssignTeamResult {
  const req = getRequiredStaffing(mandate);
  const playerRole = mapLevelToRole(state.career.level);
  const available = state.team.filter((a) => a.status === 'AVAILABLE');

  let chosen: TeamAnalyst[] = [];
  if (manualAnalystIds && manualAnalystIds.length > 0 && state.career.level >= 3) {
    const idSet = new Set(manualAnalystIds);
    chosen = state.team.filter((a) => idSet.has(a.analystId) && a.status !== 'RESIGNED');
  } else {
    // Prefer sector-matching analysts with higher skill
    const sorted = [...available].sort((a, b) => {
      const aMatch = a.sectorSpecialty.toLowerCase().includes(mandate.client.sector.toLowerCase()) ? 1 : 0;
      const bMatch = b.sectorSpecialty.toLowerCase().includes(mandate.client.sector.toLowerCase()) ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return b.skillScore - a.skillScore;
    });

    const usedIds = new Set<string>();
    for (const role of req.roles) {
      if (role === playerRole) continue;
      const match = sorted.find((cand) => !usedIds.has(cand.analystId));
      if (match) {
        usedIds.add(match.analystId);
        chosen.push(match);
      }
    }
  }

  const filledRoles = new Set<StaffingRole>([playerRole]);
  for (const member of chosen) {
    filledRoles.add(mapLevelToRole(member.level));
    if (member.sectorSpecialty.toLowerCase().includes(mandate.client.sector.toLowerCase())) {
      filledRoles.add('SECTOR_SPECIALIST');
    }
  }
  const missingRoles = req.roles.filter((r) => !filledRoles.has(r));

  const playerStep: ReviewChainStep = {
    role: 'PLAYER',
    memberId: 'PLAYER',
    label: `${state.career.title} (You)`,
    skillScore: clamp(55 + state.career.level * 5 + Math.round(state.career.reputation * 0.15), 40, 98),
  };

  const juniorSteps: ReviewChainStep[] = chosen
    .filter((m) => m.level < state.career.level)
    .sort((a, b) => a.level - b.level)
    .map((m) => ({
      role: mapLevelToRole(m.level),
      memberId: m.analystId,
      label: m.name,
      skillScore: m.skillScore,
    }));

  const seniorSteps: ReviewChainStep[] = chosen
    .filter((m) => m.level >= state.career.level)
    .sort((a, b) => a.level - b.level)
    .map((m) => ({
      role: mapLevelToRole(m.level),
      memberId: m.analystId,
      label: m.name,
      skillScore: m.skillScore,
    }));

  // Ensure VP / MD oversight exists in review chain when player is below that level
  const hasVp = seniorSteps.some((s) => s.role === 'VP') || playerRole === 'VP' || playerRole === 'MD';
  const hasMd = seniorSteps.some((s) => s.role === 'MD') || playerRole === 'MD';
  if (req.roles.includes('VP') && !hasVp) {
    seniorSteps.push({ role: 'VP', memberId: 'HOUSE-VP', label: 'Desk VP (Reviewer)', skillScore: 76 });
  }
  if (req.roles.includes('MD') && !hasMd) {
    seniorSteps.push({ role: 'MD', memberId: 'HOUSE-MD', label: 'Managing Director (Sign-off)', skillScore: 84 });
  }

  return {
    team: chosen,
    playerRole,
    reviewChain: [...juniorSteps, playerStep, ...seniorSteps],
    understaffed: missingRoles.length > 0 && chosen.length < Math.max(1, req.roles.length - 2),
    missingRoles,
  };
}

// ---------------------------------------------------------------------------
// 3. Delegate Work & Junior Quality / Loyalty Mechanics
// ---------------------------------------------------------------------------

export interface DelegateWorkOptions {
  seed?: number | string;
  cycle?: number;
  playerLevel?: AdvisoryCareerLevel;
  firmCultureScore?: number;
}

export interface DelegateWorkResult {
  task: string;
  outputQualityScore: number;
  errorOccurred: boolean;
  errorSurfaceStage: 'NONE' | 'CAUGHT_BY_JUNIOR' | 'SENIOR_REVIEW' | 'POST_SUBMISSION';
  actionSlotsCost: number;
  updatedAnalyst: TeamAnalyst;
  workingNote: string;
}

export function delegateWork(
  mandate: Mandate,
  analyst: TeamAnalyst,
  task: string,
  reviewRequired: boolean,
  options: DelegateWorkOptions = {}
): DelegateWorkResult {
  const cycle = options.cycle ?? mandate.deadlineCycle;
  const rng = createMandateRng(
    options.seed ?? 'team-seed',
    `${mandate.mandateId}:${analyst.analystId}:${task}`,
    cycle
  );
  const culture = options.firmCultureScore ?? 60;
  const canReview = (options.playerLevel ?? 3) >= 3 && reviewRequired;

  // Base output: skillScore * random(0.85, 1.0) * reliabilityScore / 100
  const varianceFactor = 0.85 + rng() * 0.15;
  let outputQuality = (analyst.skillScore * varianceFactor * analyst.reliabilityScore) / 100;
  let actionSlotsCost = 0;
  let loyaltyDelta = 0;

  if (canReview) {
    const boost = 10 + Math.round(rng() * 10); // +10 to +20
    outputQuality += boost;
    actionSlotsCost = 1;
    loyaltyDelta = 2;
  } else if (!reviewRequired) {
    loyaltyDelta = -3;
  }

  outputQuality = Math.round(clamp(outputQuality, 0, 100));

  const errorProbability = canReview
    ? Math.max(0.02, ((100 - analyst.reliabilityScore) / 100) * 0.25)
    : (100 - analyst.reliabilityScore) / 100;
  const errorOccurred = rng() < errorProbability;

  let errorSurfaceStage: DelegateWorkResult['errorSurfaceStage'] = 'NONE';
  if (errorOccurred) {
    // High culture (>=70) lets juniors proactively flag risks; low culture (<=40) hides them until post-submission
    if (culture >= 70 && rng() < 0.7) {
      errorSurfaceStage = 'CAUGHT_BY_JUNIOR';
    } else if (culture <= 40) {
      errorSurfaceStage = rng() < 0.65 ? 'POST_SUBMISSION' : 'SENIOR_REVIEW';
    } else {
      errorSurfaceStage = canReview || rng() < 0.6 ? 'SENIOR_REVIEW' : 'POST_SUBMISSION';
    }
  }

  const updatedAnalyst: TeamAnalyst = {
    ...analyst,
    loyaltyScore: Math.round(clamp(analyst.loyaltyScore + loyaltyDelta, 0, 100)),
  };

  const workingNote = `${analyst.name} delivered "${task}" (${outputQuality}/100${canReview ? ', reviewed +1 slot' : ', unreviewed'})${
    errorOccurred ? ` — error flagged at ${errorSurfaceStage}.` : '.'
  }`;

  return {
    task,
    outputQualityScore: outputQuality,
    errorOccurred,
    errorSurfaceStage,
    actionSlotsCost,
    updatedAnalyst,
    workingNote,
  };
}

// ---------------------------------------------------------------------------
// 4. Senior Review Chain Gate
// ---------------------------------------------------------------------------

export interface SeniorReviewResult {
  outcome: Exclude<SeniorReviewOutcome, 'PENDING'>;
  failedAtRole: StaffingRole | null;
  cycleCost: number;
  reason: string;
  effectiveQualityScore: number;
}

export function seniorReview(
  mandate: Mandate,
  deliverable: Pick<MandateMemo, 'qualityScore' | 'rubricBreakdown'>,
  reviewChain: ReviewChainStep[],
  options: { unresolvedError?: boolean; unresolvedRegulatoryFlag?: boolean } = {}
): SeniorReviewResult {
  const baseQuality = clamp(deliverable.qualityScore, 0, 100);
  const seniorSteps = reviewChain.filter((s) => s.role === 'VP' || s.role === 'MD');

  if (options.unresolvedRegulatoryFlag) {
    return {
      outcome: 'OVERRIDDEN',
      failedAtRole: 'MD',
      cycleCost: 1,
      reason: 'Unresolved regulatory flag forced MD override of recommendation.',
      effectiveQualityScore: Math.min(baseQuality, 35),
    };
  }

  if (baseQuality < 40 || (options.unresolvedError && baseQuality < 55)) {
    const reviewer = seniorSteps[seniorSteps.length - 1]?.role ?? 'MD';
    return {
      outcome: 'OVERRIDDEN',
      failedAtRole: reviewer === 'PLAYER' ? 'MD' : reviewer,
      cycleCost: 1,
      reason: `${reviewer} found critical errors on ${mandate.mandateId} and substituted partner conclusion.`,
      effectiveQualityScore: Math.round(baseQuality),
    };
  }

  for (const step of seniorSteps) {
    const bar = step.role === 'MD' ? 72 : 65;
    const calcCheck = deliverable.rubricBreakdown.calculationAccuracy;
    if (baseQuality < bar || calcCheck < 55 || options.unresolvedError) {
      return {
        outcome: 'REVISED',
        failedAtRole: step.role === 'PLAYER' ? 'VP' : step.role,
        cycleCost: 1,
        reason: `${step.label} requested revisions on calculations/framing before sign-off (costs 1 cycle/slot).`,
        effectiveQualityScore: Math.round((baseQuality + bar) / 2),
      };
    }
  }

  return {
    outcome: 'ACCEPTED',
    failedAtRole: null,
    cycleCost: 0,
    reason: 'Deliverable cleared every level of the advisory review chain.',
    effectiveQualityScore: Math.round(baseQuality),
  };
}

// ---------------------------------------------------------------------------
// 5. Firm Culture Score Updates
// ---------------------------------------------------------------------------

export type CultureEventType =
  | 'DEFENDED_JUNIOR'
  | 'ABANDONED_JUNIOR'
  | 'COMPLIANCE_ESCALATION_REWARDED'
  | 'PUNISHED_HONEST_ERROR'
  | 'PARTNER_FAIR_REVIEW'
  | 'PARTNER_ARBITRARY_OVERRIDE'
  | 'POLICY_UPGRADE';

export interface CultureUpdateResult {
  cultureScore: number;
  regime: 'HIGH' | 'NEUTRAL' | 'LOW';
  errorCatchBonusPct: number;
  note: string;
}

export function updateFirmCulture(
  currentCultureScore: number,
  event: CultureEventType
): CultureUpdateResult {
  const deltaMap: Record<CultureEventType, number> = {
    DEFENDED_JUNIOR: 8,
    ABANDONED_JUNIOR: -10,
    COMPLIANCE_ESCALATION_REWARDED: 7,
    PUNISHED_HONEST_ERROR: -9,
    PARTNER_FAIR_REVIEW: 4,
    PARTNER_ARBITRARY_OVERRIDE: -7,
    POLICY_UPGRADE: 6,
  };

  const next = Math.round(clamp(currentCultureScore + deltaMap[event], 0, 100));
  const regime: CultureUpdateResult['regime'] =
    next >= 70 ? 'HIGH' : next <= 40 ? 'LOW' : 'NEUTRAL';
  const errorCatchBonusPct = regime === 'HIGH' ? 25 : regime === 'LOW' ? -20 : 0;

  return {
    cultureScore: next,
    regime,
    errorCatchBonusPct,
    note:
      regime === 'HIGH'
        ? 'High culture: juniors proactively flag risks and escalate compliance issues early.'
        : regime === 'LOW'
          ? 'Low culture: juniors conceal errors, raising post-submission lapse risk.'
          : 'Neutral firm culture: standard review diligence applies.',
  };
}

// ---------------------------------------------------------------------------
// 6. Team Performance Tracking, Hire & Fire (L5+)
// ---------------------------------------------------------------------------

export interface AnalystPerformanceRow {
  analystId: string;
  name: string;
  mandatesWorkedOn: number;
  acceptanceRatePct: number;
  overrideRatePct: number;
  promotionReadiness: 'READY' | 'ON_TRACK' | 'AT_RISK';
}

export interface TeamPerformanceReport {
  analysts: AnalystPerformanceRow[];
  deskStaffingStatus: 'UNDERSTAFFED' | 'BALANCED' | 'OVERSTAFFED';
  deadlinePressurePenaltySlots: number;
  excessFixedCostCr: number;
}

export function trackTeamPerformance(state: AdvisoryDeskState): TeamPerformanceReport {
  const allMandates = [...state.activeMandates, ...state.completedMandates];
  const analysts: AnalystPerformanceRow[] = state.team.map((a) => {
    const worked = allMandates.filter((m) => m.teamAssigned.includes(a.analystId));
    const reviewed = worked.filter((m) => m.seniorReviewOutcome !== 'PENDING');
    const accepted = reviewed.filter((m) => m.seniorReviewOutcome === 'ACCEPTED').length;
    const overridden = reviewed.filter((m) => m.seniorReviewOutcome === 'OVERRIDDEN').length;

    const acceptanceRatePct = reviewed.length > 0 ? Math.round((accepted / reviewed.length) * 100) : 100;
    const overrideRatePct = reviewed.length > 0 ? Math.round((overridden / reviewed.length) * 100) : 0;

    const promotionReadiness: AnalystPerformanceRow['promotionReadiness'] =
      a.skillScore >= 80 && overrideRatePct <= 10 && worked.length >= 2
        ? 'READY'
        : overrideRatePct >= 35 || a.loyaltyScore < 40
          ? 'AT_RISK'
          : 'ON_TRACK';

    return {
      analystId: a.analystId,
      name: a.name,
      mandatesWorkedOn: worked.length,
      acceptanceRatePct,
      overrideRatePct,
      promotionReadiness,
    };
  });

  const activeCount = state.activeMandates.length;
  const availableAnalysts = state.team.filter((a) => a.status !== 'RESIGNED').length;

  let deskStaffingStatus: TeamPerformanceReport['deskStaffingStatus'] = 'BALANCED';
  let deadlinePressurePenaltySlots = 0;
  let excessFixedCostCr = 0;

  if (activeCount > availableAnalysts + 1) {
    deskStaffingStatus = 'UNDERSTAFFED';
    deadlinePressurePenaltySlots = Math.min(2, activeCount - availableAnalysts - 1);
  } else if (availableAnalysts > activeCount + 3) {
    deskStaffingStatus = 'OVERSTAFFED';
    excessFixedCostCr = Number(
      state.team
        .slice(activeCount + 3)
        .reduce((acc, a) => acc + a.salaryCrPerCycle, 0)
        .toFixed(2)
    );
  }

  return {
    analysts,
    deskStaffingStatus,
    deadlinePressurePenaltySlots,
    excessFixedCostCr,
  };
}

export function hireAnalyst(
  state: AdvisoryDeskState,
  candidate: TeamAnalyst
): { ok: boolean; state: AdvisoryDeskState; error?: string } {
  if (state.career.level < 5) {
    return { ok: false, state, error: 'Hiring analysts requires Advisory Level 5 (VP) or higher.' };
  }
  return {
    ok: true,
    state: { ...state, team: [...state.team, candidate] },
  };
}

export function fireAnalyst(
  state: AdvisoryDeskState,
  analystId: string
): { ok: boolean; state: AdvisoryDeskState; error?: string } {
  if (state.career.level < 5) {
    return { ok: false, state, error: 'Releasing analysts requires Advisory Level 5 (VP) or higher.' };
  }
  if (!state.team.some((a) => a.analystId === analystId)) {
    return { ok: false, state, error: 'Analyst not found on team.' };
  }
  return {
    ok: true,
    state: { ...state, team: state.team.filter((a) => a.analystId !== analystId) },
  };
}

// ---------------------------------------------------------------------------
// 7. Review-Chain Override Career Consequences
// ---------------------------------------------------------------------------

export interface ReviewChainConsequences {
  overridesInLast4Cycles: number;
  consecutiveAcceptances: number;
  notATeamPlayerFlag: boolean;
  promotionBlocked: boolean;
  sponsorCandidate: boolean;
  reputationDelta: number;
  notes: string[];
}

export function evaluateReviewChainConsequences(
  history: Array<{ cycle: number; outcome: SeniorReviewOutcome }>,
  currentCycle: number,
  options: { challengedOverrideAndWon?: boolean } = {}
): ReviewChainConsequences {
  const recent4 = history.filter((h) => h.cycle >= currentCycle - 3 && h.cycle <= currentCycle);
  const overridesInLast4Cycles = recent4.filter((h) => h.outcome === 'OVERRIDDEN').length;

  let consecutiveAcceptances = 0;
  const sortedDesc = [...history].sort((a, b) => b.cycle - a.cycle);
  for (const h of sortedDesc) {
    if (h.outcome === 'ACCEPTED') consecutiveAcceptances += 1;
    else break;
  }

  const notATeamPlayerFlag = overridesInLast4Cycles >= 3;
  const promotionBlocked = notATeamPlayerFlag;
  const sponsorCandidate = consecutiveAcceptances >= 5;
  let reputationDelta = 0;
  const notes: string[] = [];

  if (notATeamPlayerFlag) {
    notes.push('"Not a team player" flag: 3+ overrides in 4 cycles — promotion blocked.');
  }
  if (sponsorCandidate) {
    notes.push('5+ consecutive accepted deliverables — qualified as sponsorship candidate for L5+.');
  }
  if (options.challengedOverrideAndWon) {
    reputationDelta += 4;
    notes.push('Documented override challenge succeeded — +4 reputation for intellectual honesty.');
  }

  return {
    overridesInLast4Cycles,
    consecutiveAcceptances,
    notATeamPlayerFlag,
    promotionBlocked,
    sponsorCandidate,
    reputationDelta,
    notes,
  };
}

// ---------------------------------------------------------------------------
// Built-in Self-Test (3 Mandates & 4 Analysts)
// ---------------------------------------------------------------------------

export interface TeamDynamicsSelfTestReport {
  passed: boolean;
  mandatesTested: number;
  analystsTested: number;
  failures: string[];
}

export function selfTestTeamDynamics(): TeamDynamicsSelfTestReport {
  const failures: string[] = [];
  const check = (cond: boolean, label: string) => {
    if (!cond) failures.push(label);
  };

  const analysts: TeamAnalyst[] = [
    { analystId: 'A1', name: 'Meera Nair', level: 1, sectorSpecialty: 'FX', skillScore: 82, reliabilityScore: 88, salaryCrPerCycle: 0.08, delegationCostPerTask: 0.02, loyaltyScore: 70, hiredAtCycle: 1, status: 'AVAILABLE' },
    { analystId: 'A2', name: 'Vikram Shah', level: 3, sectorSpecialty: 'Pharma', skillScore: 78, reliabilityScore: 75, salaryCrPerCycle: 0.14, delegationCostPerTask: 0.03, loyaltyScore: 65, hiredAtCycle: 1, status: 'AVAILABLE' },
    { analystId: 'A3', name: 'Ananya Rao', level: 5, sectorSpecialty: 'Infra', skillScore: 85, reliabilityScore: 90, salaryCrPerCycle: 0.28, delegationCostPerTask: 0.05, loyaltyScore: 80, hiredAtCycle: 1, status: 'AVAILABLE' },
    { analystId: 'A4', name: 'Kabir Sen', level: 2, sectorSpecialty: 'Consumer', skillScore: 62, reliabilityScore: 55, salaryCrPerCycle: 0.1, delegationCostPerTask: 0.02, loyaltyScore: 58, hiredAtCycle: 1, status: 'AVAILABLE' },
  ];

  const makeMandate = (id: string, type: Mandate['type'], sector: string): Mandate => ({
    mandateId: id,
    type,
    chapterTag: 10,
    client: {
      clientId: `C-${id}`,
      name: `Client ${id}`,
      clientType: 'LISTED_TREASURY',
      sector,
      size: 'LARGE_1000_TO_5000CR',
      riskProfile: 'BALANCED',
      decisionCycleCycles: 2,
      relationshipAgeCycles: 4,
      previousMandatesCompleted: 1,
      loyaltyScore: 65,
      hedgingPolicy: null,
      isRelatedToFirm: false,
      isAuditClient: false,
    },
    engagementChannel: 'TIER1_RETAINER',
    brief: { briefId: `B-${id}`, mandateId: id, narrativeText: 'Test', statedFacts: [], hiddenFacts: [], availableFollowUpQuestions: [] },
    dataRoom: { financials: {} },
    deadlineCycle: 4,
    dueInCycles: 2,
    availableInstruments: ['FORWARD'],
    requiredDeliverable: 'FOREX_HEDGE_POLICY',
    processQualityScore: 75,
    recommendationQualityScore: 75,
    hiddenCorrectMethod: 'IRP',
    hiddenCorrectRecommendation: 'Forward hedge',
    hiddenMethodRationale: 'Low cost',
    outcomeDistribution: {
      CLOSED_OPTIMAL: 0.25, CLOSED_ACCEPTABLE: 0.25, CLOSED_SUBOPTIMAL: 0.15, CLOSED_LOSS: 0.1,
      FAILED_DD: 0.05, FAILED_APPROVAL: 0.05, FAILED_FINANCING: 0.05, FAILED_VOTE: 0.04,
      FAILED_INTEGRATION: 0.04, FAILED_CLIENT_WALKAWAY: 0.02,
    },
    clientSatisfactionModel: { baselineSatisfaction: 60, factors: [] },
    regulatoryConstraints: { chineseWall: false, insiderTradingWindow: false, conflictOfInterest: false, independenceIssue: false },
    dealFrictionProfile: { ddRisk: 10, approvalRisk: 10, financingRisk: 10, voteRisk: 10, integrationRisk: 10 },
    status: 'INTAKE',
  });

  const mHedge = makeMandate('M1', 'HEDGE_FOREX', 'FX');
  const mVal = makeMandate('M2', 'VALUATION_MANDATE', 'Pharma');
  const mCross = makeMandate('M3', 'INTERNATIONAL_PROJECT', 'Infra');

  const deskState: AdvisoryDeskState = {
    gameId: 'TEST-TD',
    randomSeed: 42,
    currentCycle: 2,
    actionSlotsRemaining: 6,
    career: {
      level: 5,
      title: 'Vice President (VP)',
      firm: 'T3_LARGE_DOMESTIC_IB',
      tenureCycles: 4,
      promotionPoints: 400,
      reputation: 70,
      cleanBookScore: 85,
      warnings: 0,
      sponsorshipPledged: false,
      compensation: {
        baseSalaryCrPerCycle: 0.52, bonusPotentialPct: 70, bonusAwardedCr: 0,
        deferredBonusCr: 0, deferredClawbackCr: 0, carrySharePct: 0,
        coInvestmentCr: 0, signOnBonusCr: 0, signOnForfeitRemainingCycles: 0, nonCompeteRemainingCycles: 0,
      },
    },
    activeMandates: [
      { mandateId: 'M1', status: 'EXECUTING', enteredCycle: 1, clientId: 'C-M1', chapterTag: 10, processQualityScore: 80, recommendationQualityScore: 78, clientSatisfactionDelta: 0, feeEarnedCr: 0, feePendingCr: 0.5, commissionSplitCr: 0, feeWriteOffCr: 0, teamAssigned: ['A1'], seniorReviewOutcome: 'ACCEPTED' },
      { mandateId: 'M2', status: 'EXECUTING', enteredCycle: 1, clientId: 'C-M2', chapterTag: 13, processQualityScore: 72, recommendationQualityScore: 70, clientSatisfactionDelta: 0, feeEarnedCr: 0, feePendingCr: 1.0, commissionSplitCr: 0, feeWriteOffCr: 0, teamAssigned: ['A1', 'A2'], seniorReviewOutcome: 'ACCEPTED' },
    ],
    completedMandates: [],
    mandatePipeline: [mHedge, mVal, mCross],
    clients: [mHedge.client, mVal.client, mCross.client],
    team: analysts,
    firmCultureScore: 62,
    firmEconomicsHistory: [],
    regulatoryLog: [],
    dealFrictionLog: [],
    failureLog: [],
    compensationHistory: [],
    bookOfMandates: [],
    macroRegime: 'SIDEWAYS',
    caInterExtensionHooks: {},
  };

  // Staffing pyramid assignments
  const a1 = assignTeam(mHedge, deskState);
  const a2 = assignTeam(mVal, deskState);
  const a3 = assignTeam(mCross, deskState);
  check(a1.reviewChain.some((s) => s.role === 'PLAYER'), 'Hedge assignment includes player');
  check(a2.team.length >= 1, 'Valuation assigns team');
  check(getRequiredStaffing(mCross).roles.includes('SECTOR_SPECIALIST') && a3.reviewChain.some((s) => s.role === 'MD'), 'Cross-border includes specialist & MD');

  // Delegation reviewed vs unreviewed loyalty
  const dRev = delegateWork(mHedge, analysts[0], 'FX forward spread', true, { seed: 's', cycle: 2, playerLevel: 5, firmCultureScore: 75 });
  const dNoRev = delegateWork(mVal, analysts[3], 'DCF sensitivity', false, { seed: 's', cycle: 2, playerLevel: 5, firmCultureScore: 35 });
  check(dRev.actionSlotsCost === 1 && dRev.updatedAnalyst.loyaltyScore === 72, 'Reviewed delegation boosts loyalty +2 and costs 1 slot');
  check(dNoRev.actionSlotsCost === 0 && dNoRev.updatedAnalyst.loyaltyScore === 55, 'Ignored delegation drops loyalty -3');

  // Senior review chain
  const srOk = seniorReview(mVal, { qualityScore: 84, rubricBreakdown: { calculationAccuracy: 86, methodAppropriateness: 82, clientFit: 80, recommendation: 84, documentation: 85 } }, a3.reviewChain);
  const srBad = seniorReview(mVal, { qualityScore: 32, rubricBreakdown: { calculationAccuracy: 30, methodAppropriateness: 35, clientFit: 40, recommendation: 30, documentation: 30 } }, a3.reviewChain);
  check(srOk.outcome === 'ACCEPTED' && srBad.outcome === 'OVERRIDDEN', 'seniorReview accepts strong & overrides weak');

  // Culture
  const cHigh = updateFirmCulture(65, 'DEFENDED_JUNIOR');
  const cLow = updateFirmCulture(45, 'ABANDONED_JUNIOR');
  check(cHigh.regime === 'HIGH' && cLow.regime === 'LOW', 'Culture regimes transition properly');

  // Team perf & L5+ hire/fire
  const perf = trackTeamPerformance(deskState);
  check(perf.analysts.length === 4, 'Tracks all 4 analysts');

  // Override consequences
  const blocked = evaluateReviewChainConsequences(
    [{ cycle: 1, outcome: 'OVERRIDDEN' }, { cycle: 2, outcome: 'OVERRIDDEN' }, { cycle: 3, outcome: 'OVERRIDDEN' }],
    3
  );
  const sponsored = evaluateReviewChainConsequences(
    [{ cycle: 1, outcome: 'ACCEPTED' }, { cycle: 2, outcome: 'ACCEPTED' }, { cycle: 3, outcome: 'ACCEPTED' }, { cycle: 4, outcome: 'ACCEPTED' }, { cycle: 5, outcome: 'ACCEPTED' }],
    5,
    { challengedOverrideAndWon: true }
  );
  check(blocked.promotionBlocked && blocked.notATeamPlayerFlag, '3+ overrides in 4 cycles blocks promotion');
  check(sponsored.sponsorCandidate && sponsored.reputationDelta === 4, '5 consecutive accepts qualifies sponsor + challenge win rep');

  return { passed: failures.length === 0, mandatesTested: 3, analystsTested: 4, failures };
}
