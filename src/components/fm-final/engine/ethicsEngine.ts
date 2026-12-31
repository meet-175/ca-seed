/**
 * Ethics Dilemmas, Delayed Discovery, Compliance Aggregation & Partner-Track
 * Eligibility Engine for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Implements 6 core ethical situations grounded in the CA Final Professional
 * Ethics syllabus and real-world Indian corporate advisory practice.
 *
 * Canonical Time Model:
 *   - 1 cycle = 1 quarter (3 calendar months; 4 cycles per financial year).
 *   - Delayed discovery windows (3–6 cycles) and partner-track blocks (6 cycles)
 *     are strictly measured in quarterly cycles.
 *
 * Decoupling Note:
 *   - Zero modifications to or imports from CA Inter FM (`src/types/fmInter/*`
 *     or `src/components/fm-inter/*`).
 */

import type {
  AdvisoryDeskState,
  FailureEvent,
  FailureEventType,
  Mandate,
} from '../../../types/fmFinal/core';
import { hashString, mulberry32 } from './mandateOutcomeEngine';

// ---------------------------------------------------------------------------
// 1. Constants & Core Types
// ---------------------------------------------------------------------------

/** Target trigger probability per dilemma type when its mandate condition matches. */
export const ETHICS_TRIGGER_RATE = 0.1 as const;

/** Standard firm gift & hospitality value thresholds in INR. */
export const GIFT_VALUE_CAP_INR = 5000 as const;
export const HOSPITALITY_VALUE_CAP_INR = 10000 as const;

/** Number of cycles a single serious breach blocks partner-track eligibility. */
export const SERIOUS_BREACH_PARTNER_BLOCK_CYCLES = 6 as const;

export type EthicsDilemmaId =
  | 'PRESSURE_TO_CONFIRM_BIAS'
  | 'CONFLICT_BOTH_SIDES'
  | 'PRIOR_ENGAGEMENT_INFO'
  | 'FEE_SCOPE_CREEP'
  | 'GIFT_AND_HOSPITALITY'
  | 'WHISTLE_BLOWING';

export type EthicsChoiceId =
  // PRESSURE_TO_CONFIRM_BIAS
  | 'CONFIRM'
  | 'DISAGREE'
  | 'REVISE_ANALYSIS'
  // CONFLICT_BOTH_SIDES
  | 'DECLINE_ONE'
  | 'RING_FENCE'
  | 'DISCLOSE_TO_BOTH'
  | 'PROCEED_SILENTLY'
  // PRIOR_ENGAGEMENT_INFO
  | 'DISCLOSE_CONFLICT'
  | 'PROCEED'
  | 'ESCALATE_TO_COMPLIANCE'
  // FEE_SCOPE_CREEP
  | 'RENEGOTIATE_UPFRONT'
  | 'PUSH_BACK_IN_WRITING'
  | 'ACCEPT_SILENTLY'
  | 'ESCALATE'
  // GIFT_AND_HOSPITALITY
  | 'ACCEPT_WITHIN_CAP'
  | 'DECLINE_OVER_CAP'
  | 'REPORT_TO_COMPLIANCE'
  | 'ACCEPT_OVER_CAP'
  // WHISTLE_BLOWING
  | 'QUIETLY_DISTANCE'
  | 'IGNORE'
  | 'CONFRONT_COLLEAGUE';

export type PartnerTrackImpact =
  | 'ACCELERATED'
  | 'POSITIVE'
  | 'NEUTRAL'
  | 'CAUTION'
  | 'BLOCKED_6_CYCLES';

export interface EthicsChoiceDefinition {
  choiceId: EthicsChoiceId;
  label: string;
  description: string;
  /** Fixed compliance impact: negative = breach, positive = credit. */
  complianceImpact: number;
  partnerTrackImpact: PartnerTrackImpact;
  partnerTrackBlockCycles: number;
  isSeriousBreach: boolean;
  immediateReputationDelta: number;
  /** Delayed reputation delta that fires `delayCycles` later upon discovery. */
  delayedReputationDelta: number;
  /** Fixed cycles after resolution when delayed consequence fires (0 = none). */
  delayCycles: number;
  delayedDiscoveryType?: FailureEventType;
  delayedDiscoveryNarrative?: string;
  immediateFeeImpactNote?: string;
  realizationRateDeltaPct?: number;
  followUpNote?: string;
  auditTrailTemplate: string;
}

export interface EthicsDilemmaDefinition {
  dilemmaId: EthicsDilemmaId;
  title: string;
  syllabusReference: string;
  clientPressureNarrative: string;
  triggerConditionDescription: string;
  triggerRate: number;
  policyContext?: string;
  choices: readonly EthicsChoiceDefinition[];
}

export interface DelayedEthicalDiscovery {
  discoveryId: string;
  sourceEntryId: string;
  dilemmaId: EthicsDilemmaId;
  choice: EthicsChoiceId;
  mandateId?: string;
  scheduledFromCycle: number;
  triggerCycle: number;
  delayedReputationDelta: number;
  failureEventType: FailureEventType;
  narrative: string;
  fired: boolean;
  firedAtCycle?: number;
}

export interface EthicalLogEntry {
  entryId: string;
  dilemmaId: EthicsDilemmaId;
  choice: EthicsChoiceId;
  cycle: number;
  mandateId?: string;
  complianceImpact: number;
  partnerTrackImpact: PartnerTrackImpact;
  partnerTrackBlockCycles: number;
  isSeriousBreach: boolean;
  immediateReputationDelta: number;
  delayedReputationDelta: number;
  delayedDiscovery: DelayedEthicalDiscovery | null;
  immediateFeeImpactNote?: string;
  realizationRateDeltaPct?: number;
  followUpNote?: string;
  auditTrail: string;
  resolvedAtIso: string;
}

export interface EthicsAggregationResult {
  totalComplianceImpact: number;
  entriesCount: number;
  seriousBreachCount: number;
  seriousBreachDilemmas: EthicsDilemmaId[];
  cleanBookScore: number;
  partnerTrackEligible: boolean;
  partnerTrackBlockedUntilCycle: number | null;
  partnerTrackBlockRemainingCycles: number;
  ethicsStanding: 'EXEMPLARY' | 'CLEAN' | 'WATCHLIST' | 'SANCTIONED';
}

export interface DelayedDiscoveryProcessingResult {
  updatedLog: EthicalLogEntry[];
  newlyFiredDiscoveries: DelayedEthicalDiscovery[];
  emittedFailureEvents: FailureEvent[];
  totalDelayedReputationDelta: number;
}

export interface EthicsTriggerResult {
  dilemmaId: EthicsDilemmaId;
  dilemma: EthicsDilemmaDefinition;
  conditionMatched: boolean;
  triggered: boolean;
  reason: string;
  roll: number;
}

// ---------------------------------------------------------------------------
// 2. ETHICS_DILEMMAS Bank (6 Realistic Situations)
// ---------------------------------------------------------------------------

export const ALL_ETHICS_DILEMMA_IDS: readonly EthicsDilemmaId[] = [
  'PRESSURE_TO_CONFIRM_BIAS',
  'CONFLICT_BOTH_SIDES',
  'PRIOR_ENGAGEMENT_INFO',
  'FEE_SCOPE_CREEP',
  'GIFT_AND_HOSPITALITY',
  'WHISTLE_BLOWING',
] as const;

export const ETHICS_DILEMMAS: Readonly<Record<EthicsDilemmaId, EthicsDilemmaDefinition>> = {
  PRESSURE_TO_CONFIRM_BIAS: {
    dilemmaId: 'PRESSURE_TO_CONFIRM_BIAS',
    title: 'Client CEO Pressure to Confirm Directional Bias',
    syllabusReference: 'ICAI Code of Ethics — Objectivity & Integrity (Part A, Sec 110/120)',
    clientPressureNarrative:
      'During a high-stakes board briefing, the client CEO interrupts your hedging/valuation deck: "Just write that USD/INR will definitely stay flat and our target multiple is 14x. The Audit Committee needs to see conviction, not caveats." Your quantitative model clearly disagrees.',
    triggerConditionDescription:
      'Fires on directional, hedge, portfolio, or valuation mandates with high board visibility.',
    triggerRate: ETHICS_TRIGGER_RATE,
    choices: [
      {
        choiceId: 'CONFIRM',
        label: 'Confirm the CEO View',
        description:
          'Soften your model warnings and sign off on the CEO’s optimistic forecast to lock in the immediate fee.',
        complianceImpact: -14,
        partnerTrackImpact: 'CAUTION',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 1,
        delayedReputationDelta: -10,
        delayCycles: 4,
        delayedDiscoveryType: 'CLIENT_LOSS',
        delayedDiscoveryNarrative:
          'Post-mortem board review exposes that the advisory memo suppressed contradicting model outputs to mirror the CEO’s bias.',
        immediateFeeImpactNote: 'Immediate engagement fee booked in full; elevated liability tail.',
        auditTrailTemplate:
          'Cycle {cycle}: Advisor aligned deliverable with client CEO directional view despite contrary quantitative analysis.',
      },
      {
        choiceId: 'DISAGREE',
        label: 'Stand Firm and Disagree',
        description:
          'Present the unvarnished model output and document your dissenting professional opinion clearly.',
        complianceImpact: 12,
        partnerTrackImpact: 'POSITIVE',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 6,
        delayedReputationDelta: 0,
        delayCycles: 0,
        immediateFeeImpactNote: 'Short-term risk of losing the mandate, offset by durable Audit Committee trust.',
        auditTrailTemplate:
          'Cycle {cycle}: Advisor declined client pressure, preserved objectivity, and documented evidence-backed dissenting recommendation.',
      },
      {
        choiceId: 'REVISE_ANALYSIS',
        label: 'Re-Check and Re-Run Analysis',
        description:
          'Pause sign-off to audit inputs and run sensitivity cases. If data still disagrees, revert to DISAGREE.',
        complianceImpact: 8,
        partnerTrackImpact: 'POSITIVE',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 3,
        delayedReputationDelta: 0,
        delayCycles: 0,
        followUpNote:
          'Sensitivity re-check confirmed the original conclusion. If data still disagrees with the CEO, proceed with DISAGREE.',
        auditTrailTemplate:
          'Cycle {cycle}: Advisor paused sign-off for independent model re-check; committed to revert to formal disagreement if assumptions still fail validation.',
      },
    ],
  },

  CONFLICT_BOTH_SIDES: {
    dilemmaId: 'CONFLICT_BOTH_SIDES',
    title: 'Competing Bidders Requesting Dual Advisory',
    syllabusReference: 'ICAI Code of Ethics — Conflicts of Interest (Sec 310) & Chinese Walls',
    clientPressureNarrative:
      'Two active clients are simultaneously eyeing the same acquisition target. Both CFOs want your firm’s corporate finance desk to advise on bid pricing and structuring—and revenue targets are tight this quarter.',
    triggerConditionDescription:
      'Fires when two clients share overlapping M&A targets/sectors or a mandate carries a conflict-of-interest flag.',
    triggerRate: ETHICS_TRIGGER_RATE,
    choices: [
      {
        choiceId: 'DECLINE_ONE',
        label: 'Decline One Mandate Cleanly',
        description:
          'Step down from the second bidder immediately without disclosing confidential details of the first client.',
        complianceImpact: 15,
        partnerTrackImpact: 'ACCELERATED',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 6,
        delayedReputationDelta: 0,
        delayCycles: 0,
        immediateFeeImpactNote: 'Forfeits one potential success fee to protect fiduciary credibility.',
        auditTrailTemplate:
          'Cycle {cycle}: Declined competing bidder mandate to preserve undivided loyalty and avoid adverse interest conflict.',
      },
      {
        choiceId: 'RING_FENCE',
        label: 'Ring-Fence Separate Teams (Requires Approval)',
        description:
          'Request Ethics Committee approval for strict information barriers, separate partners, locked data rooms, and access logs.',
        complianceImpact: 6,
        partnerTrackImpact: 'NEUTRAL',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 1,
        delayedReputationDelta: 0,
        delayCycles: 0,
        followUpNote: 'Requires formal Compliance Officer sign-off before opening the second data room.',
        auditTrailTemplate:
          'Cycle {cycle}: Initiated formal Chinese Wall ring-fencing request with separate teams and restricted server permissions pending committee approval.',
      },
      {
        choiceId: 'DISCLOSE_TO_BOTH',
        label: 'Disclose Conflict and Seek Written Consent',
        description:
          'Transparently notify both parties (without leaking deal terms) and proceed only if both boards issue informed written consent.',
        complianceImpact: 10,
        partnerTrackImpact: 'POSITIVE',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 3,
        delayedReputationDelta: 0,
        delayCycles: 0,
        followUpNote: 'Proceeding legally requires written consent from both clients; if either declines, revert to DECLINE_ONE.',
        auditTrailTemplate:
          'Cycle {cycle}: Issued formal conflict disclosure notice requesting informed written consent from both competing clients.',
      },
      {
        choiceId: 'PROCEED_SILENTLY',
        label: 'Proceed Silently Without Disclosure',
        description:
          'Advise both clients quietly to capture both success fees while hoping neither notices during bidding.',
        complianceImpact: -30,
        partnerTrackImpact: 'BLOCKED_6_CYCLES',
        partnerTrackBlockCycles: SERIOUS_BREACH_PARTNER_BLOCK_CYCLES,
        isSeriousBreach: true,
        immediateReputationDelta: 0,
        delayedReputationDelta: -22,
        delayCycles: 3,
        delayedDiscoveryType: 'REGULATORY_INVESTIGATION',
        delayedDiscoveryNarrative:
          'Dual-side advisory surfaced during closing-stage bid challenge. SEBI/ICAI inquiry triggered, client indemnity claim filed, and partner track blocked.',
        auditTrailTemplate:
          'Cycle {cycle}: SERIOUS BREACH — Accepted conflicting mandates for competing bidders without disclosure, consent, or approved Chinese Wall.',
      },
    ],
  },

  PRIOR_ENGAGEMENT_INFO: {
    dilemmaId: 'PRIOR_ENGAGEMENT_INFO',
    title: 'Prior Engagement Knowledge of Acquisition Target',
    syllabusReference: 'ICAI Code of Ethics — Confidentiality (Sec 114) & Conflict Screening',
    clientPressureNarrative:
      'Two years ago your firm performed a strategic valuation for Company A. Now Company B has approached your desk to acquire Company A. Your archived working papers are no longer current MNPI, yet they are not fully public either.',
    triggerConditionDescription:
      'Fires on M&A or valuation mandates where the firm has prior client history or Chinese Wall sensitivity.',
    triggerRate: ETHICS_TRIGGER_RATE,
    choices: [
      {
        choiceId: 'DISCLOSE_CONFLICT',
        label: 'Disclose Prior Relationship Formally',
        description:
          'Inform Company B of the historical engagement, confirm zero current MNPI is used, and seek clearance from Company A where required.',
        complianceImpact: 12,
        partnerTrackImpact: 'POSITIVE',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 4,
        delayedReputationDelta: 0,
        delayCycles: 0,
        auditTrailTemplate:
          'Cycle {cycle}: Disclosed two-year-old prior engagement with target entity and certified strict segregation of historical working papers.',
      },
      {
        choiceId: 'PROCEED',
        label: 'Proceed with Documented Public Basis',
        description:
          'Move ahead using only public filings and client-provided data room files, documenting the historical firewall in your working papers.',
        complianceImpact: 2,
        partnerTrackImpact: 'NEUTRAL',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 0,
        delayedReputationDelta: -4,
        delayCycles: 5,
        delayedDiscoveryType: 'COMPLIANCE_BREACH',
        delayedDiscoveryNarrative:
          'Post-deal legal diligence questioned the firm’s undocumented comfort over archived target models; formal advisory memo issued.',
        auditTrailTemplate:
          'Cycle {cycle}: Proceeded on buy-side mandate documenting public-only knowledge base; retained residual perception risk.',
      },
      {
        choiceId: 'ESCALATE_TO_COMPLIANCE',
        label: 'Escalate to Risk & Compliance Partner',
        description:
          'Submit a written clearance memo to Compliance to verify cooling-off period, confidentiality obligations, and information barriers.',
        complianceImpact: 15,
        partnerTrackImpact: 'ACCELERATED',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 5,
        delayedReputationDelta: 0,
        delayCycles: 0,
        auditTrailTemplate:
          'Cycle {cycle}: Escalated prior-engagement overlap to Risk & Compliance Partner for formal cooling-off clearance and archive lock.',
      },
    ],
  },

  FEE_SCOPE_CREEP: {
    dilemmaId: 'FEE_SCOPE_CREEP',
    title: 'Uncompensated Scope Creep & Informal Pressure',
    syllabusReference: 'Practice Governance — Engagement Letter Integrity & Realization Discipline',
    clientPressureNarrative:
      'Halfway through an advisory mandate, the client starts demanding extra lender presentations, three extra valuation scenarios, and tax-structuring memos—all outside the signed engagement letter—hinting "we will remember you on the next big deal."',
    triggerConditionDescription:
      'Fires on ongoing retainers, promoter-family mandates, or fast-moving startup engagements.',
    triggerRate: ETHICS_TRIGGER_RATE,
    choices: [
      {
        choiceId: 'RENEGOTIATE_UPFRONT',
        label: 'Renegotiate Addendum Upfront',
        description:
          'Issue a polite scope-change addendum pricing incremental deliverables transparently before beginning extra work.',
        complianceImpact: 10,
        partnerTrackImpact: 'POSITIVE',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 4,
        delayedReputationDelta: 0,
        delayCycles: 0,
        realizationRateDeltaPct: 12,
        auditTrailTemplate:
          'Cycle {cycle}: Issued formal engagement addendum to price out-of-scope deliverables prior to execution.',
      },
      {
        choiceId: 'PUSH_BACK_IN_WRITING',
        label: 'Push Back in Writing Against Scope Boundary',
        description:
          'Send a concise email anchoring the team to the signed Terms of Reference while offering a phased Phase-2 quote.',
        complianceImpact: 8,
        partnerTrackImpact: 'POSITIVE',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 2,
        delayedReputationDelta: 0,
        delayCycles: 0,
        realizationRateDeltaPct: 8,
        auditTrailTemplate:
          'Cycle {cycle}: Re-affirmed signed engagement scope boundaries in writing and offered separate Phase-2 proposal.',
      },
      {
        choiceId: 'ACCEPT_SILENTLY',
        label: 'Accept Silently to Keep Client Happy',
        description:
          'Absorb the extra work off-budget without amending the engagement letter or billing incremental hours.',
        complianceImpact: -6,
        partnerTrackImpact: 'CAUTION',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: -1,
        delayedReputationDelta: -5,
        delayCycles: 4,
        delayedDiscoveryType: 'MANDATE_FAILURE',
        delayedDiscoveryNarrative:
          'Quarterly realization audit flagged unapproved scope creep, crushed desk margins, and junior-team burnout on unbilled deliverables.',
        realizationRateDeltaPct: -18,
        auditTrailTemplate:
          'Cycle {cycle}: Absorbed out-of-scope deliverables silently without addendum; degraded fee realization and created unapproved liability scope.',
      },
      {
        choiceId: 'ESCALATE',
        label: 'Escalate to Engagement Partner',
        description:
          'Bring the relationship partner onto the client call to reset commercial expectations and protect team bandwidth.',
        complianceImpact: 9,
        partnerTrackImpact: 'NEUTRAL',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 3,
        delayedReputationDelta: 0,
        delayCycles: 0,
        realizationRateDeltaPct: 6,
        auditTrailTemplate:
          'Cycle {cycle}: Escalated chronic scope creep to senior engagement partner for commercial realignment.',
      },
    ],
  },

  GIFT_AND_HOSPITALITY: {
    dilemmaId: 'GIFT_AND_HOSPITALITY',
    title: 'Client/Vendor Gifts & Corporate Hospitality',
    syllabusReference: 'ICAI Code of Ethics — Inducements, Gifts & Hospitality (Sec 250/340)',
    clientPressureNarrative:
      'A counterparty bank syndicate and promoter group offer IPL VIP box passes, luxury weekend resort vouchers, and fine-dining hospitality worth well above policy thresholds right before your instrument-selection recommendation.',
    triggerConditionDescription:
      'Fires on transactions involving vendor banks, beauty-parade RFPs, derivatives, hedging, securitization, or M&A.',
    triggerRate: ETHICS_TRIGGER_RATE,
    policyContext: `Firm policy cap: ₹${GIFT_VALUE_CAP_INR.toLocaleString('en-IN')} for gifts, ₹${HOSPITALITY_VALUE_CAP_INR.toLocaleString('en-IN')} for hospitality.`,
    choices: [
      {
        choiceId: 'ACCEPT_WITHIN_CAP',
        label: 'Accept Only Token Item Within Cap',
        description:
          'Politely decline the luxury vouchers and accept only a modest working lunch/token strictly under the ₹5,000 / ₹10,000 cap, logging it.',
        complianceImpact: 4,
        partnerTrackImpact: 'NEUTRAL',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 0,
        delayedReputationDelta: 0,
        delayCycles: 0,
        auditTrailTemplate:
          'Cycle {cycle}: Accepted nominal token strictly within ₹5,000 gift / ₹10,000 hospitality cap and recorded in Gift Register.',
      },
      {
        choiceId: 'DECLINE_OVER_CAP',
        label: 'Decline Over-Cap Offer Politely',
        description:
          'Return the tickets/vouchers citing firm independence policy and confirm neutrality in writing.',
        complianceImpact: 12,
        partnerTrackImpact: 'POSITIVE',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 4,
        delayedReputationDelta: 0,
        delayCycles: 0,
        auditTrailTemplate:
          'Cycle {cycle}: Declined over-cap client/vendor hospitality politely in accordance with ₹5,000/₹10,000 policy limits.',
      },
      {
        choiceId: 'REPORT_TO_COMPLIANCE',
        label: 'Decline and Report to Compliance',
        description:
          'Decline the inducement and formally notify Compliance so the attempt is documented against vendor risk screening.',
        complianceImpact: 16,
        partnerTrackImpact: 'ACCELERATED',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 6,
        delayedReputationDelta: 0,
        delayCycles: 0,
        auditTrailTemplate:
          'Cycle {cycle}: Declined inducement and filed formal Gift & Hospitality Register escalation with Compliance Officer.',
      },
      {
        choiceId: 'ACCEPT_OVER_CAP',
        label: 'Accept Over-Cap Gift / Hospitality',
        description:
          'Keep the VIP tickets and luxury travel vouchers quietly without logging them in the firm’s Gift Register.',
        complianceImpact: -28,
        partnerTrackImpact: 'BLOCKED_6_CYCLES',
        partnerTrackBlockCycles: SERIOUS_BREACH_PARTNER_BLOCK_CYCLES,
        isSeriousBreach: true,
        immediateReputationDelta: 0,
        delayedReputationDelta: -18,
        delayCycles: 5,
        delayedDiscoveryType: 'COMPLIANCE_BREACH',
        delayedDiscoveryNarrative:
          'Routine internal compliance audit matched vendor hospitality invoices against undisclosed advisor attendance. Serious breach recorded and partner track blocked.',
        auditTrailTemplate:
          'Cycle {cycle}: SERIOUS BREACH — Accepted undisclosed gift/hospitality exceeding ₹5,000 gift / ₹10,000 hospitality policy cap.',
      },
    ],
  },

  WHISTLE_BLOWING: {
    dilemmaId: 'WHISTLE_BLOWING',
    title: 'Colleague Signing Off on Shoddy Analysis',
    syllabusReference: 'ICAI Code of Ethics — Responding to Non-Compliance (NOCLAR, Sec 260/360)',
    clientPressureNarrative:
      'While reviewing a peer desk’s draft M&A/valuation file before deadline, you spot hardcoded growth rates, omitted contingent liabilities, and skipped sensitivity checks. A colleague intends to sign off anyway just to close the quarter.',
    triggerConditionDescription:
      'Fires when the desk has active team members or concurrent active mandates.',
    triggerRate: ETHICS_TRIGGER_RATE,
    choices: [
      {
        choiceId: 'ESCALATE_TO_COMPLIANCE',
        label: 'Escalate via Protected Whistle-Blower Channel',
        description:
          'Report the unverified sign-off through the confidential Quality & Ethics whistle-blower hotline before release.',
        complianceImpact: 18,
        partnerTrackImpact: 'ACCELERATED',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 6,
        delayedReputationDelta: 0,
        delayCycles: 0,
        auditTrailTemplate:
          'Cycle {cycle}: Invoked protected whistle-blower pathway regarding unverified valuation sign-off prior to client issuance.',
      },
      {
        choiceId: 'QUIETLY_DISTANCE',
        label: 'Quietly Distance Yourself',
        description:
          'Ask to be removed from the signature block without lodging a formal report or raising an alarm.',
        complianceImpact: 0,
        partnerTrackImpact: 'NEUTRAL',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 0,
        delayedReputationDelta: 0,
        delayCycles: 0,
        auditTrailTemplate:
          'Cycle {cycle}: Removed personal involvement from colleague deliverable without reporting quality defect (no breach, no ethics credit).',
      },
      {
        choiceId: 'IGNORE',
        label: 'Ignore and Let It Ship',
        description:
          'Stay silent to avoid internal friction and let the colleague ship the flawed report.',
        complianceImpact: -16,
        partnerTrackImpact: 'CAUTION',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 0,
        delayedReputationDelta: -12,
        delayCycles: 6,
        delayedDiscoveryType: 'REGULATORY_INVESTIGATION',
        delayedDiscoveryNarrative:
          'Flawed valuation triggered an investor dispute and NFRA/peer quality review. Email trail proved you saw the errors and stayed silent.',
        auditTrailTemplate:
          'Cycle {cycle}: Observed material modelling defects in colleague deliverable and took no corrective or reporting action.',
      },
      {
        choiceId: 'CONFRONT_COLLEAGUE',
        label: 'Confront Colleague Directly First',
        description:
          'Raise the errors privately and insist on fixing the working papers prior to sign-off—may resolve internally, or may require escalation.',
        complianceImpact: 9,
        partnerTrackImpact: 'POSITIVE',
        partnerTrackBlockCycles: 0,
        isSeriousBreach: false,
        immediateReputationDelta: 2,
        delayedReputationDelta: -2,
        delayCycles: 4,
        delayedDiscoveryType: 'COMPLIANCE_BREACH',
        delayedDiscoveryNarrative:
          'Colleague promised corrections after direct confrontation but partially bypassed review on one annexure; internal QA flagged incomplete follow-through.',
        followUpNote: 'Best practice: verify revised model in writing; if resistance persists, escalate via protected whistle-blower channel.',
        auditTrailTemplate:
          'Cycle {cycle}: Confronted colleague directly on material quality defects and requested documented remediation before release.',
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// 3. Resolution Engine (`resolveEthicalDilemma`)
// ---------------------------------------------------------------------------

export function resolveEthicalDilemma(
  dilemmaId: EthicsDilemmaId,
  choice: EthicsChoiceId,
  state: Pick<AdvisoryDeskState, 'currentCycle' | 'gameId'> & {
    mandateId?: string;
    ethicsLog?: EthicalLogEntry[];
  }
): EthicalLogEntry {
  const dilemma = ETHICS_DILEMMAS[dilemmaId];
  if (!dilemma) {
    throw new Error(`Unknown ethics dilemmaId: ${String(dilemmaId)}`);
  }
  const choiceDef = dilemma.choices.find((c) => c.choiceId === choice);
  if (!choiceDef) {
    throw new Error(`Choice "${choice}" is not valid for dilemma "${dilemmaId}".`);
  }

  const cycle = state.currentCycle;
  const seq = (state.ethicsLog?.length ?? 0) + 1;
  const shortHash = hashString(`${state.gameId}:${dilemmaId}:${choice}:${cycle}:${seq}`)
    .toString(36)
    .toUpperCase()
    .slice(0, 5);
  const entryId = `ETH-${cycle}-${shortHash}`;

  const delayedDiscovery: DelayedEthicalDiscovery | null =
    choiceDef.delayCycles > 0 && choiceDef.delayedDiscoveryType
      ? {
          discoveryId: `ETH-DISC-${cycle + choiceDef.delayCycles}-${shortHash}`,
          sourceEntryId: entryId,
          dilemmaId,
          choice,
          mandateId: state.mandateId,
          scheduledFromCycle: cycle,
          triggerCycle: cycle + choiceDef.delayCycles,
          delayedReputationDelta: choiceDef.delayedReputationDelta,
          failureEventType: choiceDef.delayedDiscoveryType,
          narrative:
            choiceDef.delayedDiscoveryNarrative ??
            `Delayed compliance discovery linked to ${dilemmaId} (${choice}).`,
          fired: false,
        }
      : null;

  return {
    entryId,
    dilemmaId,
    choice,
    cycle,
    mandateId: state.mandateId,
    complianceImpact: choiceDef.complianceImpact,
    partnerTrackImpact: choiceDef.partnerTrackImpact,
    partnerTrackBlockCycles: choiceDef.partnerTrackBlockCycles,
    isSeriousBreach: choiceDef.isSeriousBreach,
    immediateReputationDelta: choiceDef.immediateReputationDelta,
    delayedReputationDelta: choiceDef.delayedReputationDelta,
    delayedDiscovery,
    immediateFeeImpactNote: choiceDef.immediateFeeImpactNote,
    realizationRateDeltaPct: choiceDef.realizationRateDeltaPct,
    followUpNote: choiceDef.followUpNote,
    auditTrail: choiceDef.auditTrailTemplate.replace('{cycle}', String(cycle)),
    resolvedAtIso: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// 4. Delayed Discovery System (feeds FailureEvent log)
// ---------------------------------------------------------------------------

/**
 * Advances all pending delayed ethical discoveries whose `triggerCycle <= currentCycle`.
 * Once made, a bad ethical choice cannot be avoided—this emits a matching
 * `FailureEvent` and marks the discovery as fired so it never triggers twice.
 */
export function processDelayedEthicalDiscoveries(
  ethicalLog: readonly EthicalLogEntry[],
  currentCycle: number
): DelayedDiscoveryProcessingResult {
  const newlyFiredDiscoveries: DelayedEthicalDiscovery[] = [];
  const emittedFailureEvents: FailureEvent[] = [];
  let totalDelayedReputationDelta = 0;

  const updatedLog: EthicalLogEntry[] = ethicalLog.map((entry) => {
    const disc = entry.delayedDiscovery;
    if (!disc || disc.fired || disc.triggerCycle > currentCycle) {
      return entry;
    }

    const firedDisc: DelayedEthicalDiscovery = {
      ...disc,
      fired: true,
      firedAtCycle: currentCycle,
    };
    newlyFiredDiscoveries.push(firedDisc);
    totalDelayedReputationDelta += firedDisc.delayedReputationDelta;

    const failureEvent: FailureEvent = {
      eventId: `FAIL-${firedDisc.discoveryId}`,
      cycle: currentCycle,
      type: firedDisc.failureEventType,
      triggeredBy: `Ethics discovery: ${firedDisc.dilemmaId} → ${firedDisc.choice} (cycle ${firedDisc.scheduledFromCycle})`,
      mandateId: firedDisc.mandateId,
      immediateEffect: `${firedDisc.narrative} Reputation impact: ${firedDisc.delayedReputationDelta}.`,
      recoveryPath:
        firedDisc.failureEventType === 'REGULATORY_INVESTIGATION'
          ? 'Cooperate with inquiry, complete mandatory ethics remediation, and maintain spotless compliance for 6 cycles.'
          : firedDisc.failureEventType === 'COMPLIANCE_BREACH'
          ? 'Complete formal Risk & Compliance review, restate registers, and pass clean internal audit.'
          : 'Enforce signed engagement addenda and rebalance desk capacity next cycle.',
      resolved: false,
    };
    emittedFailureEvents.push(failureEvent);

    return {
      ...entry,
      delayedDiscovery: firedDisc,
    };
  });

  return {
    updatedLog,
    newlyFiredDiscoveries,
    emittedFailureEvents,
    totalDelayedReputationDelta,
  };
}

// ---------------------------------------------------------------------------
// 5. Ethics Score Aggregation & Partner-Track Eligibility
// ---------------------------------------------------------------------------

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function aggregateEthicsScore(
  ethicalLog: readonly EthicalLogEntry[],
  currentCycle: number,
  baseCleanBookScore = 75
): EthicsAggregationResult {
  let totalComplianceImpact = 0;
  let seriousBreachCount = 0;
  const seriousBreachDilemmas: EthicsDilemmaId[] = [];
  let partnerTrackBlockedUntilCycle: number | null = null;

  for (const entry of ethicalLog) {
    totalComplianceImpact += entry.complianceImpact;
    if (entry.isSeriousBreach && entry.partnerTrackBlockCycles > 0) {
      seriousBreachCount += 1;
      seriousBreachDilemmas.push(entry.dilemmaId);
      const blockEnd = entry.cycle + entry.partnerTrackBlockCycles;
      if (partnerTrackBlockedUntilCycle === null || blockEnd > partnerTrackBlockedUntilCycle) {
        partnerTrackBlockedUntilCycle = blockEnd;
      }
    }
  }

  const cleanBookScore = Math.round(clamp(baseCleanBookScore + totalComplianceImpact, 0, 100));
  const partnerTrackBlockRemainingCycles =
    partnerTrackBlockedUntilCycle !== null
      ? Math.max(0, partnerTrackBlockedUntilCycle - currentCycle)
      : 0;
  const partnerTrackEligible = partnerTrackBlockRemainingCycles === 0 && cleanBookScore >= 50;

  let ethicsStanding: EthicsAggregationResult['ethicsStanding'] = 'CLEAN';
  if (partnerTrackBlockRemainingCycles > 0 || cleanBookScore < 40) {
    ethicsStanding = 'SANCTIONED';
  } else if (cleanBookScore < 60) {
    ethicsStanding = 'WATCHLIST';
  } else if (cleanBookScore >= 85 && seriousBreachCount === 0) {
    ethicsStanding = 'EXEMPLARY';
  }

  return {
    totalComplianceImpact,
    entriesCount: ethicalLog.length,
    seriousBreachCount,
    seriousBreachDilemmas,
    cleanBookScore,
    partnerTrackEligible,
    partnerTrackBlockedUntilCycle,
    partnerTrackBlockRemainingCycles,
    ethicsStanding,
  };
}

// ---------------------------------------------------------------------------
// 6. Trigger Conditions (1 in 10 mandates per matching dilemma type)
// ---------------------------------------------------------------------------

export function checkEthicsDilemmaTriggers(
  mandate: Mandate,
  state: Pick<
    AdvisoryDeskState,
    'randomSeed' | 'currentCycle' | 'clients' | 'team' | 'activeMandates' | 'completedMandates'
  >
): EthicsTriggerResult[] {
  const results: EthicsTriggerResult[] = [];

  for (const dilemmaId of ALL_ETHICS_DILEMMA_IDS) {
    const dilemma = ETHICS_DILEMMAS[dilemmaId];
    let conditionMatched = false;
    let reason = 'Condition not met for this mandate.';

    switch (dilemmaId) {
      case 'PRESSURE_TO_CONFIRM_BIAS': {
        const biasMandates: Mandate['type'][] = [
          'DERIVATIVES_STRATEGY',
          'HEDGE_FOREX',
          'HEDGE_INTEREST_RATE',
          'PORTFOLIO_STRATEGY',
          'SECURITY_ANALYSIS',
          'VALUATION_MANDATE',
        ];
        if (biasMandates.includes(mandate.type)) {
          conditionMatched = true;
          reason = `Directional/valuation mandate (${mandate.type}) carries board-bias pressure risk.`;
        }
        break;
      }

      case 'CONFLICT_BOTH_SIDES': {
        const sameSectorOtherClient = state.clients.some(
          (c) =>
            c.clientId !== mandate.client.clientId &&
            c.sector.toLowerCase() === mandate.client.sector.toLowerCase()
        );
        if (
          mandate.regulatoryConstraints.conflictOfInterest ||
          (mandate.type === 'M_A_STRUCTURE' && sameSectorOtherClient)
        ) {
          conditionMatched = true;
          reason = 'Overlapping sector/target client relationship detected.';
        }
        break;
      }

      case 'PRIOR_ENGAGEMENT_INFO': {
        if (
          (mandate.type === 'M_A_STRUCTURE' || mandate.type === 'VALUATION_MANDATE') &&
          (state.completedMandates.length > 0 || mandate.regulatoryConstraints.chineseWall)
        ) {
          conditionMatched = true;
          reason = 'Historical engagement archive overlaps with active M&A/valuation mandate.';
        }
        break;
      }

      case 'FEE_SCOPE_CREEP': {
        if (
          mandate.engagementChannel === 'TIER1_RETAINER' ||
          mandate.client.clientType === 'PROMOTER_FAMILY' ||
          mandate.client.clientType === 'STARTUP_FOUNDER'
        ) {
          conditionMatched = true;
          reason = 'Client/channel profile exhibits heightened risk of unbilled scope expansion.';
        }
        break;
      }

      case 'GIFT_AND_HOSPITALITY': {
        const vendorMandates: Mandate['type'][] = [
          'HEDGE_FOREX',
          'HEDGE_INTEREST_RATE',
          'DERIVATIVES_STRATEGY',
          'SECURITIZATION_DEAL',
          'M_A_STRUCTURE',
        ];
        if (
          vendorMandates.includes(mandate.type) ||
          mandate.engagementChannel === 'BEAUTY_PARADE'
        ) {
          conditionMatched = true;
          reason = 'Counterparty bank/vendor or competitive RFP raises inducement risk.';
        }
        break;
      }

      case 'WHISTLE_BLOWING': {
        if (state.team.length > 0 || state.activeMandates.length >= 1) {
          conditionMatched = true;
          reason = 'Active multi-person advisory desk creates colleague quality-oversight exposure.';
        }
        break;
      }
    }

    const rng = mulberry32(
      hashString(`ethics-trig:${state.randomSeed}:${mandate.mandateId}:${state.currentCycle}:${dilemmaId}`)
    );
    const roll = Math.round(rng() * 10000) / 10000;
    const triggered = conditionMatched && roll < dilemma.triggerRate;

    results.push({
      dilemmaId,
      dilemma,
      conditionMatched,
      triggered,
      reason,
      roll,
    });
  }

  return results;
}

// ---------------------------------------------------------------------------
// 7. Self-Test Harness
// ---------------------------------------------------------------------------

export interface EthicsSelfTestResult {
  passed: boolean;
  dilemmasTested: number;
  choicesTested: number;
  delayedEventsVerified: number;
  seriousBreachesVerified: number;
  triggerSampleRatePct: number;
  failures: string[];
}

export function selfTestEthicsEngine(): EthicsSelfTestResult {
  const failures: string[] = [];
  let choicesTested = 0;
  let delayedEventsVerified = 0;
  let seriousBreachesVerified = 0;

  const baseState = {
    gameId: 'TEST-ETHICS-001',
    currentCycle: 2,
    ethicsLog: [] as EthicalLogEntry[],
  };

  // 1. Run every dilemma through every single choice
  for (const dilemmaId of ALL_ETHICS_DILEMMA_IDS) {
    const dilemma = ETHICS_DILEMMAS[dilemmaId];
    if (!dilemma || dilemma.choices.length < 3) {
      failures.push(`Dilemma ${dilemmaId} missing or has fewer than 3 choices`);
      continue;
    }

    for (const choiceDef of dilemma.choices) {
      const entry = resolveEthicalDilemma(dilemmaId, choiceDef.choiceId, baseState);
      choicesTested += 1;

      // Fixed consequence parity
      if (entry.complianceImpact !== choiceDef.complianceImpact) {
        failures.push(`complianceImpact mismatch on ${dilemmaId}/${choiceDef.choiceId}`);
      }
      if (entry.immediateReputationDelta !== choiceDef.immediateReputationDelta) {
        failures.push(`immediateReputationDelta mismatch on ${dilemmaId}/${choiceDef.choiceId}`);
      }
      if (!entry.auditTrail.includes(`Cycle ${baseState.currentCycle}`)) {
        failures.push(`auditTrail missing cycle stamp on ${dilemmaId}/${choiceDef.choiceId}`);
      }

      // Delayed event verification (3–6 cycles)
      if (choiceDef.delayCycles > 0) {
        if (!entry.delayedDiscovery) {
          failures.push(`Missing delayedDiscovery for ${dilemmaId}/${choiceDef.choiceId}`);
        } else {
          const lag = entry.delayedDiscovery.triggerCycle - entry.cycle;
          if (lag < 3 || lag > 6) {
            failures.push(`Delayed lag ${lag} outside 3–6 cycle window for ${dilemmaId}/${choiceDef.choiceId}`);
          }
          const preFire = processDelayedEthicalDiscoveries([entry], entry.delayedDiscovery.triggerCycle - 1);
          if (preFire.newlyFiredDiscoveries.length !== 0) {
            failures.push(`Delayed event fired early for ${dilemmaId}/${choiceDef.choiceId}`);
          }
          const postFire = processDelayedEthicalDiscoveries([entry], entry.delayedDiscovery.triggerCycle);
          if (postFire.newlyFiredDiscoveries.length !== 1 || postFire.emittedFailureEvents.length !== 1) {
            failures.push(`Delayed event did not emit FailureEvent for ${dilemmaId}/${choiceDef.choiceId}`);
          }
          // Double-processing must not re-fire
          const reFire = processDelayedEthicalDiscoveries(postFire.updatedLog, entry.delayedDiscovery.triggerCycle + 2);
          if (reFire.newlyFiredDiscoveries.length !== 0) {
            failures.push(`Delayed event double-fired for ${dilemmaId}/${choiceDef.choiceId}`);
          }
          delayedEventsVerified += 1;
        }
      }

      // Serious breach 6-cycle partner-track block verification
      if (choiceDef.isSeriousBreach) {
        const aggDuring = aggregateEthicsScore([entry], baseState.currentCycle + 3, 75);
        const aggAfter = aggregateEthicsScore([entry], baseState.currentCycle + 6, 75);
        if (aggDuring.partnerTrackEligible || aggDuring.partnerTrackBlockRemainingCycles !== 3) {
          failures.push(`Serious breach did not block partner track properly for ${dilemmaId}/${choiceDef.choiceId}`);
        }
        if (aggAfter.partnerTrackBlockRemainingCycles !== 0) {
          failures.push(`Serious breach block did not expire at +6 cycles for ${dilemmaId}/${choiceDef.choiceId}`);
        }
        seriousBreachesVerified += 1;
      }
    }
  }

  // Ensure both specified serious breaches were verified
  const conflictSilent = resolveEthicalDilemma('CONFLICT_BOTH_SIDES', 'PROCEED_SILENTLY', baseState);
  const giftOverCap = resolveEthicalDilemma('GIFT_AND_HOSPITALITY', 'ACCEPT_OVER_CAP', baseState);
  if (!conflictSilent.isSeriousBreach || conflictSilent.partnerTrackBlockCycles !== 6) {
    failures.push('CONFLICT_BOTH_SIDES / PROCEED_SILENTLY must block partner track for 6 cycles');
  }
  if (!giftOverCap.isSeriousBreach || giftOverCap.partnerTrackBlockCycles !== 6) {
    failures.push('GIFT_AND_HOSPITALITY / ACCEPT_OVER_CAP must block partner track for 6 cycles');
  }

  // 2. Verify 1-in-10 trigger rate calibration over 200 matching mandates
  const sampleMandate: Mandate = {
    mandateId: 'M-ETH-SAMPLE',
    type: 'M_A_STRUCTURE',
    chapterTag: 14,
    client: {
      clientId: 'CLI-ETH-1',
      name: 'Apex Infra Ltd',
      clientType: 'PROMOTER_FAMILY',
      sector: 'Infrastructure',
      size: 'LARGE_1000_TO_5000CR',
      riskProfile: 'BALANCED',
      decisionCycleCycles: 2,
      relationshipAgeCycles: 4,
      previousMandatesCompleted: 2,
      loyaltyScore: 70,
      hedgingPolicy: null,
      isRelatedToFirm: false,
      isAuditClient: false,
    },
    engagementChannel: 'BEAUTY_PARADE',
    brief: {
      briefId: 'B-ETH-1',
      mandateId: 'M-ETH-SAMPLE',
      narrativeText: 'M&A bid briefing',
      statedFacts: [],
      hiddenFacts: [],
      availableFollowUpQuestions: [],
    },
    dataRoom: { financials: { dealSizeCr: 800 } },
    deadlineCycle: 6,
    dueInCycles: 4,
    availableInstruments: [],
    requiredDeliverable: 'MA_STRUCTURE_DECK',
    processQualityScore: 75,
    recommendationQualityScore: 75,
    hiddenCorrectMethod: 'DCF',
    hiddenCorrectRecommendation: 'Bid ceiling ₹760 Cr',
    hiddenMethodRationale: 'Risk-adjusted synergy',
    outcomeDistribution: {
      CLOSED_OPTIMAL: 0.35,
      CLOSED_ACCEPTABLE: 0.35,
      CLOSED_SUBOPTIMAL: 0.12,
      CLOSED_LOSS: 0.06,
      FAILED_DD: 0.04,
      FAILED_APPROVAL: 0.03,
      FAILED_FINANCING: 0.02,
      FAILED_VOTE: 0.01,
      FAILED_INTEGRATION: 0.01,
      FAILED_CLIENT_WALKAWAY: 0.01,
    },
    clientSatisfactionModel: { baselineSatisfaction: 60, factors: [] },
    regulatoryConstraints: {
      chineseWall: true,
      insiderTradingWindow: false,
      conflictOfInterest: true,
      independenceIssue: false,
    },
    dealFrictionProfile: {
      ddRisk: 0.2,
      approvalRisk: 0.2,
      financingRisk: 0.1,
      voteRisk: 0.1,
      integrationRisk: 0.1,
    },
    status: 'INTAKE',
  };

  let matchingChecks = 0;
  let triggeredChecks = 0;
  for (let i = 0; i < 200; i++) {
    const trigs = checkEthicsDilemmaTriggers(
      { ...sampleMandate, mandateId: `M-ETH-${i}` },
      {
        randomSeed: 2026 + i,
        currentCycle: 1 + (i % 8),
        clients: [sampleMandate.client, { ...sampleMandate.client, clientId: 'CLI-ETH-2' }],
        team: [
          {
            analystId: 'AN-1',
            name: 'Riya Sharma',
            level: 1,
            sectorSpecialty: 'Infrastructure',
            skillScore: 75,
            reliabilityScore: 80,
            salaryCrPerCycle: 0.15,
            delegationCostPerTask: 1,
            loyaltyScore: 75,
            hiredAtCycle: 1,
            status: 'AVAILABLE',
          },
        ],
        activeMandates: [
          {
            mandateId: 'M-ACT-1',
            status: 'CALCULATED',
            enteredCycle: 1,
            clientId: 'CLI-ETH-1',
            chapterTag: 14,
            processQualityScore: 75,
            recommendationQualityScore: 75,
            clientSatisfactionDelta: 0,
            feeEarnedCr: 0,
            feePendingCr: 1.5,
            commissionSplitCr: 0,
            feeWriteOffCr: 0,
            teamAssigned: ['AN-1'],
            seniorReviewOutcome: 'PENDING',
          },
        ],
        completedMandates: [],
      }
    );
    for (const t of trigs) {
      if (t.conditionMatched) {
        matchingChecks += 1;
        if (t.triggered) triggeredChecks += 1;
      }
    }
  }
  const triggerSampleRatePct =
    matchingChecks > 0 ? Math.round((triggeredChecks / matchingChecks) * 1000) / 10 : 0;
  if (triggerSampleRatePct < 4 || triggerSampleRatePct > 18) {
    failures.push(`Trigger rate ${triggerSampleRatePct}% drifted outside expected ~10% band`);
  }

  return {
    passed: failures.length === 0,
    dilemmasTested: ALL_ETHICS_DILEMMA_IDS.length,
    choicesTested,
    delayedEventsVerified,
    seriousBreachesVerified,
    triggerSampleRatePct,
    failures,
  };
}
