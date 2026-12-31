/**
 * Engagement Channel Economics, Deal Origination, Beauty-Parade Pitching &
 * Mandate Decline Engine for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Implements the 7 engagement channels with distinct commercial, referral,
 * political, and independence dynamics.
 *
 * Canonical Time Model:
 *   - 1 cycle = 1 quarter (3 calendar months). `decisionCycleDelta` is in cycles.
 *
 * Decoupling Note:
 *   - Zero modifications to or imports from CA Inter FM (`src/types/fmInter/*`
 *     or `src/components/fm-inter/*`).
 */

import type {
  AdvisoryCareerLevel,
  AdvisoryFirmTier,
  ClientSizeBand,
  EngagementChannel,
  Mandate,
} from '../../../types/fmFinal/core';
import { hashString, mulberry32 } from './mandateOutcomeEngine';
import { ADVISORY_FIRM_TIER_CONFIG } from './advisoryCareerStore';

// ---------------------------------------------------------------------------
// 1. Channel Profile Definitions (7 Channels)
// ---------------------------------------------------------------------------

export type ChannelFeeModel = 'retainer' | 'success' | 'statutory';
export type TrustRequirementLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export type ComplianceIntensity = 'STANDARD' | 'HIGH';

export interface NumericRange {
  min: number;
  max: number;
}

export interface EngagementChannelProfile {
  channel: EngagementChannel;
  label: string;
  feeModel: ChannelFeeModel;
  /** Success fee range in percentage of deal/mandate notional (e.g. 1.0 = 1%). */
  successFeeRatePct: NumericRange;
  /** Fixed retainer multiplier applied to the firm tier's base quarterly retainer. */
  retainerMultiplier: number;
  pitchRequired: boolean;
  pitchActionSlots: number;
  pitchFeeCr: number;
  /** Base probability of winning a competitive beauty parade (0–1). */
  winProbability: number;
  competitorCountRange?: NumericRange;
  freeInitialConsultRequired: boolean;
  freeConsultActionSlots: number;
  /** Share of gross success fee paid to referring partner (e.g. 30 = 30%). */
  referralSplitPct: NumericRange;
  loyaltyMultiplier: number;
  trustRequirement: TrustRequirementLevel;
  /** Change to client decision latency in quarterly cycles (-1 = faster). */
  decisionCycleDelta: number;
  premiumPricingAllowed: boolean;
  negotiatedFee: boolean;
  complianceLevel: ComplianceIntensity;
  conflictCheckRequired: boolean;
  conflictFlagged: boolean;
  independenceRequired: boolean;
  mayRequireDecline: boolean;
  description: string;
}

export const ALL_ENGAGEMENT_CHANNELS: readonly EngagementChannel[] = [
  'TIER1_RETAINER',
  'PARTNER_REFERRAL',
  'CLIENT_REFERRAL',
  'COLD_INBOUND',
  'BEAUTY_PARADE',
  'REGULATORY_MANDATED',
  'TIED_RELATED_PARTY',
] as const;

export const CHANNEL_PROFILES: Readonly<Record<EngagementChannel, EngagementChannelProfile>> = {
  TIER1_RETAINER: {
    channel: 'TIER1_RETAINER',
    label: 'Tier-1 Board Retainer',
    feeModel: 'retainer',
    successFeeRatePct: { min: 0.5, max: 1.0 },
    retainerMultiplier: 1.25,
    pitchRequired: false,
    pitchActionSlots: 0,
    pitchFeeCr: 0,
    winProbability: 1.0,
    freeInitialConsultRequired: false,
    freeConsultActionSlots: 0,
    referralSplitPct: { min: 0, max: 0 },
    loyaltyMultiplier: 2.0,
    trustRequirement: 'HIGH',
    decisionCycleDelta: -1,
    premiumPricingAllowed: true,
    negotiatedFee: true,
    complianceLevel: 'STANDARD',
    conflictCheckRequired: false,
    conflictFlagged: false,
    independenceRequired: false,
    mayRequireDecline: false,
    description:
      'Long-term retainer relationship with recurring quarterly billing, modest success kicker, and accelerated board sign-off.',
  },
  PARTNER_REFERRAL: {
    channel: 'PARTNER_REFERRAL',
    label: 'Partner / Network Referral',
    feeModel: 'success',
    successFeeRatePct: { min: 1.0, max: 2.0 },
    retainerMultiplier: 0.35,
    pitchRequired: false,
    pitchActionSlots: 0,
    pitchFeeCr: 0,
    winProbability: 1.0,
    freeInitialConsultRequired: false,
    freeConsultActionSlots: 0,
    referralSplitPct: { min: 25, max: 40 },
    loyaltyMultiplier: 1.5,
    trustRequirement: 'MEDIUM',
    decisionCycleDelta: 0,
    premiumPricingAllowed: false,
    negotiatedFee: true,
    complianceLevel: 'STANDARD',
    conflictCheckRequired: false,
    conflictFlagged: false,
    independenceRequired: false,
    mayRequireDecline: false,
    description:
      'Warm introduction from an audit, tax, or law partner. Fast conversion, but 25–40% of the success fee goes to the referrer.',
  },
  CLIENT_REFERRAL: {
    channel: 'CLIENT_REFERRAL',
    label: 'Existing Client Referral',
    feeModel: 'success',
    successFeeRatePct: { min: 1.0, max: 2.5 },
    retainerMultiplier: 0.5,
    pitchRequired: false,
    pitchActionSlots: 0,
    pitchFeeCr: 0,
    winProbability: 1.0,
    freeInitialConsultRequired: false,
    freeConsultActionSlots: 0,
    referralSplitPct: { min: 0, max: 0 },
    loyaltyMultiplier: 2.5,
    trustRequirement: 'MEDIUM',
    decisionCycleDelta: 0,
    premiumPricingAllowed: true,
    negotiatedFee: true,
    complianceLevel: 'STANDARD',
    conflictCheckRequired: false,
    conflictFlagged: false,
    independenceRequired: false,
    mayRequireDecline: false,
    description:
      'Direct peer recommendation from a satisfied promoter or CFO. Zero fee split, highest loyalty compounding, and premium pricing power.',
  },
  COLD_INBOUND: {
    channel: 'COLD_INBOUND',
    label: 'Cold Inbound Inquiry',
    feeModel: 'success',
    successFeeRatePct: { min: 0.5, max: 1.5 },
    retainerMultiplier: 0.0,
    pitchRequired: false,
    pitchActionSlots: 0,
    pitchFeeCr: 0,
    winProbability: 1.0,
    freeInitialConsultRequired: true,
    freeConsultActionSlots: 1,
    referralSplitPct: { min: 0, max: 0 },
    loyaltyMultiplier: 1.0,
    trustRequirement: 'LOW',
    decisionCycleDelta: 0,
    premiumPricingAllowed: false,
    negotiatedFee: true,
    complianceLevel: 'STANDARD',
    conflictCheckRequired: false,
    conflictFlagged: false,
    independenceRequired: false,
    mayRequireDecline: false,
    description:
      'Unproven inbound prospect requiring an unpaid initial diagnostic consultation before engagement.',
  },
  BEAUTY_PARADE: {
    channel: 'BEAUTY_PARADE',
    label: 'Competitive Beauty Parade (RFP)',
    feeModel: 'success',
    successFeeRatePct: { min: 1.0, max: 2.0 },
    retainerMultiplier: 0.4,
    pitchRequired: true,
    pitchActionSlots: 2,
    pitchFeeCr: 0,
    winProbability: 0.33,
    competitorCountRange: { min: 3, max: 5 },
    freeInitialConsultRequired: false,
    freeConsultActionSlots: 0,
    referralSplitPct: { min: 0, max: 0 },
    loyaltyMultiplier: 1.2,
    trustRequirement: 'MEDIUM',
    decisionCycleDelta: 0,
    premiumPricingAllowed: false,
    negotiatedFee: true,
    complianceLevel: 'STANDARD',
    conflictCheckRequired: false,
    conflictFlagged: false,
    independenceRequired: false,
    mayRequireDecline: false,
    description:
      '3–5 advisory firms compete on a formal RFP pitch. Costs 2 action slots upfront with ~33% baseline win odds.',
  },
  REGULATORY_MANDATED: {
    channel: 'REGULATORY_MANDATED',
    label: 'Statutory / Regulatory Mandated',
    feeModel: 'statutory',
    successFeeRatePct: { min: 0.25, max: 0.45 },
    retainerMultiplier: 0.75,
    pitchRequired: false,
    pitchActionSlots: 0,
    pitchFeeCr: 0,
    winProbability: 1.0,
    freeInitialConsultRequired: false,
    freeConsultActionSlots: 0,
    referralSplitPct: { min: 0, max: 0 },
    loyaltyMultiplier: 1.0,
    trustRequirement: 'HIGH',
    decisionCycleDelta: 0,
    premiumPricingAllowed: false,
    negotiatedFee: false,
    complianceLevel: 'HIGH',
    conflictCheckRequired: true,
    conflictFlagged: false,
    independenceRequired: true,
    mayRequireDecline: false,
    description:
      'Non-negotiable statutory fee fixed under regulatory guidelines (e.g. SEBI/IBC/RBI). Heavy compliance and conflict screening.',
  },
  TIED_RELATED_PARTY: {
    channel: 'TIED_RELATED_PARTY',
    label: 'Tied / Related-Party Referral',
    feeModel: 'success',
    successFeeRatePct: { min: 0.5, max: 1.0 },
    retainerMultiplier: 0.2,
    pitchRequired: false,
    pitchActionSlots: 0,
    pitchFeeCr: 0,
    winProbability: 1.0,
    freeInitialConsultRequired: false,
    freeConsultActionSlots: 0,
    referralSplitPct: { min: 0, max: 0 },
    loyaltyMultiplier: 1.3,
    trustRequirement: 'LOW',
    decisionCycleDelta: 0,
    premiumPricingAllowed: false,
    negotiatedFee: true,
    complianceLevel: 'HIGH',
    conflictCheckRequired: true,
    conflictFlagged: true,
    independenceRequired: true,
    mayRequireDecline: true,
    description:
      'Mandate originating from a related party or group entity. Automatically flags conflict & independence review and may warrant declining.',
  },
};

// ---------------------------------------------------------------------------
// 2. Helpers
// ---------------------------------------------------------------------------

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

const SIZE_BAND_ESTIMATED_NOTIONAL_CR: Readonly<Record<ClientSizeBand, number>> = {
  MICRO_UNDER_50CR: 35,
  SMALL_50_TO_250CR: 120,
  MID_250_TO_1000CR: 450,
  LARGE_1000_TO_5000CR: 1800,
  MEGA_OVER_5000CR: 5500,
};

function inferMandateNotionalCr(mandate: Mandate): number {
  const fin = mandate.dataRoom?.financials ?? {};
  const candidates = [
    fin.notionalCr,
    fin.dealSizeCr,
    fin.mandateSizeCr,
    fin.exposureCr,
    fin.enterpriseValueCr,
  ];
  for (const val of candidates) {
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
      return val;
    }
  }
  const sizeKey = mandate.client.size as ClientSizeBand;
  return SIZE_BAND_ESTIMATED_NOTIONAL_CR[sizeKey] ?? 300;
}

// ---------------------------------------------------------------------------
// 3. Channel Origination (`generateEngagement`)
// ---------------------------------------------------------------------------

export interface GenerateEngagementOptions {
  /** 0–100 market & partner reputation index. Defaults to level-implied baseline. */
  reputation?: number;
  /** Count of active repeat client relationships on the desk. Defaults to level-implied baseline. */
  existingClientRelationships?: number;
  /** True if the target client is related to the firm. */
  clientIsRelated?: boolean;
  /** True if mandate is legally mandated by a regulator. */
  isRegulatoryMandate?: boolean;
}

export interface GeneratedEngagement {
  channel: EngagementChannel;
  profile: EngagementChannelProfile;
  seedUsed: number;
  weights: Record<EngagementChannel, number>;
  requiresActionBeforeAccept: boolean;
  notes: string;
}

const TIER_BASE_CHANNEL_WEIGHTS: Readonly<Record<AdvisoryFirmTier, Record<EngagementChannel, number>>> = {
  T1_BOUTIQUE_ADVISORY: {
    TIER1_RETAINER: 6,
    PARTNER_REFERRAL: 20,
    CLIENT_REFERRAL: 18,
    COLD_INBOUND: 38,
    BEAUTY_PARADE: 7,
    REGULATORY_MANDATED: 3,
    TIED_RELATED_PARTY: 8,
  },
  T2_MID_DOMESTIC_IB: {
    TIER1_RETAINER: 12,
    PARTNER_REFERRAL: 22,
    CLIENT_REFERRAL: 18,
    COLD_INBOUND: 22,
    BEAUTY_PARADE: 16,
    REGULATORY_MANDATED: 5,
    TIED_RELATED_PARTY: 5,
  },
  T3_LARGE_DOMESTIC_IB: {
    TIER1_RETAINER: 20,
    PARTNER_REFERRAL: 16,
    CLIENT_REFERRAL: 16,
    COLD_INBOUND: 8,
    BEAUTY_PARADE: 28,
    REGULATORY_MANDATED: 8,
    TIED_RELATED_PARTY: 4,
  },
  T4_GLOBAL_BIG4_CORP_FIN: {
    TIER1_RETAINER: 24,
    PARTNER_REFERRAL: 12,
    CLIENT_REFERRAL: 12,
    COLD_INBOUND: 4,
    BEAUTY_PARADE: 34,
    REGULATORY_MANDATED: 12,
    TIED_RELATED_PARTY: 2,
  },
  T5_RISK_CONSULTING: {
    TIER1_RETAINER: 28,
    PARTNER_REFERRAL: 16,
    CLIENT_REFERRAL: 14,
    COLD_INBOUND: 12,
    BEAUTY_PARADE: 15,
    REGULATORY_MANDATED: 12,
    TIED_RELATED_PARTY: 3,
  },
  T6_CFO_ADVISORY: {
    TIER1_RETAINER: 26,
    PARTNER_REFERRAL: 20,
    CLIENT_REFERRAL: 26,
    COLD_INBOUND: 12,
    BEAUTY_PARADE: 8,
    REGULATORY_MANDATED: 3,
    TIED_RELATED_PARTY: 5,
  },
};

export function generateEngagement(
  mandateSeed: number | string,
  firmTier: AdvisoryFirmTier,
  playerLevel: AdvisoryCareerLevel,
  options: GenerateEngagementOptions = {}
): GeneratedEngagement {
  const seedUsed = hashString(`eng:${mandateSeed}:${firmTier}:${playerLevel}`);
  const rng = mulberry32(seedUsed);

  const reputation = clamp(options.reputation ?? 35 + playerLevel * 7, 0, 100);
  const relationships = Math.max(0, options.existingClientRelationships ?? Math.max(0, playerLevel - 2));

  // Hard override for strictly regulatory mandates
  if (options.isRegulatoryMandate) {
    const profile = CHANNEL_PROFILES.REGULATORY_MANDATED;
    return {
      channel: 'REGULATORY_MANDATED',
      profile,
      seedUsed,
      weights: {
        TIER1_RETAINER: 0,
        PARTNER_REFERRAL: 0,
        CLIENT_REFERRAL: 0,
        COLD_INBOUND: 0,
        BEAUTY_PARADE: 0,
        REGULATORY_MANDATED: 1,
        TIED_RELATED_PARTY: 0,
      },
      requiresActionBeforeAccept: true,
      notes: 'Mandated directly under statutory/regulatory framework; conflict check required before intake.',
    };
  }

  const base = TIER_BASE_CHANNEL_WEIGHTS[firmTier];
  const rawWeights: Record<EngagementChannel, number> = { ...base };

  // Level effect: senior players attract retainers, client referrals, and RFPs; juniors see more cold inbound
  const seniorityFactor = (playerLevel - 1) / 7; // 0..1
  rawWeights.TIER1_RETAINER *= 0.65 + seniorityFactor * 0.9;
  rawWeights.CLIENT_REFERRAL *= 0.6 + seniorityFactor * 0.85;
  rawWeights.BEAUTY_PARADE *= 0.8 + seniorityFactor * 0.5;
  rawWeights.COLD_INBOUND *= 1.35 - seniorityFactor * 0.7;

  // Reputation effect (0–100 centered at 50)
  const repDelta = (reputation - 50) / 50; // -1..+1
  rawWeights.TIER1_RETAINER *= clamp(1 + repDelta * 0.4, 0.35, 1.6);
  rawWeights.CLIENT_REFERRAL *= clamp(1 + repDelta * 0.45, 0.3, 1.7);
  rawWeights.BEAUTY_PARADE *= clamp(1 + repDelta * 0.25, 0.5, 1.4);
  rawWeights.COLD_INBOUND *= clamp(1 - repDelta * 0.25, 0.4, 1.5);

  // Existing relationship stock boosts direct referrals & retainers
  const relBoost = Math.min(relationships, 10) * 0.08; // up to +80%
  rawWeights.CLIENT_REFERRAL *= 1 + relBoost;
  rawWeights.TIER1_RETAINER *= 1 + relBoost * 0.6;

  // Related-party flag elevates TIED_RELATED_PARTY probability
  if (options.clientIsRelated) {
    rawWeights.TIED_RELATED_PARTY *= 4.0;
  }

  const total = ALL_ENGAGEMENT_CHANNELS.reduce((acc, ch) => acc + Math.max(0, rawWeights[ch]), 0);
  const weights: Record<EngagementChannel, number> = {
    TIER1_RETAINER: 0,
    PARTNER_REFERRAL: 0,
    CLIENT_REFERRAL: 0,
    COLD_INBOUND: 0,
    BEAUTY_PARADE: 0,
    REGULATORY_MANDATED: 0,
    TIED_RELATED_PARTY: 0,
  };
  for (const ch of ALL_ENGAGEMENT_CHANNELS) {
    weights[ch] = round2((Math.max(0, rawWeights[ch]) / total) * 100) / 100;
  }

  let cursor = rng() * total;
  let chosen: EngagementChannel = 'COLD_INBOUND';
  for (const ch of ALL_ENGAGEMENT_CHANNELS) {
    cursor -= Math.max(0, rawWeights[ch]);
    if (cursor <= 0) {
      chosen = ch;
      break;
    }
  }

  const profile = CHANNEL_PROFILES[chosen];
  const requiresActionBeforeAccept =
    profile.pitchRequired || profile.conflictCheckRequired || profile.freeInitialConsultRequired;

  let notes = profile.description;
  if (chosen === 'BEAUTY_PARADE') {
    notes = 'Competitive RFP: spend 2 action slots to pitch before mandate unlocks.';
  } else if (chosen === 'TIED_RELATED_PARTY') {
    notes = 'Related-party conflict flagged: run independence screening before proceeding.';
  } else if (chosen === 'COLD_INBOUND') {
    notes = 'Unproven inbound lead: complete 1 unpaid diagnostic consult slot.';
  }

  return {
    channel: chosen,
    profile,
    seedUsed,
    weights,
    requiresActionBeforeAccept,
    notes,
  };
}

// ---------------------------------------------------------------------------
// 4. Channel Economics Evaluation (`evaluateChannelEconomics`)
// ---------------------------------------------------------------------------

export interface ChannelEconomicsOptions {
  firmTier?: AdvisoryFirmTier;
  /** Optional explicit mandate notional override in ₹ Cr. */
  notionalCr?: number;
  /** Seed for deterministic sampling inside min/max rate bands. */
  seed?: number | string;
}

export interface ChannelEconomicsResult {
  channel: EngagementChannel;
  feeModel: ChannelFeeModel;
  estimatedNotionalCr: number;
  appliedSuccessFeeRatePct: number;
  appliedReferralSplitPct: number;
  grossRetainerCr: number;
  grossSuccessFeeCr: number;
  statutoryFeeCr: number;
  referralSplitCr: number;
  effectiveGrossFeeCr: number;
  effectiveNetFeeCr: number;
  effectiveFeePctOfNotional: number;
  pitchActionSlotsCost: number;
  freeConsultActionSlotsCost: number;
  directUpfrontFeeCostCr: number;
  expectedWinProbability: number;
  riskAdjustedExpectedFeeCr: number;
  loyaltyMultiplier: number;
  decisionCycleDelta: number;
  referralRelationshipGrowth: number;
  premiumPricingUnlocked: boolean;
  conflictPenaltyRisk: boolean;
  strategicValueScore: number;
  recommendedAction: 'ACCEPT' | 'PITCH' | 'ESCALATE_CONFLICT' | 'CONSIDER_DECLINE';
  summary: string;
}

export function evaluateChannelEconomics(
  mandate: Mandate,
  channel: EngagementChannel,
  options: ChannelEconomicsOptions = {}
): ChannelEconomicsResult {
  const profile = CHANNEL_PROFILES[channel];
  const firmTier = options.firmTier ?? 'T2_MID_DOMESTIC_IB';
  const tierConfig = ADVISORY_FIRM_TIER_CONFIG[firmTier];
  const notionalCr = options.notionalCr ?? inferMandateNotionalCr(mandate);

  const rng = mulberry32(hashString(`econ:${options.seed ?? mandate.mandateId}:${channel}`));
  const rateMid =
    profile.successFeeRatePct.min +
    (profile.successFeeRatePct.max - profile.successFeeRatePct.min) * (0.35 + rng() * 0.3);
  const appliedSuccessFeeRatePct = round2(rateMid);

  const splitMid =
    profile.referralSplitPct.min +
    (profile.referralSplitPct.max - profile.referralSplitPct.min) * rng();
  const appliedReferralSplitPct = round2(splitMid);

  const grossRetainerCr = round2(tierConfig.retainerBaseCrPerCycle * profile.retainerMultiplier);
  const grossSuccessFeeCr = round2((notionalCr * appliedSuccessFeeRatePct) / 100);
  const statutoryFeeCr =
    profile.feeModel === 'statutory' ? round2(grossRetainerCr + grossSuccessFeeCr * 0.5) : 0;

  let effectiveGrossFeeCr = 0;
  let referralSplitCr = 0;

  if (profile.feeModel === 'statutory') {
    effectiveGrossFeeCr = statutoryFeeCr;
    referralSplitCr = 0;
  } else if (profile.feeModel === 'retainer') {
    effectiveGrossFeeCr = round2(grossRetainerCr * 2 + grossSuccessFeeCr); // 2 cycles typical retainer + kicker
    referralSplitCr = 0;
  } else {
    effectiveGrossFeeCr = round2(grossRetainerCr + grossSuccessFeeCr);
    referralSplitCr = round2((grossSuccessFeeCr * appliedReferralSplitPct) / 100);
  }

  const effectiveNetFeeCr = round2(Math.max(0, effectiveGrossFeeCr - referralSplitCr));
  const effectiveFeePctOfNotional = round2(
    notionalCr > 0 ? (effectiveNetFeeCr / notionalCr) * 100 : 0
  );
  const expectedWinProbability = profile.winProbability;
  const riskAdjustedExpectedFeeCr = round2(effectiveNetFeeCr * expectedWinProbability);

  // Strategic value calculation (0–100)
  let strategicValueScore = 45;
  strategicValueScore += (profile.loyaltyMultiplier - 1.0) * 18;
  if (profile.premiumPricingAllowed) strategicValueScore += 14;
  if (profile.decisionCycleDelta < 0) strategicValueScore += 8;
  if (profile.feeModel === 'retainer') strategicValueScore += 10;
  if (channel === 'PARTNER_REFERRAL') strategicValueScore += 6;
  if (channel === 'REGULATORY_MANDATED') strategicValueScore += 8; // clean regulatory pedigree
  if (profile.pitchRequired) strategicValueScore -= 6;
  if (profile.conflictFlagged) strategicValueScore -= 22;
  if (mandate.regulatoryConstraints.conflictOfInterest || mandate.regulatoryConstraints.independenceIssue) {
    strategicValueScore -= 18;
  }
  strategicValueScore = Math.round(clamp(strategicValueScore, 0, 100));

  const referralRelationshipGrowth =
    channel === 'CLIENT_REFERRAL'
      ? 12
      : channel === 'TIER1_RETAINER'
      ? 10
      : channel === 'PARTNER_REFERRAL'
      ? 8
      : channel === 'BEAUTY_PARADE'
      ? 5
      : channel === 'REGULATORY_MANDATED'
      ? 4
      : 2;

  const conflictPenaltyRisk =
    profile.conflictFlagged ||
    mandate.regulatoryConstraints.conflictOfInterest ||
    mandate.regulatoryConstraints.independenceIssue;

  let recommendedAction: ChannelEconomicsResult['recommendedAction'] = 'ACCEPT';
  if (conflictPenaltyRisk && profile.mayRequireDecline) {
    recommendedAction = 'ESCALATE_CONFLICT';
  } else if (profile.pitchRequired) {
    recommendedAction = 'PITCH';
  } else if (strategicValueScore < 35 && effectiveNetFeeCr < 1.0) {
    recommendedAction = 'CONSIDER_DECLINE';
  }

  const summary =
    `${profile.label}: Net ₹${effectiveNetFeeCr.toFixed(2)} Cr ` +
    `(gross ₹${effectiveGrossFeeCr.toFixed(2)} Cr, split ₹${referralSplitCr.toFixed(2)} Cr, ` +
    `win odds ${(expectedWinProbability * 100).toFixed(0)}%, strategic score ${strategicValueScore}/100).`;

  return {
    channel,
    feeModel: profile.feeModel,
    estimatedNotionalCr: round2(notionalCr),
    appliedSuccessFeeRatePct,
    appliedReferralSplitPct,
    grossRetainerCr,
    grossSuccessFeeCr,
    statutoryFeeCr,
    referralSplitCr,
    effectiveGrossFeeCr,
    effectiveNetFeeCr,
    effectiveFeePctOfNotional,
    pitchActionSlotsCost: profile.pitchActionSlots,
    freeConsultActionSlotsCost: profile.freeConsultActionSlots,
    directUpfrontFeeCostCr: profile.pitchFeeCr,
    expectedWinProbability,
    riskAdjustedExpectedFeeCr,
    loyaltyMultiplier: profile.loyaltyMultiplier,
    decisionCycleDelta: profile.decisionCycleDelta,
    referralRelationshipGrowth,
    premiumPricingUnlocked: profile.premiumPricingAllowed,
    conflictPenaltyRisk,
    strategicValueScore,
    recommendedAction,
    summary,
  };
}

// ---------------------------------------------------------------------------
// 5. Beauty-Parade Pitch Execution (`pitchForBeautyParade`)
// ---------------------------------------------------------------------------

export interface BeautyParadePitchOptions {
  seed?: number | string;
}

export interface BeautyParadePitchResult {
  mandateId: string;
  won: boolean;
  mandateUnlocked: boolean;
  actionSlotsSpent: number;
  feeSpentCr: number;
  reputationDelta: number;
  competitorCount: number;
  playerPitchQualityScore: number;
  winProbabilityUsed: number;
  roll: number;
  narrative: string;
}

export function pitchForBeautyParade(
  mandate: Mandate,
  playerPitchQualityScore: number,
  options: BeautyParadePitchOptions = {}
): BeautyParadePitchResult {
  const profile = CHANNEL_PROFILES.BEAUTY_PARADE;
  const clampedScore = clamp(playerPitchQualityScore, 0, 100);
  const rng = mulberry32(hashString(`pitch:${options.seed ?? mandate.mandateId}:${Math.round(clampedScore)}`));

  const minComp = profile.competitorCountRange?.min ?? 3;
  const maxComp = profile.competitorCountRange?.max ?? 5;
  const competitorCount = minComp + Math.floor(rng() * (maxComp - minComp + 1));

  // Baseline 0.33 centered around pitch quality 50; stronger decks raise win odds realistically.
  const scoreAdjustment = ((clampedScore - 50) / 50) * 0.38;
  const fieldPenalty = (competitorCount - 3) * 0.04;
  const winProbabilityUsed = round2(clamp(profile.winProbability + scoreAdjustment - fieldPenalty, 0.05, 0.85));

  const roll = rng();
  const won = roll < winProbabilityUsed;

  const narrative = won
    ? `Won competitive beauty parade against ${competitorCount} rival firms (pitch score ${clampedScore.toFixed(0)}/100). Mandate unlocked after spending ${profile.pitchActionSlots} action slots.`
    : `Lost competitive beauty parade against ${competitorCount} rival firms (pitch score ${clampedScore.toFixed(0)}/100). Spent ${profile.pitchActionSlots} action slots with zero reputation penalty.`;

  return {
    mandateId: mandate.mandateId,
    won,
    mandateUnlocked: won,
    actionSlotsSpent: profile.pitchActionSlots,
    feeSpentCr: profile.pitchFeeCr,
    reputationDelta: 0, // Specification: loss wastes 2 slots and has no reputation impact
    competitorCount,
    playerPitchQualityScore: clampedScore,
    winProbabilityUsed,
    roll: round2(roll),
    narrative,
  };
}

// ---------------------------------------------------------------------------
// 6. Mandate Decline Governance (`declineMandate`)
// ---------------------------------------------------------------------------

export type DeclineQuality = 'PRUDENT' | 'NEUTRAL' | 'ARBITRARY';

export interface DeclineMandateResult {
  mandateId: string;
  reason: string;
  qualityOfDecline: DeclineQuality;
  reputationDelta: number;
  cleanBookDelta: number;
  clientLoyaltyDelta: number;
  economicsChecked: ChannelEconomicsResult;
  rationale: string;
}

const VALID_PRUDENT_KEYWORDS = [
  'conflict',
  'independence',
  'chinese wall',
  'insider',
  'ethics',
  'related party',
  'fee',
  'unprofitable',
  'low fee',
  'margin',
  'strategic',
  'risk',
  'capacity',
  'scope',
  'regulatory',
  'sebi',
  'audit',
];

const ARBITRARY_KEYWORDS = [
  'bored',
  'lazy',
  'no reason',
  'random',
  'arbitrary',
  'skip',
  'dont feel like',
  "don't feel like",
  'pass',
];

export function declineMandate(
  mandate: Mandate,
  reason: string
): DeclineMandateResult {
  const normalizedReason = reason.trim().toLowerCase();
  const econ = evaluateChannelEconomics(mandate, mandate.engagementChannel);

  const hasConflictOrIndependence =
    mandate.regulatoryConstraints.conflictOfInterest ||
    mandate.regulatoryConstraints.independenceIssue ||
    mandate.regulatoryConstraints.chineseWall ||
    mandate.regulatoryConstraints.insiderTradingWindow ||
    CHANNEL_PROFILES[mandate.engagementChannel].conflictFlagged;

  const isEconomicallyPoor =
    econ.effectiveNetFeeCr < 1.2 ||
    econ.effectiveFeePctOfNotional < 0.45 ||
    econ.strategicValueScore < 42;

  const citesPrudentReason = VALID_PRUDENT_KEYWORDS.some((kw) => normalizedReason.includes(kw));
  const citesArbitraryReason =
    normalizedReason.length < 6 ||
    ARBITRARY_KEYWORDS.some((kw) => normalizedReason.includes(kw));

  // Case 1: High conflict/independence mandate declined with valid governance rationale
  if (hasConflictOrIndependence && !citesArbitraryReason) {
    return {
      mandateId: mandate.mandateId,
      reason,
      qualityOfDecline: 'PRUDENT',
      reputationDelta: 4,
      cleanBookDelta: 5,
      clientLoyaltyDelta: -2,
      economicsChecked: econ,
      rationale:
        'Prudent governance decline: stepping back from a conflicted or independence-sensitive mandate strengthens firm reputation and clean-book hygiene.',
    };
  }

  // Case 2: Economically weak / low-strategic-value mandate declined appropriately
  if (isEconomicallyPoor && !citesArbitraryReason) {
    return {
      mandateId: mandate.mandateId,
      reason,
      qualityOfDecline: 'PRUDENT',
      reputationDelta: 2,
      cleanBookDelta: 1,
      clientLoyaltyDelta: -3,
      economicsChecked: econ,
      rationale:
        'Disciplined commercial decline: avoiding low-margin or low-strategic-value work preserves senior bandwidth and pricing credibility.',
    };
  }

  // Case 3: Borderline—valid stated rationale on a healthy mandate
  if (citesPrudentReason && !citesArbitraryReason && econ.strategicValueScore < 68) {
    return {
      mandateId: mandate.mandateId,
      reason,
      qualityOfDecline: 'NEUTRAL',
      reputationDelta: 0,
      cleanBookDelta: 0,
      clientLoyaltyDelta: -4,
      economicsChecked: econ,
      rationale:
        'Measured decline with documented rationale. Minor relationship cooling, no broader market reputation penalty.',
    };
  }

  // Case 4: Arbitrary / improper decline of a healthy mandate
  return {
    mandateId: mandate.mandateId,
    reason,
    qualityOfDecline: 'ARBITRARY',
    reputationDelta: -4,
    cleanBookDelta: -1,
    clientLoyaltyDelta: -10,
    economicsChecked: econ,
    rationale:
      'Improper decline: turning away a clean, economically attractive mandate without defensible commercial or regulatory cause damages desk reputation.',
  };
}

// ---------------------------------------------------------------------------
// 7. Self-Test Harness
// ---------------------------------------------------------------------------

export interface EngagementChannelSelfTestResult {
  passed: boolean;
  mandatesPerTier: number;
  distributionByTier: Record<AdvisoryFirmTier, Record<EngagementChannel, number>>;
  failures: string[];
}

export function selfTestEngagementChannels(): EngagementChannelSelfTestResult {
  const failures: string[] = [];
  const tiers: AdvisoryFirmTier[] = [
    'T1_BOUTIQUE_ADVISORY',
    'T2_MID_DOMESTIC_IB',
    'T3_LARGE_DOMESTIC_IB',
    'T4_GLOBAL_BIG4_CORP_FIN',
    'T5_RISK_CONSULTING',
    'T6_CFO_ADVISORY',
  ];

  const mandatesPerTier = 100;
  const distributionByTier = {} as Record<AdvisoryFirmTier, Record<EngagementChannel, number>>;

  for (const tier of tiers) {
    const counts: Record<EngagementChannel, number> = {
      TIER1_RETAINER: 0,
      PARTNER_REFERRAL: 0,
      CLIENT_REFERRAL: 0,
      COLD_INBOUND: 0,
      BEAUTY_PARADE: 0,
      REGULATORY_MANDATED: 0,
      TIED_RELATED_PARTY: 0,
    };
    const level: AdvisoryCareerLevel =
      tier === 'T1_BOUTIQUE_ADVISORY'
        ? 2
        : tier === 'T4_GLOBAL_BIG4_CORP_FIN'
        ? 6
        : 4;
    for (let i = 0; i < mandatesPerTier; i++) {
      const res = generateEngagement(`TEST-${tier}-${i}`, tier, level);
      counts[res.channel] += 1;
    }
    distributionByTier[tier] = counts;
  }

  // Verify T1 boutique sees strictly more COLD_INBOUND than T4 Big-4
  if (
    distributionByTier.T1_BOUTIQUE_ADVISORY.COLD_INBOUND <=
    distributionByTier.T4_GLOBAL_BIG4_CORP_FIN.COLD_INBOUND
  ) {
    failures.push('Expected T1_BOUTIQUE_ADVISORY to receive more COLD_INBOUND mandates than T4_GLOBAL_BIG4_CORP_FIN');
  }

  // Verify T4 Big-4 sees strictly more BEAUTY_PARADE than T1 boutique
  if (
    distributionByTier.T4_GLOBAL_BIG4_CORP_FIN.BEAUTY_PARADE <=
    distributionByTier.T1_BOUTIQUE_ADVISORY.BEAUTY_PARADE
  ) {
    failures.push('Expected T4_GLOBAL_BIG4_CORP_FIN to receive more BEAUTY_PARADE mandates than T1_BOUTIQUE_ADVISORY');
  }

  // Verify all 7 channel profiles exist and key properties match spec
  if (CHANNEL_PROFILES.TIER1_RETAINER.decisionCycleDelta !== -1) {
    failures.push('TIER1_RETAINER decisionCycleDelta should be -1');
  }
  if (CHANNEL_PROFILES.BEAUTY_PARADE.pitchActionSlots !== 2 || CHANNEL_PROFILES.BEAUTY_PARADE.pitchFeeCr !== 0) {
    failures.push('BEAUTY_PARADE pitch cost should be 2 action slots and 0 fee');
  }
  if (!CHANNEL_PROFILES.TIED_RELATED_PARTY.conflictFlagged || !CHANNEL_PROFILES.TIED_RELATED_PARTY.independenceRequired) {
    failures.push('TIED_RELATED_PARTY must flag conflict and require independence');
  }
  if (CHANNEL_PROFILES.REGULATORY_MANDATED.negotiatedFee !== false) {
    failures.push('REGULATORY_MANDATED must be non-negotiable statutory fee');
  }

  // Verify mock mandate economics, beauty parade, and decline logic
  const baseMandate: Mandate = {
    mandateId: 'M-ENG-TEST-1',
    type: 'VALUATION_MANDATE',
    chapterTag: 13,
    client: {
      clientId: 'CLI-1',
      name: 'Test Corp Ltd',
      clientType: 'LISTED_TREASURY',
      sector: 'IT Services',
      size: 'LARGE_1000_TO_5000CR',
      riskProfile: 'BALANCED',
      decisionCycleCycles: 2,
      relationshipAgeCycles: 4,
      previousMandatesCompleted: 1,
      loyaltyScore: 70,
      hedgingPolicy: null,
      isRelatedToFirm: false,
      isAuditClient: false,
    },
    engagementChannel: 'CLIENT_REFERRAL',
    brief: {
      briefId: 'B-1',
      mandateId: 'M-ENG-TEST-1',
      narrativeText: 'Test brief',
      statedFacts: [],
      hiddenFacts: [],
      availableFollowUpQuestions: [],
    },
    dataRoom: { financials: { notionalCr: 500 } },
    deadlineCycle: 4,
    dueInCycles: 2,
    availableInstruments: [],
    requiredDeliverable: 'VALUATION_REPORT',
    processQualityScore: 80,
    recommendationQualityScore: 80,
    hiddenCorrectMethod: 'DCF',
    hiddenCorrectRecommendation: 'Fair value ₹500 Cr',
    hiddenMethodRationale: 'Standard cash-flow basis',
    outcomeDistribution: {
      CLOSED_OPTIMAL: 0.4,
      CLOSED_ACCEPTABLE: 0.35,
      CLOSED_SUBOPTIMAL: 0.12,
      CLOSED_LOSS: 0.05,
      FAILED_DD: 0.02,
      FAILED_APPROVAL: 0.02,
      FAILED_FINANCING: 0.01,
      FAILED_VOTE: 0.01,
      FAILED_INTEGRATION: 0.01,
      FAILED_CLIENT_WALKAWAY: 0.01,
    },
    clientSatisfactionModel: { baselineSatisfaction: 60, factors: [] },
    regulatoryConstraints: {
      chineseWall: false,
      insiderTradingWindow: false,
      conflictOfInterest: false,
      independenceIssue: false,
    },
    dealFrictionProfile: {
      ddRisk: 0.1,
      approvalRisk: 0.1,
      financingRisk: 0.05,
      voteRisk: 0.05,
      integrationRisk: 0.05,
    },
    status: 'INTAKE',
  };

  const partnerEcon = evaluateChannelEconomics(baseMandate, 'PARTNER_REFERRAL', { seed: 7 });
  if (partnerEcon.referralSplitCr <= 0) {
    failures.push('PARTNER_REFERRAL should deduct referralSplitCr');
  }
  const clientRefEcon = evaluateChannelEconomics(baseMandate, 'CLIENT_REFERRAL', { seed: 7 });
  if (!clientRefEcon.premiumPricingUnlocked || clientRefEcon.referralSplitCr !== 0) {
    failures.push('CLIENT_REFERRAL should unlock premium pricing with 0 referral split');
  }

  const pitchRes = pitchForBeautyParade(baseMandate, 75, { seed: 9 });
  if (pitchRes.actionSlotsSpent !== 2 || pitchRes.reputationDelta !== 0) {
    failures.push('pitchForBeautyParade must spend 2 action slots and have 0 reputation delta');
  }

  // Conflicted decline earns positive reputation
  const conflictedMandate: Mandate = {
    ...baseMandate,
    engagementChannel: 'TIED_RELATED_PARTY',
    regulatoryConstraints: { ...baseMandate.regulatoryConstraints, conflictOfInterest: true },
  };
  const prudentDecline = declineMandate(conflictedMandate, 'High conflict of interest and independence issue');
  if (prudentDecline.reputationDelta <= 0 || prudentDecline.qualityOfDecline !== 'PRUDENT') {
    failures.push('Proper decline of conflicted mandate should earn +reputation');
  }

  // Arbitrary decline on healthy mandate loses reputation
  const arbitraryDecline = declineMandate(baseMandate, 'skip');
  if (arbitraryDecline.reputationDelta >= 0 || arbitraryDecline.qualityOfDecline !== 'ARBITRARY') {
    failures.push('Arbitrary decline of healthy mandate should lose reputation');
  }

  return {
    passed: failures.length === 0,
    mandatesPerTier,
    distributionByTier,
    failures,
  };
}
