/**
 * Deterministic Mandate Outcome, Adversarial Challenge, Senior Partner Review
 * & Client Satisfaction Engine for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Completely decoupled from CA Inter FM (`src/components/fm-inter/*`).
 * All deadlines and tenures follow the canonical quarterly cycle model (1 cycle = 1 quarter).
 */

import {
  type AdversarialChallenge,
  type ChallengeCategory,
  type ChallengePlayerResponse,
  type ClientProfile,
  type DealFrictionEvent,
  type DealFrictionProfile,
  type DealFrictionType,
  type MacroRegime,
  type Mandate,
  type MandateOutcomeState,
  type MandateType,
  type RegulatoryConstraints,
  type RegulatoryConstraintEvent,
  type SeniorReviewOutcome,
} from '../../../types/fmFinal/core';

// ---------------------------------------------------------------------------
// 1. Deterministic PRNG (mulberry32 seeded by hashString)
// ---------------------------------------------------------------------------

export function hashString(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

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

export function createMandateRng(
  randomSeed: number | string,
  mandateId: string,
  cycle: number
): () => number {
  return mulberry32(hashString(`${randomSeed}:${mandateId}:${cycle}`));
}

// ---------------------------------------------------------------------------
// Shared Outcome Constants & Macro Mapping
// ---------------------------------------------------------------------------

export type OutcomeMacroBand = 'BULL' | 'BEAR' | 'SIDEWAYS';

export const ALL_MANDATE_OUTCOMES: readonly MandateOutcomeState[] = [
  'CLOSED_OPTIMAL',
  'CLOSED_ACCEPTABLE',
  'CLOSED_SUBOPTIMAL',
  'CLOSED_LOSS',
  'FAILED_DD',
  'FAILED_APPROVAL',
  'FAILED_FINANCING',
  'FAILED_VOTE',
  'FAILED_INTEGRATION',
  'FAILED_CLIENT_WALKAWAY',
];

const WORST_STATE_FLOOR = 0.02;
const MAX_SINGLE_OUTCOME_PROB = 0.96;

export function mapMacroRegimeToBand(regime: MacroRegime | OutcomeMacroBand): OutcomeMacroBand {
  switch (regime) {
    case 'BULL':
    case 'GOLDILOCKS_EXPANSION':
    case 'CREDIT_RECOVERY':
      return 'BULL';
    case 'BEAR':
    case 'RATE_HIKE_TIGHTENING':
    case 'FX_STRESS_VOLATILE':
    case 'LIQUIDITY_CRUNCH':
    case 'STAGFLATION_PRESSURE':
      return 'BEAR';
    case 'SIDEWAYS':
    default:
      return 'SIDEWAYS';
  }
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function worstOutcomeForMandate(mandateType?: MandateType): MandateOutcomeState {
  switch (mandateType) {
    case 'DERIVATIVES_STRATEGY':
    case 'HEDGE_FOREX':
    case 'HEDGE_INTEREST_RATE':
    case 'PORTFOLIO_STRATEGY':
    case 'RISK_REPORT':
    case 'SECURITY_ANALYSIS':
    case 'MUTUAL_FUND_EVAL':
      return 'CLOSED_LOSS';
    default:
      return 'FAILED_CLIENT_WALKAWAY';
  }
}

function normalizeWithFloor(
  raw: Record<MandateOutcomeState, number>,
  worstState: MandateOutcomeState
): Record<MandateOutcomeState, number> {
  const out: Record<MandateOutcomeState, number> = {
    CLOSED_OPTIMAL: Math.max(0.0001, raw.CLOSED_OPTIMAL),
    CLOSED_ACCEPTABLE: Math.max(0.0001, raw.CLOSED_ACCEPTABLE),
    CLOSED_SUBOPTIMAL: Math.max(0.0001, raw.CLOSED_SUBOPTIMAL),
    CLOSED_LOSS: Math.max(0.0001, raw.CLOSED_LOSS),
    FAILED_DD: Math.max(0.0001, raw.FAILED_DD),
    FAILED_APPROVAL: Math.max(0.0001, raw.FAILED_APPROVAL),
    FAILED_FINANCING: Math.max(0.0001, raw.FAILED_FINANCING),
    FAILED_VOTE: Math.max(0.0001, raw.FAILED_VOTE),
    FAILED_INTEGRATION: Math.max(0.0001, raw.FAILED_INTEGRATION),
    FAILED_CLIENT_WALKAWAY: Math.max(0.0001, raw.FAILED_CLIENT_WALKAWAY),
  };

  const sumFirst = ALL_MANDATE_OUTCOMES.reduce((acc, k) => acc + out[k], 0);
  for (const k of ALL_MANDATE_OUTCOMES) out[k] /= sumFirst;

  // Enforce worst-state floor >= 0.02
  if (out[worstState] < WORST_STATE_FLOOR) {
    const deficit = WORST_STATE_FLOOR - out[worstState];
    const otherSum = 1 - out[worstState];
    out[worstState] = WORST_STATE_FLOOR;
    for (const k of ALL_MANDATE_OUTCOMES) {
      if (k !== worstState) {
        out[k] = Math.max(0, out[k] - deficit * (out[k] / otherSum));
      }
    }
  }

  // Cap any single outcome strictly below certainty (<= MAX_SINGLE_OUTCOME_PROB)
  let excess = 0;
  for (const k of ALL_MANDATE_OUTCOMES) {
    if (out[k] > MAX_SINGLE_OUTCOME_PROB) {
      excess += out[k] - MAX_SINGLE_OUTCOME_PROB;
      out[k] = MAX_SINGLE_OUTCOME_PROB;
    }
  }
  if (excess > 0) {
    const receiverWeight = out[worstState] < MAX_SINGLE_OUTCOME_PROB ? 0.6 : 0;
    if (receiverWeight > 0) {
      out[worstState] += excess * receiverWeight;
      const rem = excess * (1 - receiverWeight);
      out.CLOSED_ACCEPTABLE += rem;
    } else {
      out.CLOSED_SUBOPTIMAL += excess;
    }
  }

  // Final exact renormalization
  const finalSum = ALL_MANDATE_OUTCOMES.reduce((acc, k) => acc + out[k], 0);
  for (const k of ALL_MANDATE_OUTCOMES) out[k] /= finalSum;

  // Guard worst state floor post-rounding
  if (out[worstState] < WORST_STATE_FLOOR) {
    const diff = WORST_STATE_FLOOR - out[worstState];
    out[worstState] = WORST_STATE_FLOOR;
    const donor: MandateOutcomeState =
      out.CLOSED_OPTIMAL > diff + 0.02
        ? 'CLOSED_OPTIMAL'
        : out.CLOSED_ACCEPTABLE > diff + 0.02
          ? 'CLOSED_ACCEPTABLE'
          : 'CLOSED_SUBOPTIMAL';
    out[donor] -= diff;
  }

  return out;
}

// ---------------------------------------------------------------------------
// 2. Outcome Distribution Shifting
// ---------------------------------------------------------------------------

export interface RiskFitContext {
  mandateType?: MandateType;
  /** Optional explicit fit score (0–100) comparing recommendation against client risk profile. */
  riskFitScore?: number;
}

export function computeShiftedOutcomeDistribution(
  baseDist: Record<MandateOutcomeState, number>,
  processQualityScore: number,
  recommendationQualityScore: number,
  clientProfile: ClientProfile,
  regulatoryFlags: RegulatoryConstraints,
  dealFrictionProfile: DealFrictionProfile,
  macroRegime: OutcomeMacroBand | MacroRegime,
  riskFitContext?: RiskFitContext
): Record<MandateOutcomeState, number> {
  const proc = clamp(processQualityScore, 0, 100);
  const rec = clamp(recommendationQualityScore, 0, 100);
  const band = mapMacroRegimeToBand(macroRegime);
  const worstState = worstOutcomeForMandate(riskFitContext?.mandateType);

  const dist: Record<MandateOutcomeState, number> = { ...baseDist };

  // Process & recommendation shifts toward CLOSED_OPTIMAL
  const procShift = ((proc - 50) / 50) * 0.22; // -0.22 .. +0.22
  const recShift = ((rec - 50) / 50) * 0.26;   // -0.26 .. +0.26
  const totalSkillShift = procShift + recShift;

  if (totalSkillShift >= 0) {
    dist.CLOSED_OPTIMAL += totalSkillShift * 0.65;
    dist.CLOSED_ACCEPTABLE += totalSkillShift * 0.25;
    dist.CLOSED_SUBOPTIMAL = Math.max(0.01, dist.CLOSED_SUBOPTIMAL - totalSkillShift * 0.45);
    dist.CLOSED_LOSS = Math.max(0.01, dist.CLOSED_LOSS - totalSkillShift * 0.25);
  } else {
    const neg = -totalSkillShift;
    dist.CLOSED_OPTIMAL = Math.max(0.01, dist.CLOSED_OPTIMAL - neg * 0.55);
    dist.CLOSED_SUBOPTIMAL += neg * 0.4;
    dist.CLOSED_LOSS += neg * 0.35;
  }

  // Client risk-profile fit adjustment
  const riskFit =
    riskFitContext?.riskFitScore ??
    (clientProfile.riskProfile === 'RISK_AVERSE' || clientProfile.riskProfile === 'HEDGE_MANDATED'
      ? clamp(proc * 0.5 + rec * 0.5, 0, 100)
      : clientProfile.riskProfile === 'SPECULATIVE'
        ? clamp(rec * 0.7 + 15, 0, 100)
        : clamp(proc * 0.4 + rec * 0.6, 0, 100));

  if (riskFit < 55) {
    const mismatch = ((55 - riskFit) / 55) * 0.2;
    dist.CLOSED_OPTIMAL = Math.max(0.005, dist.CLOSED_OPTIMAL - mismatch);
    dist.CLOSED_SUBOPTIMAL += mismatch * 0.55;
    dist.CLOSED_LOSS += mismatch * 0.45;
  }

  // Regulatory flag penalties
  const flagCount =
    (regulatoryFlags.chineseWall ? 1 : 0) +
    (regulatoryFlags.insiderTradingWindow ? 1 : 0) +
    (regulatoryFlags.conflictOfInterest ? 1 : 0) +
    (regulatoryFlags.independenceIssue ? 1 : 0);

  if (flagCount > 0) {
    const regPenalty = flagCount * 0.06;
    dist.CLOSED_OPTIMAL = Math.max(0.005, dist.CLOSED_OPTIMAL - regPenalty * 0.6);
    dist.CLOSED_LOSS += regPenalty * 0.45;
    dist.FAILED_CLIENT_WALKAWAY += regPenalty * 0.55;
  }

  // Deal friction contributions (risks assumed 0..100 or 0..1)
  const scaleRisk = (v: number) => (v > 1 ? clamp(v / 100, 0, 1) : clamp(v, 0, 1)) * 0.14;
  dist.FAILED_DD += scaleRisk(dealFrictionProfile.ddRisk);
  dist.FAILED_APPROVAL += scaleRisk(dealFrictionProfile.approvalRisk);
  dist.FAILED_FINANCING += scaleRisk(dealFrictionProfile.financingRisk);
  dist.FAILED_VOTE += scaleRisk(dealFrictionProfile.voteRisk);
  dist.FAILED_INTEGRATION += scaleRisk(dealFrictionProfile.integrationRisk);

  // Macro regime shifts
  if (band === 'BULL') {
    dist.CLOSED_OPTIMAL += 0.07;
    dist.CLOSED_ACCEPTABLE += 0.03;
    dist.FAILED_FINANCING = Math.max(0.005, dist.FAILED_FINANCING - 0.03);
    dist.CLOSED_LOSS = Math.max(0.005, dist.CLOSED_LOSS - 0.03);
  } else if (band === 'BEAR') {
    dist.CLOSED_OPTIMAL = Math.max(0.005, dist.CLOSED_OPTIMAL - 0.08);
    dist.CLOSED_SUBOPTIMAL += 0.03;
    dist.CLOSED_LOSS += 0.04;
    dist.FAILED_FINANCING += 0.04;
    dist.FAILED_CLIENT_WALKAWAY += 0.03;
  }

  return normalizeWithFloor(dist, worstState);
}

// ---------------------------------------------------------------------------
// 3. Mandate Outcome Resolution
// ---------------------------------------------------------------------------

export interface MandateFeeSchedule {
  workFeeCr: number;
  successFeeCr: number;
}

export interface MandateResolutionResult {
  outcome: MandateOutcomeState;
  feeEarnedCr: number;
  feePendingCr: number;
  feeWriteOffCr: number;
  clientSatisfactionDelta: number;
  reputationDelta: number;
  processCreditAwarded: boolean;
  dealFrictionTriggered: DealFrictionEvent | null;
  regulatoryEvent: RegulatoryConstraintEvent | null;
  postMortemSignals: string[];
}

function defaultFeeSchedule(mandate: Mandate): MandateFeeSchedule {
  const size = mandate.client.size;
  const base =
    size === 'MEGA_OVER_5000CR'
      ? 3.2
      : size === 'LARGE_1000_TO_5000CR'
        ? 1.8
        : size === 'MID_250_TO_1000CR'
          ? 1.0
          : size === 'SMALL_50_TO_250CR'
            ? 0.5
            : 0.25;
  return {
    workFeeCr: Number((base * 0.45).toFixed(2)),
    successFeeCr: Number((base * 0.55).toFixed(2)),
  };
}

function sampleFromDistribution(
  dist: Record<MandateOutcomeState, number>,
  u: number
): MandateOutcomeState {
  let cumulative = 0;
  for (const state of ALL_MANDATE_OUTCOMES) {
    cumulative += dist[state];
    if (u <= cumulative) return state;
  }
  return 'CLOSED_ACCEPTABLE';
}

export function resolveMandateOutcome(
  seed: number | string,
  mandate: Mandate,
  processQualityScore: number,
  recommendationQualityScore: number,
  regulatoryEvents: RegulatoryConstraintEvent[],
  dealFrictionEvents: DealFrictionEvent[],
  macroRegime: OutcomeMacroBand | MacroRegime,
  cycleOverride?: number,
  feeScheduleOverride?: MandateFeeSchedule
): MandateResolutionResult {
  const cycle = cycleOverride ?? mandate.deadlineCycle;
  const rng = createMandateRng(seed, mandate.mandateId, cycle);
  const fee = feeScheduleOverride ?? defaultFeeSchedule(mandate);
  const totalFee = fee.workFeeCr + fee.successFeeCr;

  const shifted = computeShiftedOutcomeDistribution(
    mandate.outcomeDistribution,
    processQualityScore,
    recommendationQualityScore,
    mandate.client,
    mandate.regulatoryConstraints,
    mandate.dealFrictionProfile,
    macroRegime,
    { mandateType: mandate.type }
  );

  const outcome = sampleFromDistribution(shifted, rng());
  const postMortemSignals: string[] = [];

  let feeEarnedCr = 0;
  let feePendingCr = 0;
  let feeWriteOffCr = 0;
  let clientSatisfactionDelta = 0;
  let reputationDelta = 0;
  let processCreditAwarded = false;

  const documentedProperly = processQualityScore >= 60;

  switch (outcome) {
    case 'CLOSED_OPTIMAL':
      feeEarnedCr = totalFee;
      clientSatisfactionDelta = 12;
      reputationDelta = 6;
      postMortemSignals.push('Optimal execution — full work & success fees collected.');
      break;
    case 'CLOSED_ACCEPTABLE':
      feeEarnedCr = totalFee;
      clientSatisfactionDelta = 0;
      reputationDelta = 2;
      postMortemSignals.push('Acceptable outcome — mandate closed cleanly within client expectations.');
      break;
    case 'CLOSED_SUBOPTIMAL':
      feeEarnedCr = Number((fee.workFeeCr + fee.successFeeCr * 0.4).toFixed(2));
      feeWriteOffCr = Number((totalFee - feeEarnedCr).toFixed(2));
      clientSatisfactionDelta = -8;
      reputationDelta = -2;
      postMortemSignals.push('Suboptimal realization — partial success fee waived.');
      break;
    case 'CLOSED_LOSS':
      feeEarnedCr = fee.workFeeCr;
      feeWriteOffCr = fee.successFeeCr;
      clientSatisfactionDelta = -14;
      reputationDelta = -5;
      if (processQualityScore >= 70) {
        processCreditAwarded = true;
        reputationDelta += 3;
        postMortemSignals.push('Good process / bad outcome — process credit awarded protecting part of reputation.');
      } else {
        postMortemSignals.push('Client incurred loss with weak supporting process.');
      }
      break;
    case 'FAILED_DD':
    case 'FAILED_APPROVAL':
    case 'FAILED_FINANCING':
    case 'FAILED_VOTE':
      feeEarnedCr = fee.workFeeCr;
      feeWriteOffCr = fee.successFeeCr;
      clientSatisfactionDelta = documentedProperly ? 0 : -6;
      reputationDelta = processQualityScore < 40 ? -4 : 0;
      if (documentedProperly) {
        postMortemSignals.push(`${outcome}: Well-documented diligence preserved client goodwill.`);
      } else {
        postMortemSignals.push(`${outcome}: Weak documentation damaged client confidence.`);
      }
      break;
    case 'FAILED_INTEGRATION':
      // Deal closed, success fee earned, but integration failure always hurts reputation
      feeEarnedCr = totalFee;
      clientSatisfactionDelta = -12;
      reputationDelta = -6;
      postMortemSignals.push('Post-deal integration failed — success fee collected, but advisor reputation penalized.');
      break;
    case 'FAILED_CLIENT_WALKAWAY':
      feeEarnedCr = 0;
      feeWriteOffCr = totalFee;
      clientSatisfactionDelta = -18;
      reputationDelta = -7;
      postMortemSignals.push('Client walked away prior to sign-off — entire fee written off.');
      break;
  }

  // Surface matching regulatory or deal-friction events if present or triggered
  const existingReg = regulatoryEvents.find((e) => e.mandateId === mandate.mandateId) ?? null;
  let regulatoryEvent: RegulatoryConstraintEvent | null = existingReg;
  if (!regulatoryEvent) {
    const rc = mandate.regulatoryConstraints;
    if (rc.insiderTradingWindow || rc.chineseWall || rc.conflictOfInterest || rc.independenceIssue) {
      const type = rc.insiderTradingWindow
        ? 'INSIDER_TRADING'
        : rc.chineseWall
          ? 'CHINESE_WALL'
          : rc.conflictOfInterest
            ? 'CONFLICT'
            : 'INDEPENDENCE';
      regulatoryEvent = {
        eventId: `REG-${mandate.mandateId}-${cycle}`,
        cycle,
        mandateId: mandate.mandateId,
        type,
        severity: outcome === 'FAILED_CLIENT_WALKAWAY' || outcome === 'CLOSED_LOSS' ? 'BREACH' : 'WARNING',
        resolution: 'DISCLOSED',
        consequence: {
          reputationDelta: outcome === 'FAILED_CLIENT_WALKAWAY' ? -3 : 0,
          complianceLogDelta: 1,
          feeDelta: 0,
        },
      };
      reputationDelta += regulatoryEvent.consequence.reputationDelta;
      postMortemSignals.push(`Regulatory constraint noted: ${type}.`);
    }
  }

  const existingFriction = dealFrictionEvents.find((e) => e.mandateId === mandate.mandateId) ?? null;
  let dealFrictionTriggered: DealFrictionEvent | null = existingFriction;
  if (!dealFrictionTriggered) {
    const frictionMap: Partial<Record<MandateOutcomeState, DealFrictionType>> = {
      FAILED_DD: 'DD',
      FAILED_APPROVAL: 'APPROVAL',
      FAILED_FINANCING: 'FINANCING',
      FAILED_VOTE: 'VOTE',
      FAILED_INTEGRATION: 'INTEGRATION',
    };
    const frictionType = frictionMap[outcome];
    if (frictionType) {
      dealFrictionTriggered = {
        eventId: `DF-${mandate.mandateId}-${cycle}`,
        cycle,
        mandateId: mandate.mandateId,
        type: frictionType,
        found: `Material ${frictionType.toLowerCase()} friction surfaced during execution.`,
        impactOnDeal: frictionType === 'INTEGRATION' ? 'RENEGOTIATE' : 'KILL',
      };
    }
  }

  return {
    outcome,
    feeEarnedCr: Number(feeEarnedCr.toFixed(2)),
    feePendingCr,
    feeWriteOffCr: Number(feeWriteOffCr.toFixed(2)),
    clientSatisfactionDelta,
    reputationDelta,
    processCreditAwarded,
    dealFrictionTriggered,
    regulatoryEvent,
    postMortemSignals,
  };
}

// ---------------------------------------------------------------------------
// 4. Adversarial Challenge Generation
// ---------------------------------------------------------------------------

const CHALLENGE_TEMPLATES: Record<ChallengeCategory, (mandate: Mandate, rec: string) => string> = {
  NULL_HYPOTHESIS: (m, rec) =>
    `Why shouldn't ${m.client.name} simply do nothing and stay unhedged instead of following "${rec}"? Quantify the downside of inaction.`,
  COMPETITOR: (m) =>
    `A rival advisory desk proposed a simpler lower-cost alternative for ${m.client.name}. Why is your structure superior on a risk-adjusted basis?`,
  DOWNSIDE: (m, rec) =>
    `If key market assumptions move adversely by 2 standard deviations over the next 2 quarters, how does "${rec}" perform?`,
  FEE: (m) =>
    `${m.client.name}'s board is questioning the advisory fee versus expected net value added. Justify your fee in rupee terms.`,
  CFO: (m, rec) =>
    `The CFO challenges whether "${rec}" breaches existing debt covenants, cash-buffer limits, or accounting earnings volatility.`,
  MODEL: (m) =>
    `Which single assumption in your ${m.type.replace(/_/g, ' ').toLowerCase()} model drives the largest valuation/hedge sensitivity, and what is your backup?`,
  IMPATIENCE: (m) =>
    `Promoters of ${m.client.name} want an immediate execution call without waiting for full verification. How do you defend taking extra diligence time?`,
};

function selectChallengeCategory(mandate: Mandate, seedHint: number): ChallengeCategory {
  if (mandate.type === 'HEDGE_FOREX' && mandate.client.clientType === 'PROMOTER_FAMILY') {
    return seedHint % 2 === 0 ? 'NULL_HYPOTHESIS' : 'IMPATIENCE';
  }
  if (mandate.type === 'M_A_STRUCTURE' && mandate.client.clientType === 'LISTED_TREASURY') {
    return seedHint % 2 === 0 ? 'DOWNSIDE' : 'CFO';
  }
  const byType: Partial<Record<MandateType, ChallengeCategory[]>> = {
    VALUATION_MANDATE: ['MODEL', 'COMPETITOR'],
    DERIVATIVES_STRATEGY: ['DOWNSIDE', 'MODEL'],
    HEDGE_INTEREST_RATE: ['NULL_HYPOTHESIS', 'CFO'],
    CAPITAL_BUDGETING_ADV: ['DOWNSIDE', 'FEE'],
    SECURITIZATION_DEAL: ['MODEL', 'CFO'],
    STARTUP_FINANCE: ['COMPETITOR', 'DOWNSIDE'],
    PORTFOLIO_STRATEGY: ['NULL_HYPOTHESIS', 'FEE'],
  };
  const options = byType[mandate.type] ?? ['MODEL', 'DOWNSIDE', 'CFO', 'FEE'];
  return options[Math.abs(seedHint) % options.length];
}

export function generateAdversarialChallenge(
  mandate: Mandate,
  playerRecommendation: string,
  currentCycle?: number
): AdversarialChallenge {
  const effectiveCycle =
    currentCycle ?? Math.max(1, mandate.deadlineCycle - Math.max(0, mandate.dueInCycles));
  const seedHint = hashString(`${mandate.mandateId}:${mandate.client.clientId}:${effectiveCycle}`);
  const category = selectChallengeCategory(mandate, seedHint);
  const template = CHALLENGE_TEMPLATES[category];

  return {
    challengeId: `ADV-${mandate.mandateId}-${effectiveCycle}`,
    mandateId: mandate.mandateId,
    question: template(mandate, playerRecommendation),
    category,
    deadlineCycle: effectiveCycle + 1,
  };
}

// ---------------------------------------------------------------------------
// 5. Adversarial Response Evaluation
// ---------------------------------------------------------------------------

export interface AdversarialEvaluationOptions {
  /** Whether the player's underlying conclusion was actually flawed. */
  recommendationWasFlawed?: boolean;
  /** Whether the player supplied new verified data justifying a revision/concession. */
  hasNewData?: boolean;
  /** Optional keywords from the mandate's dataRoom / brief for grounding check. */
  mandateKeywords?: string[];
}

export function evaluateAdversarialResponse(
  challenge: AdversarialChallenge,
  playerResponse: ChallengePlayerResponse,
  playerReasoning: string,
  options: AdversarialEvaluationOptions = {}
): number {
  const text = (playerReasoning ?? '').trim();
  const lower = text.toLowerCase();
  let score = 40;

  // 1. Concern-specific relevance
  const categoryTerms: Record<ChallengeCategory, string[]> = {
    NULL_HYPOTHESIS: ['unhedged', 'inaction', 'exposure', 'downside', 'var', 'loss'],
    COMPETITOR: ['cost', 'spread', 'basis', 'risk-adjusted', 'fee', 'flexible'],
    DOWNSIDE: ['stress', 'scenario', 'worst', 'tail', 'buffer', 'sigma', 'deviation'],
    FEE: ['value', 'savings', 'bps', 'crore', 'roi', 'payback', 'net'],
    CFO: ['covenant', 'cash', 'ebitda', 'volatility', 'liquidity', 'hedge accounting'],
    MODEL: ['sensitivity', 'wacc', 'growth', 'volatility', 'assumption', 'range'],
    IMPATIENCE: ['risk', 'verify', 'board', 'policy', 'diligence', 'downside'],
  };

  const matchedTerms = categoryTerms[challenge.category].filter((t) => lower.includes(t)).length;
  score += Math.min(25, matchedTerms * 8);

  // 2. Data grounding (numbers, percentages, currency, mandate keywords)
  const numericHits = (text.match(/\d+(\.\d+)?(%|cr|bps|x|m|y)?/gi) ?? []).length;
  score += Math.min(20, numericHits * 5);

  if (options.mandateKeywords && options.mandateKeywords.length > 0) {
    const kwHits = options.mandateKeywords.filter((k) => lower.includes(k.toLowerCase())).length;
    score += Math.min(10, kwHits * 5);
  }

  // Generic/empty penalty
  if (text.length < 30) score -= 20;
  else if (text.length >= 90) score += 5;

  // 3. Action appropriateness
  const flawed = options.recommendationWasFlawed === true;
  const hasNewData = options.hasNewData === true;

  if (playerResponse === 'CONCEDE' && !hasNewData) {
    score -= 22; // conceding without new information
  } else if (playerResponse === 'DEFEND' && flawed) {
    score -= 25; // doubling down on a wrong conclusion
  } else if (playerResponse === 'REVISE' && (flawed || hasNewData)) {
    score += 12;
  } else if (playerResponse === 'DEFEND' && !flawed && numericHits >= 2) {
    score += 10;
  } else if (playerResponse === 'CLARIFY' && matchedTerms >= 1) {
    score += 6;
  }

  return Math.round(clamp(score, 0, 100));
}

// ---------------------------------------------------------------------------
// 6. Senior Partner Review Gate
// ---------------------------------------------------------------------------

export interface SeniorPartnerReviewResult {
  outcome: Exclude<SeniorReviewOutcome, 'PENDING'>;
  reason: string;
  effectiveProcessScore: number;
  effectiveRecommendationScore: number;
  actionSlotPenaltyNextCycle: number;
}

export function seniorPartnerReview(
  mandate: Mandate,
  processQuality: number,
  recommendationQuality: number,
  unresolvedRegulatoryFlag?: boolean
): SeniorPartnerReviewResult {
  const proc = clamp(processQuality, 0, 100);
  const rec = clamp(recommendationQuality, 0, 100);
  const hasRegFlag =
    unresolvedRegulatoryFlag ??
    (mandate.regulatoryConstraints.chineseWall ||
      mandate.regulatoryConstraints.insiderTradingWindow ||
      mandate.regulatoryConstraints.conflictOfInterest ||
      mandate.regulatoryConstraints.independenceIssue);

  if (hasRegFlag) {
    return {
      outcome: 'OVERRIDDEN',
      reason:
        'Unresolved regulatory/independence flag on the mandate. Partner substituted their recommendation; clean-book score records the override.',
      effectiveProcessScore: Math.round(proc),
      effectiveRecommendationScore: Math.min(rec, 35),
      actionSlotPenaltyNextCycle: 1,
    };
  }

  if (rec < 40) {
    return {
      outcome: 'OVERRIDDEN',
      reason:
        'Recommendation quality fell below 40/100. Partner dropped the draft recommendation from the memo and issued an override.',
      effectiveProcessScore: Math.round(proc),
      effectiveRecommendationScore: Math.round(rec),
      actionSlotPenaltyNextCycle: 1,
    };
  }

  if (proc >= 70 && rec >= 70) {
    return {
      outcome: 'ACCEPTED',
      reason: 'Both process and recommendation quality meet the ≥70 partner sign-off bar.',
      effectiveProcessScore: Math.round(proc),
      effectiveRecommendationScore: Math.round(rec),
      actionSlotPenaltyNextCycle: 0,
    };
  }

  // Exactly one (or both >= 40) below 70 → REVISED
  const effProc = proc < 70 ? Math.round((proc + 70) / 2) : Math.round(proc);
  const effRec = rec < 70 ? Math.round((rec + 70) / 2) : Math.round(rec);

  return {
    outcome: 'REVISED',
    reason:
      proc < 70 && rec < 70
        ? 'Both process and recommendation scored below 70; partner requested revisions (costs 1 action slot next cycle).'
        : proc < 70
          ? 'Process rigor scored below 70; partner flagged working notes for revision (costs 1 action slot next cycle).'
          : 'Recommendation scored below 70; partner requested sharper framing (costs 1 action slot next cycle).',
    effectiveProcessScore: effProc,
    effectiveRecommendationScore: effRec,
    actionSlotPenaltyNextCycle: 1,
  };
}

// ---------------------------------------------------------------------------
// 7. Client Satisfaction & Loyalty Tracker
// ---------------------------------------------------------------------------

export function updateClientSatisfaction(
  client: ClientProfile,
  mandateOutcome: MandateOutcomeState,
  mandateProcessQuality: number,
  clientBriefHonesty: number
): ClientProfile {
  const proc = clamp(mandateProcessQuality, 0, 100);
  const honesty = clamp(clientBriefHonesty, 0, 100);

  let delta = 0;
  const goodOutcome =
    mandateOutcome === 'CLOSED_OPTIMAL' || mandateOutcome === 'CLOSED_ACCEPTABLE';
  const badOutcome =
    mandateOutcome === 'CLOSED_LOSS' ||
    mandateOutcome === 'FAILED_CLIENT_WALKAWAY' ||
    mandateOutcome === 'FAILED_INTEGRATION';

  if (goodOutcome && proc >= 70) {
    delta = mandateOutcome === 'CLOSED_OPTIMAL' ? 10 : 5;
  } else if (goodOutcome && proc < 50) {
    // Lucky win with poor process keeps fee but caps satisfaction gain
    delta = 1;
  } else if (badOutcome && proc >= 70) {
    // Good process / bad outcome preserves trust
    delta = mandateOutcome === 'FAILED_CLIENT_WALKAWAY' ? -3 : 0;
  } else if (badOutcome && proc < 70) {
    delta = mandateOutcome === 'FAILED_CLIENT_WALKAWAY' ? -15 : -10;
  } else {
    // Neutral / execution-friction / suboptimal cases
    delta = proc >= 65 ? 0 : -4;
  }

  // Factor in brief honesty (dishonest/withheld facts erode trust slightly on advisor if missed)
  if (honesty < 45 && proc < 65) delta -= 3;
  else if (honesty >= 80 && proc >= 70) delta += 2;

  return {
    ...client,
    previousMandatesCompleted:
      client.previousMandatesCompleted + (mandateOutcome === 'FAILED_CLIENT_WALKAWAY' ? 0 : 1),
    loyaltyScore: Math.round(clamp(client.loyaltyScore + delta, 0, 100)),
  };
}

// ---------------------------------------------------------------------------
// Built-in Self-Test (20 Sample Scenarios)
// ---------------------------------------------------------------------------

export interface MandateOutcomeSelfTestReport {
  passed: boolean;
  scenariosRun: number;
  failures: string[];
}

function makeMockMandate(idx: number): Mandate {
  const types: MandateType[] = [
    'HEDGE_FOREX',
    'M_A_STRUCTURE',
    'VALUATION_MANDATE',
    'DERIVATIVES_STRATEGY',
    'HEDGE_INTEREST_RATE',
    'PORTFOLIO_STRATEGY',
    'SECURITIZATION_DEAL',
    'STARTUP_FINANCE',
    'RISK_REPORT',
    'CAPITAL_BUDGETING_ADV',
  ];
  const mType = types[idx % types.length];
  const riskProfiles = ['RISK_AVERSE', 'BALANCED', 'RISK_TAKING', 'SPECULATIVE', 'HEDGE_MANDATED'] as const;

  return {
    mandateId: `MND-TEST-${idx + 1}`,
    type: mType,
    chapterTag: (((idx % 15) + 1) as Mandate['chapterTag']),
    client: {
      clientId: `CLI-${idx + 1}`,
      name: `Test Client ${idx + 1}`,
      clientType: idx % 2 === 0 ? 'PROMOTER_FAMILY' : 'LISTED_TREASURY',
      sector: 'Manufacturing',
      size: idx % 3 === 0 ? 'LARGE_1000_TO_5000CR' : 'MID_250_TO_1000CR',
      riskProfile: riskProfiles[idx % riskProfiles.length],
      decisionCycleCycles: 2,
      relationshipAgeCycles: 4,
      previousMandatesCompleted: 1,
      loyaltyScore: 60,
      hedgingPolicy: null,
      isRelatedToFirm: false,
      isAuditClient: false,
    },
    engagementChannel: 'TIER1_RETAINER',
    brief: {
      briefId: `BR-${idx + 1}`,
      mandateId: `MND-TEST-${idx + 1}`,
      narrativeText: 'Sample advisory brief.',
      statedFacts: ['Revenue INR 1000 Cr'],
      hiddenFacts: [],
      availableFollowUpQuestions: ['What is the maximum unhedged risk tolerance?'],
    },
    dataRoom: { financials: { revenueCr: 1000 } },
    deadlineCycle: 4 + (idx % 3),
    dueInCycles: 2,
    availableInstruments: ['FORWARD', 'CALL', 'MONEY_MARKET'],
    requiredDeliverable: 'FOREX_HEDGE_POLICY',
    processQualityScore: 70,
    recommendationQualityScore: 70,
    hiddenCorrectMethod: 'IRP + Option Collar',
    hiddenCorrectRecommendation: 'Hedge 75% via collar',
    hiddenMethodRationale: 'Balances cost vs tail protection.',
    outcomeDistribution: {
      CLOSED_OPTIMAL: 0.25,
      CLOSED_ACCEPTABLE: 0.25,
      CLOSED_SUBOPTIMAL: 0.15,
      CLOSED_LOSS: 0.1,
      FAILED_DD: 0.05,
      FAILED_APPROVAL: 0.05,
      FAILED_FINANCING: 0.05,
      FAILED_VOTE: 0.03,
      FAILED_INTEGRATION: 0.04,
      FAILED_CLIENT_WALKAWAY: 0.03,
    },
    clientSatisfactionModel: { baselineSatisfaction: 60, factors: [{ factor: 'clarity', weight: 1 }] },
    regulatoryConstraints: {
      chineseWall: idx === 5,
      insiderTradingWindow: idx === 11,
      conflictOfInterest: idx === 14,
      independenceIssue: false,
    },
    dealFrictionProfile: {
      ddRisk: idx % 4 === 0 ? 40 : 10,
      approvalRisk: idx % 5 === 0 ? 35 : 10,
      financingRisk: idx % 3 === 0 ? 30 : 5,
      voteRisk: 10,
      integrationRisk: 15,
    },
    status: 'CALCULATED',
  };
}

export function selfTestMandateOutcome(): MandateOutcomeSelfTestReport {
  const failures: string[] = [];
  const regimes: OutcomeMacroBand[] = ['BULL', 'SIDEWAYS', 'BEAR'];

  for (let i = 0; i < 20; i++) {
    const mandate = makeMockMandate(i);
    const proc = (i * 5 + 15) % 101;
    const rec = (i * 7 + 10) % 101;
    const regime = regimes[i % 3];

    const dist = computeShiftedOutcomeDistribution(
      mandate.outcomeDistribution,
      proc,
      rec,
      mandate.client,
      mandate.regulatoryConstraints,
      mandate.dealFrictionProfile,
      regime,
      { mandateType: mandate.type }
    );

    const sum = ALL_MANDATE_OUTCOMES.reduce((acc, k) => acc + dist[k], 0);
    if (Math.abs(sum - 1) > 1e-6) {
      failures.push(`Scenario ${i + 1}: distribution sum ${sum} != 1.0`);
    }

    const worst = worstOutcomeForMandate(mandate.type);
    if (dist[worst] < WORST_STATE_FLOOR - 1e-9) {
      failures.push(`Scenario ${i + 1}: worst state ${worst} (${dist[worst]}) < 0.02`);
    }

    if (ALL_MANDATE_OUTCOMES.some((k) => dist[k] >= 1)) {
      failures.push(`Scenario ${i + 1}: reached 100% certainty`);
    }

    // Determinism check
    const r1 = resolveMandateOutcome('seed-test', mandate, proc, rec, [], [], regime);
    const r2 = resolveMandateOutcome('seed-test', mandate, proc, rec, [], [], regime);
    if (r1.outcome !== r2.outcome || r1.feeEarnedCr !== r2.feeEarnedCr) {
      failures.push(`Scenario ${i + 1}: resolveMandateOutcome is not deterministic`);
    }
  }

  // Targeted rule checks
  const m0 = makeMockMandate(0); // HEDGE_FOREX + PROMOTER_FAMILY
  const ch = generateAdversarialChallenge(m0, 'Hedge 75% via collar', 2);
  if (ch.category !== 'NULL_HYPOTHESIS' && ch.category !== 'IMPATIENCE') {
    failures.push(`Expected NULL_HYPOTHESIS or IMPATIENCE for HEDGE_FOREX/PROMOTER_FAMILY, got ${ch.category}`);
  }
  const evGood = evaluateAdversarialResponse(
    ch,
    'DEFEND',
    'Unhedged exposure adds 12% VaR downside (~₹45 Cr loss in 2 quarters).',
    { recommendationWasFlawed: false }
  );
  const evBad = evaluateAdversarialResponse(ch, 'CONCEDE', 'Okay fine.', { hasNewData: false });
  if (!(evGood > evBad)) {
    failures.push(`Expected data-grounded defense (${evGood}) > blind concession (${evBad})`);
  }

  const revAccept = seniorPartnerReview(m0, 80, 82, false);
  const revRevise = seniorPartnerReview(m0, 60, 80, false);
  const revOverride = seniorPartnerReview(m0, 85, 35, false);
  if (revAccept.outcome !== 'ACCEPTED' || revRevise.outcome !== 'REVISED' || revOverride.outcome !== 'OVERRIDDEN') {
    failures.push('seniorPartnerReview threshold logic mismatch');
  }

  const loyalPreserved = updateClientSatisfaction(m0.client, 'CLOSED_LOSS', 85, 70);
  const loyalCapped = updateClientSatisfaction(m0.client, 'CLOSED_OPTIMAL', 30, 70);
  if (loyalPreserved.loyaltyScore < m0.client.loyaltyScore) {
    failures.push('Good process + bad outcome unexpectedly penalized loyalty');
  }
  if (loyalCapped.loyaltyScore - m0.client.loyaltyScore > 3) {
    failures.push('Good outcome + poor process was not capped');
  }

  return {
    passed: failures.length === 0,
    scenariosRun: 20,
    failures,
  };
}
