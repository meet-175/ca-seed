/**
 * Failure Modes, Trigger Detection, Consequence Application & Recovery Engine
 * for the CA Final AFM Advisory Desk Simulator (`fmFinal`).
 *
 * Implements all 9 systemic & skill-independent failure modes:
 *   1. MANDATE_FAILURE
 *   2. CLIENT_LOSS
 *   3. COMPLIANCE_BREACH
 *   4. INDEMNITY_CLAIM
 *   5. KEY_PERSON_DEPARTURE
 *   6. FIRM_FAILURE
 *   7. BURNOUT
 *   8. MARKET_CRASH
 *   9. REGULATORY_INVESTIGATION
 *
 * Canonical Time Model:
 *   - 1 cycle = 1 quarter (3 calendar months; 4 cycles per financial year).
 *
 * Decoupling Note:
 *   - Zero modifications to or imports from CA Inter FM (`src/types/fmInter/*`
 *     or `src/components/fm-inter/*`).
 */

import {
  type AdvisoryCareerLevel,
  type AdvisoryDeskState,
  type ClientProfile,
  type FailureEvent,
  type FailureEventType,
  type MandateOutcomeState,
} from '../../../types/fmFinal/core';
import { hashString, mulberry32 } from './mandateOutcomeEngine';
import {
  createEmptyCompensationLedger,
  fireDeferredClawback,
  settleCarryTranches,
  type CompensationLedger,
} from './compensationEngine';
import {
  processDelayedEthicalDiscoveries,
  type EthicalLogEntry,
} from './ethicsEngine';

// ---------------------------------------------------------------------------
// 1. Canonical Constants & Failure Mode Profiles
// ---------------------------------------------------------------------------

export const ALL_FAILURE_EVENT_TYPES: readonly FailureEventType[] = [
  'MANDATE_FAILURE',
  'CLIENT_LOSS',
  'COMPLIANCE_BREACH',
  'INDEMNITY_CLAIM',
  'KEY_PERSON_DEPARTURE',
  'FIRM_FAILURE',
  'BURNOUT',
  'MARKET_CRASH',
  'REGULATORY_INVESTIGATION',
] as const;

export const KEY_PERSON_DEPARTURE_RATE_PER_CYCLE = 0.05 as const;
export const BURNOUT_CONSECUTIVE_FULL_CYCLES = 6 as const;
export const FIRM_FAILURE_NEGATIVE_PNL_CYCLES = 4 as const;
export const MARKET_CRASH_MIN_INTERVAL_CYCLES = 20 as const;
export const MARKET_CRASH_MAX_INTERVAL_CYCLES = 30 as const;
export const CLIENT_LOSS_LOYALTY_THRESHOLD = 30 as const;

export interface FailurePlayerChoice {
  choiceId: string;
  label: string;
  description: string;
  actionSlotsCost: number;
  reputationMitigationPct?: number;
  cleanBookRestore?: number;
  penaltyReductionPct?: number;
}

export interface FailureModeProfile {
  type: FailureEventType;
  label: string;
  actionRequired: boolean;
  defaultReputationDelta: number;
  defaultCleanBookDelta: number;
  description: string;
  recoverySummary: string;
  choices: readonly FailurePlayerChoice[];
}

export const FAILURE_MODE_PROFILES: Readonly<Record<FailureEventType, FailureModeProfile>> = {
  MANDATE_FAILURE: {
    type: 'MANDATE_FAILURE',
    label: 'Mandate Execution Failure',
    actionRequired: true,
    defaultReputationDelta: -6,
    defaultCleanBookDelta: 0,
    description:
      'A live mandate closed in a FAILED_* outcome state. Pending fee is written off and client satisfaction drops, though sound process (≥60) preserves advisor reputation.',
    recoverySummary:
      'Submit a thorough written post-mortem debrief to mitigate 50% of any reputation loss.',
    choices: [
      {
        choiceId: 'WRITTEN_DEBRIEF_THOROUGH',
        label: 'Submit Thorough Written Debrief',
        description: 'Document root causes, assumption sensitivity, and lessons learned for senior review.',
        actionSlotsCost: 1,
        reputationMitigationPct: 0.5,
      },
      {
        choiceId: 'CLOSE_WITHOUT_DEBRIEF',
        label: 'Close File Without Debrief',
        description: 'Save action slot now, absorb the full reputation consequence.',
        actionSlotsCost: 0,
        reputationMitigationPct: 0,
      },
    ],
  },
  CLIENT_LOSS: {
    type: 'CLIENT_LOSS',
    label: 'Client Account Loss',
    actionRequired: true,
    defaultReputationDelta: -5,
    defaultCleanBookDelta: 0,
    description:
      'Client satisfaction fell below 30, a competitor poached the account, or the client voiced public dissatisfaction. Client leaves the book and referral flow stops.',
    recoverySummary:
      'Attempt a win-back with a reduced-fee diagnostic or pro-bono advisory engagement.',
    choices: [
      {
        choiceId: 'WIN_BACK_DISCOUNTED',
        label: 'Pitch Reduced-Fee Win-Back Mandate',
        description: 'Offer a discounted recovery engagement to rebuild boardroom trust.',
        actionSlotsCost: 1,
        reputationMitigationPct: 0.4,
      },
      {
        choiceId: 'PRO_BONO_RECOVERY',
        label: 'Offer Pro-Bono Treasury Diagnostic',
        description: 'Deliver an unpaid review to salvage the relationship and restart referrals.',
        actionSlotsCost: 2,
        reputationMitigationPct: 0.6,
      },
      {
        choiceId: 'ACCEPT_LOSS',
        label: 'Accept Departure Gracefully',
        description: 'Document handover notes and refocus bandwidth on retained accounts.',
        actionSlotsCost: 0,
        reputationMitigationPct: 0,
      },
    ],
  },
  COMPLIANCE_BREACH: {
    type: 'COMPLIANCE_BREACH',
    label: 'Compliance Breach',
    actionRequired: true,
    defaultReputationDelta: -8,
    defaultCleanBookDelta: -15,
    description:
      'An unresolved regulatory event or delayed ethical breach surfaced. Triggers warnings, fines, or exit risk depending on severity and lowers cleanBookScore.',
    recoverySummary:
      'Self-report and complete voluntary remediation promptly to reduce penalty and restore cleanBookScore.',
    choices: [
      {
        choiceId: 'VOLUNTARY_REMEDIATION',
        label: 'Voluntary Self-Report & Remediation',
        description: 'Proactively disclose gaps, cooperate with compliance, and implement controls.',
        actionSlotsCost: 1,
        penaltyReductionPct: 0.5,
        cleanBookRestore: 6,
      },
      {
        choiceId: 'WAIT_FOR_AUDIT',
        label: 'Defer Until External Review',
        description: 'Do not self-report; risk escalated sanctions and repeat-offender scrutiny.',
        actionSlotsCost: 0,
        penaltyReductionPct: 0,
        cleanBookRestore: 0,
      },
    ],
  },
  INDEMNITY_CLAIM: {
    type: 'INDEMNITY_CLAIM',
    label: 'Shareholder Indemnity Claim',
    actionRequired: true,
    defaultReputationDelta: -10,
    defaultCleanBookDelta: -10,
    description:
      'Shareholders litigated a poorly defensible fairness opinion. Firm faces a financial indemnity claim, senior attention is diverted, and reputation drops -10 regardless of outcome.',
    recoverySummary:
      'Compile strong working-paper documentation from bookOfMandates to defend the firm’s valuation basis.',
    choices: [
      {
        choiceId: 'DEFEND_WITH_DOCUMENTATION',
        label: 'Mount Defense Using Book of Mandates',
        description: 'Submit complete DCF/comps evidence trail and board disclosures.',
        actionSlotsCost: 2,
        penaltyReductionPct: 0.5,
        cleanBookRestore: 4,
      },
      {
        choiceId: 'SETTLE_CLAIM',
        label: 'Settle Out of Court',
        description: 'Resolve swiftly with financial settlement to cap litigation drag.',
        actionSlotsCost: 1,
        penaltyReductionPct: 0.2,
        cleanBookRestore: 0,
      },
    ],
  },
  KEY_PERSON_DEPARTURE: {
    type: 'KEY_PERSON_DEPARTURE',
    label: 'Key Senior Partner Departure',
    actionRequired: true,
    defaultReputationDelta: -3,
    defaultCleanBookDelta: 0,
    description:
      'A senior partner exited unexpectedly (5% random chance per cycle or low partner satisfaction), taking client relationships and leaving the desk exposed.',
    recoverySummary:
      'Run retention outreach to hold wavering clients and spend cycle slots recruiting a replacement partner.',
    choices: [
      {
        choiceId: 'RETAIN_AND_HIRE',
        label: 'Retain Clients & Hire Replacement Partner',
        description: 'Invest action slots in client transition meetings and lateral recruiting.',
        actionSlotsCost: 2,
        reputationMitigationPct: 0.5,
      },
      {
        choiceId: 'ABSORB_INTERNALLY',
        label: 'Absorb Portfolio With Existing Team',
        description: 'Avoid hiring cost immediately but accept heightened team workload.',
        actionSlotsCost: 1,
        reputationMitigationPct: 0.2,
      },
    ],
  },
  FIRM_FAILURE: {
    type: 'FIRM_FAILURE',
    label: 'Firm Insolvency / Wind-Down',
    actionRequired: true,
    defaultReputationDelta: -6,
    defaultCleanBookDelta: -5,
    description:
      'Four consecutive cycles of negative firm P&L or major regulatory sanction forced a firm wind-down or distress sale. Unpaid carry is forfeited; bookOfMandates remains portable.',
    recoverySummary:
      'Transition laterally to a solvent firm (with standard firm-switch level adjustment) carrying your portable mandate book.',
    choices: [
      {
        choiceId: 'LATERAL_EXIT_WITH_BOOK',
        label: 'Exit to Rival Firm With Portable Book',
        description: 'Move to a new platform retaining documented track record and select clients.',
        actionSlotsCost: 1,
        reputationMitigationPct: 0.35,
      },
      {
        choiceId: 'JOIN_ACQUIRER',
        label: 'Transfer Under Acquiring Firm',
        description: 'Accept transition role under acquiring bank’s restructured hierarchy.',
        actionSlotsCost: 0,
        reputationMitigationPct: 0.15,
      },
    ],
  },
  BURNOUT: {
    type: 'BURNOUT',
    label: 'Advisor Burnout',
    actionRequired: true,
    defaultReputationDelta: -2,
    defaultCleanBookDelta: 0,
    description:
      'Operating at 100% action-slot utilization for 6 consecutive cycles without rest spikes error probability by +30% and triggers mandatory recovery risk.',
    recoverySummary:
      'Take one dedicated rest/leave cycle to reset energy and eliminate the +30% error penalty.',
    choices: [
      {
        choiceId: 'TAKE_LEAVE_CYCLE',
        label: 'Take One Rest / Leave Cycle',
        description: 'Forfeit current cycle slots to restore focus and reset the burnout error penalty.',
        actionSlotsCost: 0,
        reputationMitigationPct: 1.0,
      },
      {
        choiceId: 'PUSH_THROUGH',
        label: 'Push Through Overwork',
        description: 'Keep working now but accept auto-error risk and sharper reputation loss.',
        actionSlotsCost: 0,
        reputationMitigationPct: 0,
      },
    ],
  },
  MARKET_CRASH: {
    type: 'MARKET_CRASH',
    label: 'Macro Market Crash',
    actionRequired: false,
    defaultReputationDelta: -4,
    defaultCleanBookDelta: 0,
    description:
      'Severe broad-market drawdown (occurs roughly once per 20–30 cycles). Client portfolios fall sharply and mandates are scrutinised; advisors who documented risk warnings in writing fare significantly better.',
    recoverySummary:
      'Pure macro shock — premium-fee distressed restructuring and crisis advisory mandates emerge next cycle.',
    choices: [],
  },
  REGULATORY_INVESTIGATION: {
    type: 'REGULATORY_INVESTIGATION',
    label: 'SEBI / ICAI / RBI Regulatory Investigation',
    actionRequired: true,
    defaultReputationDelta: -20,
    defaultCleanBookDelta: -20,
    description:
      'A pattern of compliance breaches (2+ in 4 cycles) or a whistle-blower complaint triggered a formal enquiry. Active mandates are scrutinised and external counsel may be required.',
    recoverySummary:
      'Provide full cooperative disclosure and remediation evidence early to limit sanctions.',
    choices: [
      {
        choiceId: 'COOPERATE_EARLY',
        label: 'Cooperate Early With External Counsel',
        description: 'Voluntarily turn over audit trails, remediate gaps, and retain independent counsel.',
        actionSlotsCost: 2,
        penaltyReductionPct: 0.45,
        cleanBookRestore: 8,
      },
      {
        choiceId: 'CONTEST_DEFENSIVELY',
        label: 'Contest Findings Defensively',
        description: 'Delay disclosure pending formal summons; risks harsher penalties and client flight.',
        actionSlotsCost: 1,
        penaltyReductionPct: 0,
        cleanBookRestore: 0,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// 2. Helper & Trigger Context Types
// ---------------------------------------------------------------------------

export interface MandateOutcomeSignal {
  mandateId: string;
  clientId: string;
  outcome: MandateOutcomeState;
  processQualityScore: number;
  feePendingCr?: number;
}

export interface FairnessOpinionRiskSignal {
  mandateId: string;
  defensibilityScore: number;
  challengedByShareholders: boolean;
}

export interface FailureTriggerContext {
  mandateOutcomes?: MandateOutcomeSignal[];
  fairnessOpinionRisks?: FairnessOpinionRiskSignal[];
  seniorPartnerSatisfaction?: number;
  majorRegulatoryActionAgainstFirm?: boolean;
  consecutiveFullSlotCycles?: number;
  whistleBlowerComplaint?: boolean;
  competitorPoachClientId?: string;
  publicDissatisfactionClientId?: string;
  ethicalLog?: EthicalLogEntry[];
  lastMarketCrashCycle?: number;
  forceMacroCrash?: boolean;
  /** Optional explicit override for testing deterministic KEY_PERSON_DEPARTURE. */
  forceKeyPersonDeparture?: boolean;
}

export interface FailureStateDelta {
  reputationDelta: number;
  cleanBookDelta: number;
  warningsDelta: number;
  feeWriteOffCr: number;
  errorProbabilityPenaltyPct: number;
  removedClientIds: string[];
  mandatesScrutinised: boolean;
  firmWoundDown: boolean;
  crisisMandatesUnlocked: boolean;
  recommendedLevelShift: number;
  burnoutLeaveRequired: boolean;
  clawbackTriggeredCr: number;
  carryForfeitedCr: number;
  notes: string[];
}

export interface ApplyFailureEventResult {
  event: FailureEvent;
  updatedState: AdvisoryDeskState;
  stateDelta: FailureStateDelta;
  recoveryPath: string;
  playerChoices: readonly FailurePlayerChoice[];
  updatedCompensationLedger: CompensationLedger;
}

export interface ResolveRecoveryResult {
  event: FailureEvent;
  choiceApplied: FailurePlayerChoice;
  updatedState: AdvisoryDeskState;
  reputationRestored: number;
  cleanBookRestored: number;
  errorPenaltyCleared: boolean;
  documentationBonusApplied: boolean;
  narrative: string;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function makeEventId(type: FailureEventType, cycle: number, salt: string): string {
  const short = hashString(`fail:${type}:${cycle}:${salt}`)
    .toString(36)
    .toUpperCase()
    .slice(0, 6);
  return `FAIL-${type.slice(0, 4)}-C${cycle}-${short}`;
}

// ---------------------------------------------------------------------------
// 3. `playerCanRespond(event)`
// ---------------------------------------------------------------------------

export function playerCanRespond(event: FailureEvent): boolean {
  const profile = FAILURE_MODE_PROFILES[event.type];
  return Boolean(profile?.actionRequired && profile.choices.length > 0 && !event.resolved);
}

// ---------------------------------------------------------------------------
// 4. `checkFailureTriggers(state, cycle, context?)`
// ---------------------------------------------------------------------------

export function checkFailureTriggers(
  state: AdvisoryDeskState,
  cycle: number,
  context: FailureTriggerContext = {}
): {
  events: FailureEvent[];
  updatedEthicalLog: EthicalLogEntry[];
} {
  const events: FailureEvent[] = [];
  let updatedEthicalLog: EthicalLogEntry[] = context.ethicalLog ? [...context.ethicalLog] : [];

  // 1. MANDATE_FAILURE: any FAILED_* outcome
  for (const mo of context.mandateOutcomes ?? []) {
    if (mo.outcome.startsWith('FAILED_')) {
      const goodProcess = mo.processQualityScore >= 60;
      events.push({
        eventId: makeEventId('MANDATE_FAILURE', cycle, mo.mandateId),
        cycle,
        type: 'MANDATE_FAILURE',
        triggeredBy: `Mandate ${mo.mandateId} ended in ${mo.outcome} (process quality ${mo.processQualityScore}/100)`,
        clientId: mo.clientId,
        mandateId: mo.mandateId,
        immediateEffect: goodProcess
          ? `Fee write-off of ₹${(mo.feePendingCr ?? 0).toFixed(2)} Cr and client satisfaction drop; advisor reputation preserved thanks to sound process (≥60).`
          : `Fee write-off of ₹${(mo.feePendingCr ?? 0).toFixed(2)} Cr, client satisfaction drop, and advisor reputation hit.`,
        recoveryPath: FAILURE_MODE_PROFILES.MANDATE_FAILURE.recoverySummary,
        resolved: false,
      });
    }
  }

  // 2. CLIENT_LOSS: loyalty < 30, competitor poach, or public dissatisfaction
  const lostClientReasons = new Map<string, string>();
  for (const client of state.clients) {
    if (client.loyaltyScore < CLIENT_LOSS_LOYALTY_THRESHOLD) {
      lostClientReasons.set(
        client.clientId,
        `${client.name} satisfaction/loyalty fell to ${client.loyaltyScore} (< ${CLIENT_LOSS_LOYALTY_THRESHOLD})`
      );
    }
  }
  if (context.competitorPoachClientId) {
    lostClientReasons.set(
      context.competitorPoachClientId,
      `Competitor firm poached client ${context.competitorPoachClientId}`
    );
  }
  if (context.publicDissatisfactionClientId) {
    lostClientReasons.set(
      context.publicDissatisfactionClientId,
      `Client ${context.publicDissatisfactionClientId} went public with dissatisfaction`
    );
  }
  for (const [clientId, reason] of lostClientReasons.entries()) {
    events.push({
      eventId: makeEventId('CLIENT_LOSS', cycle, clientId),
      cycle,
      type: 'CLIENT_LOSS',
      triggeredBy: reason,
      clientId,
      immediateEffect:
        'Client removed from active roster, referral stream halted, and advisor reputation drops by 5.',
      recoveryPath: FAILURE_MODE_PROFILES.CLIENT_LOSS.recoverySummary,
      resolved: false,
    });
  }

  // 3. COMPLIANCE_BREACH: unresolved regulatory breach OR delayed ethical discovery
  const regBreachesThisCycle = state.regulatoryLog.filter(
    (ev) => ev.severity === 'BREACH' && ev.cycle === cycle
  );
  for (const rb of regBreachesThisCycle) {
    events.push({
      eventId: makeEventId('COMPLIANCE_BREACH', cycle, rb.eventId),
      cycle,
      type: 'COMPLIANCE_BREACH',
      triggeredBy: `Unresolved regulatory breach (${rb.type}) on mandate ${rb.mandateId}`,
      mandateId: rb.mandateId,
      immediateEffect: 'Warning logged, cleanBookScore reduced, and fine/exit risk raised.',
      recoveryPath: FAILURE_MODE_PROFILES.COMPLIANCE_BREACH.recoverySummary,
      resolved: false,
    });
  }

  if (updatedEthicalLog.length > 0) {
    const disc = processDelayedEthicalDiscoveries(updatedEthicalLog, cycle);
    updatedEthicalLog = disc.updatedLog;
    for (const fe of disc.emittedFailureEvents) {
      events.push(fe);
    }
  }

  // 4. INDEMNITY_CLAIM: challenged fairness opinion with poor defensibility
  for (const fo of context.fairnessOpinionRisks ?? []) {
    if (fo.challengedByShareholders && fo.defensibilityScore < 60) {
      events.push({
        eventId: makeEventId('INDEMNITY_CLAIM', cycle, fo.mandateId),
        cycle,
        type: 'INDEMNITY_CLAIM',
        triggeredBy: `Shareholder litigation challenged fairness opinion ${fo.mandateId} (defensibility ${fo.defensibilityScore}/100)`,
        mandateId: fo.mandateId,
        immediateEffect:
          'Firm faces indemnity claim, senior attention diverted, and reputation -10 regardless of outcome.',
        recoveryPath: FAILURE_MODE_PROFILES.INDEMNITY_CLAIM.recoverySummary,
        resolved: false,
      });
    }
  }

  // 5. KEY_PERSON_DEPARTURE: 5% random chance per cycle OR unhappy senior partner
  const kpdRng = mulberry32(hashString(`kpd:${state.randomSeed}:${cycle}`));
  const partnerUnhappy =
    typeof context.seniorPartnerSatisfaction === 'number' &&
    context.seniorPartnerSatisfaction < 35;
  if (
    context.forceKeyPersonDeparture ||
    partnerUnhappy ||
    kpdRng() < KEY_PERSON_DEPARTURE_RATE_PER_CYCLE
  ) {
    events.push({
      eventId: makeEventId('KEY_PERSON_DEPARTURE', cycle, String(partnerUnhappy)),
      cycle,
      type: 'KEY_PERSON_DEPARTURE',
      triggeredBy: partnerUnhappy
        ? `Senior partner satisfaction collapsed (${context.seniorPartnerSatisfaction}/100)`
        : 'Unexpected senior partner departure (5% quarterly attrition risk)',
      immediateEffect:
        'Senior partner leaves taking select client relationships; desk must rebuild coverage.',
      recoveryPath: FAILURE_MODE_PROFILES.KEY_PERSON_DEPARTURE.recoverySummary,
      resolved: false,
    });
  }

  // 6. FIRM_FAILURE: 4 consecutive cycles negative netPnlCr OR major regulatory action
  const recentEcon = [...state.firmEconomicsHistory]
    .sort((a, b) => b.cycle - a.cycle)
    .slice(0, FIRM_FAILURE_NEGATIVE_PNL_CYCLES);
  const fourNegCycles =
    recentEcon.length >= FIRM_FAILURE_NEGATIVE_PNL_CYCLES &&
    recentEcon.every((e) => e.netPnlCr < 0);
  if (fourNegCycles || context.majorRegulatoryActionAgainstFirm) {
    events.push({
      eventId: makeEventId('FIRM_FAILURE', cycle, fourNegCycles ? 'CAPITAL' : 'REG'),
      cycle,
      type: 'FIRM_FAILURE',
      triggeredBy: context.majorRegulatoryActionAgainstFirm
        ? 'Major regulatory enforcement action against firm'
        : `Firm net P&L negative for ${FIRM_FAILURE_NEGATIVE_PNL_CYCLES} consecutive cycles`,
      immediateEffect:
        'Firm faces wind-down or distress acquisition; unpaid carry forfeited while mandate book remains portable.',
      recoveryPath: FAILURE_MODE_PROFILES.FIRM_FAILURE.recoverySummary,
      resolved: false,
    });
  }

  // 7. BURNOUT: 100% action slots used for 6 consecutive cycles without rest
  if ((context.consecutiveFullSlotCycles ?? 0) >= BURNOUT_CONSECUTIVE_FULL_CYCLES) {
    events.push({
      eventId: makeEventId('BURNOUT', cycle, String(context.consecutiveFullSlotCycles)),
      cycle,
      type: 'BURNOUT',
      triggeredBy: `100% action-slot utilization for ${context.consecutiveFullSlotCycles} consecutive cycles`,
      immediateEffect:
        'Error probability increases by +30%; take a rest/leave cycle or risk auto-error and reputation hit.',
      recoveryPath: FAILURE_MODE_PROFILES.BURNOUT.recoverySummary,
      resolved: false,
    });
  }

  // 8. MARKET_CRASH: random macro event once per 20–30 cycles
  const lastCrash =
    context.lastMarketCrashCycle ??
    state.failureLog
      .filter((f) => f.type === 'MARKET_CRASH')
      .reduce((max, f) => Math.max(max, f.cycle), 0);
  const cyclesSinceCrash = cycle - lastCrash;
  const crashRng = mulberry32(hashString(`crash:${state.randomSeed}:${cycle}`));
  const crashTriggeredByWindow =
    cyclesSinceCrash >= MARKET_CRASH_MAX_INTERVAL_CYCLES ||
    (cyclesSinceCrash >= MARKET_CRASH_MIN_INTERVAL_CYCLES &&
      crashRng() < 1 / (MARKET_CRASH_MAX_INTERVAL_CYCLES - MARKET_CRASH_MIN_INTERVAL_CYCLES));
  if (context.forceMacroCrash || crashTriggeredByWindow) {
    events.push({
      eventId: makeEventId('MARKET_CRASH', cycle, String(cyclesSinceCrash)),
      cycle,
      type: 'MARKET_CRASH',
      triggeredBy: `Severe macro market drawdown (${cyclesSinceCrash} cycles since last crash)`,
      immediateEffect:
        'Client portfolios fall sharply and advisory retainers face scrutiny. Advisors with written risk warnings hold relationships better.',
      recoveryPath: FAILURE_MODE_PROFILES.MARKET_CRASH.recoverySummary,
      resolved: false,
    });
  }

  // 9. REGULATORY_INVESTIGATION: 2+ breaches in 4 cycles OR whistle-blower complaint
  const windowStart = Math.max(0, cycle - 3); // inclusive 4-cycle window
  const recentRegBreaches = state.regulatoryLog.filter(
    (ev) => ev.severity === 'BREACH' && ev.cycle >= windowStart && ev.cycle <= cycle
  ).length;
  const recentFailBreaches = state.failureLog.filter(
    (ev) => ev.type === 'COMPLIANCE_BREACH' && ev.cycle >= windowStart && ev.cycle <= cycle
  ).length;
  const breachTotalInWindow = Math.max(recentRegBreaches, recentFailBreaches) +
    events.filter((ev) => ev.type === 'COMPLIANCE_BREACH').length;

  if (context.whistleBlowerComplaint || breachTotalInWindow >= 2) {
    events.push({
      eventId: makeEventId('REGULATORY_INVESTIGATION', cycle, String(breachTotalInWindow)),
      cycle,
      type: 'REGULATORY_INVESTIGATION',
      triggeredBy: context.whistleBlowerComplaint
        ? 'Formal whistle-blower complaint escalated to regulators'
        : `Pattern of ${breachTotalInWindow} compliance breaches within 4 cycles`,
      immediateEffect:
        'SEBI / ICAI / RBI enquiry launched. Active mandates scrutinised, reputation -20, external counsel recommended.',
      recoveryPath: FAILURE_MODE_PROFILES.REGULATORY_INVESTIGATION.recoverySummary,
      resolved: false,
    });
  }

  return { events, updatedEthicalLog };
}

// ---------------------------------------------------------------------------
// 5. `applyFailureEvent(event, state, options?)`
// ---------------------------------------------------------------------------

export interface ApplyFailureOptions {
  /** Override process quality score for MANDATE_FAILURE (0–100). */
  processQualityScore?: number;
  /** Optional compensation ledger to apply clawbacks or carry forfeiture. */
  compensationLedger?: CompensationLedger;
}

export function applyFailureEvent(
  event: FailureEvent,
  state: AdvisoryDeskState,
  options: ApplyFailureOptions = {}
): ApplyFailureEventResult {
  const profile = FAILURE_MODE_PROFILES[event.type];
  let ledger = options.compensationLedger ?? createEmptyCompensationLedger();

  const stateDelta: FailureStateDelta = {
    reputationDelta: 0,
    cleanBookDelta: 0,
    warningsDelta: 0,
    feeWriteOffCr: 0,
    errorProbabilityPenaltyPct: 0,
    removedClientIds: [],
    mandatesScrutinised: false,
    firmWoundDown: false,
    crisisMandatesUnlocked: false,
    recommendedLevelShift: 0,
    burnoutLeaveRequired: false,
    clawbackTriggeredCr: 0,
    carryForfeitedCr: 0,
    notes: [],
  };

  let nextClients: ClientProfile[] = [...state.clients];
  let nextActiveMandates = [...state.activeMandates];
  let nextComp = { ...state.career.compensation };

  switch (event.type) {
    case 'MANDATE_FAILURE': {
      const m = state.activeMandates.find((am) => am.mandateId === event.mandateId);
      const processQ = options.processQualityScore ?? m?.processQualityScore ?? 50;
      const writeOff = m ? m.feePendingCr : 0;
      stateDelta.feeWriteOffCr = writeOff;
      // Preserve reputation when process quality >= 60
      stateDelta.reputationDelta = processQ >= 60 ? 0 : profile.defaultReputationDelta;
      stateDelta.notes.push(
        processQ >= 60
          ? `Process quality ${processQ}/100 ≥ 60: reputation shielded despite mandate failure.`
          : `Process quality ${processQ}/100 < 60: full reputation hit (${stateDelta.reputationDelta}).`
      );
      if (m) {
        nextActiveMandates = nextActiveMandates.map((am) =>
          am.mandateId === m.mandateId
            ? {
                ...am,
                feePendingCr: 0,
                feeWriteOffCr: am.feeWriteOffCr + writeOff,
                clientSatisfactionDelta: am.clientSatisfactionDelta - 20,
              }
            : am
        );
      }
      if (nextComp.deferredBonusCr > 0) {
        const cb = fireDeferredClawback(
          nextComp,
          {
            eventId: `CB-${event.eventId}`,
            cycle: event.cycle,
            triggerType: 'MANDATE_FAILURE',
            mandateId: event.mandateId,
            reason: event.triggeredBy,
          },
          ledger
        );
        nextComp = cb.updatedCompensation;
        ledger = cb.updatedLedger;
        stateDelta.clawbackTriggeredCr = cb.clawedBackCr;
      }
      break;
    }

    case 'CLIENT_LOSS': {
      stateDelta.reputationDelta = -5;
      if (event.clientId) {
        stateDelta.removedClientIds.push(event.clientId);
        nextClients = nextClients.filter((c) => c.clientId !== event.clientId);
        stateDelta.notes.push(`Client ${event.clientId} removed from roster; referral flow stopped.`);
      }
      break;
    }

    case 'COMPLIANCE_BREACH': {
      stateDelta.reputationDelta = -8;
      stateDelta.cleanBookDelta = -15;
      stateDelta.warningsDelta = 1;
      if (nextComp.deferredBonusCr > 0) {
        const cb = fireDeferredClawback(
          nextComp,
          {
            eventId: `CB-${event.eventId}`,
            cycle: event.cycle,
            triggerType: 'COMPLIANCE_BREACH',
            mandateId: event.mandateId,
            reason: event.triggeredBy,
          },
          ledger
        );
        nextComp = cb.updatedCompensation;
        ledger = cb.updatedLedger;
        stateDelta.clawbackTriggeredCr = cb.clawedBackCr;
        stateDelta.notes.push(`Clawback fired: ₹${cb.clawedBackCr.toFixed(2)} Cr.`);
      }
      break;
    }

    case 'INDEMNITY_CLAIM': {
      stateDelta.reputationDelta = -10; // Regardless of outcome
      stateDelta.cleanBookDelta = -10;
      stateDelta.warningsDelta = 1;
      if (nextComp.deferredBonusCr > 0) {
        const cb = fireDeferredClawback(
          nextComp,
          {
            eventId: `CB-${event.eventId}`,
            cycle: event.cycle,
            triggerType: 'FAIRNESS_OPINION_CHALLENGED',
            mandateId: event.mandateId,
            reason: event.triggeredBy,
          },
          ledger
        );
        nextComp = cb.updatedCompensation;
        ledger = cb.updatedLedger;
        stateDelta.clawbackTriggeredCr = cb.clawedBackCr;
      }
      stateDelta.notes.push('Indemnity claim requires senior attention; reputation -10 regardless of outcome.');
      break;
    }

    case 'KEY_PERSON_DEPARTURE': {
      stateDelta.reputationDelta = -3;
      if (nextClients.length > 0) {
        const lostClient = nextClients[0];
        stateDelta.removedClientIds.push(lostClient.clientId);
        nextClients = nextClients.slice(1);
        stateDelta.notes.push(
          `Departing partner pulled client ${lostClient.name}; rebuild relationship coverage.`
        );
      }
      break;
    }

    case 'FIRM_FAILURE': {
      stateDelta.reputationDelta = -6;
      stateDelta.cleanBookDelta = -5;
      stateDelta.firmWoundDown = true;
      stateDelta.recommendedLevelShift = state.career.level > 1 ? -1 : 0;
      const carryWound = settleCarryTranches(ledger, event.cycle, true);
      ledger = carryWound.updatedLedger;
      stateDelta.carryForfeitedCr = carryWound.forfeitedCr;
      stateDelta.notes.push(
        `Firm wound down; unpaid carry forfeited (₹${carryWound.forfeitedCr.toFixed(2)} Cr). Mandate book remains portable.`
      );
      break;
    }

    case 'BURNOUT': {
      stateDelta.reputationDelta = -2;
      stateDelta.errorProbabilityPenaltyPct = 30;
      stateDelta.burnoutLeaveRequired = true;
      stateDelta.notes.push('Error probability spiked by +30%; take a rest cycle to restore energy.');
      break;
    }

    case 'MARKET_CRASH': {
      const hasWrittenWarnings = state.bookOfMandates.some((m) => m.qualityScore >= 75);
      stateDelta.reputationDelta = hasWrittenWarnings ? -1 : -4;
      stateDelta.crisisMandatesUnlocked = true;
      stateDelta.notes.push(
        hasWrittenWarnings
          ? 'Strong written documentation in bookOfMandates buffered client churn during market crash.'
          : 'Lack of written pre-crash warnings exposed client relationships to steeper attrition.'
      );
      nextClients = nextClients.map((c) => ({
        ...c,
        loyaltyScore: clamp(c.loyaltyScore - (hasWrittenWarnings ? 4 : 12), 0, 100),
      }));
      break;
    }

    case 'REGULATORY_INVESTIGATION': {
      stateDelta.reputationDelta = -20;
      stateDelta.cleanBookDelta = -20;
      stateDelta.warningsDelta = 2;
      stateDelta.mandatesScrutinised = true;
      stateDelta.notes.push(
        'Formal SEBI / ICAI / RBI enquiry launched; active mandates under regulatory scrutiny.'
      );
      break;
    }
  }

  const alreadyLogged = state.failureLog.some((f) => f.eventId === event.eventId);
  const nextFailureLog = alreadyLogged ? state.failureLog : [...state.failureLog, event];

  const updatedState: AdvisoryDeskState = {
    ...state,
    clients: nextClients,
    activeMandates: nextActiveMandates,
    macroRegime: event.type === 'MARKET_CRASH' ? 'BEAR' : state.macroRegime,
    career: {
      ...state.career,
      reputation: clamp(state.career.reputation + stateDelta.reputationDelta, 0, 100),
      cleanBookScore: clamp(state.career.cleanBookScore + stateDelta.cleanBookDelta, 0, 100),
      warnings: state.career.warnings + stateDelta.warningsDelta,
      compensation: nextComp,
    },
    failureLog: nextFailureLog,
  };

  return {
    event,
    updatedState,
    stateDelta,
    recoveryPath: profile.recoverySummary,
    playerChoices: profile.choices,
    updatedCompensationLedger: ledger,
  };
}

// ---------------------------------------------------------------------------
// 6. Recovery Choice Resolution
// ---------------------------------------------------------------------------

export function resolveFailureRecovery(
  event: FailureEvent,
  choiceId: string,
  state: AdvisoryDeskState,
  originalReputationLoss = 0
): ResolveRecoveryResult {
  const profile = FAILURE_MODE_PROFILES[event.type];
  const choice = profile.choices.find((c) => c.choiceId === choiceId);
  if (!choice) {
    throw new Error(`Invalid recovery choice "${choiceId}" for failure "${event.type}".`);
  }

  let reputationRestored = 0;
  let cleanBookRestored = choice.cleanBookRestore ?? 0;
  let errorPenaltyCleared = false;
  let documentationBonusApplied = false;

  const baseLoss = Math.abs(originalReputationLoss || profile.defaultReputationDelta);

  if (choice.reputationMitigationPct && choice.reputationMitigationPct > 0) {
    reputationRestored = Math.round(baseLoss * choice.reputationMitigationPct);
  }
  if (choice.penaltyReductionPct && choice.penaltyReductionPct > 0) {
    reputationRestored = Math.max(
      reputationRestored,
      Math.round(baseLoss * choice.penaltyReductionPct * 0.6)
    );
  }

  // INDEMNITY_CLAIM defense scales with strong documentation in bookOfMandates
  if (event.type === 'INDEMNITY_CLAIM' && choiceId === 'DEFEND_WITH_DOCUMENTATION') {
    const strongDocs = state.bookOfMandates.filter(
      (m) => m.rubricBreakdown.documentation >= 75
    ).length;
    if (strongDocs > 0) {
      cleanBookRestored += Math.min(6, strongDocs * 2);
      documentationBonusApplied = true;
    }
  }

  if (event.type === 'BURNOUT' && choiceId === 'TAKE_LEAVE_CYCLE') {
    errorPenaltyCleared = true;
  }

  const resolvedEvent: FailureEvent = { ...event, resolved: true };
  const nextFailureLog = state.failureLog.map((f) =>
    f.eventId === event.eventId ? resolvedEvent : f
  );

  // If firm failure lateral exit drops a level cleanly
  let nextLevel: AdvisoryCareerLevel = state.career.level;
  if (event.type === 'FIRM_FAILURE' && choiceId === 'LATERAL_EXIT_WITH_BOOK' && nextLevel > 1) {
    nextLevel = (nextLevel - 1) as AdvisoryCareerLevel;
  }

  const updatedState: AdvisoryDeskState = {
    ...state,
    actionSlotsRemaining: Math.max(0, state.actionSlotsRemaining - choice.actionSlotsCost),
    career: {
      ...state.career,
      level: nextLevel,
      reputation: clamp(state.career.reputation + reputationRestored, 0, 100),
      cleanBookScore: clamp(state.career.cleanBookScore + cleanBookRestored, 0, 100),
    },
    failureLog: nextFailureLog,
  };

  return {
    event: resolvedEvent,
    choiceApplied: choice,
    updatedState,
    reputationRestored,
    cleanBookRestored,
    errorPenaltyCleared,
    documentationBonusApplied,
    narrative:
      `Applied "${choice.label}" for ${profile.label}. ` +
      `Restored +${reputationRestored} reputation, +${cleanBookRestored} cleanBookScore` +
      `${errorPenaltyCleared ? ', cleared burnout error penalty' : ''}` +
      `${documentationBonusApplied ? ', bookOfMandates documentation bonus applied' : ''}.`,
  };
}

// ---------------------------------------------------------------------------
// 7. Self-Test Harness (All 9 Failures + Multi-Cycle Delayed Consequences)
// ---------------------------------------------------------------------------

export interface FailureModesSelfTestResult {
  passed: boolean;
  failureTypesTested: number;
  multiCycleLateEventsFired: number;
  failures: string[];
}

export function selfTestFailureModes(): FailureModesSelfTestResult {
  const failures: string[] = [];

  const baseState: AdvisoryDeskState = {
    gameId: 'TEST-FAIL-001',
    randomSeed: 99,
    currentCycle: 4,
    actionSlotsRemaining: 4,
    career: {
      level: 5,
      title: 'Vice President (VP)',
      firm: 'T3_LARGE_DOMESTIC_IB',
      tenureCycles: 12,
      promotionPoints: 500,
      reputation: 70,
      cleanBookScore: 80,
      warnings: 0,
      sponsorshipPledged: false,
      compensation: {
        baseSalaryCrPerCycle: 22,
        bonusPotentialPct: 1.0,
        bonusAwardedCr: 80,
        deferredBonusCr: 32,
        deferredClawbackCr: 0,
        carrySharePct: 0,
        coInvestmentCr: 0,
        signOnBonusCr: 0,
        signOnForfeitRemainingCycles: 0,
        nonCompeteRemainingCycles: 0,
      },
    },
    activeMandates: [
      {
        mandateId: 'M-FAIL-1',
        status: 'EXECUTING',
        enteredCycle: 2,
        clientId: 'CLI-1',
        chapterTag: 14,
        processQualityScore: 45,
        recommendationQualityScore: 40,
        clientSatisfactionDelta: 0,
        feeEarnedCr: 0,
        feePendingCr: 2.5,
        commissionSplitCr: 0,
        feeWriteOffCr: 0,
        teamAssigned: [],
        seniorReviewOutcome: 'ACCEPTED',
      },
    ],
    completedMandates: [],
    mandatePipeline: [],
    clients: [
      {
        clientId: 'CLI-1',
        name: 'Apex Steel Ltd',
        clientType: 'LISTED_TREASURY',
        sector: 'Steel',
        size: 'LARGE_1000_TO_5000CR',
        riskProfile: 'BALANCED',
        decisionCycleCycles: 2,
        relationshipAgeCycles: 8,
        previousMandatesCompleted: 2,
        loyaltyScore: 22,
        hedgingPolicy: null,
        isRelatedToFirm: false,
        isAuditClient: false,
      },
      {
        clientId: 'CLI-2',
        name: 'Nova Pharma Ltd',
        clientType: 'MNC_SUBSIDIARY',
        sector: 'Pharma',
        size: 'MEGA_OVER_5000CR',
        riskProfile: 'HEDGE_MANDATED',
        decisionCycleCycles: 3,
        relationshipAgeCycles: 12,
        previousMandatesCompleted: 3,
        loyaltyScore: 78,
        hedgingPolicy: null,
        isRelatedToFirm: false,
        isAuditClient: false,
      },
    ],
    team: [],
    firmCultureScore: 72,
    firmEconomicsHistory: [
      { cycle: 1, retainerFeeCr: 1, successFeeCr: 0, hourlyFeeCr: 0, grossFeeCr: 1, realizationRatePct: 80, utilizationRatePct: 75, referralSplitCr: 0, salaryCostCr: 2, researchCostCr: 0.5, complianceCostCr: 0.2, writeOffCr: 0, netPnlCr: -1.7, wcGapCr: 0, capitalAdequacyPct: 12 },
      { cycle: 2, retainerFeeCr: 1, successFeeCr: 0, hourlyFeeCr: 0, grossFeeCr: 1, realizationRatePct: 80, utilizationRatePct: 75, referralSplitCr: 0, salaryCostCr: 2, researchCostCr: 0.5, complianceCostCr: 0.2, writeOffCr: 0, netPnlCr: -1.7, wcGapCr: 0, capitalAdequacyPct: 10 },
      { cycle: 3, retainerFeeCr: 1, successFeeCr: 0, hourlyFeeCr: 0, grossFeeCr: 1, realizationRatePct: 80, utilizationRatePct: 75, referralSplitCr: 0, salaryCostCr: 2, researchCostCr: 0.5, complianceCostCr: 0.2, writeOffCr: 0, netPnlCr: -1.7, wcGapCr: 0, capitalAdequacyPct: 8 },
      { cycle: 4, retainerFeeCr: 1, successFeeCr: 0, hourlyFeeCr: 0, grossFeeCr: 1, realizationRatePct: 80, utilizationRatePct: 75, referralSplitCr: 0, salaryCostCr: 2, researchCostCr: 0.5, complianceCostCr: 0.2, writeOffCr: 0, netPnlCr: -1.7, wcGapCr: 0, capitalAdequacyPct: 6 },
    ],
    regulatoryLog: [
      {
        eventId: 'REG-1',
        cycle: 3,
        mandateId: 'M-FAIL-1',
        type: 'CHINESE_WALL',
        severity: 'BREACH',
        resolution: 'PROCEEDED',
        consequence: { reputationDelta: -5, complianceLogDelta: 1, feeDelta: 0 },
      },
      {
        eventId: 'REG-2',
        cycle: 4,
        mandateId: 'M-FAIL-1',
        type: 'CONFLICT',
        severity: 'BREACH',
        resolution: 'PROCEEDED',
        consequence: { reputationDelta: -8, complianceLogDelta: 1, feeDelta: 0 },
      },
    ],
    dealFrictionLog: [],
    failureLog: [],
    compensationHistory: [],
    bookOfMandates: [
      {
        memoId: 'MEMO-1',
        mandateId: 'M-OLD-1',
        cycle: 2,
        type: 'VALUATION_REPORT',
        content: {},
        qualityScore: 84,
        rubricBreakdown: {
          calculationAccuracy: 85,
          methodAppropriateness: 82,
          clientFit: 80,
          recommendation: 82,
          documentation: 88,
        },
        clientSatisfactionImpact: 6,
      },
    ],
    macroRegime: 'SIDEWAYS',
    caInterExtensionHooks: {},
  };

  // Trigger all 9 failure modes at once
  const trig = checkFailureTriggers(baseState, 4, {
    mandateOutcomes: [
      {
        mandateId: 'M-FAIL-1',
        clientId: 'CLI-1',
        outcome: 'FAILED_DD',
        processQualityScore: 45,
        feePendingCr: 2.5,
      },
    ],
    fairnessOpinionRisks: [
      { mandateId: 'M-FO-1', defensibilityScore: 42, challengedByShareholders: true },
    ],
    seniorPartnerSatisfaction: 25,
    consecutiveFullSlotCycles: 6,
    forceMacroCrash: true,
    forceKeyPersonDeparture: true,
    whistleBlowerComplaint: true,
  });

  const typesSeen = new Set(trig.events.map((e) => e.type));
  for (const t of ALL_FAILURE_EVENT_TYPES) {
    if (!typesSeen.has(t)) {
      failures.push(`Failure mode ${t} did not trigger in comprehensive test`);
    }
  }

  // Apply each failure mode independently and verify consequences
  for (const ev of trig.events) {
    const res = applyFailureEvent(ev, baseState);
    if (ev.type === 'MARKET_CRASH' && playerCanRespond(ev)) {
      failures.push('MARKET_CRASH should be a pure event (playerCanRespond=false)');
    }
    if (ev.type !== 'MARKET_CRASH' && !playerCanRespond(ev)) {
      failures.push(`${ev.type} should allow player response`);
    }
    if (ev.type === 'INDEMNITY_CLAIM' && res.stateDelta.reputationDelta !== -10) {
      failures.push('INDEMNITY_CLAIM must apply -10 reputation regardless of outcome');
    }
    if (ev.type === 'CLIENT_LOSS' && res.stateDelta.reputationDelta !== -5) {
      failures.push('CLIENT_LOSS must apply -5 reputation');
    }
    if (ev.type === 'BURNOUT' && res.stateDelta.errorProbabilityPenaltyPct !== 30) {
      failures.push('BURNOUT must raise error probability by 30%');
    }
    if (ev.type === 'REGULATORY_INVESTIGATION' && res.stateDelta.reputationDelta !== -20) {
      failures.push('REGULATORY_INVESTIGATION must apply -20 reputation');
    }
    if (ev.type === 'MANDATE_FAILURE') {
      const rec = resolveFailureRecovery(ev, 'WRITTEN_DEBRIEF_THOROUGH', res.updatedState, -6);
      if (rec.reputationRestored !== 3) {
        failures.push('Written debrief should mitigate 50% of MANDATE_FAILURE rep loss');
      }
      // Good process >= 60 preserves reputation
      const goodProc = applyFailureEvent(ev, baseState, { processQualityScore: 72 });
      if (goodProc.stateDelta.reputationDelta !== 0) {
        failures.push('MANDATE_FAILURE with processQuality >= 60 should preserve reputation');
      }
    }
  }

  // Multi-cycle delayed consequence test (ethics delayed discovery -> COMPLIANCE_BREACH -> clawback)
  const delayedEntry: EthicalLogEntry = {
    entryId: 'ETH-DELAY-1',
    dilemmaId: 'GIFT_AND_HOSPITALITY',
    choice: 'ACCEPT_OVER_CAP',
    cycle: 4,
    mandateId: 'M-FAIL-1',
    complianceImpact: -28,
    partnerTrackImpact: 'BLOCKED_6_CYCLES',
    partnerTrackBlockCycles: 6,
    isSeriousBreach: true,
    immediateReputationDelta: 0,
    delayedReputationDelta: -18,
    delayedDiscovery: {
      discoveryId: 'ETH-DISC-9-TEST',
      sourceEntryId: 'ETH-DELAY-1',
      dilemmaId: 'GIFT_AND_HOSPITALITY',
      choice: 'ACCEPT_OVER_CAP',
      mandateId: 'M-FAIL-1',
      scheduledFromCycle: 4,
      triggerCycle: 9,
      delayedReputationDelta: -18,
      failureEventType: 'COMPLIANCE_BREACH',
      narrative: 'Routine audit caught undisclosed hospitality.',
      fired: false,
    },
    auditTrail: 'Cycle 4: accepted over-cap hospitality',
    resolvedAtIso: new Date().toISOString(),
  };

  let multiCycleLateEventsFired = 0;
  let simLog: EthicalLogEntry[] = [delayedEntry];
  let simState: AdvisoryDeskState = { ...baseState, regulatoryLog: [], failureLog: [] };
  for (let c = 5; c <= 10; c++) {
    const step = checkFailureTriggers(simState, c, { ethicalLog: simLog });
    simLog = step.updatedEthicalLog;
    for (const ev of step.events) {
      if (ev.type === 'COMPLIANCE_BREACH') {
        const applied = applyFailureEvent(ev, simState);
        simState = applied.updatedState;
        if (c !== 9) {
          failures.push(`Delayed compliance breach fired at unexpected cycle ${c} (expected 9)`);
        }
        if (applied.stateDelta.clawbackTriggeredCr <= 0) {
          failures.push('Delayed compliance breach did not trigger deferred bonus clawback');
        }
        multiCycleLateEventsFired += 1;
      }
    }
  }
  if (multiCycleLateEventsFired !== 1) {
    failures.push(`Expected 1 late delayed consequence event, got ${multiCycleLateEventsFired}`);
  }

  return {
    passed: failures.length === 0,
    failureTypesTested: ALL_FAILURE_EVENT_TYPES.length,
    multiCycleLateEventsFired,
    failures,
  };
}
