/**
 * Mandate Board View & Detail Modal for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Displays the intake pipeline and active mandates with filtering, engagement channel
 * badges, regulatory warning flags, beauty-parade pitching, prudent decline governance,
 * follow-up question investigation (revealing hidden brief facts for 1 action slot),
 * structured data-room inspection, and direct hand-offs to calculation/deliverable studios.
 *
 * Canonical Time Model: 1 cycle = 1 quarter (4 cycles/year).
 * Decoupling Note: Purely within `fmFinal`; zero edits to or imports from CA Inter FM files.
 */

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  Filter,
  FolderOpen,
  HelpCircle,
  Lock,
  MessageSquareText,
  Scale,
  Send,
  ShieldAlert,
  Sparkles,
  Unlock,
  X,
  XCircle,
} from 'lucide-react';
import {
  AFM_CHAPTER_LABELS,
  DEADLINE_WARNING_CYCLES,
  type AdvisoryDeskState,
  type AdvisoryPortfolioMandate,
  type ChapterTag,
  type ClientType,
  type EngagementChannel,
  type HiddenBriefFact,
  type Mandate,
  type MandateStatus,
  type MandateType,
} from '../../types/fmFinal/core';
import { getMandateById } from '../../data/fmFinal/mandateRegistry';
import {
  CHANNEL_PROFILES,
  declineMandate,
  pitchForBeautyParade,
} from './engine/engagementChannelEngine';
import { ADVISORY_PRIVILEGE_TABLE } from './engine/advisoryCareerEngine';

// ---------------------------------------------------------------------------
// 1. Formatting Helpers & Constants
// ---------------------------------------------------------------------------

export const MANDATE_TYPE_LABELS: Readonly<Record<MandateType, string>> = {
  DERIVATIVES_STRATEGY: 'Derivatives Strategy',
  HEDGE_FOREX: 'Forex Hedge',
  HEDGE_INTEREST_RATE: 'Interest Rate Hedge',
  VALUATION_MANDATE: 'Business Valuation',
  M_A_STRUCTURE: 'M&A Structuring',
  INTERNATIONAL_PROJECT: 'International Capital Budgeting',
  CAPITAL_BUDGETING_ADV: 'Advanced Capital Budgeting',
  RISK_REPORT: 'Risk & VaR Advisory',
  PORTFOLIO_STRATEGY: 'Portfolio Strategy',
  SECURITIZATION_DEAL: 'Securitization Structuring',
  MUTUAL_FUND_EVAL: 'Mutual Fund Evaluation',
  STARTUP_FINANCE: 'Startup Finance',
  FINANCIAL_POLICY: 'Financial Policy & Strategy',
  SECURITY_ANALYSIS: 'Security Analysis',
};

export const CLIENT_TYPE_LABELS: Readonly<Record<ClientType, string>> = {
  PROMOTER_FAMILY: 'Promoter Family',
  LISTED_TREASURY: 'Listed Treasury',
  PE_VC_FUND: 'PE / VC Fund',
  PSU_GOVERNMENT: 'PSU / Government',
  MNC_SUBSIDIARY: 'MNC Subsidiary',
  FAMILY_OFFICE: 'Family Office',
  STARTUP_FOUNDER: 'Startup Founder',
  DISTRESSED_SPECIAL: 'Distressed / Special',
};

export const CHANNEL_SHORT_LABELS: Readonly<Record<EngagementChannel, string>> = {
  TIER1_RETAINER: 'Tier-1 Retainer',
  PARTNER_REFERRAL: 'Partner Referral',
  CLIENT_REFERRAL: 'Client Referral',
  COLD_INBOUND: 'Cold Inbound',
  BEAUTY_PARADE: 'Beauty Parade',
  REGULATORY_MANDATED: 'Regulatory Mandated',
  TIED_RELATED_PARTY: 'Related Party',
};

export const MANDATE_STATUS_LABELS: Readonly<Record<MandateStatus, string>> = {
  INTAKE: 'Intake',
  DATA_ROOM_OPEN: 'Data Room Open',
  CALCULATED: 'Calculated',
  CHALLENGED: 'Challenged',
  REVIEWED: 'Reviewed',
  SUBMITTED: 'Submitted',
  EXECUTING: 'Executing',
  RESOLVED: 'Resolved',
  DROPPED: 'Dropped',
};

export type BoardStatusFilter = 'ALL' | 'PIPELINE' | 'ACTIVE' | MandateStatus;
export type BoardDeadlineFilter = 'ALL' | 'URGENT_1' | 'SOON_2' | 'LATER_3';

export interface BoardMandateItem {
  mandate: Mandate;
  portfolioEntry?: AdvisoryPortfolioMandate;
  source: 'PIPELINE' | 'ACTIVE';
  status: MandateStatus;
  dueInCycles: number;
  openSlotCost: number;
  regulatoryFlags: string[];
}

export function getOpenActionSlotCost(mandate: Mandate): number {
  if (mandate.engagementChannel === 'BEAUTY_PARADE') {
    return CHANNEL_PROFILES.BEAUTY_PARADE.pitchActionSlots; // 2 slots
  }
  return 1;
}

export function getMandateRegulatoryFlags(mandate: Mandate): string[] {
  const flags: string[] = [];
  if (mandate.regulatoryConstraints.chineseWall) flags.push('Chinese Wall');
  if (mandate.regulatoryConstraints.insiderTradingWindow) flags.push('Insider Window');
  if (mandate.regulatoryConstraints.conflictOfInterest) flags.push('Conflict of Interest');
  if (mandate.regulatoryConstraints.independenceIssue) flags.push('Independence Issue');
  if (CHANNEL_PROFILES[mandate.engagementChannel].conflictFlagged && !flags.includes('Conflict of Interest')) {
    flags.push('Related-Party Conflict');
  }
  return flags;
}

export function formatClientSizeBand(size: string): string {
  switch (size) {
    case 'MICRO_UNDER_50CR':
      return '< ₹50 Cr';
    case 'SMALL_50_TO_250CR':
      return '₹50–250 Cr';
    case 'MID_250_TO_1000CR':
      return '₹250–1,000 Cr';
    case 'LARGE_1000_TO_5000CR':
      return '₹1,000–5,000 Cr';
    case 'MEGA_OVER_5000CR':
      return '₹5,000+ Cr';
    default:
      return size;
  }
}

function getMandateNotionalLabel(mandate: Mandate): string {
  const fin = mandate.dataRoom?.financials ?? {};
  const val = fin.notionalCr ?? fin.dealSizeCr ?? fin.mandateSizeCr ?? fin.exposureCr ?? fin.enterpriseValueCr;
  if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
    return `₹${val.toLocaleString('en-IN')} Cr`;
  }
  return formatClientSizeBand(mandate.client.size);
}

// ---------------------------------------------------------------------------
// 2. Pure Action State-Transition Helpers (exported for shell & verification)
// ---------------------------------------------------------------------------

export interface MandateActionFeedback {
  ok: boolean;
  tone: 'emerald' | 'amber' | 'rose' | 'slate';
  message: string;
}

export interface BoardTransitionResult {
  nextState: AdvisoryDeskState;
  feedback: MandateActionFeedback;
  revealedFacts?: HiddenBriefFact[];
}

function getAskedMap(state: AdvisoryDeskState): Record<string, string[]> {
  const raw = state.caInterExtensionHooks.askedFollowUpQuestions;
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, string[]>;
  }
  return {};
}

function getOpenedSet(state: AdvisoryDeskState): string[] {
  const raw = state.caInterExtensionHooks.openedMandateIds;
  return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : [];
}

function getCalcFiledSet(state: AdvisoryDeskState): string[] {
  const raw = state.caInterExtensionHooks.calculationChainFiledIds;
  return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : [];
}

export function getAskedQuestionsForMandate(state: AdvisoryDeskState, mandateId: string): string[] {
  return getAskedMap(state)[mandateId] ?? [];
}

export function getRevealedFactsForMandate(state: AdvisoryDeskState, mandate: Mandate): HiddenBriefFact[] {
  const asked = new Set(getAskedQuestionsForMandate(state, mandate.mandateId));
  return mandate.brief.hiddenFacts.filter((hf) => asked.has(hf.revealedByQuestion));
}

export function isMandateDataRoomOpened(state: AdvisoryDeskState, mandateId: string): boolean {
  const openedIds = new Set(getOpenedSet(state));
  if (openedIds.has(mandateId)) return true;
  const active = state.activeMandates.find((m) => m.mandateId === mandateId);
  return Boolean(active && active.status !== 'INTAKE');
}

export function isCalculationFiledForMandate(state: AdvisoryDeskState, mandateId: string): boolean {
  if (getCalcFiledSet(state).includes(mandateId)) return true;
  const active = state.activeMandates.find((m) => m.mandateId === mandateId);
  return Boolean(
    active &&
      (active.status === 'CALCULATED' ||
        active.status === 'CHALLENGED' ||
        active.status === 'REVIEWED' ||
        active.status === 'SUBMITTED' ||
        active.status === 'EXECUTING')
  );
}

/**
 * Opens a mandate data room, charging its open action-slot cost on first open.
 * Subsequent views of an already-opened mandate are free.
 */
export function openMandateAction(state: AdvisoryDeskState, mandate: Mandate): BoardTransitionResult {
  if (isMandateDataRoomOpened(state, mandate.mandateId)) {
    return {
      nextState: state,
      feedback: {
        ok: true,
        tone: 'slate',
        message: `Opened ${mandate.mandateId} dossier (already unlocked).`,
      },
    };
  }

  const slotCost = mandate.engagementChannel === 'BEAUTY_PARADE' ? 0 : getOpenActionSlotCost(mandate);
  if (state.actionSlotsRemaining < slotCost) {
    return {
      nextState: state,
      feedback: {
        ok: false,
        tone: 'rose',
        message: `Need ${slotCost} action slot(s) to open data room (${state.actionSlotsRemaining} remaining).`,
      },
    };
  }

  const openedIds = Array.from(new Set([...getOpenedSet(state), mandate.mandateId]));
  const nextActive = state.activeMandates.map((m) =>
    m.mandateId === mandate.mandateId && m.status === 'INTAKE'
      ? { ...m, status: 'DATA_ROOM_OPEN' as MandateStatus }
      : m
  );
  const nextPipeline = state.mandatePipeline.map((m) =>
    m.mandateId === mandate.mandateId && m.status === 'INTAKE'
      ? { ...m, status: 'DATA_ROOM_OPEN' as MandateStatus }
      : m
  );

  return {
    nextState: {
      ...state,
      actionSlotsRemaining: Math.max(0, state.actionSlotsRemaining - slotCost),
      activeMandates: nextActive,
      mandatePipeline: nextPipeline,
      caInterExtensionHooks: {
        ...state.caInterExtensionHooks,
        openedMandateIds: openedIds,
      },
    },
    feedback: {
      ok: true,
      tone: 'emerald',
      message:
        slotCost > 0
          ? `Opened ${mandate.mandateId} data room (−${slotCost} slot).`
          : `Inspecting ${mandate.mandateId} RFP brief (pitch required to unlock full engagement).`,
    },
  };
}

/**
 * Accepts a pipeline mandate into `state.activeMandates`.
 */
export function acceptMandateAction(state: AdvisoryDeskState, mandate: Mandate): BoardTransitionResult {
  const alreadyActive = state.activeMandates.some((m) => m.mandateId === mandate.mandateId);
  if (alreadyActive) {
    return {
      nextState: state,
      feedback: { ok: false, tone: 'amber', message: `${mandate.mandateId} is already active on your desk.` },
    };
  }

  const opened = isMandateDataRoomOpened(state, mandate.mandateId);
  const entry: AdvisoryPortfolioMandate = {
    mandateId: mandate.mandateId,
    status: opened ? 'DATA_ROOM_OPEN' : 'INTAKE',
    enteredCycle: state.currentCycle,
    clientId: mandate.client.clientId,
    chapterTag: mandate.chapterTag,
    processQualityScore: 0,
    recommendationQualityScore: 0,
    clientSatisfactionDelta: 0,
    feeEarnedCr: 0,
    feePendingCr: 0,
    commissionSplitCr: 0,
    feeWriteOffCr: 0,
    teamAssigned: [],
    seniorReviewOutcome: 'PENDING',
  };

  const clientExists = state.clients.some((c) => c.clientId === mandate.client.clientId);

  return {
    nextState: {
      ...state,
      activeMandates: [...state.activeMandates, entry],
      mandatePipeline: state.mandatePipeline.filter((m) => m.mandateId !== mandate.mandateId),
      clients: clientExists ? state.clients : [...state.clients, mandate.client],
    },
    feedback: {
      ok: true,
      tone: 'emerald',
      message: `Accepted ${mandate.mandateId} for ${mandate.client.name}.`,
    },
  };
}

/**
 * Declines a pipeline mandate using `declineMandate` governance rules.
 */
export function declineMandateAction(
  state: AdvisoryDeskState,
  mandate: Mandate,
  reason: string
): BoardTransitionResult {
  const trimmed = reason.trim();
  if (trimmed.length < 4) {
    return {
      nextState: state,
      feedback: { ok: false, tone: 'amber', message: 'Provide a short commercial or regulatory reason to decline.' },
    };
  }

  const privilege = ADVISORY_PRIVILEGE_TABLE[state.career.level];
  const flags = getMandateRegulatoryFlags(mandate);
  if (!privilege.canRejectMandates && flags.length === 0) {
    return {
      nextState: state,
      feedback: {
        ok: false,
        tone: 'amber',
        message: `L${state.career.level} ${privilege.title} cannot reject clean mandates without L5+ sign-off (regulatory conflicts may still be escalated).`,
      },
    };
  }

  const result = declineMandate(mandate, trimmed);
  const nextRep = Math.max(0, Math.min(100, state.career.reputation + result.reputationDelta));
  const nextClean = Math.max(0, Math.min(100, state.career.cleanBookScore + result.cleanBookDelta));
  const nextClients = state.clients.map((c) =>
    c.clientId === mandate.client.clientId
      ? { ...c, loyaltyScore: Math.max(0, Math.min(100, c.loyaltyScore + result.clientLoyaltyDelta)) }
      : c
  );

  return {
    nextState: {
      ...state,
      mandatePipeline: state.mandatePipeline.filter((m) => m.mandateId !== mandate.mandateId),
      clients: nextClients,
      career: {
        ...state.career,
        reputation: nextRep,
        cleanBookScore: nextClean,
      },
    },
    feedback: {
      ok: true,
      tone: result.qualityOfDecline === 'PRUDENT' ? 'emerald' : result.qualityOfDecline === 'NEUTRAL' ? 'slate' : 'amber',
      message: `${result.qualityOfDecline} decline: ${result.rationale} (Rep ${result.reputationDelta >= 0 ? '+' : ''}${result.reputationDelta}, Clean Book ${result.cleanBookDelta >= 0 ? '+' : ''}${result.cleanBookDelta}).`,
    },
  };
}

/**
 * Executes a competitive beauty-parade pitch (2 action slots).
 */
export function pitchBeautyParadeAction(
  state: AdvisoryDeskState,
  mandate: Mandate,
  pitchQualityScore = Math.max(55, Math.min(92, state.career.reputation + 8))
): BoardTransitionResult {
  const cost = CHANNEL_PROFILES.BEAUTY_PARADE.pitchActionSlots; // 2 slots
  if (state.actionSlotsRemaining < cost) {
    return {
      nextState: state,
      feedback: {
        ok: false,
        tone: 'rose',
        message: `Beauty parade pitch requires ${cost} action slots (${state.actionSlotsRemaining} remaining).`,
      },
    };
  }

  const pitch = pitchForBeautyParade(mandate, pitchQualityScore, {
    seed: `${state.randomSeed}:${state.currentCycle}:${mandate.mandateId}`,
  });

  const deductedState: AdvisoryDeskState = {
    ...state,
    actionSlotsRemaining: Math.max(0, state.actionSlotsRemaining - pitch.actionSlotsSpent),
  };

  if (pitch.won) {
    const openedIds = Array.from(new Set([...getOpenedSet(deductedState), mandate.mandateId]));
    const accepted = acceptMandateAction(
      {
        ...deductedState,
        caInterExtensionHooks: {
          ...deductedState.caInterExtensionHooks,
          openedMandateIds: openedIds,
        },
      },
      { ...mandate, status: 'DATA_ROOM_OPEN' }
    );
    return {
      nextState: accepted.nextState,
      feedback: { ok: true, tone: 'emerald', message: pitch.narrative },
    };
  }

  return {
    nextState: {
      ...deductedState,
      mandatePipeline: deductedState.mandatePipeline.filter((m) => m.mandateId !== mandate.mandateId),
    },
    feedback: { ok: true, tone: 'amber', message: pitch.narrative },
  };
}

/**
 * Asks a follow-up question on a mandate brief, deducting 1 action slot and
 * revealing any matching hidden facts.
 */
export function askFollowUpQuestionAction(
  state: AdvisoryDeskState,
  mandate: Mandate,
  question: string
): BoardTransitionResult {
  const normalizedQ = question.trim();
  if (!normalizedQ) {
    return {
      nextState: state,
      feedback: { ok: false, tone: 'amber', message: 'Select a follow-up question first.' },
    };
  }

  const currentAsked = getAskedQuestionsForMandate(state, mandate.mandateId);
  if (currentAsked.includes(normalizedQ)) {
    return {
      nextState: state,
      feedback: { ok: true, tone: 'slate', message: 'This follow-up question has already been asked (0 slots).' },
    };
  }

  if (state.actionSlotsRemaining < 1) {
    return {
      nextState: state,
      feedback: {
        ok: false,
        tone: 'rose',
        message: 'No action slots remaining to ask a follow-up question.',
      },
    };
  }

  const nextAskedMap: Record<string, string[]> = {
    ...getAskedMap(state),
    [mandate.mandateId]: [...currentAsked, normalizedQ],
  };

  const newlyRevealed = mandate.brief.hiddenFacts.filter(
    (hf) => hf.revealedByQuestion === normalizedQ
  );
  const openedIds = Array.from(new Set([...getOpenedSet(state), mandate.mandateId]));

  return {
    nextState: {
      ...state,
      actionSlotsRemaining: Math.max(0, state.actionSlotsRemaining - 1),
      caInterExtensionHooks: {
        ...state.caInterExtensionHooks,
        askedFollowUpQuestions: nextAskedMap,
        openedMandateIds: openedIds,
      },
    },
    revealedFacts: newlyRevealed,
    feedback: {
      ok: true,
      tone: newlyRevealed.length > 0 ? 'emerald' : 'slate',
      message:
        newlyRevealed.length > 0
          ? `Follow-up answered (−1 slot): revealed ${newlyRevealed.length} hidden fact(s)!`
          : `Follow-up logged (−1 slot). No additional hidden risk surfaced.`,
    },
  };
}

/**
 * Submits an active mandate deliverable (moves status to SUBMITTED).
 */
export function submitMandateAction(state: AdvisoryDeskState, mandate: Mandate): BoardTransitionResult {
  const active = state.activeMandates.find((m) => m.mandateId === mandate.mandateId);
  if (!active) {
    return {
      nextState: state,
      feedback: { ok: false, tone: 'amber', message: 'Accept this mandate onto your active desk before submitting.' },
    };
  }

  const hasMemo = state.bookOfMandates.some((memo) => memo.mandateId === mandate.mandateId);
  if (!hasMemo) {
    return {
      nextState: state,
      feedback: {
        ok: false,
        tone: 'amber',
        message: 'File a deliverable memo in Deliverable Studios before submitting to the client.',
      },
    };
  }

  const nextActive = state.activeMandates.map((m) =>
    m.mandateId === mandate.mandateId
      ? { ...m, status: 'SUBMITTED' as MandateStatus, submittedCycle: state.currentCycle }
      : m
  );

  return {
    nextState: { ...state, activeMandates: nextActive },
    feedback: {
      ok: true,
      tone: 'emerald',
      message: `Submitted ${mandate.mandateId} final deliverable to ${mandate.client.name}.`,
    },
  };
}

/**
 * Lightweight self-test verifying open → inspect client profile → ask follow-up → slot deduction.
 */
export function selfTestMandateBoardActions(
  sampleMandate: Mandate,
  initialState: AdvisoryDeskState
): {
  passed: boolean;
  startSlots: number;
  afterOpenSlots: number;
  afterFollowUpSlots: number;
  questionAsked: string;
  revealedFactsCount: number;
} {
  const startSlots = initialState.actionSlotsRemaining;
  const opened = openMandateAction(initialState, sampleMandate);
  const question =
    sampleMandate.brief.availableFollowUpQuestions[0] ??
    sampleMandate.brief.hiddenFacts[0]?.revealedByQuestion ??
    'Confirm underlying board mandate constraints.';
  const asked = askFollowUpQuestionAction(opened.nextState, sampleMandate, question);
  const expectedDrop = (sampleMandate.engagementChannel === 'BEAUTY_PARADE' ? 0 : 1) + 1;
  return {
    passed:
      opened.feedback.ok &&
      asked.feedback.ok &&
      asked.nextState.actionSlotsRemaining === startSlots - expectedDrop,
    startSlots,
    afterOpenSlots: opened.nextState.actionSlotsRemaining,
    afterFollowUpSlots: asked.nextState.actionSlotsRemaining,
    questionAsked: question,
    revealedFactsCount: asked.revealedFacts?.length ?? 0,
  };
}

// ---------------------------------------------------------------------------
// 3. Data Room Section Renderer
// ---------------------------------------------------------------------------

function formatDataValue(value: unknown): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'number') return value.toLocaleString('en-IN', { maximumFractionDigits: 4 });
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.length === 0 ? 'None' : value.map(formatDataValue).join(', ');
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function DataRoomRecordTable({ title, data }: { title: string; data: Record<string, unknown> }) {
  const entries = Object.entries(data);
  if (entries.length === 0) return null;
  return (
    <div className="border-b border-slate-200 pb-3 last:border-b-0 last:pb-0">
      <div className="mb-1.5 text-xs font-semibold text-slate-800">{title}</div>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {entries.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 rounded bg-slate-50 px-2.5 py-1.5 text-xs">
            <span className="text-slate-600">{k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())}</span>
            <span className="max-w-[55%] truncate text-right font-mono tabular-nums font-medium text-slate-900" title={formatDataValue(v)}>
              {formatDataValue(v)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Component Props
// ---------------------------------------------------------------------------

export interface MandateBoardViewProps {
  state: AdvisoryDeskState;
  /** Optional catalog resolver if activeMandates reference IDs outside `mandatePipeline`. */
  resolveMandate?: (mandateId: string) => Mandate | undefined;
  /** Updated state callback for built-in open/accept/decline/pitch/follow-up/submit handlers. */
  onStateChange?: (nextState: AdvisoryDeskState, feedback?: MandateActionFeedback) => void;
  /** Optional externally selected mandate ID (e.g. from urgent deadline banner). */
  externalSelectedMandateId?: string | null;
  onClearExternalSelection?: () => void;
  /** Optional studio hand-off callbacks. */
  onOpenCalculation?: (mandate: Mandate) => void;
  onFileDeliverable?: (mandate: Mandate) => void;
  onRespondToChallenge?: (mandate: Mandate) => void;
  onSubmitMandate?: (mandate: Mandate) => void;
}

// ---------------------------------------------------------------------------
// 5. Mandate Detail Modal
// ---------------------------------------------------------------------------

function MandateDetailModal({
  item,
  state,
  initialFocusFollowUps,
  feedback,
  onClose,
  onAccept,
  onPitch,
  onOpenDecline,
  onAskFollowUp,
  onOpenCalculation,
  onFileDeliverable,
  onRespondToChallenge,
  onSubmit,
}: {
  item: BoardMandateItem;
  state: AdvisoryDeskState;
  initialFocusFollowUps: boolean;
  feedback: MandateActionFeedback | null;
  onClose: () => void;
  onAccept: () => void;
  onPitch: () => void;
  onOpenDecline: () => void;
  onAskFollowUp: (question: string) => void;
  onOpenCalculation?: () => void;
  onFileDeliverable?: () => void;
  onRespondToChallenge?: () => void;
  onSubmit: () => void;
}) {
  const { mandate, source, status, dueInCycles, regulatoryFlags } = item;
  const [section, setSection] = useState<'overview' | 'followups' | 'dataroom'>(
    initialFocusFollowUps ? 'followups' : 'overview'
  );

  const askedQuestions = getAskedQuestionsForMandate(state, mandate.mandateId);
  const revealedFacts = getRevealedFactsForMandate(state, mandate);
  const dataRoomOpened = isMandateDataRoomOpened(state, mandate.mandateId);
  const calcFiled = isCalculationFiledForMandate(state, mandate.mandateId);
  const hasMemo = state.bookOfMandates.some((m) => m.mandateId === mandate.mandateId);

  const allFollowUps = useMemo(() => {
    const set = new Set<string>(mandate.brief.availableFollowUpQuestions);
    mandate.brief.hiddenFacts.forEach((hf) => {
      if (hf.revealedByQuestion) set.add(hf.revealedByQuestion);
    });
    return Array.from(set);
  }, [mandate]);

  const unrevealedCount = mandate.brief.hiddenFacts.length - revealedFacts.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Mandate detail ${mandate.mandateId}`}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-mono font-semibold text-slate-800">{mandate.mandateId}</span>
              <span aria-hidden="true">·</span>
              <span>Ch. {mandate.chapterTag} — {AFM_CHAPTER_LABELS[mandate.chapterTag]}</span>
              <span aria-hidden="true">·</span>
              <span>{CHANNEL_SHORT_LABELS[mandate.engagementChannel]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-800">{MANDATE_STATUS_LABELS[status]}</span>
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {MANDATE_TYPE_LABELS[mandate.type]} — {mandate.client.name}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-600">
              <span className="tabular-nums font-medium">
                {dueInCycles <= DEADLINE_WARNING_CYCLES ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
                    <Clock className="h-3.5 w-3.5" /> Urgent: due in {dueInCycles} cycle{dueInCycles === 1 ? '' : 's'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> Due in {dueInCycles} cycles (Cycle {mandate.deadlineCycle})
                  </span>
                )}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{getMandateNotionalLabel(mandate)}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Slots left: {state.actionSlotsRemaining}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close mandate detail"
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Regulatory warning strip */}
        {regulatoryFlags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-amber-200 bg-amber-50 px-6 py-2.5 text-xs text-amber-900">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700" />
            <span className="font-semibold">Regulatory review required:</span>
            <span>{regulatoryFlags.join(' · ')}</span>
          </div>
        )}

        {/* Inline feedback strip */}
        {feedback && (
          <div
            className={`border-b px-6 py-2 text-xs font-medium ${
              feedback.tone === 'emerald'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : feedback.tone === 'rose'
                  ? 'border-rose-200 bg-rose-50 text-rose-900'
                  : feedback.tone === 'amber'
                    ? 'border-amber-200 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-slate-50 text-slate-800'
            }`}
          >
            {feedback.message}
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex items-center gap-1 border-b border-slate-200 bg-white px-6 pt-2">
          {[
            { id: 'overview' as const, label: 'Client Profile & Brief', icon: Building2 },
            {
              id: 'followups' as const,
              label: `Follow-up Questions (${askedQuestions.length}/${allFollowUps.length})`,
              icon: MessageSquareText,
            },
            { id: 'dataroom' as const, label: 'Data Room', icon: FolderOpen },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                section === id
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {section === 'overview' && (
            <>
              {/* Full Client Profile */}
              <section className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">Client Profile</h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    <span>{CLIENT_TYPE_LABELS[mandate.client.clientType]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{mandate.client.sector}</span>
                    {mandate.client.isAuditClient && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-rose-700">Statutory Audit Client</span>
                      </>
                    )}
                    {mandate.client.isRelatedToFirm && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-amber-700">Related to Firm</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div>
                    <div className="text-xs text-slate-500">Turnover Band</div>
                    <div className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {formatClientSizeBand(mandate.client.size)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Risk Profile</div>
                    <div className="text-xs font-semibold text-slate-900">
                      {mandate.client.riskProfile.replace(/_/g, ' ')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Decision Cycle</div>
                    <div className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {mandate.client.decisionCycleCycles} cycle{mandate.client.decisionCycleCycles > 1 ? 's' : ''}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Loyalty Score</div>
                    <div className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {mandate.client.loyaltyScore}/100
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Relationship Age</div>
                    <div className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {mandate.client.relationshipAgeCycles} cycles
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Prior Mandates</div>
                    <div className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {mandate.client.previousMandatesCompleted} completed
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-xs text-slate-500">Hedging Policy</div>
                    <div className="text-xs font-medium text-slate-900">
                      {mandate.client.hedgingPolicy
                        ? `${mandate.client.hedgingPolicy.prescribedInstruments.join(', ')} (max ${mandate.client.hedgingPolicy.maxTenorMonths}m)`
                        : 'No formal hedging policy on file'}
                    </div>
                  </div>
                </div>
              </section>

              {/* Brief Narrative */}
              <section className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">Brief Narrative</h3>
                <p className="text-sm leading-relaxed text-slate-700">{mandate.brief.narrativeText}</p>
                {mandate.brief.statedFacts.length > 0 && (
                  <div className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="mb-2 text-xs font-semibold text-slate-800">Stated Client Facts</div>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {mandate.brief.statedFacts.map((fact, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1 text-slate-400">–</span>
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {/* Revealed vs Undiscovered Hidden Facts */}
              <section className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold text-slate-900">Discovery Log</h3>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {revealedFacts.length} revealed · {Math.max(0, unrevealedCount)} hidden
                  </span>
                </div>
                {revealedFacts.length > 0 ? (
                  <ul className="space-y-2">
                    {revealedFacts.map((hf, idx) => (
                      <li key={idx} className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
                        <span className="font-semibold">{hf.importance}: </span>
                        {hf.fact}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-500">
                    No hidden facts uncovered yet. Open the Follow-up Questions tab and ask targeted questions (1 slot each) to uncover critical constraints.
                  </p>
                )}
              </section>
            </>
          )}

          {section === 'followups' && (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Available Follow-up Questions</h3>
                  <p className="text-xs text-slate-600">
                    Each question consumes <span className="font-mono font-semibold">1</span> action slot and immediately reveals any hidden brief fact tied to it.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                  {state.actionSlotsRemaining} slot{state.actionSlotsRemaining === 1 ? '' : 's'} remaining
                </span>
              </div>

              {allFollowUps.length === 0 ? (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-600">
                  No additional follow-up questions are available for this brief.
                </div>
              ) : (
                <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                  {allFollowUps.map((q) => {
                    const asked = askedQuestions.includes(q);
                    const matchingFacts = mandate.brief.hiddenFacts.filter(
                      (hf) => hf.revealedByQuestion === q
                    );
                    return (
                      <div key={q} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="text-sm font-medium text-slate-900">{q}</div>
                          {asked ? (
                            matchingFacts.length > 0 ? (
                              <div className="space-y-1">
                                {matchingFacts.map((hf, i) => (
                                  <div key={i} className="rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs text-emerald-950">
                                    <span className="font-semibold">{hf.importance} finding: </span>
                                    {hf.fact}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="text-xs text-slate-500">Asked — client confirmed no additional hidden restriction.</div>
                            )
                          ) : (
                            <div className="text-xs text-slate-500">Cost: 1 action slot</div>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={asked || state.actionSlotsRemaining < 1}
                          onClick={() => onAskFollowUp(q)}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                            asked
                              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'bg-slate-900 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500'
                          }`}
                        >
                          {asked ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" /> Asked
                            </>
                          ) : (
                            <>
                              <HelpCircle className="h-3.5 w-3.5" /> Ask (1 slot)
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {section === 'dataroom' && (
            <section className="space-y-4">
              {!dataRoomOpened && mandate.engagementChannel === 'BEAUTY_PARADE' ? (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-xs text-amber-950">
                  <div className="flex items-center gap-2 font-semibold">
                    <Lock className="h-4 w-4 text-amber-700" />
                    Full Data Room Locked Until Beauty Parade Won
                  </div>
                  <p className="mt-1.5 text-amber-900">
                    Spend 2 action slots to submit a formal RFP pitch. Baseline win probability follows firm tier and reputation.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4">
                  <DataRoomRecordTable title="Financials" data={mandate.dataRoom.financials} />
                  {mandate.dataRoom.exposures && (
                    <DataRoomRecordTable title="Exposures" data={mandate.dataRoom.exposures} />
                  )}
                  {mandate.dataRoom.marketData && (
                    <DataRoomRecordTable title="Market Data" data={mandate.dataRoom.marketData} />
                  )}
                  {mandate.dataRoom.valuationInputs && (
                    <DataRoomRecordTable title="Valuation Inputs" data={mandate.dataRoom.valuationInputs} />
                  )}
                  {mandate.dataRoom.boardNotes && mandate.dataRoom.boardNotes.length > 0 && (
                    <div className="border-b border-slate-200 pb-3 last:border-b-0 last:pb-0">
                      <div className="mb-1.5 text-xs font-semibold text-slate-800">Board Notes</div>
                      <ul className="space-y-1 text-xs text-slate-700">
                        {mandate.dataRoom.boardNotes.map((note, idx) => (
                          <li key={idx}>– {note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {mandate.dataRoom.termSheets && mandate.dataRoom.termSheets.length > 0 && (
                    <div className="border-b border-slate-200 pb-3 last:border-b-0 last:pb-0">
                      <div className="mb-1.5 text-xs font-semibold text-slate-800">
                        Term Sheets ({mandate.dataRoom.termSheets.length})
                      </div>
                      <div className="space-y-2">
                        {mandate.dataRoom.termSheets.map((ts, idx) => (
                          <div key={idx} className="rounded bg-slate-50 p-2.5 font-mono text-xs text-slate-800">
                            {formatDataValue(ts)}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {mandate.dataRoom.contracts && mandate.dataRoom.contracts.length > 0 && (
                    <div className="border-b border-slate-200 pb-3 last:border-b-0 last:pb-0">
                      <div className="mb-1.5 text-xs font-semibold text-slate-800">
                        Contracts ({mandate.dataRoom.contracts.length})
                      </div>
                      <div className="space-y-2">
                        {mandate.dataRoom.contracts.map((c, idx) => (
                          <div key={idx} className="rounded bg-slate-50 p-2.5 font-mono text-xs text-slate-800">
                            {formatDataValue(c)}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {mandate.dataRoom.regulatoryFilings && mandate.dataRoom.regulatoryFilings.length > 0 && (
                    <div>
                      <div className="mb-1.5 text-xs font-semibold text-slate-800">
                        Regulatory Filings ({mandate.dataRoom.regulatoryFilings.length})
                      </div>
                      <div className="space-y-2">
                        {mandate.dataRoom.regulatoryFilings.map((rf, idx) => (
                          <div key={idx} className="rounded bg-slate-50 p-2.5 font-mono text-xs text-slate-800">
                            {formatDataValue(rf)}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}
        </div>

        {/* Action Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSection('followups')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <HelpCircle className="h-3.5 w-3.5" /> Ask Follow-up
            </button>
            <button
              type="button"
              onClick={onOpenCalculation}
              disabled={!onOpenCalculation}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <Calculator className="h-3.5 w-3.5" />
              {calcFiled ? 'Review Calculation' : 'Open Calculation'}
            </button>
            <button
              type="button"
              onClick={onFileDeliverable}
              disabled={!onFileDeliverable}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <FileCheck2 className="h-3.5 w-3.5" />
              {hasMemo ? 'View Deliverable' : 'File Deliverable'}
            </button>
            <button
              type="button"
              onClick={onRespondToChallenge}
              disabled={!onRespondToChallenge}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <Scale className="h-3.5 w-3.5" /> Respond to Challenge
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {source === 'PIPELINE' ? (
              <>
                <button
                  type="button"
                  onClick={onOpenDecline}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 whitespace-nowrap shrink-0"
                >
                  <XCircle className="h-3.5 w-3.5" /> Decline
                </button>
                {mandate.engagementChannel === 'BEAUTY_PARADE' ? (
                  <button
                    type="button"
                    onClick={onPitch}
                    disabled={state.actionSlotsRemaining < 2}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Pitch (2 slots)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onAccept}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Accept
                  </button>
                )}
              </>
            ) : (
              <button
                type="button"
                onClick={onSubmit}
                disabled={status === 'SUBMITTED' || status === 'RESOLVED'}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 whitespace-nowrap shrink-0"
              >
                <Send className="h-3.5 w-3.5" />
                {status === 'SUBMITTED' ? 'Submitted' : 'Submit'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. Decline Reason Modal
// ---------------------------------------------------------------------------

const DECLINE_PRESET_REASONS = [
  'Conflict of interest with existing firm mandate',
  'Statutory auditor independence restriction',
  'Insufficient fee margin for advisory risk',
  'Outside current desk capacity this cycle',
  'SEBI / regulatory window concerns',
];

function DeclineReasonModal({
  mandate,
  playerLevel,
  onCancel,
  onConfirm,
}: {
  mandate: Mandate;
  playerLevel: AdvisoryDeskState['career']['level'];
  onCancel: () => void;
  onConfirm: (reason: string) => void;
}) {
  const [reason, setReason] = useState(DECLINE_PRESET_REASONS[0]);
  const priv = ADVISORY_PRIVILEGE_TABLE[playerLevel];
  const regFlags = getMandateRegulatoryFlags(mandate);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Decline mandate ${mandate.mandateId}`}
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-xl">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">Decline Mandate</h3>
            <p className="text-xs text-slate-600">
              {mandate.mandateId} · {mandate.client.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel decline"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!priv.canRejectMandates && regFlags.length === 0 && (
          <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            At L{playerLevel} ({priv.title}), rejecting clean mandates requires L5+ Director authority.
          </div>
        )}

        <div className="mt-4 space-y-2">
          <label className="block text-xs font-semibold text-slate-800">Select or enter governance reason</label>
          <div className="flex flex-col gap-1.5">
            {DECLINE_PRESET_REASONS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setReason(preset)}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                  reason === preset
                    ? 'border-slate-900 bg-slate-900 font-medium text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={2}
            placeholder="State commercial, capacity, or regulatory basis..."
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(reason)}
            className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
          >
            Confirm Decline
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 7. Main MandateBoardView Component
// ---------------------------------------------------------------------------

export function MandateBoardView({
  state,
  resolveMandate,
  onStateChange,
  externalSelectedMandateId,
  onClearExternalSelection,
  onOpenCalculation,
  onFileDeliverable,
  onRespondToChallenge,
  onSubmitMandate,
}: MandateBoardViewProps) {
  const [chapterFilter, setChapterFilter] = useState<'ALL' | ChapterTag>('ALL');
  const [clientTypeFilter, setClientTypeFilter] = useState<'ALL' | ClientType>('ALL');
  const [statusFilter, setStatusFilter] = useState<BoardStatusFilter>('ALL');
  const [deadlineFilter, setDeadlineFilter] = useState<BoardDeadlineFilter>('ALL');
  const [localSelectedId, setLocalSelectedId] = useState<string | null>(null);
  const [focusFollowUps, setFocusFollowUps] = useState(false);
  const [declineTarget, setDeclineTarget] = useState<Mandate | null>(null);
  const [feedback, setFeedback] = useState<MandateActionFeedback | null>(null);

  const selectedId = externalSelectedMandateId ?? localSelectedId;

  const boardItems = useMemo<BoardMandateItem[]>(() => {
    const items: BoardMandateItem[] = [];
    const seen = new Set<string>();

    // Active mandates first
    for (const entry of state.activeMandates) {
      const m =
        resolveMandate?.(entry.mandateId) ??
        state.mandatePipeline.find((p) => p.mandateId === entry.mandateId) ??
        getMandateById(entry.mandateId);
      if (!m) continue;
      seen.add(m.mandateId);
      const dueIn = Math.max(0, m.deadlineCycle - state.currentCycle);
      items.push({
        mandate: m,
        portfolioEntry: entry,
        source: 'ACTIVE',
        status: entry.status,
        dueInCycles: Math.min(m.dueInCycles, dueIn > 0 ? dueIn : m.dueInCycles),
        openSlotCost: getOpenActionSlotCost(m),
        regulatoryFlags: getMandateRegulatoryFlags(m),
      });
    }

    // Pipeline mandates
    for (const m of state.mandatePipeline) {
      if (seen.has(m.mandateId)) continue;
      const dueIn = Math.max(0, m.deadlineCycle - state.currentCycle);
      items.push({
        mandate: m,
        source: 'PIPELINE',
        status: m.status,
        dueInCycles: dueIn >= 0 ? Math.min(m.dueInCycles, dueIn === 0 ? m.dueInCycles : dueIn) : m.dueInCycles,
        openSlotCost: getOpenActionSlotCost(m),
        regulatoryFlags: getMandateRegulatoryFlags(m),
      });
    }

    return items;
  }, [state.activeMandates, state.mandatePipeline, state.currentCycle, resolveMandate]);

  const availableChapters = useMemo(() => {
    const set = new Set<ChapterTag>();
    boardItems.forEach((it) => set.add(it.mandate.chapterTag));
    return Array.from(set).sort((a, b) => a - b);
  }, [boardItems]);

  const availableClientTypes = useMemo(() => {
    const set = new Set<ClientType>();
    boardItems.forEach((it) => set.add(it.mandate.client.clientType));
    return Array.from(set).sort();
  }, [boardItems]);

  const filteredItems = useMemo(() => {
    return boardItems.filter((item) => {
      if (chapterFilter !== 'ALL' && item.mandate.chapterTag !== chapterFilter) return false;
      if (clientTypeFilter !== 'ALL' && item.mandate.client.clientType !== clientTypeFilter) return false;
      if (statusFilter === 'PIPELINE' && item.source !== 'PIPELINE') return false;
      if (statusFilter === 'ACTIVE' && item.source !== 'ACTIVE') return false;
      if (
        statusFilter !== 'ALL' &&
        statusFilter !== 'PIPELINE' &&
        statusFilter !== 'ACTIVE' &&
        item.status !== statusFilter
      ) {
        return false;
      }
      if (deadlineFilter === 'URGENT_1' && item.dueInCycles > 1) return false;
      if (deadlineFilter === 'SOON_2' && item.dueInCycles > 2) return false;
      if (deadlineFilter === 'LATER_3' && item.dueInCycles < 3) return false;
      return true;
    });
  }, [boardItems, chapterFilter, clientTypeFilter, statusFilter, deadlineFilter]);

  const selectedItem = useMemo(
    () => boardItems.find((it) => it.mandate.mandateId === selectedId) ?? null,
    [boardItems, selectedId]
  );

  const emitTransition = (res: BoardTransitionResult) => {
    setFeedback(res.feedback);
    onStateChange?.(res.nextState, res.feedback);
  };

  const handleOpenMandate = (item: BoardMandateItem, openFollowUps = false) => {
    const res = openMandateAction(state, item.mandate);
    emitTransition(res);
    setFocusFollowUps(openFollowUps);
    setLocalSelectedId(item.mandate.mandateId);
  };

  const handleCloseModal = () => {
    setLocalSelectedId(null);
    setFocusFollowUps(false);
    onClearExternalSelection?.();
  };

  const resetFilters = () => {
    setChapterFilter('ALL');
    setClientTypeFilter('ALL');
    setStatusFilter('ALL');
    setDeadlineFilter('ALL');
  };

  const activeCount = boardItems.filter((it) => it.source === 'ACTIVE').length;
  const pipelineCount = boardItems.filter((it) => it.source === 'PIPELINE').length;

  return (
    <div className="space-y-5">
      {/* Header & Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">Mandate Board</h2>
            <p className="text-xs text-slate-600 tabular-nums">
              {activeCount} active on desk · {pipelineCount} in intake pipeline · Showing {filteredItems.length} of {boardItems.length}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(
                [
                  ['ALL', 'All'],
                  ['ACTIVE', `Active (${activeCount})`],
                  ['PIPELINE', `Pipeline (${pipelineCount})`],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setStatusFilter(val)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    statusFilter === val
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Secondary filter controls */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-3">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Filter className="h-3.5 w-3.5" /> Filters
          </span>

          <select
            aria-label="Filter by chapter"
            value={chapterFilter}
            onChange={(e) =>
              setChapterFilter(e.target.value === 'ALL' ? 'ALL' : (Number(e.target.value) as ChapterTag))
            }
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-slate-900 focus:outline-none"
          >
            <option value="ALL">All Chapters</option>
            {availableChapters.map((ch) => (
              <option key={ch} value={ch}>
                Ch. {ch} · {AFM_CHAPTER_LABELS[ch]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by client type"
            value={clientTypeFilter}
            onChange={(e) => setClientTypeFilter(e.target.value as 'ALL' | ClientType)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-slate-900 focus:outline-none"
          >
            <option value="ALL">All Client Types</option>
            {availableClientTypes.map((ct) => (
              <option key={ct} value={ct}>
                {CLIENT_TYPE_LABELS[ct]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by exact status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as BoardStatusFilter)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-slate-900 focus:outline-none"
          >
            <option value="ALL">Any Status</option>
            <option value="PIPELINE">Pipeline Only</option>
            <option value="ACTIVE">Active Only</option>
            <option value="INTAKE">Intake</option>
            <option value="DATA_ROOM_OPEN">Data Room Open</option>
            <option value="CALCULATED">Calculated</option>
            <option value="CHALLENGED">Challenged</option>
            <option value="SUBMITTED">Submitted</option>
          </select>

          <select
            aria-label="Filter by deadline"
            value={deadlineFilter}
            onChange={(e) => setDeadlineFilter(e.target.value as BoardDeadlineFilter)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-slate-900 focus:outline-none"
          >
            <option value="ALL">Any Deadline</option>
            <option value="URGENT_1">Due ≤ 1 cycle</option>
            <option value="SOON_2">Due ≤ 2 cycles</option>
            <option value="LATER_3">Due 3+ cycles</option>
          </select>

          {(chapterFilter !== 'ALL' ||
            clientTypeFilter !== 'ALL' ||
            statusFilter !== 'ALL' ||
            deadlineFilter !== 'ALL') && (
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Transient feedback banner */}
      {feedback && !selectedItem && (
        <div
          className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-xs font-medium ${
            feedback.tone === 'emerald'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : feedback.tone === 'rose'
                ? 'border-rose-200 bg-rose-50 text-rose-900'
                : feedback.tone === 'amber'
                  ? 'border-amber-200 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-800'
          }`}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notification"
            className="rounded p-1 hover:bg-black/5"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Mandate Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <FileText className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 text-sm font-semibold text-slate-900">No mandates match these filters</h3>
          <p className="mt-1 text-xs text-slate-600">
            Adjust or clear your chapter, client type, status, or deadline filters to see available work.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredItems.map((item) => {
            const { mandate, source, status, dueInCycles, openSlotCost, regulatoryFlags } = item;
            const isBeautyParade = mandate.engagementChannel === 'BEAUTY_PARADE';
            const isUrgent = dueInCycles <= DEADLINE_WARNING_CYCLES;
            const opened = isMandateDataRoomOpened(state, mandate.mandateId);

            return (
              <article
                key={mandate.mandateId}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
              >
                <div className="space-y-3">
                  {/* Quiet metadata kicker (zero pill soup) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono font-semibold text-slate-800">{mandate.mandateId}</span>
                      <span aria-hidden="true">·</span>
                      <span>Ch. {mandate.chapterTag}</span>
                      <span aria-hidden="true">·</span>
                      <span className={source === 'ACTIVE' ? 'font-semibold text-emerald-700' : 'text-slate-600'}>
                        {source === 'ACTIVE' ? MANDATE_STATUS_LABELS[status] : 'Pipeline'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Required Engagement Channel Badge */}
                      <span
                        className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                          isBeautyParade
                            ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                            : mandate.engagementChannel === 'TIED_RELATED_PARTY'
                              ? 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
                              : mandate.engagementChannel === 'TIER1_RETAINER'
                                ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
                                : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {CHANNEL_SHORT_LABELS[mandate.engagementChannel]}
                      </span>
                    </div>
                  </div>

                  {/* Primary Title & Client */}
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setFocusFollowUps(false);
                        setLocalSelectedId(mandate.mandateId);
                      }}
                      className="group inline-flex items-center gap-1.5 text-left text-base font-bold text-slate-900 hover:text-slate-700"
                    >
                      <span>{MANDATE_TYPE_LABELS[mandate.type]}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-700" />
                    </button>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                      <span className="font-medium text-slate-800">{mandate.client.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CLIENT_TYPE_LABELS[mandate.client.clientType]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{getMandateNotionalLabel(mandate)}</span>
                    </div>
                  </div>

                  {/* Brief preview */}
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {mandate.brief.narrativeText}
                  </p>

                  {/* Metrics line: Deadline + Open Cost + Regulatory warning */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 tabular-nums ${
                        isUrgent ? 'font-semibold text-rose-700' : 'text-slate-700'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      {isUrgent
                        ? `Due in ${dueInCycles} cycle${dueInCycles === 1 ? '' : 's'} (urgent)`
                        : `Due in ${dueInCycles} cycles`}
                    </span>

                    <span className="inline-flex items-center gap-1 font-mono text-slate-700 tabular-nums">
                      {opened ? <Unlock className="h-3.5 w-3.5 text-emerald-600" /> : <Lock className="h-3.5 w-3.5 text-slate-500" />}
                      {opened
                        ? 'Opened'
                        : `${openSlotCost} slot${openSlotCost > 1 ? 's' : ''} to ${isBeautyParade ? 'pitch' : 'open'}`}
                    </span>

                    {regulatoryFlags.length > 0 && (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-800 ring-1 ring-amber-200">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                        {regulatoryFlags.length === 1 ? regulatoryFlags[0] : `${regulatoryFlags.length} Reg. Flags`}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5">
                  <button
                    type="button"
                    onClick={() => handleOpenMandate(item, false)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <FolderOpen className="h-3.5 w-3.5" /> Open Mandate
                  </button>

                  {source === 'PIPELINE' && isBeautyParade && (
                    <button
                      type="button"
                      disabled={state.actionSlotsRemaining < 2}
                      onClick={() => emitTransition(pitchBeautyParadeAction(state, mandate))}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap shrink-0"
                    >
                      <Sparkles className="h-3.5 w-3.5" /> Pitch (2 slots)
                    </button>
                  )}

                  {source === 'PIPELINE' && !isBeautyParade && (
                    <button
                      type="button"
                      onClick={() => emitTransition(acceptMandateAction(state, mandate))}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Accept
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setFocusFollowUps(true);
                      setLocalSelectedId(mandate.mandateId);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    <HelpCircle className="h-3.5 w-3.5" /> Request More Info
                  </button>

                  {source === 'PIPELINE' && (
                    <button
                      type="button"
                      onClick={() => setDeclineTarget(mandate)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 whitespace-nowrap shrink-0"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Decline
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Mandate Detail Modal */}
      {selectedItem && (
        <MandateDetailModal
          item={selectedItem}
          state={state}
          initialFocusFollowUps={focusFollowUps}
          feedback={feedback}
          onClose={handleCloseModal}
          onAccept={() => emitTransition(acceptMandateAction(state, selectedItem.mandate))}
          onPitch={() => emitTransition(pitchBeautyParadeAction(state, selectedItem.mandate))}
          onOpenDecline={() => setDeclineTarget(selectedItem.mandate)}
          onAskFollowUp={(q) => emitTransition(askFollowUpQuestionAction(state, selectedItem.mandate, q))}
          onOpenCalculation={onOpenCalculation ? () => onOpenCalculation(selectedItem.mandate) : undefined}
          onFileDeliverable={onFileDeliverable ? () => onFileDeliverable(selectedItem.mandate) : undefined}
          onRespondToChallenge={
            onRespondToChallenge ? () => onRespondToChallenge(selectedItem.mandate) : undefined
          }
          onSubmit={() => {
            if (onSubmitMandate) {
              onSubmitMandate(selectedItem.mandate);
            } else {
              emitTransition(submitMandateAction(state, selectedItem.mandate));
            }
          }}
        />
      )}

      {/* Decline Reason Modal */}
      {declineTarget && (
        <DeclineReasonModal
          mandate={declineTarget}
          playerLevel={state.career.level}
          onCancel={() => setDeclineTarget(null)}
          onConfirm={(reason) => {
            const res = declineMandateAction(state, declineTarget, reason);
            emitTransition(res);
            if (res.feedback.ok) {
              setDeclineTarget(null);
              if (selectedId === declineTarget.mandateId) handleCloseModal();
            }
          }}
        />
      )}
    </div>
  );
}
