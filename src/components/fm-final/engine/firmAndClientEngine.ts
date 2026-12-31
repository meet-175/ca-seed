/**
 * Firm Economics, Client Relationship Management, Repeat Callbacks,
 * Weighted Pipeline Origination, Capital Adequacy & Fee Negotiation Engine
 * for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Extends `advisoryCareerStore.ts` P4 firm economics and reuses
 * `mandateRegistry.ts` & `engagementChannelEngine.ts`.
 *
 * Canonical Time Model: 1 cycle = 1 quarter (4 cycles/year).
 * Decoupling Note: Zero imports from or edits to CA Inter FM files.
 */

import {
  CYCLES_PER_YEAR,
  type AdvisoryDeskState,
  type ClientProfile,
  type FailureEvent,
  type FirmEconomicsCycle,
  type Mandate,
  type TeamAnalyst,
} from '../../../types/fmFinal/core';
import {
  ADVISORY_FIRM_TIER_CONFIG,
  ADVISORY_LEVEL_CONFIG,
  computeNetPnl,
  computeWcGap,
} from './advisoryCareerStore';
import { CHANNEL_PROFILES } from './engagementChannelEngine';
import { hashString, mulberry32 } from './mandateOutcomeEngine';
import { generateMandatePipeline } from '../../../data/fmFinal/mandateRegistry';

// ---------------------------------------------------------------------------
// 1. Cycle Firm P&L (Extended P4 Economics)
// ---------------------------------------------------------------------------

export interface CyclePnlOptions {
  /** Total billable mandate hours logged this cycle (used on T5/T6 hourly firms). */
  billedHours?: number;
  /** Research action slots used this cycle. */
  researchSlotsUsed?: number;
  /** Average customer payment delay in days (30–60 typical). */
  paymentDelayDays?: number;
  /** Mandate IDs classified as repeat/callback business (0% referral split). */
  repeatMandateIds?: ReadonlySet<string>;
}

export interface CyclePnlResult {
  entry: FirmEconomicsCycle;
  nextState: AdvisoryDeskState;
  collectionLagDays: number;
  delayedReceivablesCr: number;
  annualRetainerPoolCr: number;
  repeatFeeBonusCr: number;
  notes: string[];
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function estimateClientAnnualRetainerCr(client: ClientProfile, tierBaseRetainer: number): number {
  const sizeMult =
    client.size === 'MEGA_OVER_5000CR'
      ? 2.2
      : client.size === 'LARGE_1000_TO_5000CR'
        ? 1.5
        : client.size === 'MID_250_TO_1000CR'
          ? 1.0
          : client.size === 'SMALL_50_TO_250CR'
            ? 0.65
            : 0.4;
  const loyaltyMult = client.loyaltyScore >= 70 ? 1.2 : client.loyaltyScore >= 45 ? 1.0 : 0.7;
  return Number((tierBaseRetainer * sizeMult * loyaltyMult).toFixed(2));
}

export function computeCycleFirmPnl(
  state: AdvisoryDeskState,
  options: CyclePnlOptions = {}
): CyclePnlResult {
  const cycle = state.currentCycle;
  const tierCfg = ADVISORY_FIRM_TIER_CONFIG[state.career.firm];
  const notes: string[] = [];

  // 1. Retainer income: sum of active clients' annual retainer / 4
  const activeClients = state.clients.filter((c) => c.loyaltyScore >= 30);
  const annualRetainerPoolCr = Number(
    activeClients
      .reduce((acc, c) => acc + estimateClientAnnualRetainerCr(c, tierCfg.retainerBaseCrPerCycle), 0)
      .toFixed(2)
  );
  const retainerFeeCr = Number((annualRetainerPoolCr / CYCLES_PER_YEAR).toFixed(2));

  // 2. Success fees & write-offs from mandates resolved this cycle
  const resolvedThisCycle = state.completedMandates.filter((m) => m.resolvedCycle === cycle);
  const successFeeCr = Number(
    resolvedThisCycle.reduce((acc, m) => acc + m.feeEarnedCr, 0).toFixed(2)
  );
  const writeOffCr = Number(
    resolvedThisCycle.reduce((acc, m) => acc + m.feeWriteOffCr, 0).toFixed(2)
  );

  // 3. Hourly income (T5/T6 consulting tiers)
  const billedHours = options.billedHours ?? resolvedThisCycle.length * 48 + 30;
  const hourlyFeeCr =
    tierCfg.tier === 'T5_RISK_CONSULTING' || tierCfg.tier === 'T6_CFO_ADVISORY'
      ? Number((billedHours * tierCfg.hourlyRateCrPerHour).toFixed(2))
      : 0;

  // 4. Referral split deductions (zero on repeat/callback mandates!)
  const repeatSet = options.repeatMandateIds ?? new Set<string>();
  let referralSplitCr = 0;
  let repeatFeeBonusCr = 0;
  for (const m of resolvedThisCycle) {
    if (repeatSet.has(m.mandateId)) {
      repeatFeeBonusCr += m.commissionSplitCr;
      continue;
    }
    referralSplitCr += m.commissionSplitCr;
  }
  referralSplitCr = Number(referralSplitCr.toFixed(2));
  repeatFeeBonusCr = Number(repeatFeeBonusCr.toFixed(2));

  // 5. Fee realization adjustment (clients pay 30–60 days late)
  const paymentDelayDays = clamp(
    options.paymentDelayDays ?? (state.macroRegime === 'LIQUIDITY_CRUNCH' ? 60 : 38),
    30,
    60
  );
  const delayFactor = paymentDelayDays / 90; // fraction of quarterly fee still in AR
  const grossFeeCr = Number((retainerFeeCr + successFeeCr + hourlyFeeCr).toFixed(2));
  const delayedReceivablesCr = Number((grossFeeCr * delayFactor).toFixed(2));

  const totalBilled = grossFeeCr + writeOffCr;
  const realizationRatePct =
    totalBilled > 0
      ? Number((((grossFeeCr - delayedReceivablesCr * 0.15) / totalBilled) * 100).toFixed(1))
      : 100;

  // 6. Costs: salary, research, compliance
  const teamSalary = state.team.reduce((acc, a) => acc + a.salaryCrPerCycle, 0);
  const salaryCostCr = Number((teamSalary + tierCfg.fixedCostCrPerCycle * 0.55).toFixed(2));
  const researchCostCr = Number((Math.max(0, options.researchSlotsUsed ?? 1) * 0.08).toFixed(2));
  const recentBreaches = state.regulatoryLog.filter(
    (e) => e.severity === 'BREACH' && e.cycle >= cycle - 4
  ).length;
  const culturePenalty = state.firmCultureScore < 50 ? 0.08 : 0;
  const complianceCostCr = Number((0.05 + recentBreaches * 0.15 + culturePenalty).toFixed(2));

  const usedSlots = Math.max(1, 6 - state.actionSlotsRemaining);
  const utilizationRatePct = Number(
    clamp(((usedSlots * 18 + billedHours * 0.2) / 120) * 100, 0, 100).toFixed(1)
  );

  const wcGapCr = Number((computeWcGap(state, cycle) - delayedReceivablesCr).toFixed(2));

  const entry: FirmEconomicsCycle = {
    cycle,
    retainerFeeCr,
    successFeeCr,
    hourlyFeeCr,
    grossFeeCr,
    realizationRatePct,
    utilizationRatePct,
    referralSplitCr,
    salaryCostCr,
    researchCostCr,
    complianceCostCr,
    writeOffCr,
    netPnlCr: 0,
    wcGapCr,
    capitalAdequacyPct: 100,
  };
  entry.netPnlCr = computeNetPnl(entry);

  // Update capital adequacy
  const baseCap =
    typeof state.caInterExtensionHooks.startingCapitalCr === 'number'
      ? state.caInterExtensionHooks.startingCapitalCr
      : ADVISORY_LEVEL_CONFIG[state.career.level].startingCapitalCr * tierCfg.capitalBaseMultiplier;
  const priorPnl = state.firmEconomicsHistory
    .filter((h) => h.cycle !== cycle)
    .reduce((acc, h) => acc + h.netPnlCr, 0);
  const equityCr = baseCap + priorPnl + entry.netPnlCr;
  const quarterlyBurn = Math.max(
    tierCfg.fixedCostCrPerCycle,
    salaryCostCr + researchCostCr + complianceCostCr
  );
  entry.capitalAdequacyPct = Number(((equityCr / quarterlyBurn) * 100).toFixed(1));

  notes.push(
    `Retainer ₹${retainerFeeCr.toFixed(2)} Cr (pool ₹${annualRetainerPoolCr.toFixed(2)} Cr/4) + Success ₹${successFeeCr.toFixed(2)} Cr + Hourly ₹${hourlyFeeCr.toFixed(2)} Cr.`,
    `Collection delay ${paymentDelayDays}d → ₹${delayedReceivablesCr.toFixed(2)} Cr in delayed AR.`,
    `Net P&L = ₹${entry.netPnlCr.toFixed(2)} Cr; Capital Adequacy = ${entry.capitalAdequacyPct.toFixed(1)}%.`
  );

  const existingIdx = state.firmEconomicsHistory.findIndex((h) => h.cycle === cycle);
  const nextHistory =
    existingIdx === -1
      ? [...state.firmEconomicsHistory, entry].sort((a, b) => a.cycle - b.cycle)
      : state.firmEconomicsHistory.map((h, i) => (i === existingIdx ? entry : h));

  return {
    entry,
    nextState: {
      ...state,
      firmEconomicsHistory: nextHistory,
    },
    collectionLagDays: paymentDelayDays,
    delayedReceivablesCr,
    annualRetainerPoolCr,
    repeatFeeBonusCr,
    notes,
  };
}

// ---------------------------------------------------------------------------
// 2. Client Relationship Manager & Book Value
// ---------------------------------------------------------------------------

export interface ClientRelationshipRecord {
  clientId: string;
  name: string;
  loyaltyScore: number;
  tenureCycles: number;
  mandateCount: number;
  avgSatisfactionDelta: number;
  satisfactionTrend: 'IMPROVING' | 'STABLE' | 'DECLINING';
  /** 0–100% of client's advisory spend going to player's firm. */
  walletSharePct: number;
  annualRetainerCr: number;
  /** Mandate arrival weight (2.0 for high-loyalty clients >= 70). */
  arrivalWeight: number;
  status: 'ACTIVE' | 'AT_RISK' | 'LOST_TO_COMPETITOR';
  /** Expected NPV of future mandates from this client (INR Cr). */
  clientBookValueCr: number;
  nextCallbackCycle: number | null;
}

export function computeClientBookValueCr(
  client: ClientProfile,
  state: AdvisoryDeskState
): number {
  const tierCfg = ADVISORY_FIRM_TIER_CONFIG[state.career.firm];
  const annualRetainer = estimateClientAnnualRetainerCr(client, tierCfg.retainerBaseCrPerCycle);
  const retentionProb = clamp(client.loyaltyScore / 100, 0.1, 0.96);
  const annualExpectedSuccess =
    (tierCfg.mandateSizeRange.min * 0.4 + tierCfg.mandateSizeRange.max * 0.1) *
    (tierCfg.successFeeRatePct / 100) *
    0.55 *
    (client.loyaltyScore >= 70 ? 1.4 : 1.0);
  const annualCashFlow = annualRetainer + annualExpectedSuccess;
  const discountRate = 0.12;
  // 3-year discounted retention-weighted NPV
  let npv = 0;
  for (let yr = 1; yr <= 3; yr++) {
    npv += (annualCashFlow * Math.pow(retentionProb, yr)) / Math.pow(1 + discountRate, yr);
  }
  return Number(npv.toFixed(2));
}

export interface ClientRelationshipCycleResult {
  records: ClientRelationshipRecord[];
  retainedClients: ClientProfile[];
  lostClients: ClientProfile[];
  referralsGenerated: Array<{ fromClientId: string; fromClientName: string }>;
  totalClientBookValueCr: number;
  notes: string[];
}

export function updateClientRelationshipsForCycle(
  state: AdvisoryDeskState
): ClientRelationshipCycleResult {
  const tierCfg = ADVISORY_FIRM_TIER_CONFIG[state.career.firm];
  const rng = mulberry32(hashString(`clients:${state.randomSeed}:${state.currentCycle}`));
  const records: ClientRelationshipRecord[] = [];
  const retainedClients: ClientProfile[] = [];
  const lostClients: ClientProfile[] = [];
  const referralsGenerated: Array<{ fromClientId: string; fromClientName: string }> = [];
  const notes: string[] = [];

  for (const client of state.clients) {
    const history = state.completedMandates.filter((m) => m.clientId === client.clientId);
    const recent = history.filter(
      (m) => m.resolvedCycle !== undefined && m.resolvedCycle >= state.currentCycle - 4
    );
    const avgSatDelta =
      recent.length > 0
        ? recent.reduce((a, m) => a + m.clientSatisfactionDelta, 0) / recent.length
        : 0;

    const updatedLoyalty = clamp(Math.round(client.loyaltyScore + avgSatDelta * 0.5), 0, 100);
    const updatedClient: ClientProfile = {
      ...client,
      loyaltyScore: updatedLoyalty,
      relationshipAgeCycles: client.relationshipAgeCycles + 1,
      previousMandatesCompleted: Math.max(client.previousMandatesCompleted, history.length),
    };

    const satisfactionTrend: ClientRelationshipRecord['satisfactionTrend'] =
      avgSatDelta >= 3 ? 'IMPROVING' : avgSatDelta <= -3 ? 'DECLINING' : 'STABLE';

    const walletSharePct = clamp(
      Math.round(20 + updatedLoyalty * 0.65 + Math.min(15, history.length * 4)),
      5,
      95
    );
    const annualRetainerCr = estimateClientAnnualRetainerCr(
      updatedClient,
      tierCfg.retainerBaseCrPerCycle
    );
    const arrivalWeight = updatedLoyalty >= 70 ? 2.0 : updatedLoyalty >= 45 ? 1.0 : 0.4;

    const lastResolvedCycle = history.reduce(
      (max, m) => Math.max(max, m.resolvedCycle ?? 0),
      0
    );
    const nextCallbackCycle =
      lastResolvedCycle > 0 ? lastResolvedCycle + 4 + (hashString(client.clientId) % 5) : null;

    let status: ClientRelationshipRecord['status'] = 'ACTIVE';
    if (updatedLoyalty < 30) {
      status = 'LOST_TO_COMPETITOR';
      lostClients.push(updatedClient);
      notes.push(`${client.name} left (loyalty ${updatedLoyalty}) and may join a competitor.`);
    } else {
      if (updatedLoyalty < 45) status = 'AT_RISK';
      retainedClients.push(updatedClient);
      // Satisfied clients refer new clients (1 in 4 chance per cycle)
      if (updatedLoyalty >= 70 && rng() < 0.25) {
        referralsGenerated.push({
          fromClientId: client.clientId,
          fromClientName: client.name,
        });
        notes.push(`${client.name} generated a warm client referral!`);
      }
    }

    records.push({
      clientId: updatedClient.clientId,
      name: updatedClient.name,
      loyaltyScore: updatedLoyalty,
      tenureCycles: updatedClient.relationshipAgeCycles,
      mandateCount: updatedClient.previousMandatesCompleted,
      avgSatisfactionDelta: Number(avgSatDelta.toFixed(1)),
      satisfactionTrend,
      walletSharePct,
      annualRetainerCr,
      arrivalWeight,
      status,
      clientBookValueCr: computeClientBookValueCr(updatedClient, state),
      nextCallbackCycle,
    });
  }

  const totalClientBookValueCr = Number(
    records
      .filter((r) => r.status !== 'LOST_TO_COMPETITOR')
      .reduce((acc, r) => acc + r.clientBookValueCr, 0)
      .toFixed(2)
  );

  return {
    records,
    retainedClients,
    lostClients,
    referralsGenerated,
    totalClientBookValueCr,
    notes,
  };
}

// ---------------------------------------------------------------------------
// 3. Firm Reputation & Culture Modifiers
// ---------------------------------------------------------------------------

export interface FirmHealthModifiers {
  mandateArrivalMultiplier: number;
  teamErrorRatePct: number;
  complianceIncidentMultiplier: number;
  recommendedPipelineCount: number;
}

export function computeFirmHealthModifiers(state: AdvisoryDeskState): FirmHealthModifiers {
  const rep = clamp(state.career.reputation, 0, 100);
  const culture = clamp(state.firmCultureScore, 0, 100);

  const mandateArrivalMultiplier = Number((0.6 + (rep / 100) * 0.9).toFixed(2));
  const teamErrorRatePct = Number(clamp(18 - culture * 0.14, 2, 20).toFixed(1));
  const complianceIncidentMultiplier = Number(clamp(1.4 - culture * 0.008, 0.55, 1.5).toFixed(2));
  const recommendedPipelineCount = Math.round(clamp(6 + Math.floor(rep / 25), 6, 10));

  return {
    mandateArrivalMultiplier,
    teamErrorRatePct,
    complianceIncidentMultiplier,
    recommendedPipelineCount,
  };
}

// ---------------------------------------------------------------------------
// 4. Client Callback Mechanism (4–8 Cycles Post-Completion)
// ---------------------------------------------------------------------------

export interface ClientCallbackOffer {
  clientId: string;
  clientName: string;
  priorMandateId: string;
  elapsedCycles: number;
  isRepeatBusiness: true;
  pitchCostCr: 0;
  referralSplitPct: 0;
  estimatedMarginBonusPct: number;
}

export function checkClientCallbacks(state: AdvisoryDeskState): ClientCallbackOffer[] {
  const callbacks: ClientCallbackOffer[] = [];
  const clientById = new Map(state.clients.map((c) => [c.clientId, c]));

  for (const m of state.completedMandates) {
    if (m.resolvedCycle === undefined) continue;
    const elapsed = state.currentCycle - m.resolvedCycle;
    const client = clientById.get(m.clientId);
    if (!client || client.loyaltyScore < 45) continue;

    // Deterministic target callback cycle in 4..8 cycles
    const targetGap = 4 + (hashString(m.mandateId) % 5);
    if (elapsed === targetGap) {
      callbacks.push({
        clientId: client.clientId,
        clientName: client.name,
        priorMandateId: m.mandateId,
        elapsedCycles: elapsed,
        isRepeatBusiness: true,
        pitchCostCr: 0,
        referralSplitPct: 0,
        estimatedMarginBonusPct: 25,
      });
    }
  }

  return callbacks;
}

// ---------------------------------------------------------------------------
// 5. Weighted Mandate Pipeline Generation (6–10 Mandates)
// ---------------------------------------------------------------------------

export type PipelineLeadSource =
  | 'WARM_EXISTING_CLIENT'
  | 'WARM_REFERRAL'
  | 'COLD_INBOUND'
  | 'BEAUTY_PARADE';

export interface PipelineLead {
  mandate: Mandate;
  leadSource: PipelineLeadSource;
  requiresPitch: boolean;
  isRepeatCallback: boolean;
  referralSplitPct: number;
}

export function generateFirmWeightedPipeline(
  state: AdvisoryDeskState,
  requestedCount?: number
): PipelineLead[] {
  const mods = computeFirmHealthModifiers(state);
  const count = clamp(requestedCount ?? mods.recommendedPipelineCount, 6, 10);
  const rawMandates = generateMandatePipeline(state, count);
  const callbacks = checkClientCallbacks(state);
  const rng = mulberry32(hashString(`leads:${state.randomSeed}:${state.currentCycle}`));

  return rawMandates.map((mandate, idx) => {
    const ch = mandate.engagementChannel;
    const profile = CHANNEL_PROFILES[ch];
    let leadSource: PipelineLeadSource = 'COLD_INBOUND';
    let isRepeatCallback = false;

    if (idx < callbacks.length) {
      leadSource = 'WARM_EXISTING_CLIENT';
      isRepeatCallback = true;
    } else if (ch === 'TIER1_RETAINER') {
      leadSource = 'WARM_EXISTING_CLIENT';
    } else if (ch === 'PARTNER_REFERRAL' || ch === 'CLIENT_REFERRAL') {
      leadSource = 'WARM_REFERRAL';
    } else if (ch === 'BEAUTY_PARADE') {
      leadSource = 'BEAUTY_PARADE';
    } else {
      leadSource = rng() < 0.3 ? 'WARM_REFERRAL' : 'COLD_INBOUND';
    }

    const requiresPitch = leadSource === 'BEAUTY_PARADE' || leadSource === 'COLD_INBOUND';
    const referralSplitPct = isRepeatCallback
      ? 0
      : leadSource === 'WARM_REFERRAL'
        ? profile.referralSplitPct.min || 20
        : 0;

    return {
      mandate,
      leadSource,
      requiresPitch,
      isRepeatCallback,
      referralSplitPct,
    };
  });
}

// ---------------------------------------------------------------------------
// 6. Firm P&L / Capital Adequacy Health Check
// ---------------------------------------------------------------------------

export interface FirmCapitalHealthResult {
  consecutiveNegativePnlCycles: number;
  firmStrainWarning: boolean;
  capitalAdequacyPct: number;
  equityCr: number;
  forcedCostCuts: boolean;
  removedAnalyst: TeamAnalyst | null;
  firmFailureEvent: FailureEvent | null;
  nextState: AdvisoryDeskState;
  notes: string[];
}

export function evaluateFirmCapitalHealth(state: AdvisoryDeskState): FirmCapitalHealthResult {
  const tierCfg = ADVISORY_FIRM_TIER_CONFIG[state.career.firm];
  const sorted = [...state.firmEconomicsHistory].sort((a, b) => a.cycle - b.cycle);
  const notes: string[] = [];

  let negStreak = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (sorted[i].netPnlCr < 0) negStreak += 1;
    else break;
  }

  const firmStrainWarning = negStreak >= 4;
  if (firmStrainWarning) {
    notes.push(`Firm strain warning: ${negStreak} consecutive cycles of negative net P&L.`);
  }

  const baseCap =
    typeof state.caInterExtensionHooks.startingCapitalCr === 'number'
      ? state.caInterExtensionHooks.startingCapitalCr
      : ADVISORY_LEVEL_CONFIG[state.career.level].startingCapitalCr * tierCfg.capitalBaseMultiplier;
  const cumPnl = sorted.reduce((acc, h) => acc + h.netPnlCr, 0);
  const equityCr = Number((baseCap + cumPnl).toFixed(2));
  const latest = sorted[sorted.length - 1];
  const quarterlyBurn = Math.max(
    tierCfg.fixedCostCrPerCycle,
    latest
      ? latest.salaryCostCr + latest.researchCostCr + latest.complianceCostCr
      : tierCfg.fixedCostCrPerCycle
  );
  const capitalAdequacyPct = Number(((equityCr / quarterlyBurn) * 100).toFixed(1));

  let forcedCostCuts = false;
  let removedAnalyst: TeamAnalyst | null = null;
  let nextTeam = state.team;

  if (capitalAdequacyPct < 25 && state.team.length > 0) {
    forcedCostCuts = true;
    const ranked = [...state.team].sort((a, b) => b.salaryCrPerCycle - a.salaryCrPerCycle);
    removedAnalyst = ranked[0];
    nextTeam = state.team.filter((a) => a.analystId !== removedAnalyst!.analystId);
    notes.push(
      `Capital adequacy (${capitalAdequacyPct.toFixed(1)}%) < 25%: forced cost cut removed ${removedAnalyst.name}.`
    );
  }

  const firmFailureEvent: FailureEvent | null =
    equityCr < 0
      ? {
          eventId: `FIRM-FAIL-C${state.currentCycle}`,
          cycle: state.currentCycle,
          type: 'FIRM_FAILURE',
          triggeredBy: `Negative firm equity (₹${equityCr.toFixed(2)} Cr).`,
          immediateEffect: 'Desk insolvent — partnership restructuring or wind-down initiated.',
          recoveryPath: 'Recapitalize via senior partners, exit unprofitable desks, or switch firms.',
          resolved: false,
        }
      : null;

  if (firmFailureEvent) {
    notes.push(firmFailureEvent.triggeredBy);
  }

  const nextState: AdvisoryDeskState = {
    ...state,
    team: nextTeam,
    failureLog: firmFailureEvent ? [...state.failureLog, firmFailureEvent] : state.failureLog,
    caInterExtensionHooks: {
      ...state.caInterExtensionHooks,
      firmStrainWarning,
    },
  };

  return {
    consecutiveNegativePnlCycles: negStreak,
    firmStrainWarning,
    capitalAdequacyPct,
    equityCr,
    forcedCostCuts,
    removedAnalyst,
    firmFailureEvent,
    nextState,
    notes,
  };
}

// ---------------------------------------------------------------------------
// 7. Fee Negotiation
// ---------------------------------------------------------------------------

export type FeeNegotiationAction = 'ACCEPT' | 'COUNTER' | 'DECLINE';

export interface FeeNegotiationResult {
  outcome: 'ACCEPTED' | 'COUNTER_WON' | 'LOST_MANDATE' | 'DECLINED';
  finalFeePct: number;
  estimatedFeeCr: number;
  marginImpact: 'HEALTHY' | 'COMPRESSED' | 'NONE';
  reputationDelta: number;
  note: string;
}

export function negotiateMandateFee(
  mandate: Mandate,
  action: FeeNegotiationAction,
  options: {
    offeredFeePct: number;
    standardFeePct: number;
    counterFeePct?: number;
  }
): FeeNegotiationResult {
  const notionalRaw = mandate.dataRoom?.financials?.notionalCr;
  const notionalCr = typeof notionalRaw === 'number' && notionalRaw > 0 ? notionalRaw : 400;
  const { offeredFeePct, standardFeePct } = options;
  const counterFeePct = options.counterFeePct ?? standardFeePct;

  if (action === 'DECLINE') {
    return {
      outcome: 'DECLINED',
      finalFeePct: 0,
      estimatedFeeCr: 0,
      marginImpact: 'NONE',
      reputationDelta: 0,
      note: 'Mandate politely declined to protect firm pricing discipline.',
    };
  }

  if (action === 'ACCEPT') {
    const compressed = offeredFeePct < standardFeePct * 0.78;
    return {
      outcome: 'ACCEPTED',
      finalFeePct: offeredFeePct,
      estimatedFeeCr: Number(((notionalCr * offeredFeePct) / 100).toFixed(2)),
      marginImpact: compressed ? 'COMPRESSED' : 'HEALTHY',
      reputationDelta: compressed ? -1 : 1,
      note: compressed
        ? `Accepted discounted fee (${offeredFeePct.toFixed(2)}% vs ${standardFeePct.toFixed(2)}% std) — desk margin compressed.`
        : `Accepted healthy fee (${offeredFeePct.toFixed(2)}%).`,
    };
  }

  // COUNTER
  const aggressiveRatio = counterFeePct / Math.max(0.05, standardFeePct);
  const loyalBuffer = mandate.client.loyaltyScore >= 70 ? 0.1 : 0;
  const maxToleratedRatio = 1.15 + loyalBuffer;

  if (aggressiveRatio > maxToleratedRatio) {
    return {
      outcome: 'LOST_MANDATE',
      finalFeePct: 0,
      estimatedFeeCr: 0,
      marginImpact: 'NONE',
      reputationDelta: -2,
      note: `Counter (${counterFeePct.toFixed(2)}%) exceeded client ceiling — mandate lost to competitor.`,
    };
  }

  const settledPct = Number(
    (Math.min(counterFeePct, (offeredFeePct + counterFeePct) * 0.55)).toFixed(2)
  );
  return {
    outcome: 'COUNTER_WON',
    finalFeePct: settledPct,
    estimatedFeeCr: Number(((notionalCr * settledPct) / 100).toFixed(2)),
    marginImpact: settledPct >= standardFeePct * 0.85 ? 'HEALTHY' : 'COMPRESSED',
    reputationDelta: 1,
    note: `Client accepted counter-compromise at ${settledPct.toFixed(2)}% (est. ₹${((notionalCr * settledPct) / 100).toFixed(2)} Cr).`,
  };
}
