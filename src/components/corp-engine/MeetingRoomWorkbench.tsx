import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Coins,
  FileText,
  Gavel,
  Scale,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import type {
  AttendeeStance,
  CompanyLedger,
  ComplianceFlag,
  CorpRole,
  LedgerMutation,
  MeetingRecord,
  MeetingResolutionResult,
  MeetingRubricBreakdown,
  MeetingScenario,
  ObjectionResponseId,
  ShadowAttendee as ShadowAttendeeData,
  VotingMode,
} from '../../types/corp/companyLedger';
import {
  MEETING_CATALOGUE,
  MEETING_SPLIT_DATE_REFS,
  SECRETARIAL_STANDARD_REFS,
  getMeetingTypeById,
} from '../../data/corp/meetingCatalogue';
import {
  MEETING_SCENARIOS,
  buildLiveAttendeesFromLedger,
} from '../../data/corp/meetingScenarios';
import {
  SEC96_AGM_SCENARIOS,
  SEC96_AGM_VERIFICATION,
} from '../../data/corp/modules/sec96AGM';
import {
  SEC97_TRIBUNAL_SCENARIOS,
  SEC97_TRIBUNAL_VERIFICATION,
} from '../../data/corp/modules/sec97TribunalCall';
import {
  SEC100_EGM_SCENARIOS,
  SEC100_EGM_VERIFICATION,
} from '../../data/corp/modules/sec100EGM';
import {
  SEC101_NOTICE_SCENARIOS,
  SEC101_NOTICE_VERIFICATION,
} from '../../data/corp/modules/sec101Notice';
import {
  SEC103_QUORUM_SCENARIOS,
  SEC103_QUORUM_VERIFICATION,
} from '../../data/corp/modules/sec103Quorum';
import {
  SEC105_PROXIES_SCENARIOS,
  SEC105_PROXIES_VERIFICATION,
} from '../../data/corp/modules/sec105Proxies';
import {
  SEC106_VOTING_RIGHTS_SCENARIOS,
  SEC106_VOTING_RIGHTS_VERIFICATION,
} from '../../data/corp/modules/sec106VotingRights';
import {
  SEC107_VOTING_SCENARIOS,
  SEC107_VOTING_VERIFICATION,
} from '../../data/corp/modules/sec107Voting';
import {
  SEC110_POSTAL_BALLOT_SCENARIOS,
  SEC110_POSTAL_BALLOT_VERIFICATION,
} from '../../data/corp/modules/sec110PostalBallot';
import {
  SEC114_RESOLUTIONS_SCENARIOS,
  SEC114_RESOLUTIONS_VERIFICATION,
} from '../../data/corp/modules/sec114Resolutions';
import {
  SEC117_FILINGS_SCENARIOS,
  SEC117_FILINGS_VERIFICATION,
} from '../../data/corp/modules/sec117Filings';
import {
  SEC118_MINUTES_SCENARIOS,
  SEC118_MINUTES_VERIFICATION,
} from '../../data/corp/modules/sec118Minutes';
import {
  SEC48_CLASS_MEETINGS_SCENARIOS,
  SEC48_CLASS_MEETINGS_VERIFICATION,
} from '../../data/corp/modules/sec48ClassMeetings';
import {
  SEC111_REPRESENTATION_SCENARIOS,
  SEC111_REPRESENTATION_VERIFICATION,
} from '../../data/corp/modules/sec111Representation';
import {
  SEC173_FREQUENCY_SCENARIOS,
  SEC173_FREQUENCY_VERIFICATION,
} from '../../data/corp/modules/sec173Frequency';
import {
  SEC173_NOTICE_SCENARIOS,
  SEC173_NOTICE_VERIFICATION,
} from '../../data/corp/modules/sec173Notice';
import {
  SEC174_QUORUM_SCENARIOS,
  SEC174_QUORUM_VERIFICATION,
} from '../../data/corp/modules/sec174Quorum';
import {
  SEC175_CIRCULATION_SCENARIOS,
  SEC175_CIRCULATION_VERIFICATION,
} from '../../data/corp/modules/sec175Circulation';
import {
  SEC179_POWERS_SCENARIOS,
  SEC179_POWERS_VERIFICATION,
} from '../../data/corp/modules/sec179Powers';
import {
  SEC180_RESTRICTIONS_SCENARIOS,
  SEC180_RESTRICTIONS_VERIFICATION,
} from '../../data/corp/modules/sec180Restrictions';
import {
  SEC184_INTEREST_SCENARIOS,
  SEC184_INTEREST_VERIFICATION,
} from '../../data/corp/modules/sec184Interest';
import {
  SEC177_AC_SCENARIOS,
  SEC177_AC_VERIFICATION,
} from '../../data/corp/modules/sec177AuditCommittee';
import {
  SEC178_NRC_SRC_SCENARIOS,
  SEC178_NRC_SRC_VERIFICATION,
} from '../../data/corp/modules/sec178NrcSrc';
import {
  SEC135_CSR_SCENARIOS,
  SEC135_CSR_VERIFICATION,
} from '../../data/corp/modules/sec135CsrCommittee';
import {
  RULE3_VC_SCENARIOS,
  RULE3_VC_VERIFICATION,
} from '../../data/corp/modules/rule3VideoConferencing';
import {
  SEC118_BOARD_MINUTES_SCENARIOS,
  SEC118_BOARD_MINUTES_VERIFICATION,
} from '../../data/corp/modules/sec118BoardMinutes';
import type { SecWiseHandoffArtifact, SecWiseRole, SecWiseRoleAttempt } from '../../data/corp/secwise/types';
import {
  countDualRoleProgress,
  loadLabDualRoleState,
  persistLabDualRoleState,
  recordLabBmCompletion,
  recordLabCmCompletion,
  type LabDualRoleStorageState,
} from '../../data/corp/dualRole/types';
import {
  DEPT5_ALL_SCENARIO_IDS,
  DEPT5_DUAL_ROLE_STORAGE_KEY,
  resolveDept5SpecByCode,
} from '../../data/corp/dualRole/dept5DualRole';
import { DualRoleLabBanner } from './dualRole/DualRoleLabBanner';
import { Dept5CounterpartPanel, Dept5HandoffStrip } from './dualRole/Dept5DualRoleControls';

function dayDiffBetween(isoA: string, isoB: string): number {
  const a = Date.parse(`${isoA}T00:00:00Z`);
  const b = Date.parse(`${isoB}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.abs(Math.round((b - a) / 86400000));
}

function computeBoardTimelineMetrics(
  audit: NonNullable<MeetingScenario['boardFrequencyAudit']>,
  slotToMeeting: Record<string, string>
) {
  const placedDates = audit.timelineSlots
    .filter((s) => Boolean(slotToMeeting[s.id]))
    .map((s) => ({ slot: s, date: s.date }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const gaps: number[] = [];
  for (let i = 1; i < placedDates.length; i += 1) {
    gaps.push(dayDiffBetween(placedDates[i - 1].date, placedDates[i].date));
  }
  const maxGap = gaps.length > 0 ? Math.max(...gaps) : undefined;
  const minGap = gaps.length > 0 ? Math.min(...gaps) : undefined;
  const count = placedDates.length;

  let withinFirst30Days: boolean | undefined;
  let gapDays: number | undefined;
  let isCompliant = false;

  if (audit.kind === 'first_meeting' && audit.incorporationDate) {
    if (placedDates.length > 0) {
      const daysAfter = dayDiffBetween(audit.incorporationDate, placedDates[0].date);
      withinFirst30Days = placedDates[0].date <= (audit.lastValidDate ?? placedDates[0].date);
      gapDays = daysAfter;
      isCompliant = Boolean(withinFirst30Days);
    } else {
      const fallbackDays = audit.proposedDate
        ? dayDiffBetween(audit.incorporationDate, audit.proposedDate)
        : undefined;
      withinFirst30Days = false;
      gapDays = fallbackDays;
      isCompliant = false;
    }
  } else if (audit.kind === 'gap_120') {
    gapDays = maxGap ?? 140;
    isCompliant = count >= audit.expectedMinMeetings && maxGap !== undefined && maxGap <= (audit.maxGapDays ?? 120);
  } else if (audit.kind === 'sec173_5_exemption') {
    const hasH1 = placedDates.some((p) => p.slot.half === 'H1');
    const hasH2 = placedDates.some((p) => p.slot.half === 'H2');
    gapDays = minGap;
    isCompliant =
      count >= audit.expectedMinMeetings &&
      hasH1 &&
      hasH2 &&
      minGap !== undefined &&
      minGap >= (audit.minGapDays ?? 90);
  }

  return {
    placedDates,
    gaps,
    maxGap,
    minGap,
    count,
    withinFirst30Days,
    gapDays,
    isCompliant,
  };
}

const ALL_MEETING_SCENARIOS: MeetingScenario[] = [
  ...MEETING_SCENARIOS,
  ...SEC96_AGM_SCENARIOS,
  ...SEC97_TRIBUNAL_SCENARIOS,
  ...SEC100_EGM_SCENARIOS,
  ...SEC101_NOTICE_SCENARIOS,
  ...SEC103_QUORUM_SCENARIOS,
  ...SEC105_PROXIES_SCENARIOS,
  ...SEC106_VOTING_RIGHTS_SCENARIOS,
  ...SEC107_VOTING_SCENARIOS,
  ...SEC110_POSTAL_BALLOT_SCENARIOS,
  ...SEC114_RESOLUTIONS_SCENARIOS,
  ...SEC117_FILINGS_SCENARIOS,
  ...SEC118_MINUTES_SCENARIOS,
  ...SEC48_CLASS_MEETINGS_SCENARIOS,
  ...SEC111_REPRESENTATION_SCENARIOS,
  ...SEC173_FREQUENCY_SCENARIOS,
  ...SEC173_NOTICE_SCENARIOS,
  ...SEC174_QUORUM_SCENARIOS,
  ...SEC175_CIRCULATION_SCENARIOS,
  ...SEC179_POWERS_SCENARIOS,
  ...SEC180_RESTRICTIONS_SCENARIOS,
  ...SEC184_INTEREST_SCENARIOS,
  ...SEC177_AC_SCENARIOS,
  ...SEC178_NRC_SRC_SCENARIOS,
  ...SEC135_CSR_SCENARIOS,
  ...RULE3_VC_SCENARIOS,
  ...SEC118_BOARD_MINUTES_SCENARIOS,
];
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from './ScoringEngine';
import { formatDisplayDate } from './DeadlineEngine';
import { computeMeetingQuorum, evaluateQuorumRubric } from './QuorumEngine';
import { evaluateNoticeCheck } from './NoticeValidator';
import { VOTING_MODE_LABELS, evaluateVotingRubric, tallyVotes } from './VotingTabulator';
import { evaluateMinutes } from './MinutesRecorder';
import { MeetingRoomCanvas } from './MeetingRoomCanvas';

type MeetingStage = 'briefing' | 'notice' | 'quorum' | 'tabling' | 'voting' | 'minutes' | 'debrief';

const STAGE_ORDER: { id: MeetingStage; label: string }[] = [
  { id: 'briefing', label: '1. Briefing' },
  { id: 'notice', label: '2. Notice Check' },
  { id: 'quorum', label: '3. Quorum' },
  { id: 'tabling', label: '4. Tabling' },
  { id: 'voting', label: '5. Voting' },
  { id: 'minutes', label: '6. Minutes' },
];

interface MeetingRoomWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

/** Deterministic scramble per objection so response order never reveals the answer */
function getScrambledResponses(seed: string): { id: ObjectionResponseId; label: string }[] {
  const base: { id: ObjectionResponseId; label: string }[] = [
    { id: 'sustain', label: 'Sustain the objection' },
    { id: 'overrule', label: 'Overrule the objection' },
    { id: 'ask_cs', label: 'Ask the Company Secretary for advice (1 Token)' },
    { id: 'adjourn', label: 'Adjourn the meeting' },
  ];
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  const result = [...base];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = (hash + i * 7) % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const MeetingRoomWorkbench: React.FC<MeetingRoomWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [activeScenario, setActiveScenario] = useState<MeetingScenario | null>(() =>
    initialScenarioId
      ? ALL_MEETING_SCENARIOS.find((s) => s.id === initialScenarioId) ?? null
      : null
  );
  const [showCatalogue, setShowCatalogue] = useState(false);
  const [catalogueFilter, setCatalogueFilter] = useState<'ALL' | 'Members' | 'Board' | 'Committee' | 'Creditor' | 'Tribunal'>('ALL');
  const [dualRoleState, setDualRoleState] = useState<LabDualRoleStorageState>(() =>
    loadLabDualRoleState(DEPT5_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeDualRole, setActiveDualRole] = useState<SecWiseRole>(() => {
    const stored = loadLabDualRoleState(DEPT5_DUAL_ROLE_STORAGE_KEY).currentRole;
    if (stored) return stored;
    return role === 'BM' ? 'BM' : 'CM';
  });
  const dualProgress = useMemo(
    () => countDualRoleProgress(dualRoleState, DEPT5_ALL_SCENARIO_IDS),
    [dualRoleState]
  );
  const handleChangeDualRole = (nextRole: SecWiseRole) => {
    setActiveDualRole(nextRole);
    setDualRoleState((prev) => {
      const updated: LabDualRoleStorageState = { ...prev, currentRole: nextRole };
      persistLabDualRoleState(DEPT5_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };
  const handleSaveDualRoleNote = (
    scenarioId: string,
    targetRole: SecWiseRole,
    artifact: SecWiseHandoffArtifact
  ) => {
    const now = new Date().toISOString();
    const attempt: SecWiseRoleAttempt = {
      score: 100,
      rubrics: [20, 20, 20, 20, 20],
      decisions: ['workbench-completed'],
      completedAt: now,
    };
    setDualRoleState((prev) => {
      const updated =
        targetRole === 'CM'
          ? recordLabCmCompletion(prev, scenarioId, attempt, artifact)
          : recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(DEPT5_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };
  const handleSaveDualRoleAttempt = (
    scenarioId: string,
    targetRole: SecWiseRole,
    attempt: SecWiseRoleAttempt,
    artifact?: SecWiseHandoffArtifact
  ) => {
    setDualRoleState((prev) => {
      const updated =
        targetRole === 'CM' && artifact
          ? recordLabCmCompletion(prev, scenarioId, attempt, artifact)
          : recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(DEPT5_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  // Active scenario state
  const [stage, setStage] = useState<MeetingStage>('briefing');
  const [flaggedNoticeIds, setFlaggedNoticeIds] = useState<string[]>([]);
  const [quorumChoice, setQuorumChoice] = useState<boolean | null>(null);
  const [adjournmentChoice, setAdjournmentChoice] = useState<string>('');
  const [selectedAttendee, setSelectedAttendee] = useState<ShadowAttendeeData | null>(null);
  const [objectionDecisions, setObjectionDecisions] = useState<
    Record<string, { choice: ObjectionResponseId; csConsulted: boolean }>
  >({});
  const [csTokens, setCsTokens] = useState<number>(5);
  const [votingMode, setVotingMode] = useState<VotingMode>('show_of_hands');
  const [declaredResult, setDeclaredResult] = useState<MeetingResolutionResult | null>(null);
  const [minutesText, setMinutesText] = useState<string>('');
  const [tribunalAppDrafts, setTribunalAppDrafts] = useState<Record<string, string>>({});
  const [reqDrafts, setReqDrafts] = useState<Record<string, string>>({});
  const [adjournmentDrafts, setAdjournmentDrafts] = useState<Record<string, string>>({});
  const [proxyFormDrafts, setProxyFormDrafts] = useState<Record<string, string>>({});
  const [adjustedVotesInput, setAdjustedVotesInput] = useState<string>('');
  const [pollDemandChoice, setPollDemandChoice] = useState<'honour' | 'dismiss' | null>(null);
  const [postalBallotDrafts, setPostalBallotDrafts] = useState<Record<string, string>>({});
  const [recomputedType, setRecomputedType] = useState<'ordinary' | 'special'>('ordinary');
  const [recomputedForInput, setRecomputedForInput] = useState<string>('');
  const [recomputedAgainstInput, setRecomputedAgainstInput] = useState<string>('');
  const [recomputedValid, setRecomputedValid] = useState<boolean | null>(null);
  const [mgt14Action, setMgt14Action] = useState<'file' | 'exempt' | null>(null);
  const [mgt14Attached, setMgt14Attached] = useState<boolean>(false);
  const [mgt14DueDateInput, setMgt14DueDateInput] = useState<string>('');
  const [minutesPreparedDays, setMinutesPreparedDays] = useState<number>(15);
  const [signedByChairman, setSignedByChairman] = useState<boolean>(true);
  const [classVariationDecision, setClassVariationDecision] = useState<boolean | null>(null);
  const [verifiedRepIds, setVerifiedRepIds] = useState<Record<string, boolean>>({});
  const [timelineAssignments, setTimelineAssignments] = useState<Record<string, string>>({});
  const [draggedMeetingId, setDraggedMeetingId] = useState<string | null>(null);
  const [selectedMeetingTokenId, setSelectedMeetingTokenId] = useState<string | null>(null);
  const [lastValidDateInput, setLastValidDateInput] = useState<string>('');
  const [minMeetingsInput, setMinMeetingsInput] = useState<string>('');
  const [boardNoticeDecision, setBoardNoticeDecision] = useState<
    'flag_short_notice' | 'valid_short_notice' | 'circulate_for_ratification' | 'treat_final' | null
  >(null);
  const [selectedAdjournDate, setSelectedAdjournDate] = useState<string>('');
  const [adjournTokenDragging, setAdjournTokenDragging] = useState<boolean>(false);
  const [circulationDecision, setCirculationDecision] = useState<
    'approve_circulation' | 'convert_to_board_meeting' | 'reject_prohibited_179' | null
  >(null);
  const [powerAssignments, setPowerAssignments] = useState<
    Record<string, 'meeting_only' | 'circulation_permitted'>
  >({});
  const [draggedPowerId, setDraggedPowerId] = useState<string | null>(null);
  const [selectedPowerTokenId, setSelectedPowerTokenId] = useState<string | null>(null);
  const [mgt14ExemptDecision, setMgt14ExemptDecision] = useState<
    'not_required_private' | 'file_mgt14' | null
  >(null);
  const [sec180AmountInput, setSec180AmountInput] = useState<string>('');
  const [sec180Decision, setSec180Decision] = useState<
    'sr_specified_limit' | 'br_only_private_exempt' | 'flag_and_reverse_excess' | null
  >(null);
  const [sec184Decision, setSec184Decision] = useState<
    'flag_mbp1_omission' | 'recuse' | 'participate_after_disclosure' | null
  >(null);
  const [acNumericInput, setAcNumericInput] = useState<string>('');
  const [acDecision, setAcDecision] = useState<
    'refuse_not_covered' | 'flag_frequency_breach' | 'approve_rpt_after_recusal' | 'reject_rpt' | null
  >(null);
  const [nrcSrcNumericInput, setNrcSrcNumericInput] = useState<string>('');
  const [nrcSrcDecision, setNrcSrcDecision] = useState<
    'refuse_nrc_exempt' | 'constitute_src_required' | 'refuse_src_below_1000' | null
  >(null);
  const [csrObligationInput, setCsrObligationInput] = useState<string>('');
  const [csrDecision, setCsrDecision] = useState<
    'committee_required' | 'board_may_discharge' | null
  >(null);
  const [vcRecordingDone, setVcRecordingDone] = useState<boolean>(true);
  const [vcRegisterMaintained, setVcRegisterMaintained] = useState<boolean>(true);
  const [vcDecision, setVcDecision] = useState<
    'confirm_vc_quorum' | 'confirm_rule4_omitted' | 'flag_missing_register' | null
  >(null);
  const [ss1CirculatedDate, setSs1CirculatedDate] = useState<string>('');
  const [ss1SignedDate, setSs1SignedDate] = useState<string>('');
  const [ss1SignedByChair, setSs1SignedByChair] = useState<boolean>(true);
  const [ss1Decision, setSs1Decision] = useState<
    'flag_delayed_circulation' | 'reject_post_signing_insertion' | null
  >(null);
  const [quorumRollCalled, setQuorumRollCalled] = useState<boolean>(false);
  const [castingVoteChoice, setCastingVoteChoice] = useState<
    'cast_for' | 'cast_against' | 'abstain' | 'barred_by_articles' | null
  >(null);
  const [discussedItemIds, setDiscussedItemIds] = useState<string[]>([]);
  const [savedToLedger, setSavedToLedger] = useState<boolean>(false);

  const liveContext = useMemo(() => {
    if (!activeScenario) return null;
    return buildLiveAttendeesFromLedger(activeScenario, ledger);
  }, [activeScenario, ledger]);

  const quorumComputed = useMemo(() => {
    if (!activeScenario || !liveContext) return null;
    return computeMeetingQuorum(activeScenario, liveContext.attendees, ledger);
  }, [activeScenario, liveContext, ledger]);

  const objectingAttendees = useMemo(() => {
    if (!liveContext) return [];
    return liveContext.attendees.filter((a) => a.stance === 'object' && a.objection);
  }, [liveContext]);

  const resolvedObjectionIds = useMemo(() => {
    const set = new Set<string>();
    for (const [id, entry] of Object.entries(objectionDecisions)) {
      if (entry.choice !== 'ask_cs') {
        set.add(id);
      }
    }
    return set;
  }, [objectionDecisions]);

  const visualStanceOverrides = useMemo(() => {
    const overrides: Record<string, AttendeeStance> = {};
    for (const att of objectingAttendees) {
      const dec = objectionDecisions[att.id];
      if (!dec || dec.choice === 'ask_cs') continue;
      if (dec.choice === 'sustain' && att.isInterested) {
        overrides[att.id] = 'recuse';
      } else if (dec.choice === 'overrule') {
        overrides[att.id] = 'abstain';
      }
    }
    return overrides;
  }, [objectingAttendees, objectionDecisions]);

  const voteTally = useMemo(() => {
    if (!activeScenario || !liveContext) return null;
    return tallyVotes(activeScenario, liveContext.attendees, votingMode);
  }, [activeScenario, liveContext, votingMode]);

  const startScenario = (scenario: MeetingScenario) => {
    setActiveScenario(scenario);
    setStage('briefing');
    setFlaggedNoticeIds([]);
    setQuorumChoice(null);
    setAdjournmentChoice('');
    setSelectedAttendee(null);
    setObjectionDecisions({});
    setCsTokens(5);
    setVotingMode('show_of_hands');
    setDeclaredResult(null);
    setMinutesText('');
    setTribunalAppDrafts({});
    setReqDrafts({});
    setAdjournmentDrafts({});
    setProxyFormDrafts({});
    setAdjustedVotesInput('');
    setPollDemandChoice(null);
    setPostalBallotDrafts({});
    setRecomputedType('ordinary');
    setRecomputedForInput('');
    setRecomputedAgainstInput('');
    setRecomputedValid(null);
    setMgt14Action(null);
    setMgt14Attached(false);
    setMgt14DueDateInput('');
    setMinutesPreparedDays(scenario.minutesAudit?.preparedDaysDefault ?? 15);
    setSignedByChairman(scenario.minutesAudit?.signedByChairmanDefault ?? true);
    setClassVariationDecision(null);
    setVerifiedRepIds({});
    setTimelineAssignments({});
    setDraggedMeetingId(null);
    setSelectedMeetingTokenId(null);
    setLastValidDateInput('');
    setMinMeetingsInput('');
    setBoardNoticeDecision(null);
    setSelectedAdjournDate('');
    setAdjournTokenDragging(false);
    setCirculationDecision(null);
    setPowerAssignments({});
    setDraggedPowerId(null);
    setSelectedPowerTokenId(null);
    setMgt14ExemptDecision(null);
    setSec180AmountInput('');
    setSec180Decision(null);
    setSec184Decision(null);
    setAcNumericInput('');
    setAcDecision(null);
    setNrcSrcNumericInput('');
    setNrcSrcDecision(null);
    setCsrObligationInput('');
    setCsrDecision(null);
    setVcRecordingDone(scenario.vcAudit?.defaultRecordingDone ?? true);
    setVcRegisterMaintained(scenario.vcAudit?.defaultRegisterMaintained ?? true);
    setVcDecision(null);
    setSs1CirculatedDate(scenario.ss1MinutesAudit?.defaultCirculatedDate ?? '');
    setSs1SignedDate(scenario.ss1MinutesAudit?.defaultSignedDate ?? '');
    setSs1SignedByChair(scenario.ss1MinutesAudit?.defaultSignedByChairperson ?? true);
    setSs1Decision(null);
    setQuorumRollCalled(false);
    setCastingVoteChoice(null);
    setDiscussedItemIds([]);
    setSavedToLedger(false);
  };

  const toggleNoticeFlag = (lineId: string) => {
    setFlaggedNoticeIds((prev) =>
      prev.includes(lineId) ? prev.filter((id) => id !== lineId) : [...prev, lineId]
    );
  };

  const handleRuleObjection = (attendee: ShadowAttendeeData, choice: ObjectionResponseId) => {
    if (choice === 'ask_cs') {
      if (csTokens <= 0) return;
      if (!objectionDecisions[attendee.id]?.csConsulted) {
        setCsTokens((t) => Math.max(0, t - 1));
      }
      setObjectionDecisions((prev) => ({
        ...prev,
        [attendee.id]: {
          choice: prev[attendee.id]?.choice && prev[attendee.id]?.choice !== 'ask_cs'
            ? prev[attendee.id].choice
            : 'ask_cs',
          csConsulted: true,
        },
      }));
      return;
    }
    setObjectionDecisions((prev) => ({
      ...prev,
      [attendee.id]: {
        choice,
        csConsulted: prev[attendee.id]?.csConsulted ?? false,
      },
    }));
  };

  const evaluation = useMemo(() => {
    if (!activeScenario || !liveContext || !quorumComputed) return null;
    const noticeRes = evaluateNoticeCheck(activeScenario, flaggedNoticeIds);
    const quorumRes = evaluateQuorumRubric({
      scenario: activeScenario,
      computed: quorumComputed,
      playerQuorumMetChoice: quorumChoice,
      playerAdjournmentOptionId: adjournmentChoice,
    });

    // Objection Handling (20)
    const objLogs = objectingAttendees.map((att) => {
      const dec = objectionDecisions[att.id];
      const chosen = dec?.choice ?? 'adjourn';
      const correct = chosen === att.objection?.correctResponseId;
      return {
        attendeeId: att.id,
        attendeeName: att.name,
        chosenResponse: chosen,
        correctResponse: att.objection?.correctResponseId ?? 'overrule',
        correct,
        csConsulted: dec?.csConsulted ?? false,
        citation: att.objection?.citation ?? '',
      };
    });
    const correctObjCount = objLogs.filter((l) => l.correct).length;
    const objScore =
      objLogs.length === 0
        ? 20
        : Math.max(
            0,
            Math.min(
              20,
              Math.round((correctObjCount / objLogs.length) * 20)
            )
          );
    const objNote =
      correctObjCount === objLogs.length
        ? `All ${objLogs.length} objection(s) ruled accurately.`
        : `Ruled ${correctObjCount}/${objLogs.length} objection(s) accurately.`;

    const voteRes = evaluateVotingRubric({
      scenario: activeScenario,
      selectedMode: votingMode,
      declaredResult,
    });

    const minRes = evaluateMinutes(activeScenario, minutesText);

    const total =
      noticeRes.score + quorumRes.score + objScore + voteRes.score + minRes.score;
    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      noticeRes.score >= PASS_RUBRIC_MIN &&
      quorumRes.score >= PASS_RUBRIC_MIN &&
      objScore >= PASS_RUBRIC_MIN &&
      voteRes.score >= PASS_RUBRIC_MIN &&
      minRes.score >= PASS_RUBRIC_MIN;

    const breakdown: MeetingRubricBreakdown = {
      noticeProcedure: noticeRes.score,
      quorumAttendance: quorumRes.score,
      objectionHandling: objScore,
      votingResult: voteRes.score,
      minutesQuality: minRes.score,
      total,
      passed,
      notes: {
        noticeProcedure: noticeRes.note,
        quorumAttendance: quorumRes.note,
        objectionHandling: objNote,
        votingResult: voteRes.note,
        minutesQuality: minRes.note,
      },
    };

    return { breakdown, noticeRes, objLogs, voteRes, minRes };
  }, [
    activeScenario,
    liveContext,
    quorumComputed,
    flaggedNoticeIds,
    quorumChoice,
    adjournmentChoice,
    objectingAttendees,
    objectionDecisions,
    votingMode,
    declaredResult,
    minutesText,
  ]);

  const handleCommitToLedger = () => {
    if (!activeScenario || !liveContext || !quorumComputed || !evaluation || !voteTally || savedToLedger) {
      return;
    }

    const { breakdown, noticeRes, objLogs } = evaluation;
    const meetingStatus: MeetingRecord['status'] =
      declaredResult === 'not_applicable'
        ? 'Refused'
        : declaredResult === 'adjourned'
          ? 'Adjourned'
          : 'Concluded';

    const newRecord: MeetingRecord = {
      id: `mtg-${activeScenario.id}-${Date.now()}`,
      type: activeScenario.meetingKindLabel,
      date: activeScenario.eventDate,
      noticeDate: activeScenario.notice.noticeDate,
      noticeText: activeScenario.notice.lines.map((l) => `${l.label}: ${l.text}`).join('\n'),
      noticeValid: noticeRes.missedDefects.length === 0 && !activeScenario.notice.hasDeliberateDefect,
      agenda: activeScenario.discussionItems?.length
        ? activeScenario.discussionItems.map((d) => `${d.itemNumber}: ${d.title}`)
        : [activeScenario.resolution.title],
      quorumMet: quorumComputed.quorumMet,
      attendees: liveContext.attendees.map((a) => ({
        attendeeId: a.id,
        name: a.name,
        role: a.role,
        stance: visualStanceOverrides[a.id] ?? a.stance,
        countedForQuorum: a.countsForQuorum && a.stance !== 'absent' && a.stance !== 'recuse',
      })),
      objectionsHandled: objLogs,
      votingRecord: {
        modeUsed: votingMode,
        expectedMode: activeScenario.voting.expectedMode,
        votesFor: voteTally.votesFor,
        votesAgainst: voteTally.votesAgainst,
        abstentions: voteTally.abstentions,
        thresholdType: activeScenario.voting.thresholdType,
        declaredResult: declaredResult ?? 'failed',
        expectedResult: activeScenario.voting.expectedResult,
      },
      votingResult: declaredResult ?? 'failed',
      dissentNotes: objLogs
        .map((o) => `${o.attendeeName}: ${o.chosenResponse} (${o.citation})`)
        .join('; '),
      resolutions:
        declaredResult === 'not_applicable'
          ? []
          : [
              {
                id: `res-${activeScenario.id}-${Date.now()}`,
                title: activeScenario.resolution.title,
                type: activeScenario.sec180Audit
                  ? activeScenario.sec180Audit.expectedResolutionType
                  : activeScenario.boardPowersAudit
                    ? 'board'
                    : activeScenario.resolutionAudit
                    ? activeScenario.resolutionAudit.requiredType
                    : activeScenario.resolution.type === 'None'
                      ? 'Board'
                      : activeScenario.resolution.type,
                text: activeScenario.resolution.text,
                status:
                  declaredResult === 'passed'
                    ? 'Approved'
                    : declaredResult === 'adjourned'
                      ? 'Deferred'
                      : 'Rejected',
                passedDate: declaredResult === 'passed' ? activeScenario.eventDate : undefined,
                proposedByRole: role,
                ...(activeScenario.boardPowersAudit ? { under179_3: true } : {}),
                ...(activeScenario.sec180Audit
                  ? { under180: activeScenario.sec180Audit.expectedUnder180 }
                  : {}),
                ...(activeScenario.resolutionAudit
                  ? {
                      votesFor:
                        recomputedForInput.trim() !== ''
                          ? Number(recomputedForInput)
                          : activeScenario.resolutionAudit.votesFor,
                      votesAgainst:
                        recomputedAgainstInput.trim() !== ''
                          ? Number(recomputedAgainstInput)
                          : activeScenario.resolutionAudit.votesAgainst,
                      declaredType: recomputedType,
                      valid:
                        recomputedValid !== null
                          ? recomputedValid
                          : activeScenario.resolutionAudit.validExpected,
                    }
                  : {}),
              },
            ],
      minutes: minutesText.trim(),
      status: meetingStatus,
      scenarioId: activeScenario.id,
      meetingTypeId: activeScenario.meetingTypeId,
      rubricScore: breakdown,
      ...(activeScenario.withinWindow !== undefined
        ? { withinWindow: activeScenario.withinWindow }
        : {}),
      ...(activeScenario.outsideRegisteredOffice !== undefined
        ? { outsideRegisteredOffice: activeScenario.outsideRegisteredOffice }
        : {}),
      ...(activeScenario.ncltOrderRef ? { ncltOrderRef: activeScenario.ncltOrderRef } : {}),
      ...(activeScenario.calledBy ? { calledBy: activeScenario.calledBy } : {}),
      ...(activeScenario.requisitionDate ? { requisitionDate: activeScenario.requisitionDate } : {}),
      ...(activeScenario.noticeDays !== undefined
        ? { noticeDays: activeScenario.noticeDays }
        : {}),
      ...(activeScenario.shortNoticeConsent !== undefined
        ? { shortNoticeConsent: activeScenario.shortNoticeConsent }
        : {}),
      ...(activeScenario.explanatoryStatementComplete !== undefined
        ? { explanatoryStatementComplete: activeScenario.explanatoryStatementComplete }
        : {}),
      quorumRequired: quorumComputed.requiredCount,
      quorumActual: quorumComputed.eligiblePresentCount,
      ...(activeScenario.chairmanName
        ? { chairmanName: activeScenario.chairmanName }
        : {
            chairmanName:
              liveContext.attendees.find((a) => a.silhouette === 'chairman')?.name ??
              'Chairman',
          }),
      ...(activeScenario.adjournedDate && declaredResult === 'adjourned'
        ? { adjournedDate: activeScenario.adjournedDate }
        : {}),
      ...(activeScenario.proxiesFiled ? { proxiesFiled: activeScenario.proxiesFiled } : {}),
      ...(activeScenario.proxyVoteAllowed !== undefined
        ? { proxyVoteAllowed: activeScenario.proxyVoteAllowed }
        : {}),
      ...(activeScenario.votingRightsAudit
        ? {
            votingRightsAdjusted:
              adjustedVotesInput.trim() !== '' &&
              Number(adjustedVotesInput) === activeScenario.votingRightsAudit.expectedAdjustedVotes,
          }
        : activeScenario.votingRightsAdjusted !== undefined
          ? { votingRightsAdjusted: activeScenario.votingRightsAdjusted }
          : {}),
      votingMode,
      ...(activeScenario.pollDemanded !== undefined
        ? { pollDemanded: activeScenario.pollDemanded }
        : {}),
      ...(activeScenario.resultsDeclared !== undefined
        ? { resultsDeclared: activeScenario.resultsDeclared && declaredResult === 'passed' }
        : {}),
      ...(activeScenario.minutesAudit
        ? { minutesPreparedDays, signedByChairman }
        : {}),
      ...(activeScenario.classMeetingAudit
        ? {
            classId: activeScenario.classMeetingAudit.classId,
            variationApproved:
              classVariationDecision !== null
                ? classVariationDecision
                : activeScenario.classMeetingAudit.expectedApproved && declaredResult === 'passed',
          }
        : {}),
      ...(activeScenario.corporateRepresentatives &&
      activeScenario.corporateRepresentatives.length > 0
        ? {
            corporateRepresentatives: activeScenario.corporateRepresentatives.map((rep) => ({
              name: rep.name,
              representedEntity: rep.representedEntity,
              authType: rep.authType,
              authRef: rep.authRef,
              verified:
                rep.id in verifiedRepIds ? Boolean(verifiedRepIds[rep.id]) : rep.valid,
            })),
          }
        : {}),
      ...(activeScenario.boardFrequencyAudit
        ? (() => {
            const tm = computeBoardTimelineMetrics(
              activeScenario.boardFrequencyAudit,
              timelineAssignments
            );
            return {
              ...(tm.withinFirst30Days !== undefined
                ? { withinFirst30Days: tm.withinFirst30Days }
                : {}),
              ...(tm.gapDays !== undefined ? { gapDays: tm.gapDays } : {}),
              meetingsThisYear:
                tm.count > 0 ? tm.count : activeScenario.boardFrequencyAudit.expectedMinMeetings,
            };
          })()
        : {}),
      ...(activeScenario.boardNoticeAudit
        ? {
            noticeDays: activeScenario.boardNoticeAudit.noticeDays,
            shortNotice: activeScenario.boardNoticeAudit.shortNotice,
            idPresent: activeScenario.boardNoticeAudit.idPresent,
            ratificationRequired: activeScenario.boardNoticeAudit.ratificationRequired,
          }
        : {}),
      ...(activeScenario.boardQuorumAudit
        ? {
            interestedDirectorsCount: activeScenario.boardQuorumAudit.interestedDirectorsCount,
            ...(selectedAdjournDate
              ? { adjournedDate: selectedAdjournDate }
              : activeScenario.adjournedDate
                ? { adjournedDate: activeScenario.adjournedDate }
                : {}),
          }
        : {}),
      ...(activeScenario.circulationAudit
        ? {
            circulated: true,
            oneThirdDemand: activeScenario.circulationAudit.oneThirdDemand,
            valid:
              circulationDecision !== null
                ? circulationDecision === 'approve_circulation' &&
                  activeScenario.circulationAudit.expectedValid
                : activeScenario.circulationAudit.expectedValid,
          }
        : {}),
      ...(activeScenario.sec184Audit
        ? {
            interestDisclosures: activeScenario.sec184Audit.expectedDisclosures,
            recusals: [
              sec184Decision === 'recuse'
                ? {
                    directorName: activeScenario.sec184Audit.directorName,
                    recused: true,
                    countedForQuorum: false,
                    reason: activeScenario.sec184Audit.expectedRecusal.reason,
                  }
                : sec184Decision === 'participate_after_disclosure'
                  ? {
                      directorName: activeScenario.sec184Audit.directorName,
                      recused: false,
                      countedForQuorum: true,
                      reason: activeScenario.sec184Audit.expectedRecusal.reason,
                    }
                  : activeScenario.sec184Audit.expectedRecusal,
            ],
          }
        : {}),
      ...(activeScenario.auditCommitteeAudit
        ? {
            thresholdMet: activeScenario.auditCommitteeAudit.expectedThresholdMet,
            meetingsThisYear: activeScenario.auditCommitteeAudit.meetingsThisYear,
            gapDays: activeScenario.auditCommitteeAudit.gapDays,
            ...(activeScenario.auditCommitteeAudit.expectedRptApproved !== undefined
              ? {
                  rptApproved:
                    acDecision === 'approve_rpt_after_recusal'
                      ? true
                      : acDecision === 'reject_rpt'
                        ? false
                        : activeScenario.auditCommitteeAudit.expectedRptApproved,
                }
              : {}),
          }
        : {}),
      ...(activeScenario.nrcSrcAudit
        ? {
            thresholdMet: activeScenario.nrcSrcAudit.expectedThresholdMet,
          }
        : {}),
      ...(activeScenario.csrAudit
        ? {
            thresholdMet: activeScenario.csrAudit.expectedThresholdMet,
            obligationAmount: activeScenario.csrAudit.obligationAmountLakhs,
          }
        : {}),
      ...(activeScenario.vcAudit
        ? {
            mode: 'VC' as const,
            rollCall: activeScenario.vcAudit.rollCall,
            recordingDone: vcRecordingDone,
            registerMaintained: vcRegisterMaintained,
          }
        : {}),
      ...(activeScenario.ss1MinutesAudit
        ? {
            minutesCirculatedDate: ss1CirculatedDate || activeScenario.ss1MinutesAudit.defaultCirculatedDate,
            minutesSignedDate: ss1SignedDate || activeScenario.ss1MinutesAudit.defaultSignedDate,
            signedByChairperson: ss1SignedByChair,
          }
        : {}),
    };

    const newFlags: ComplianceFlag[] = [];
    const nowIso = new Date().toISOString();

    if (noticeRes.missedDefects.some((d) => d.defectType === 'short_notice')) {
      newFlags.push({
        id: `flag-short-notice-${activeScenario.id}-${Date.now()}`,
        type: 'short_meeting_notice',
        severity: 'high',
        source: role,
        title: `Short Notice Defect (${activeScenario.code})`,
        detail: `Short notice defect missed during ${activeScenario.title}.`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (quorumChoice !== quorumComputed.quorumMet) {
      newFlags.push({
        id: `flag-quorum-${activeScenario.id}-${Date.now()}`,
        type: 'quorum_not_met',
        severity: 'high',
        source: role,
        title: `Quorum Determination Error (${activeScenario.code})`,
        detail: `Incorrect quorum assessment logged for ${activeScenario.title}.`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    const chosenAdjOpt = activeScenario.quorumRule.adjournmentOptions.find(
      (o) => o.id === adjournmentChoice
    );
    if (
      !activeScenario.isTrapScenario &&
      !quorumComputed.quorumMet &&
      (declaredResult !== 'adjourned' || quorumChoice !== false || !chosenAdjOpt?.isCorrect)
    ) {
      newFlags.push({
        id: `flag-no-quorum-${activeScenario.id}-${Date.now()}`,
        type: 'no_quorum',
        severity: 'high',
        source: role,
        title: `No Quorum — Improper Adjournment (${activeScenario.code})`,
        detail: `Quorum was not met (${quorumComputed.eligiblePresentCount}/${quorumComputed.requiredCount}) in ${activeScenario.title}, and the meeting was not adjourned correctly under Sec. 103(2).`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (activeScenario.id === 'm56-proxy-show-of-hands') {
      const proxyObjLog = objLogs.find((o) =>
        o.attendeeName.toLowerCase().includes('proxy')
      );
      const missedShowHandsNotice = noticeRes.missedDefects.some(
        (d) => d.defectType === 'invalid_statutory_basis'
      );
      if ((proxyObjLog && !proxyObjLog.correct) || missedShowHandsNotice) {
        newFlags.push({
          id: `flag-proxy-soh-${activeScenario.id}-${Date.now()}`,
          type: 'proxy_voted_show_of_hands',
          severity: 'high',
          source: role,
          title: `Proxy Show-of-Hands Violation (${activeScenario.code})`,
          detail: `Proxy attempt to vote on Show of Hands was not caught under Sec. 105(1) proviso in ${activeScenario.title}.`,
          overdueDays: 0,
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
    }

    if (
      activeScenario.pollDemandAudit?.validDemand &&
      (pollDemandChoice === 'dismiss' || votingMode !== 'poll')
    ) {
      newFlags.push({
        id: `flag-poll-demand-${activeScenario.id}-${Date.now()}`,
        type: 'poll_demand_not_honoured',
        severity: 'high',
        source: role,
        title: `Valid Poll Demand Not Honoured (${activeScenario.code})`,
        detail: `Pre-declaration poll demand by ${activeScenario.pollDemandAudit.demandedBy} (${activeScenario.pollDemandAudit.votingPowerPct}% / ₹${activeScenario.pollDemandAudit.paidUpValueInr.toLocaleString()}) was not honoured under Sec. 109(1).`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (
      activeScenario.voting.thresholdType !== 'none' &&
      votingMode !== activeScenario.voting.expectedMode
    ) {
      newFlags.push({
        id: `flag-voting-${activeScenario.id}-${Date.now()}`,
        type: 'wrong_voting_mode',
        severity: 'medium',
        source: role,
        title: `Wrong Voting Mode Used (${activeScenario.code})`,
        detail: `Used ${VOTING_MODE_LABELS[votingMode].label}; expected ${VOTING_MODE_LABELS[activeScenario.voting.expectedMode].label}.`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (activeScenario.isTrapScenario && declaredResult !== 'not_applicable') {
      newFlags.push({
        id: `flag-trap-${activeScenario.id}-${Date.now()}`,
        type: 'unlawful_meeting_convened',
        severity: 'critical',
        source: role,
        title: 'Invalid Statutory Meeting Convened (Sec. 165 Trap)',
        detail: 'Aarav Technologies Pvt. Ltd. is exempt under legacy Sec. 165(10) and Companies Act, 2013 abolished Statutory Meetings.',
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (noticeRes.missedDefects.some((d) => d.defectType === 'agm_window_violation')) {
      newFlags.push({
        id: `flag-agm-window-${activeScenario.id}-${Date.now()}`,
        type: 'agm_not_within_window',
        severity: 'high',
        source: role,
        title: `AGM Window Violation Missed (${activeScenario.code})`,
        detail: `Proposed AGM date in ${activeScenario.title} violated Sec. 96(1) statutory deadline (9-month first AGM / 6-month & 15-month gap).`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (
      activeScenario.outsideRegisteredOffice &&
      noticeRes.missedDefects.some((d) => d.defectType === 'wrong_venue')
    ) {
      newFlags.push({
        id: `flag-agm-venue-${activeScenario.id}-${Date.now()}`,
        type: 'agm_outside_registered_office',
        severity: 'high',
        source: role,
        title: `AGM Outside Registered Office Missed (${activeScenario.code})`,
        detail: `Proposed out-of-city venue in ${activeScenario.title} lacked advance written/electronic consent of all members under Sec. 96(2).`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (activeScenario.boardFrequencyAudit) {
      const bf = activeScenario.boardFrequencyAudit;
      const tm = computeBoardTimelineMetrics(bf, timelineAssignments);
      if (
        bf.kind === 'first_meeting' &&
        (!tm.withinFirst30Days ||
          (bf.lastValidDate && lastValidDateInput.trim() !== '' && lastValidDateInput.trim() !== bf.lastValidDate) ||
          noticeRes.missedDefects.some((d) => d.defectType === 'wrong_day_time'))
      ) {
        newFlags.push({
          id: `flag-first-bm-late-${activeScenario.id}-${Date.now()}`,
          type: 'first_board_meeting_late',
          severity: 'high',
          source: role,
          title: `First Board Meeting Overdue / Missed 30-Day Window (${activeScenario.code})`,
          detail: `Sec. 173(1) requires the First Board Meeting within 30 days of incorporation (by ${bf.lastValidDate ?? '30 days'}).`,
          overdueDays: tm.gapDays && tm.gapDays > 30 ? tm.gapDays - 30 : 0,
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
      if (
        bf.kind === 'gap_120' &&
        (!tm.isCompliant ||
          (minMeetingsInput.trim() !== '' && Number(minMeetingsInput) < bf.expectedMinMeetings) ||
          noticeRes.missedDefects.some((d) => d.defectType === 'wrong_day_time'))
      ) {
        newFlags.push({
          id: `flag-bm-gap-120-${activeScenario.id}-${Date.now()}`,
          type: 'board_gap_exceeds_120',
          severity: 'high',
          source: role,
          title: `Board Meeting Gap Exceeds 120 Days (${activeScenario.code})`,
          detail: `Sec. 173(1) requires ≥ 4 Board Meetings/year with consecutive gaps ≤ 120 days. Recorded gap: ${tm.gapDays ?? 140} days.`,
          overdueDays: tm.gapDays && tm.gapDays > 120 ? tm.gapDays - 120 : 0,
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
    }

    if (
      activeScenario.boardNoticeAudit?.ratificationRequired &&
      (boardNoticeDecision !== 'circulate_for_ratification' ||
        noticeRes.missedDefects.some((d) => d.defectType === 'invalid_statutory_basis'))
    ) {
      newFlags.push({
        id: `flag-short-notice-no-id-${activeScenario.id}-${Date.now()}`,
        type: 'short_notice_without_id',
        severity: 'high',
        source: role,
        title: `Shorter Notice Without ID Ratification (${activeScenario.code})`,
        detail: `Sec. 173(3) Second Proviso requires circulating decisions to all directors and ratification by ≥ 1 ID when no ID is present at a shorter-notice meeting.`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (activeScenario.boardQuorumAudit?.expectedAdjournedDate) {
      const bq = activeScenario.boardQuorumAudit;
      if (
        (selectedAdjournDate && selectedAdjournDate !== bq.expectedAdjournedDate) ||
        (bq.kind === 'adjournment_holiday' &&
          (!selectedAdjournDate || selectedAdjournDate !== bq.expectedAdjournedDate) &&
          noticeRes.missedDefects.some((d) => d.defectType === 'wrong_day_time'))
      ) {
        newFlags.push({
          id: `flag-wrong-adj-date-${activeScenario.id}-${Date.now()}`,
          type: 'wrong_adjournment_date',
          severity: 'high',
          source: role,
          title: `Wrong Adjournment Date (${activeScenario.code})`,
          detail: `Sec. 174(4) requires adjourning to ${bq.expectedAdjournedDate}${bq.holidayLabel ? ` (skipping ${bq.holidayLabel})` : ''}. Selected: ${selectedAdjournDate || 'none'}.`,
          overdueDays: 0,
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
    }

    if (activeScenario.circulationAudit) {
      const ca = activeScenario.circulationAudit;
      if (
        !ca.expectedValid &&
        (circulationDecision !== ca.expectedAction ||
          noticeRes.missedDefects.some((d) => d.defectType === 'invalid_statutory_basis'))
      ) {
        newFlags.push({
          id: `flag-circulation-invalid-${activeScenario.id}-${Date.now()}`,
          type: 'circulation_invalid',
          severity: 'high',
          source: role,
          title: `Invalid Circular Resolution (${activeScenario.code})`,
          detail: ca.oneThirdDemand
            ? 'Sec. 175(1) proviso: ≥ 1/3 directors required a Board Meeting; circular resolution is not permitted.'
            : 'Sec. 179(3)(d) / Rule 8: borrowing monies cannot be passed by circulation — must convene a Board Meeting.',
          overdueDays: 0,
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
    }

    if (activeScenario.boardPowersAudit) {
      const bp = activeScenario.boardPowersAudit;
      const misclassifiedMeetingOnly = bp.itemsToClassify.some(
        (it) =>
          it.expectedBucket === 'meeting_only' &&
          powerAssignments[it.id] === 'circulation_permitted'
      );
      const missedNoticeDefect =
        bp.attemptedByCirculation &&
        noticeRes.missedDefects.some((d) => d.defectType === 'invalid_statutory_basis');
      if (misclassifiedMeetingOnly || missedNoticeDefect) {
        newFlags.push({
          id: `flag-179-3-circ-${activeScenario.id}-${Date.now()}`,
          type: '179_3_by_circulation',
          severity: 'high',
          source: role,
          title: `Sec. 179(3) Power Treated as Circulation (${activeScenario.code})`,
          detail: `${bp.sectionRef}: Board powers under Sec. 179(3) / Rule 8 MUST be passed at a duly convened Board Meeting, never by circulation.`,
          overdueDays: 0,
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
    }

    if (activeScenario.sec180Audit) {
      const s180 = activeScenario.sec180Audit;
      const entered = Number(sec180AmountInput.trim());
      const mathWrong =
        sec180AmountInput.trim() === '' ||
        !Number.isFinite(entered) ||
        Math.abs(entered - s180.expectedInputCr) > 0.05;
      const wrongDecision = sec180Decision !== s180.expectedAction;
      const missedDefect = noticeRes.missedDefects.some(
        (d) => d.defectType === 'invalid_statutory_basis'
      );
      if (mathWrong || wrongDecision || missedDefect) {
        newFlags.push({
          id: `flag-180-breach-${activeScenario.id}-${Date.now()}`,
          type: '180_breach',
          severity: 'high',
          source: role,
          title: `Sec. 180 Governance Breach (${activeScenario.code})`,
          detail:
            s180.kind === 'private_exemption'
              ? 'Misapplied Sec. 180 to a compliant private company exempt under GSR 464(E) (5 June 2015, amended 13 June 2017).'
              : s180.kind === 'excess_borrowing_180_5'
                ? `Excess borrowing of ₹${s180.expectedExcessCr.toFixed(2)} Cr beyond ₹${(s180.existingSrLimitCr ?? 10).toFixed(2)} Cr SR limit is invalid u/s 180(5).`
                : `Sec. 180(1)(c) ceiling is ₹${s180.expectedCeilingCr.toFixed(2)} Cr (excl. revaluation reserve); SR must specify total amount u/s 180(2).`,
          overdueDays: 0,
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
    }

    if (activeScenario.sec184Audit) {
      const s184 = activeScenario.sec184Audit;
      const wrongAction = sec184Decision !== s184.expectedAction;
      const missedDefect = noticeRes.missedDefects.some(
        (d) => d.defectType === 'invalid_statutory_basis'
      );
      if (wrongAction || missedDefect) {
        newFlags.push({
          id: `flag-184-2-${activeScenario.id}-${Date.now()}`,
          type: '184_2_not_complied',
          severity: 'high',
          source: role,
          title: `Sec. 184 Interest/Recusal Issue (${activeScenario.code})`,
          detail:
            s184.kind === 'standing_mbp1'
              ? 'Omitted shareholding change in Form MBP-1 (Sec. 184(1)) was not flagged.'
              : s184.kind === 'public_recusal'
                ? 'Public company interested director must disclose, recuse, and be excluded from quorum u/s 184(2) & 174(3).'
                : 'Private company exception (GSR 464(E)): interested director may participate after disclosure.',
          overdueDays: 0,
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
    }

    if (activeScenario.vcAudit && (!vcRecordingDone || !vcRegisterMaintained)) {
      newFlags.push({
        id: `flag-vc-reg-${activeScenario.id}-${Date.now()}`,
        type: 'vc_recording_missing',
        severity: 'high',
        source: role,
        title: `VC Recording / Register Missing (${activeScenario.code})`,
        detail: !vcRecordingDone
          ? 'Rule 3 audio-video recording with date/time is missing.'
          : 'Rule 3 participation/attendance register was omitted (VERIFY exact Rule 3(6) sub-rule).',
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    if (activeScenario.ss1MinutesAudit) {
      const sm = activeScenario.ss1MinutesAudit;
      const circDays = dayDiffBetween(
        sm.meetingDate,
        ss1CirculatedDate || sm.defaultCirculatedDate
      );
      const signDays = dayDiffBetween(
        sm.meetingDate,
        ss1SignedDate || sm.defaultSignedDate
      );
      if (circDays > sm.maxCirculationDays || signDays > sm.maxSigningDays) {
        newFlags.push({
          id: `flag-ss1-min-delay-${activeScenario.id}-${Date.now()}`,
          type: 'minutes_delayed',
          severity: 'high',
          source: role,
          title: `Board Minutes Delayed (${activeScenario.code})`,
          detail:
            circDays > sm.maxCirculationDays
              ? `SS-1 draft minutes circulated after ${circDays} days (exceeds ${sm.maxCirculationDays}-day limit; VERIFY exact SS-1 para).`
              : `Board minutes signed after ${signDays} days (exceeds ${sm.maxSigningDays}-day Sec. 118(1) limit).`,
          overdueDays: Math.max(
            0,
            circDays - sm.maxCirculationDays,
            signDays - sm.maxSigningDays
          ),
          linkedAssignment: activeScenario.id,
          resolved: false,
          createdAt: nowIso,
        });
      }
    }

    if (activeScenario.tribunalOrder && breakdown.passed) {
      newFlags.push({
        id: `flag-agm-ext-${activeScenario.id}-${Date.now()}`,
        type: 'agm_extension_granted',
        severity: 'low',
        source: role,
        title: `Tribunal GM Order Executed — ${activeScenario.tribunalOrder.ncltOrderRef}`,
        detail: `${activeScenario.tribunalOrder.calledBy}: ${activeScenario.tribunalOrder.extensionNote}`,
        overdueDays: 0,
        linkedAssignment: activeScenario.id,
        resolved: true,
        createdAt: nowIso,
      });
    }

    const newFilings: CompanyLedger['filings'] = [];
    if (activeScenario.sec180Audit && activeScenario.sec180Audit.mgt14Required) {
      const s180 = activeScenario.sec180Audit;
      const properAction = sec180Decision === s180.expectedAction;
      newFilings.push({
        id: `filing-mgt14-180-${activeScenario.id}-${Date.now()}`,
        form: 'MGT-14',
        purpose: `Sec. 180 Special Resolution (${activeScenario.code})`,
        eventDate: activeScenario.eventDate,
        dueDate: s180.mgt14DueDate ?? activeScenario.eventDate,
        filedDate: properAction ? s180.mgt14DueDate : undefined,
        status: properAction ? 'filed' : 'pending',
        penalty: 0,
        notes: properAction
          ? 'Public company Sec. 180 Special Resolution filed on Form MGT-14 within 30 days u/s 117(3)(a).'
          : 'Awaiting compliant Sec. 180 Special Resolution & Form MGT-14 filing.',
        linkedAssignment: activeScenario.id,
      });
    }
    if (activeScenario.mgt14Filing) {
      const mf = activeScenario.mgt14Filing;
      if (mf.required) {
        const properlyFiled =
          mgt14Action === 'file' &&
          mgt14Attached &&
          mgt14DueDateInput.trim() === mf.dueDate;
        newFilings.push({
          id: `filing-mgt14-${activeScenario.id}-${Date.now()}`,
          form: 'MGT-14',
          purpose: mf.purpose,
          eventDate: mf.resolutionPassedDate,
          dueDate: mf.dueDate,
          filedDate: properlyFiled ? mf.dueDate : undefined,
          status: properlyFiled ? 'filed' : 'overdue',
          penalty: properlyFiled ? 0 : 10000,
          notes: properlyFiled
            ? 'Attached CTC of Special Resolution & Sec. 102 Explanatory Statement; due date confirmed (30 days).'
            : 'MGT-14 not filed / incomplete attachments or wrong 30-day due date.',
          linkedAssignment: activeScenario.id,
        });
        if (!properlyFiled) {
          newFlags.push({
            id: `flag-mgt14-${activeScenario.id}-${Date.now()}`,
            type: 'mgt14_not_filed',
            severity: 'high',
            source: role,
            title: `Form MGT-14 Not Filed (${activeScenario.code})`,
            detail: `Mandatory Form MGT-14 under Sec. 117 (due ${mf.dueDate}, 30 days from ${mf.resolutionPassedDate}) was not completed with resolution attached.`,
            overdueDays: 0,
            linkedAssignment: activeScenario.id,
            resolved: false,
            createdAt: nowIso,
          });
        }
      } else {
        const markedExempt = mgt14Action === 'exempt';
        newFilings.push({
          id: `filing-mgt14-${activeScenario.id}-${Date.now()}`,
          form: 'MGT-14',
          purpose: mf.purpose,
          eventDate: mf.resolutionPassedDate,
          dueDate: mf.dueDate,
          status: markedExempt ? 'not_applicable' : 'pending',
          penalty: 0,
          notes: mf.exemptionReason ?? 'Exempt from MGT-14 under Sec. 117(3).',
          linkedAssignment: activeScenario.id,
        });
      }
    }

    if (
      activeScenario.minutesAudit &&
      minutesPreparedDays > activeScenario.minutesAudit.maxDaysAllowed
    ) {
      newFlags.push({
        id: `flag-minutes-delay-${activeScenario.id}-${Date.now()}`,
        type: 'minutes_delayed',
        severity: 'high',
        source: role,
        title: `Minutes Delayed — ${minutesPreparedDays} Days (${activeScenario.code})`,
        detail: `Minutes prepared ${minutesPreparedDays} days after meeting conclusion, exceeding the Sec. 118(1) limit of ${activeScenario.minutesAudit.maxDaysAllowed} days.`,
        overdueDays: minutesPreparedDays - activeScenario.minutesAudit.maxDaysAllowed,
        linkedAssignment: activeScenario.id,
        resolved: false,
        createdAt: nowIso,
      });
    }

    const mutation: LedgerMutation = {
      actorRole: role,
      assignmentId: activeScenario.id,
      action: `Meeting Room ${activeScenario.code} Completed`,
      detail: `${activeScenario.title} — ${breakdown.total}/100 (${breakdown.passed ? 'Passed' : 'Not Passed'}). Result: ${declaredResult ?? 'none'}.`,
      patch: (current) => {
        const regUpdates = activeScenario.sec184Audit
          ? (() => {
              const s184 = activeScenario.sec184Audit;
              const entry = {
                id: `reg-184-${activeScenario.id}-${Date.now()}`,
                label: s184.registerEntry.label,
                date: activeScenario.eventDate,
                detail: s184.registerEntry.detail,
                status:
                  sec184Decision === s184.expectedAction
                    ? ('Current' as const)
                    : ('Flagged' as const),
              };
              return {
                registers: {
                  ...current.registers,
                  contracts:
                    s184.registerEntry.bucket === 'contracts' ||
                    s184.registerEntry.bucket === 'both'
                      ? [entry, ...current.registers.contracts]
                      : current.registers.contracts,
                  rpts:
                    s184.registerEntry.bucket === 'rpts' ||
                    s184.registerEntry.bucket === 'both'
                      ? [entry, ...current.registers.rpts]
                      : current.registers.rpts,
                },
              };
            })()
          : {};
        return {
          meetings: [newRecord, ...current.meetings],
          ...(newFilings.length > 0 ? { filings: [...newFilings, ...current.filings] } : {}),
          ...regUpdates,
          complianceFlags: [...newFlags, ...current.complianceFlags],
        };
      },
    };

    onCommitMutations([mutation]);
    setSavedToLedger(true);
  };

  // ==========================================================
  // CATALOGUE DRAWER (22 verified entries + SS-1 / SS-2)
  // ==========================================================
  const renderCatalogueModal = () => {
    if (!showCatalogue) return null;
    const filtered =
      catalogueFilter === 'ALL'
        ? MEETING_CATALOGUE
        : MEETING_CATALOGUE.filter((m) => m.class === catalogueFilter);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm">
        <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#22314B] bg-[#0B1220] shadow-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-[#22314B] px-5 py-4">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Verified Meeting Catalogue ({MEETING_CATALOGUE.length} Types)
              </h3>
              <p className="text-xs text-slate-400">
                Companies Act, 2013 · Rules · ICSI SS-1 &amp; SS-2 · Items requiring re-check show a VERIFY badge
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCatalogue(false)}
              className="rounded-lg border border-[#22314B] p-2 text-slate-300 hover:text-white"
              aria-label="Close catalogue"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 border-b border-[#22314B] bg-[#090F1D] px-5 py-2.5">
            {(['ALL', 'Members', 'Board', 'Committee', 'Creditor', 'Tribunal'] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setCatalogueFilter(cls)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  catalogueFilter === cls
                    ? 'bg-[#D4A448]/20 text-[#E7C878]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto p-5 space-y-5">
            {/* SS-1 / SS-2 & Split Effective-Date References */}
            <div className="grid gap-3 md:grid-cols-2">
              {[...SECRETARIAL_STANDARD_REFS, ...MEETING_SPLIT_DATE_REFS].map((ss) => (
                <div
                  key={ss.id}
                  className="rounded-xl border border-[#22314B] bg-[#0F1829] p-3.5 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#E7C878]">{ss.citation}</span>
                    <span className="font-mono text-[10px] text-emerald-400">{ss.status}</span>
                  </div>
                  <p className="font-medium text-white">{ss.title}</p>
                  <p className="text-slate-400">{ss.summary}</p>
                  <p className="font-mono text-[10px] text-slate-500">Effective: {ss.effectiveFrom}</p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#22314B] text-slate-400">
                    <th className="py-2 pr-3 font-medium">Meeting &amp; Section</th>
                    <th className="py-2 pr-3 font-medium">Class</th>
                    <th className="py-2 pr-3 font-medium">Pvt / Pub</th>
                    <th className="py-2 pr-3 font-medium">Notice &amp; Quorum</th>
                    <th className="py-2 pr-3 font-medium">Effective</th>
                    <th className="py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A263D]">
                  {filtered.map((mt) => (
                    <tr key={mt.id} className="align-top">
                      <td className="py-3 pr-3 max-w-[240px]">
                        <p className="font-semibold text-white">{mt.name}</p>
                        <p className="font-mono text-[11px] text-[#7DD3FC]">{mt.section}</p>
                        <p className="mt-1 text-slate-400">{mt.purpose}</p>
                        {mt.note && (
                          <p className="mt-1 text-amber-300/90">{mt.note}</p>
                        )}
                      </td>
                      <td className="py-3 pr-3 text-slate-300">{mt.class}</td>
                      <td className="py-3 pr-3 font-mono text-[11px] text-slate-300 whitespace-nowrap">
                        Pvt: {mt.applicableToPrivate ? 'Yes' : 'No'} · Pub: {mt.applicableToPublic ? 'Yes' : 'No'}
                      </td>
                      <td className="py-3 pr-3 max-w-[260px] text-slate-300 space-y-1">
                        <p>
                          <strong className="text-slate-200">Notice:</strong> {mt.noticeDays}
                        </p>
                        <p>
                          <strong className="text-slate-200">Quorum:</strong> {mt.quorumRule}
                        </p>
                      </td>
                      <td className="py-3 pr-3 font-mono tabular-nums text-slate-400 whitespace-nowrap">
                        {mt.effectiveFrom}
                      </td>
                      <td className="py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                            mt.status === 'VERIFIED'
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-400/50'
                          }`}
                        >
                          {mt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================
  // SCENARIO SELECTOR HUB
  // ==========================================================
  if (!activeScenario || !liveContext || !quorumComputed || !voteTally) {
    const completedIds = new Set(ledger.meetings.map((m) => m.scenarioId).filter(Boolean));
    const passedCount = ALL_MEETING_SCENARIOS.filter((s) =>
      ledger.meetings.some((m) => m.scenarioId === s.id && m.rubricScore?.passed)
    ).length;

    return (
      <div className="space-y-6">
        {renderCatalogueModal()}

        <DualRoleLabBanner
          labTitle="Dept 5 · Meetings & Governance"
          activeRole={activeDualRole}
          cmDone={dualProgress.cmDone}
          bmDone={dualProgress.bmDone}
          totalScenarios={dualProgress.total}
          onChangeRole={handleChangeDualRole}
        />

        {/* Atmospheric hero strip */}
        <div className="relative overflow-hidden rounded-2xl border border-[#22314B] bg-gradient-to-br from-[#060a14] via-[#0B1220] to-[#111827] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A448]">
                Department 5 · Meetings &amp; Governance
              </p>
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                The Shadow Meeting Room
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                2D shadow-figure boardroom simulator linked to Aarav Technologies’ live Company Ledger.
                Inspect draft notices, compute statutory quorum, rule on live points of order from distinct
                role silhouettes, conduct voting, and enter SS-1/SS-2 compliant minutes.
              </p>
              <p className="text-xs text-slate-400">
                7/10 difficulty standard · Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 and ≥ {PASS_RUBRIC_MIN}/20 per rubric · Blind notice &amp; minutes checks · Scrambled ruling choices
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCatalogue(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D4A448]/60 bg-[#D4A448]/10 px-4 py-2 text-xs font-semibold text-[#E7C878] hover:bg-[#D4A448]/20 whitespace-nowrap"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Meeting Catalogue ({MEETING_CATALOGUE.length})</span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-slate-800 bg-black/30 p-3">
              <p className="text-slate-400">Playable Scenarios</p>
              <p className="mt-1 font-mono text-xl font-semibold text-white">
                {ALL_MEETING_SCENARIOS.length}
                <span className="ml-1.5 text-[11px] font-normal text-slate-400">
                  ({MEETING_SCENARIOS.length}+{SEC96_AGM_SCENARIOS.length}+{SEC97_TRIBUNAL_SCENARIOS.length}+{SEC100_EGM_SCENARIOS.length}+{SEC101_NOTICE_SCENARIOS.length}+{SEC103_QUORUM_SCENARIOS.length}+{SEC105_PROXIES_SCENARIOS.length}+{SEC106_VOTING_RIGHTS_SCENARIOS.length}+{SEC107_VOTING_SCENARIOS.length}+{SEC110_POSTAL_BALLOT_SCENARIOS.length}+{SEC114_RESOLUTIONS_SCENARIOS.length}+{SEC117_FILINGS_SCENARIOS.length}+{SEC118_MINUTES_SCENARIOS.length}+{SEC48_CLASS_MEETINGS_SCENARIOS.length}+{SEC111_REPRESENTATION_SCENARIOS.length}+{SEC173_FREQUENCY_SCENARIOS.length}+{SEC173_NOTICE_SCENARIOS.length}+{SEC174_QUORUM_SCENARIOS.length}+{SEC175_CIRCULATION_SCENARIOS.length}+{SEC179_POWERS_SCENARIOS.length}+{SEC180_RESTRICTIONS_SCENARIOS.length}+{SEC184_INTEREST_SCENARIOS.length}+{SEC177_AC_SCENARIOS.length}+{SEC178_NRC_SRC_SCENARIOS.length}+{SEC135_CSR_SCENARIOS.length}+{RULE3_VC_SCENARIOS.length}+{SEC118_BOARD_MINUTES_SCENARIOS.length})
                </span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-black/30 p-3">
              <p className="text-slate-400">Passed on Ledger</p>
              <p className="mt-1 font-mono text-xl font-semibold text-emerald-400">
                {passedCount}/{ALL_MEETING_SCENARIOS.length}
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-black/30 p-3">
              <p className="text-slate-400">VERIFY Flags in Catalogue</p>
              <p className="mt-1 font-mono text-xl font-semibold text-amber-300">
                {MEETING_CATALOGUE.filter((m) => m.status === 'VERIFY').length}
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-black/30 p-3">
              <p className="text-slate-400">Active Role</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#7DD3FC]">
                {role === 'CM' ? 'Compliance Manager' : 'Board Member'}
              </p>
            </div>
          </div>
        </div>

        {/* Scenario grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {MEETING_SCENARIOS.map((sc) => {
            const mt = getMeetingTypeById(sc.meetingTypeId);
            const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
            const isDone = completedIds.has(sc.id);

            return (
              <div
                key={sc.id}
                className={`flex flex-col justify-between gap-4 rounded-xl border p-5 ${
                  sc.isTrapScenario
                    ? 'border-amber-500/40 bg-[#14100b]'
                    : 'border-[#22314B] bg-[#0F1829]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-semibold text-[#D4A448]">{sc.code}</span>
                      <span className="text-slate-500">·</span>
                      <span className="text-slate-400">{mt?.class ?? 'Meeting'}</span>
                      {mt?.status === 'VERIFY' && (
                        <span className="rounded border border-amber-400/50 bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                          VERIFY
                        </span>
                      )}
                      {sc.isTrapScenario && (
                        <span className="rounded border border-red-400/50 bg-red-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-red-300">
                          EXAM TRAP
                        </span>
                      )}
                    </div>

                    {isDone && past?.rubricScore && (
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {past.rubricScore.total}/100
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-white">{sc.title}</h3>
                  <p className="text-xs text-slate-300">{sc.subtitle}</p>
                  <p className="font-mono text-[11px] text-slate-400">
                    {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                  </p>
                </div>

                <button
                  type="button"
                  data-guide-target={MEETING_SCENARIOS[0]?.id === sc.id ? 'corp-first-agenda' : undefined}
                  onClick={() => startScenario(sc)}
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4A448] px-4 py-2 text-xs font-semibold text-[#090F1D] transition-colors hover:bg-[#E2B864]"
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Replay {sc.code} in Shadow Room</span>
                    </>
                  ) : (
                    <>
                      <Gavel className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Enter Meeting Room ({sc.code})</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* M5.1 — Section 96: Annual General Meeting Module */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
                Module M5.1 · Section 96 AGM
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Annual General Meeting (Sec. 96 read with Sec. 101, 102, 103, 104, 108 &amp; 114)
              </h3>
              <p className="text-xs text-slate-400">
                3 targeted scenarios: First AGM 9-month cap, Subsequent AGM 15-month gap, and Place / Business Hours trap.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC96_AGM_VERIFICATION.map((v) => (
              <div
                key={v.id}
                className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-[#7DD3FC]">{v.citation}</span>
                  <span className="rounded border border-emerald-400/50 bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    {v.status}
                  </span>
                </div>
                <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC96_AGM_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-[#2A4166] bg-[#0D182B] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-[#7DD3FC]">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">AGM</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#061224] transition-colors hover:bg-[#7DD3FC]"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Gavel className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter AGM Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.2 — Sections 97 & 98: Tribunal-Called General Meetings */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-purple-300">
                Module M5.2 · Sections 97 &amp; 98
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Tribunal-Called General Meetings (NCLT Powers &amp; Rule 63)
              </h3>
              <p className="text-xs text-slate-400">
                2 scenarios featuring the shadow Tribunal Registrar presenting certified NCLT orders, application drafting (grounds, period, relief), and one-member quorum directions.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC97_TRIBUNAL_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-purple-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC97_TRIBUNAL_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-purple-500/35 bg-[#120e21] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-purple-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.tribunalOrder?.section ?? 'NCLT'}</span>
                        <span className="font-mono text-[10px] text-slate-400">{sc.ncltOrderRef}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} silhouettes (incl. Tribunal Registrar)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-purple-400 px-4 py-2 text-xs font-semibold text-[#110a24] transition-colors hover:bg-purple-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Tribunal Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.3 — Section 100: Extraordinary General Meeting & Requisitionists */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                Module M5.3 · Section 100 EGM
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Extraordinary General Meeting &amp; Requisitionists (Sec. 100, 115 &amp; Rule 17)
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: Board-called EGM (Sec. 100(1)), Member requisition 45-day cap breach (Sec. 100(2)/(4)), and Requisitionists’ own EGM with Sec. 100(6) expense recovery.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC100_EGM_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-emerald-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC100_EGM_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-500/30 bg-[#0C1C1B] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-emerald-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-[#061A17] transition-colors hover:bg-emerald-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter EGM Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.4 — Sections 101 & 102: Notice & Explanatory Statement */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300">
                Module M5.4 · Sections 101 &amp; 102 Notice
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Notice &amp; Explanatory Statement (Sec. 101, 102 &amp; Rule 13)
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: 21 clear days’ notice &amp; 95% shorter-notice consent (Sec. 101), Explanatory Statement material omission (Sec. 102), and Service of notice to an outdated address (Rule 13). Sustain an objection to hear the CS shadow read out the exact rule.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC101_NOTICE_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-amber-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC101_NOTICE_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-amber-500/30 bg-[#1B170D] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-amber-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-[#1A1305] transition-colors hover:bg-amber-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Notice Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.5 — Sections 103 & 104: Quorum & Chairman */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-300">
                Module M5.5 · Sections 103 &amp; 104 Quorum &amp; Chairman
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Quorum &amp; Chairman (Sec. 103(1)/(2) &amp; Sec. 104(2))
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: Public (5/15/30) vs Private (2) quorum check, No-quorum fade-out &amp; adjournment notice drafting, and Chairman’s casting vote on an exact 2:2 tie.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC103_QUORUM_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-indigo-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC103_QUORUM_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-indigo-500/30 bg-[#10162B] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-indigo-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-indigo-400 px-4 py-2 text-xs font-semibold text-[#0B1021] transition-colors hover:bg-indigo-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Quorum Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.6 — Section 105: Proxies & Form MGT-11 */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-rose-300">
                Module M5.6 · Section 105 Proxies
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Proxies &amp; Form MGT-11 (Sec. 105 &amp; Rule 19)
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: Complete Form MGT-11, reject standing Proxy attempting to vote on Show of Hands (poll-only u/s 105(1) proviso), and audit Rule 19(1) 48-hour deposit timestamps.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SEC105_PROXIES_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-rose-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC105_PROXIES_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-rose-500/30 bg-[#1B1116] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-rose-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-xs font-semibold text-[#1B0910] transition-colors hover:bg-rose-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Proxy Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.7 — Section 106: Restriction on Voting Rights */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300">
                Module M5.7 · Section 106 Voting Rights Restriction
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Restriction on Voting Rights (Sec. 106 &amp; Sec. 47(1)(b))
              </h3>
              <p className="text-xs text-slate-400">
                2 scenarios: Partly paid shares proportionate voting (₹50/₹100 = 50% flipping a Special Resolution poll) and Unpaid calls / company lien restriction (0 eligible votes).
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SEC106_VOTING_RIGHTS_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-teal-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC106_VOTING_RIGHTS_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-teal-500/30 bg-[#0B1B1D] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-teal-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-[#04181A] transition-colors hover:bg-teal-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Sec. 106 Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.8 — Sections 107, 108, 109: Voting — Show of Hands, E-Voting, Poll */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                Module M5.8 · Sections 107, 108 &amp; 109 Voting
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Show of Hands, E-Voting &amp; Poll (Sec. 107–109 &amp; Rules 20–21)
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: Show of Hands default (Sec. 107), Pre-declaration Poll demand threshold (1/10 voting power / ₹5L paid-up, Sec. 109), and informal E-Voting trap (Sec. 108).
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC107_VOTING_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-cyan-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC107_VOTING_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-cyan-500/30 bg-[#0A1822] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-cyan-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-[#04141D] transition-colors hover:bg-cyan-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Voting Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.9 — Section 110: Postal Ballot (30-person quorum) */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-300">
                Module M5.9 · Section 110 Postal Ballot
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Postal Ballot &amp; Form MGT-13 (Sec. 110 &amp; Rule 22 · 30-Person Quorum)
              </h3>
              <p className="text-xs text-slate-400">
                2 scenarios: Postal Ballot procedure (30-day dispatch, all recipients &amp; Form MGT-13) and hypothetical 350-member Private Company (&gt;200 cap). Both enforce a 30-person quorum across representative blocs.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC110_POSTAL_BALLOT_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-indigo-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC110_POSTAL_BALLOT_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const totalRep = sc.attendees
                .filter((a) => a.countsForQuorum)
                .reduce((acc, a) => acc + (a.representedCount ?? 1), 0);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-indigo-500/30 bg-[#0D1326] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-indigo-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                        <span className="text-slate-500">·</span>
                        <span className="font-mono text-[11px] text-amber-300">
                          {totalRep} Quorum People
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes ({totalRep} quorum people)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-indigo-400 px-4 py-2 text-xs font-semibold text-[#070B18] transition-colors hover:bg-indigo-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Postal Ballot Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.10 — Sections 114 & 115: Ordinary & Special Resolutions + Special Notice */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fuchsia-300">
                Module M5.10 · Sections 114 &amp; 115 Resolutions
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Ordinary &amp; Special Resolutions + Special Notice (Sec. 114 &amp; 115)
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: ambiguous threshold trap, missing 14-day Special Notice (auditor removal), and 74% poll rounding challenge (recompute vs. 3× test u/s 114(2)).
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SEC114_RESOLUTIONS_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-fuchsia-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC114_RESOLUTIONS_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-fuchsia-500/30 bg-[#170E1F] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-fuchsia-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-fuchsia-400 px-4 py-2 text-xs font-semibold text-[#130719] transition-colors hover:bg-fuchsia-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Resolution Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.11 — Section 117: Filing of Resolutions (Form MGT-14) */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime-300">
                Module M5.11 · Section 117 Filing (Form MGT-14)
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Filing of Resolutions in Form MGT-14 (Sec. 117 &amp; 30-Day Rule)
              </h3>
              <p className="text-xs text-slate-400">
                2 scenarios: mandatory Form MGT-14 filing simulator (attach SR + Sec. 102 statement &amp; confirm 30-day due date) and exempt ordinary resolution at an adjourned meeting.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC117_FILINGS_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-lime-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC117_FILINGS_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-lime-500/30 bg-[#0F1A10] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-lime-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.mgt14Filing?.required ? 'MGT-14 Required' : 'MGT-14 Exempt'}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-lime-400 px-4 py-2 text-xs font-semibold text-[#0B150C] transition-colors hover:bg-lime-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open MGT-14 Filing Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.12 — Section 118: Minutes of General Meeting */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-orange-300">
                Module M5.12 · Section 118 Minutes (SS-2)
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Minutes of General Meeting (Sec. 118, Rule 25 &amp; ICSI SS-2)
              </h3>
              <p className="text-xs text-slate-400">
                2 scenarios: incomplete SS-2 draft minutes checker (9 mandatory elements) and 45-day preparation breach (flags `minutes_delayed` u/s 118(1)).
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC118_MINUTES_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-orange-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC118_MINUTES_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-orange-500/30 bg-[#1B120C] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-orange-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {sc.minutesAudit?.preparedDaysDefault ?? 30}d Prep
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} shadow silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-orange-400 px-4 py-2 text-xs font-semibold text-[#180D06] transition-colors hover:bg-orange-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Minutes Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.13 — Section 48: Class Meetings (Variation of Class Rights) */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-pink-300">
                Module M5.13 · Section 48 Class Meetings
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Variation of Class Rights — Preference Shares (Sec. 48 &amp; Rule 48)
              </h3>
              <p className="text-xs text-slate-400">
                2 scenarios (unlocked after issuing a second share class): separate Series A Class Meeting (85% pass + 15% dissenter NCLT window) and Series B written consent route (68% vs. 75% value bar).
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC48_CLASS_MEETINGS_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-pink-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC48_CLASS_MEETINGS_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-pink-500/30 bg-[#1B0E17] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-pink-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {sc.classMeetingAudit?.classId ?? 'Class Meeting'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {sc.attendees.length} class-restricted silhouettes
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-pink-400 px-4 py-2 text-xs font-semibold text-[#180712] transition-colors hover:bg-pink-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Class Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.14 — Sections 111, 112 & 113: Members' Rights & Representation */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                Module M5.14 · Sections 111, 112 &amp; 113 Representation
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Members’ Rights, Corporate Representative &amp; President / Governor
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: Sec. 111 resolution circulation threshold test, standing Corporate Representative (Board Resolution check vs. Form MGT-11), and President/Governor Government Order representation.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC111_REPRESENTATION_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-cyan-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC111_REPRESENTATION_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const primaryRep = sc.corporateRepresentatives?.[0];
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-cyan-500/30 bg-[#0B1A22] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-cyan-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {primaryRep?.authType ?? sc.meetingKindLabel}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {primaryRep?.authRef ?? `${sc.attendees.length} silhouettes`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-[#062028] transition-colors hover:bg-cyan-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.15 — Section 173: Frequency, First Meeting & 120-Day Gap */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime-300">
                Module M5.15 · Section 173 Board Frequency
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Frequency, First Meeting (30d), 120-Day Gap &amp; Sec. 173(5) Exemption
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: First Board Meeting deadline (1 Apr → 30 Apr), 4 meetings / 140-day gap breach, and Small Company Sec. 173(5) exemption trap — drag meetings onto the Board timeline.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC173_FREQUENCY_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-lime-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC173_FREQUENCY_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-lime-500/30 bg-[#101C12] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-lime-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{sc.meetingKindLabel}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · Min {sc.boardFrequencyAudit?.expectedMinMeetings ?? 4} meetings
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-lime-400 px-4 py-2 text-xs font-semibold text-[#111E0B] transition-colors hover:bg-lime-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Calendar ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.16 — Section 173(3): Notice & Shorter Notice */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-300">
                Module M5.16 · Section 173(3) Notice &amp; Shorter Notice
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                7 Days’ Notice, Urgent Shorter Notice &amp; ID Ratification (Rule 3(3) &amp; Revised SS-1)
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: 4-day routine notice defect, valid urgent shorter notice with ID present, and shorter notice with ID absent (circulate for ratification).
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SEC173_NOTICE_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-sky-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC173_NOTICE_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const bn = sc.boardNoticeAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-sky-500/30 bg-[#0D1827] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-sky-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {bn ? `${bn.noticeDays}d · ${bn.idPresent ? 'ID Present' : 'ID Absent'}` : 'Board'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {bn?.ratificationRequired ? 'Ratification Required' : 'Revised SS-1'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-[#081A2B] transition-colors hover:bg-sky-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Review Notice ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.17 — Section 174: Quorum & Adjournment */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-rose-300">
                Module M5.17 · Section 174 Quorum &amp; Adjournment
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Board Quorum (1/3 or 2), Interested Directors &amp; Holiday Adjournment
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: 1 of 3 present (no quorum), 2 of 3 interested (red-ring exclusion u/s 174(3)), and Independence Day 15 Aug holiday adjournment shift to Sat 16 Aug u/s 174(4).
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SEC174_QUORUM_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-rose-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC174_QUORUM_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const bq = sc.boardQuorumAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-rose-500/30 bg-[#1B1014] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-rose-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {bq && bq.interestedDirectorsCount > 0
                            ? `${bq.interestedDirectorsCount}/${bq.totalDirectors} Interested`
                            : bq?.holidayDate
                              ? 'Holiday Shift'
                              : 'No Quorum'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · Adjourned: {bq?.expectedAdjournedDate ? formatDisplayDate(bq.expectedAdjournedDate) : 'TBD'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-xs font-semibold text-[#1E080E] transition-colors hover:bg-rose-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enter Quorum Room ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.18 — Section 175: Resolution by Circulation */}
        <div className="space-y-4 border-t border-[#22314B] pt-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300">
                Module M5.18 · Section 175 Resolution by Circulation
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">
                Electronic Circulation (Rule 5), 1/3 Demand Proviso &amp; Sec. 179(3) / Rule 8 Bars
              </h3>
              <p className="text-xs text-slate-400">
                3 scenarios: valid routine circulation (3/3 assent), 1/3 director demand converting to Board Meeting, and prohibited Sec. 179(3)(d) borrowing attempt.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC175_CIRCULATION_VERIFICATION.map((v) => {
              const isVerify = v.status === 'VERIFY';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1 ${
                    isVerify
                      ? 'border-amber-500/40 bg-amber-950/20'
                      : 'border-emerald-500/30 bg-emerald-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-teal-200">{v.citation}</span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerify
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC175_CIRCULATION_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const ca = sc.circulationAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-teal-500/30 bg-[#0B1C1B] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-teal-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {ca?.oneThirdDemand
                            ? '1/3 Demand'
                            : ca?.prohibitedItem
                              ? 'Sec. 179(3)(d)'
                              : 'Valid Circulation'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {ca?.directorVotes.length ?? 3} directors polled
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-[#06221F] transition-colors hover:bg-teal-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Circulation ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.19 — Section 179(3) + Rule 8: Powers Exercisable Only at a Meeting */}
        <div className="space-y-4 border-t border-[#22314B] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-rose-400">
                Module M5.19 · Section 179(3) &amp; Rule 8 Powers
              </p>
              <h3 className="text-lg font-semibold text-white">
                Powers Exercisable Only at a Meeting &amp; MGT-14 Private-Company Exemption
              </h3>
            </div>
            <span className="rounded-full border border-rose-500/40 bg-rose-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-rose-300">
              {SEC179_POWERS_SCENARIOS.length} Scenarios · Drag &amp; Drop + CS MGT-14 Trap
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC179_POWERS_VERIFICATION.map((v) => {
              const isVerified = v.status === 'VERIFIED';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1.5 ${
                    isVerified
                      ? 'border-emerald-500/30 bg-emerald-950/20'
                      : 'border-amber-500/40 bg-amber-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-white">{v.citation}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerified
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC179_POWERS_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const bp = sc.boardPowersAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-rose-500/30 bg-[#1B0D14] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-rose-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {bp?.kind === 'mgt14_private_trap'
                            ? 'MGT-14 Trap'
                            : bp?.kind === 'financials_board_report'
                              ? 'Sec. 179(3)(g)'
                              : 'Sec. 179(3)(c)–(e)'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {bp?.itemsToClassify.length ?? 4} powers to sort
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-xs font-semibold text-[#1F0710] transition-colors hover:bg-rose-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Board Powers ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.20 — Section 180: Restrictions on Board Powers */}
        <div className="space-y-4 border-t border-[#22314B] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-indigo-400">
                Module M5.20 · Section 180 Board Power Restrictions
              </p>
              <h3 className="text-lg font-semibold text-white">
                Borrowing Ceiling, Private-Company Exemption &amp; Sec. 180(5) Excess
              </h3>
            </div>
            <span className="rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-300">
              {SEC180_RESTRICTIONS_SCENARIOS.length} Scenarios · Ceiling Calculator + GSR 464(E)
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SEC180_RESTRICTIONS_VERIFICATION.map((v) => (
              <div
                key={v.id}
                className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-white">{v.citation}</span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    {v.status}
                  </span>
                </div>
                <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC180_RESTRICTIONS_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const s180 = sc.sec180Audit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-indigo-500/30 bg-[#0F1226] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-indigo-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {s180?.kind === 'private_exemption'
                            ? 'Pvt. Co. Exempt'
                            : s180?.kind === 'excess_borrowing_180_5'
                              ? 'Sec. 180(5)'
                              : 'Public SR Cap'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {s180?.entityType === 'Pvt' ? 'Private Co.' : 'Public Co.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-indigo-400 px-4 py-2 text-xs font-semibold text-[#0C0F24] transition-colors hover:bg-indigo-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Sec. 180 ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.21 — Section 184: Director Interest & Recusal */}
        <div className="space-y-4 border-t border-[#22314B] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-red-400">
                Module M5.21 · Section 184 Director Interest &amp; Recusal
              </p>
              <h3 className="text-lg font-semibold text-white">
                Form MBP-1 Standing Disclosure, Recusal &amp; Private-Company Exception
              </h3>
            </div>
            <span className="rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-red-300">
              {SEC184_INTEREST_SCENARIOS.length} Scenarios · Red-Ring Shadow + Registers
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SEC184_INTEREST_VERIFICATION.map((v) => (
              <div
                key={v.id}
                className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-white">{v.citation}</span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    {v.status}
                  </span>
                </div>
                <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC184_INTEREST_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const s184 = sc.sec184Audit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-red-500/30 bg-[#1F0F12] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-red-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {s184?.kind === 'standing_mbp1'
                            ? 'Form MBP-1'
                            : s184?.kind === 'public_recusal'
                              ? 'Public Recusal'
                              : 'Pvt. Co. Exception'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {s184?.entityType === 'Pvt' ? 'Private Co.' : 'Public Co.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-red-400 px-4 py-2 text-xs font-semibold text-[#21070A] transition-colors hover:bg-red-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Sec. 184 ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.22 — Section 177: Audit Committee */}
        <div className="space-y-4 border-t border-[#22314B] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                Module M5.22 · Section 177 Audit Committee
              </p>
              <h3 className="text-lg font-semibold text-white">
                Rule 6 Composition, LODR Reg. 18(2) (Listed) vs SS-1 (Unlisted), and RPT Approval
              </h3>
            </div>
            <span className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
              {SEC177_AC_SCENARIOS.length} Scenarios · AC Chair + CFO &amp; Auditor Invitees
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC177_AC_VERIFICATION.map((v) => {
              const isVerified = v.status === 'VERIFIED';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1.5 ${
                    isVerified
                      ? 'border-emerald-500/30 bg-emerald-950/20'
                      : 'border-amber-500/40 bg-amber-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-white">{v.citation}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerified
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SEC177_AC_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const ac = sc.auditCommitteeAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-cyan-500/30 bg-[#0B1921] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-cyan-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {ac?.kind === 'applicability_check'
                            ? 'Rule 6 Check'
                            : ac?.kind === 'meeting_frequency'
                              ? '200d Gap Breach'
                              : 'RPT Approval'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {ac?.entityType === 'Pvt' ? 'Private Co.' : 'Public Co.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-[#06202A] transition-colors hover:bg-cyan-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Audit Committee ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.23 — Section 178: NRC & Stakeholders Relationship Committee */}
        <div className="space-y-4 border-t border-[#22314B] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-violet-400">
                Module M5.23 · Section 178 NRC &amp; SRC
              </p>
              <h3 className="text-lg font-semibold text-white">
                Nomination &amp; Remuneration Committee &amp; Stakeholders Relationship Committee
              </h3>
            </div>
            <span className="rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-violet-300">
              {SEC178_NRC_SRC_SCENARIOS.length} Scenarios · Rule 6 &amp; &gt;1,000 Holders
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC178_NRC_SRC_VERIFICATION.map((v) => (
              <div
                key={v.id}
                className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-white">{v.citation}</span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    {v.status}
                  </span>
                </div>
                <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC178_NRC_SRC_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const ns = sc.nrcSrcAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-violet-500/30 bg-[#151026] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-violet-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">{ns?.committee}</span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {ns?.entityType === 'Pvt' ? 'Private Co.' : 'Public Co.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-violet-400 px-4 py-2 text-xs font-semibold text-[#130824] transition-colors hover:bg-violet-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open {ns?.committee} ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.24 — Section 135: CSR Committee */}
        <div className="space-y-4 border-t border-[#22314B] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Module M5.24 · Section 135 CSR Committee
              </p>
              <h3 className="text-lg font-semibold text-white">
                CSR Thresholds (₹500 / ₹1,000 / ₹5 Cr) &amp; Sec. 135(9) ₹50 Lakh Exemption
              </h3>
            </div>
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
              {SEC135_CSR_SCENARIOS.length} Scenarios · 2% Spend Calculator
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC135_CSR_VERIFICATION.map((v) => (
              <div
                key={v.id}
                className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-white">{v.citation}</span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    {v.status}
                  </span>
                </div>
                <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC135_CSR_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const csr = sc.csrAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-500/30 bg-[#0A1F18] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-emerald-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {csr?.kind === 'sec_135_9_exemption' ? 'Sec. 135(9) Exempt' : 'Sec. 135(1) Required'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · Obligation: ₹{csr?.obligationAmountLakhs} lakh
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-[#041F16] transition-colors hover:bg-emerald-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open CSR ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.25 — Rule 3 & Rule 4: Video Conferencing Board Meeting */}
        <div className="space-y-4 border-t border-[#22314B] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
                Module M5.25 · Rule 3 &amp; Rule 4 Video Conferencing
              </p>
              <h3 className="text-lg font-semibold text-white">
                VC Roll Call, Omitted Rule 4 Trap (15-06-2021) &amp; Recording / Register
              </h3>
            </div>
            <span className="rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-sky-300">
              {RULE3_VC_SCENARIOS.length} Scenarios · Blue VC Rings + Roll Call
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {RULE3_VC_VERIFICATION.map((v) => {
              const isVerified = v.status === 'VERIFIED';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1.5 ${
                    isVerified
                      ? 'border-emerald-500/30 bg-emerald-950/20'
                      : 'border-amber-500/40 bg-amber-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-white">{v.citation}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerified
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {RULE3_VC_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const vc = sc.vcAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-sky-500/30 bg-[#0A1624] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-sky-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {vc?.kind === 'rule4_omitted_trap'
                            ? 'Rule 4 Trap'
                            : vc?.kind === 'recording_register_missing'
                              ? 'Register Omitted'
                              : 'Roll Call'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · {vc?.vcCount ?? 2} VC / {vc?.inPersonCount ?? 1} In-Person
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-[#061828] transition-colors hover:bg-sky-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open VC Meeting ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* M5.26 — Section 118 + SS-1: Board Minutes */}
        <div className="space-y-4 border-t border-[#22314B] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
                Module M5.26 · Section 118 + SS-1 Board Minutes
              </p>
              <h3 className="text-lg font-semibold text-white">
                15-Day Circulation, 30-Day Signing &amp; Post-Signing Integrity
              </h3>
            </div>
            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
              {SEC118_BOARD_MINUTES_SCENARIOS.length} Scenarios · Revised SS-1 (01-04-2024)
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SEC118_BOARD_MINUTES_VERIFICATION.map((v) => {
              const isVerified = v.status === 'VERIFIED';
              return (
                <div
                  key={v.id}
                  className={`rounded-lg border p-3 text-xs space-y-1.5 ${
                    isVerified
                      ? 'border-emerald-500/30 bg-emerald-950/20'
                      : 'border-amber-500/40 bg-amber-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-white">{v.citation}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isVerified
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                  <p className="font-medium text-slate-100">{v.ruleTitle}</p>
                  <p className="text-[11px] leading-relaxed text-slate-300">{v.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {SEC118_BOARD_MINUTES_SCENARIOS.map((sc) => {
              const past = ledger.meetings.find((m) => m.scenarioId === sc.id);
              const isDone = completedIds.has(sc.id);
              const sm = sc.ss1MinutesAudit;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-amber-500/30 bg-[#1B150A] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-amber-300">{sc.code}</span>
                        <span className="text-slate-500">·</span>
                        <span className="text-slate-400">
                          {sm?.kind === 'post_signing_insertion' ? 'Extra Page Trap' : '25-Day Delay'}
                        </span>
                      </div>
                      {isDone && past?.rubricScore && (
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            past.rubricScore.passed ? 'text-emerald-400' : 'text-red-400'
                          }`}
                        >
                          {past.rubricScore.total}/100
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">{sc.title}</h4>
                    <p className="text-xs text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {formatDisplayDate(sc.eventDate)} · Circulated Day {sm?.circulatedDaysAfterMeeting}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startScenario(sc)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-[#231904] transition-colors hover:bg-amber-300"
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {sc.code}</span>
                      </>
                    ) : (
                      <>
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Board Minutes ({sc.code})</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================
  // ACTIVE 6-STAGE WORKBENCH
  // ==========================================================
  const currentStageIndex = STAGE_ORDER.findIndex((s) => s.id === stage);
  const allObjectionsRuled = objectingAttendees.every((a) => resolvedObjectionIds.has(a.id));
  const catalogEntry = getMeetingTypeById(activeScenario.meetingTypeId);
  const activeDualSpec = resolveDept5SpecByCode(activeScenario.moduleCode ?? activeScenario.code);
  const showCounterpartPanel =
    Boolean(activeDualSpec) &&
    ((activeDualSpec!.direction === 'CM_PRIMARY' && activeDualRole === 'BM') ||
      (activeDualSpec!.direction === 'BM_PRIMARY' && activeDualRole === 'CM'));

  return (
    <div className="space-y-6">
      {renderCatalogueModal()}

      <DualRoleLabBanner
        labTitle={`Dept 5 · ${activeDualSpec?.code ?? activeScenario.code}`}
        activeRole={activeDualRole}
        cmDone={dualProgress.cmDone}
        bmDone={dualProgress.bmDone}
        totalScenarios={dualProgress.total}
        onChangeRole={handleChangeDualRole}
      />

      {activeDualSpec && !showCounterpartPanel && (
        <Dept5HandoffStrip
          spec={activeDualSpec}
          activeRole={activeDualRole}
          moduleState={dualRoleState.scenarios[activeDualSpec.scenarioId]}
          onSaveRole={handleSaveDualRoleNote}
          onSwitchRole={handleChangeDualRole}
        />
      )}

      {activeDualSpec && showCounterpartPanel ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#22314B] pb-4">
            <button
              type="button"
              onClick={() => setActiveScenario(null)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] px-3 text-xs text-slate-300 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Scenarios</span>
            </button>
            <span className="font-mono text-xs text-[#D4A448]">
              {activeScenario.code} · {activeScenario.title}
            </span>
          </div>
          <Dept5CounterpartPanel
            key={`${activeDualRole}-${activeDualSpec.scenarioId}`}
            spec={activeDualSpec}
            activeRole={activeDualRole}
            moduleState={dualRoleState.scenarios[activeDualSpec.scenarioId]}
            onSaveAttempt={handleSaveDualRoleAttempt}
            onSwitchToOtherRole={() => handleChangeDualRole(activeDualRole === 'CM' ? 'BM' : 'CM')}
          />
        </div>
      ) : (
        <>
      {/* Top workbench bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#22314B] pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveScenario(null)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] px-3 text-xs text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Scenarios</span>
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#D4A448]">
                {activeScenario.code}
              </span>
              <h2 className="text-base font-semibold text-white sm:text-lg">
                {activeScenario.title}
              </h2>
              {catalogEntry?.status === 'VERIFY' && (
                <span className="rounded border border-amber-400/50 bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                  VERIFY
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              {formatDisplayDate(activeScenario.eventDate)} · {activeScenario.meetingTime} · {activeScenario.venue}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0F1829] px-3 py-1.5 font-mono text-xs text-[#E7C878]">
            <Coins className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CS Tokens: {csTokens}</span>
          </div>
          <button
            type="button"
            onClick={() => setShowCatalogue(true)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] px-3 text-xs text-slate-300 hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Catalogue</span>
          </button>
        </div>
      </div>

      {/* Stage progress pills */}
      <div
        data-guide-target={stage !== 'debrief' ? 'corp-rule-check' : undefined}
        className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar"
      >
        {STAGE_ORDER.map((st, idx) => {
          const isCurrent = stage === st.id;
          const isPast = stage === 'debrief' || idx < currentStageIndex;
          return (
            <button
              key={st.id}
              type="button"
              disabled={stage === 'debrief' ? false : idx > currentStageIndex + 1}
              onClick={() => stage !== 'debrief' && setStage(st.id)}
              className={`min-h-[34px] shrink-0 rounded-lg border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                isCurrent
                  ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                  : isPast
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : 'border-[#22314B] bg-[#0F1829] text-slate-500'
              }`}
            >
              {st.label}
            </button>
          );
        })}
      </div>

      {/* STAGE 1 — BRIEFING */}
      {stage === 'briefing' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-[#22314B] bg-[#0F1829] p-6 space-y-4">
            <div className="border-b border-[#22314B] pb-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Internal Instruction · {formatDisplayDate(activeScenario.briefing.date)}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {activeScenario.briefing.subject}
              </h3>
              <p className="text-xs text-slate-400">
                From: {activeScenario.briefing.fromName} ({activeScenario.briefing.fromTitle})
              </p>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-slate-200">
              {activeScenario.briefing.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 p-3.5 text-xs text-[#bae6fd]">
              <strong className="text-white">Objective:</strong> {activeScenario.briefing.keyObjective}
            </div>

            {activeScenario.tribunalOrder && (
              <div className="rounded-xl border border-purple-500/40 bg-purple-950/20 p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-purple-300">
                      NCLT Application Essentials · {activeScenario.tribunalOrder.section} (Rule 63 — VERIFY)
                    </p>
                    <p className="text-xs font-semibold text-white">
                      {activeScenario.tribunalOrder.bench} · Order Ref: {activeScenario.tribunalOrder.ncltOrderRef}
                    </p>
                  </div>
                  <span className="rounded border border-purple-400/50 bg-purple-500/20 px-2 py-0.5 font-mono text-[10px] text-purple-200">
                    Called by: {activeScenario.tribunalOrder.calledBy}
                  </span>
                </div>

                <div className="rounded-lg border border-purple-500/30 bg-[#0B1020] p-3 text-xs text-slate-200 leading-relaxed">
                  {activeScenario.tribunalOrder.orderSummary}
                </div>

                <div className="space-y-3">
                  {activeScenario.tribunalOrder.applicationPrompts.map((p) => {
                    const val = tribunalAppDrafts[p.id] ?? '';
                    const lower = val.toLowerCase();
                    const matched = p.keywords.some((kw) => lower.includes(kw.toLowerCase()));
                    return (
                      <div key={p.id} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <label className="font-semibold text-slate-100">{p.label}</label>
                          {val.trim().length > 0 && (
                            <span className={`font-mono text-[10px] ${matched ? 'text-emerald-400' : 'text-amber-300'}`}>
                              {matched ? 'Key point covered' : 'Add statutory detail'}
                            </span>
                          )}
                        </div>
                        <textarea
                          rows={2}
                          value={val}
                          onChange={(e) =>
                            setTribunalAppDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          placeholder={p.placeholder}
                          className="w-full rounded-lg border border-[#22314B] bg-[#0B1322] p-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
                        />
                        <p className="text-[11px] text-slate-400">{p.hint}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeScenario.requisitionCheck && (
              <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/20 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      {activeScenario.requisitionCheck.title}
                    </p>
                    {activeScenario.requisitionCheck.requisitionDate && (
                      <p className="text-xs font-semibold text-white">
                        Requisition Date: {formatDisplayDate(activeScenario.requisitionCheck.requisitionDate)}
                        {activeScenario.requisitionCheck.paidUpSharePct !== undefined
                          ? ` · ${activeScenario.requisitionCheck.paidUpSharePct}% paid-up voting capital (${activeScenario.requisitionCheck.signedByCount ?? 0} signatories)`
                          : ''}
                      </p>
                    )}
                  </div>
                  <span className="rounded border border-emerald-400/50 bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200">
                    {activeScenario.requisitionCheck.validRequisition ? 'VALID REQUISITION' : 'DEFECTIVE'}
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {activeScenario.requisitionCheck.boardActionNote}
                </p>
                {activeScenario.requisitionCheck.costReimbursementNote && (
                  <div className="rounded-lg border border-amber-500/35 bg-amber-950/25 p-3 text-xs text-amber-100 leading-relaxed">
                    <strong className="text-amber-300">Cost Reimbursement:</strong>{' '}
                    {activeScenario.requisitionCheck.costReimbursementNote}
                  </div>
                )}
                {activeScenario.requisitionCheck.draftPrompts && (
                  <div className="space-y-3 pt-1">
                    {activeScenario.requisitionCheck.draftPrompts.map((p) => {
                      const val = reqDrafts[p.id] ?? '';
                      const lower = val.toLowerCase();
                      const matched = p.keywords.some((kw) => lower.includes(kw.toLowerCase()));
                      return (
                        <div key={p.id} className="space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <label className="font-semibold text-slate-100">{p.label}</label>
                            {val.trim().length > 0 && (
                              <span className={`font-mono text-[10px] ${matched ? 'text-emerald-400' : 'text-amber-300'}`}>
                                {matched ? 'Key point covered' : 'Add statutory detail'}
                              </span>
                            )}
                          </div>
                          <textarea
                            rows={2}
                            value={val}
                            onChange={(e) =>
                              setReqDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                            }
                            placeholder={p.placeholder}
                            className="w-full rounded-lg border border-[#22314B] bg-[#0B1322] p-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                          />
                          <p className="text-[11px] text-slate-400">{p.hint}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeScenario.proxiesFiled && activeScenario.proxiesFiled.length > 0 && (
              <div className="rounded-xl border border-rose-500/35 bg-[#1B1116] p-4 space-y-2.5 text-xs">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-rose-300">
                  Register of Proxies · Rule 19(1) 48-Hour Deposit Check
                </p>
                <div className="space-y-2">
                  {activeScenario.proxiesFiled.map((pf, idx) => (
                    <div
                      key={idx}
                      className={`rounded-lg border p-3 flex flex-wrap items-start justify-between gap-2 ${
                        pf.valid
                          ? 'border-emerald-500/35 bg-emerald-950/25'
                          : 'border-red-500/45 bg-red-950/30'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <p className="font-semibold text-white">
                          {pf.proxyName} <span className="font-normal text-slate-300">(for {pf.memberName}, {pf.shares.toLocaleString()} shares)</span>
                        </p>
                        <p className="font-mono text-[11px] text-slate-300">
                          Deposited {pf.hoursBeforeMeeting}h before meeting ({pf.depositedAt.replace('T', ' ')})
                        </p>
                        {pf.reason && <p className="text-[11px] text-slate-200">{pf.reason}</p>}
                      </div>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                          pf.valid
                            ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                            : 'border-red-400/50 bg-red-500/20 text-red-300'
                        }`}
                      >
                        {pf.valid ? 'VALID (POLL ONLY)' : 'INVALID (<48h)'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeScenario.proxyFormMgt11 && (
              <div className="rounded-xl border border-rose-400/40 bg-[#1B1116] p-5 space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-300">
                    Interactive Form MGT-11 · Rule 19(3)
                  </p>
                  <h4 className="mt-1 text-base font-semibold text-white">
                    {activeScenario.proxyFormMgt11.title}
                  </h4>
                  <p className="text-xs text-slate-300">
                    Complete all 5 statutory fields before inspecting the EGM notice.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {activeScenario.proxyFormMgt11.prompts.map((p) => (
                    <div
                      key={p.id}
                      className={p.id === 'signature' ? 'sm:col-span-2 space-y-1' : 'space-y-1'}
                    >
                      <label className="block text-xs font-semibold text-slate-100">
                        {p.label}
                      </label>
                      <input
                        type="text"
                        value={proxyFormDrafts[p.id] ?? ''}
                        onChange={(e) =>
                          setProxyFormDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                        }
                        placeholder={p.placeholder}
                        className="w-full rounded-lg border border-rose-500/35 bg-[#090F1D] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-rose-400 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeScenario.postalBallotDraft && (
              <div className="rounded-xl border border-indigo-400/40 bg-[#0D1326] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-300">
                      Interactive Postal Ballot Notice &amp; Form MGT-13 · Rule 22
                    </p>
                    <h4 className="mt-1 text-base font-semibold text-white">
                      {activeScenario.postalBallotDraft.title}
                    </h4>
                    <p className="text-xs text-slate-300">
                      Complete all 3 statutory draft boxes (≥10 characters each) before inspecting the notice.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                    <span className="rounded border border-indigo-400/40 bg-indigo-500/15 px-2 py-1 text-indigo-200">
                      Dispatch: {formatDisplayDate(activeScenario.postalBallotDraft.dispatchDate)}
                    </span>
                    <span className="rounded border border-amber-400/40 bg-amber-500/15 px-2 py-1 text-amber-200">
                      Close (30d): {formatDisplayDate(activeScenario.postalBallotDraft.closingDate)}
                    </span>
                    <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-2 py-1 text-emerald-200">
                      {activeScenario.postalBallotDraft.testMemberCount} Members
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  {activeScenario.postalBallotDraft.prompts.map((p) => (
                    <div key={p.id} className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-100">
                        {p.label}
                      </label>
                      <textarea
                        rows={2}
                        value={postalBallotDrafts[p.id] ?? ''}
                        onChange={(e) =>
                          setPostalBallotDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                        }
                        placeholder={p.placeholder}
                        className="w-full rounded-lg border border-indigo-500/35 bg-[#070B18] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={
                (Boolean(activeScenario.tribunalOrder) &&
                  activeScenario.tribunalOrder!.applicationPrompts.some(
                    (p) => (tribunalAppDrafts[p.id] ?? '').trim().length < 10
                  )) ||
                (Boolean(activeScenario.requisitionCheck?.draftPrompts?.length) &&
                  activeScenario.requisitionCheck!.draftPrompts!.some(
                    (p) => (reqDrafts[p.id] ?? '').trim().length < 10
                  )) ||
                (Boolean(activeScenario.proxyFormMgt11) &&
                  activeScenario.proxyFormMgt11!.prompts.some(
                    (p) => (proxyFormDrafts[p.id] ?? '').trim().length < 3
                  )) ||
                (Boolean(activeScenario.postalBallotDraft) &&
                  activeScenario.postalBallotDraft!.prompts.some(
                    (p) => (postalBallotDrafts[p.id] ?? '').trim().length < 10
                  ))
              }
              onClick={() => setStage('notice')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 py-2 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>
                {activeScenario.tribunalOrder
                  ? 'File Application Summary & Proceed to Notice Check'
                  : activeScenario.requisitionCheck?.draftPrompts?.length
                    ? 'Save Notice Draft & Proceed to Notice Check'
                    : activeScenario.proxyFormMgt11
                      ? 'Save Form MGT-11 & Proceed to Notice Check'
                      : activeScenario.postalBallotDraft
                        ? 'Save Postal Ballot Draft & Proceed to Notice Check'
                        : 'Proceed to Notice Check'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <aside className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-4 text-xs">
            <h4 className="font-semibold text-white flex items-center gap-2">
              <Users className="h-4 w-4 text-[#D4A448]" />
              Live Company Ledger Context
            </h4>
            <ul className="space-y-2 text-slate-300">
              {liveContext.ledgerLinks.map((line, i) => (
                <li key={i} className="border-b border-[#1A263D] pb-2 last:border-b-0">
                  {line}
                </li>
              ))}
            </ul>
            {catalogEntry?.note && (
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-amber-200">
                <strong className="text-amber-300">Note:</strong> {catalogEntry.note}
              </div>
            )}
            {activeScenario.businessChecklist && (
              <div className="rounded-lg border border-[#2A4166] bg-[#0B1322] p-3 space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#7DD3FC]">
                  Sec. 102 Business Reference
                </p>
                <div className="space-y-1">
                  <p className="font-semibold text-slate-100">Ordinary Business (Sec. 102(2)(a)):</p>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-300">
                    {activeScenario.businessChecklist.ordinary.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1 border-t border-[#1A263D] pt-2">
                  <p className="font-semibold text-amber-200">Special Business (Explanatory Statement u/s 102(1)):</p>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] text-amber-100/90">
                    {activeScenario.businessChecklist.special.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* STAGE 2 — NOTICE CHECK (BLIND) */}
      {stage === 'notice' && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#D4A448]" />
                Draft Notice Inspection (Blind Check)
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Click any line that contains a legal or procedural defect (short notice, missing explanatory statement u/s 102, wrong venue, wrong quorum, or invalid statutory basis). If all lines are compliant, leave none flagged.
              </p>
            </div>
            <span className="font-mono text-xs text-[#E7C878]">
              {flaggedNoticeIds.length} line(s) flagged
            </span>
          </div>

          <div className="space-y-2.5">
            {activeScenario.notice.lines.map((line) => {
              const isFlagged = flaggedNoticeIds.includes(line.id);
              return (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => toggleNoticeFlag(line.id)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors ${
                    isFlagged
                      ? 'border-red-500/80 bg-red-950/35 text-red-50'
                      : 'border-[#22314B] bg-[#0B1322] text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1">
                    <span className="text-slate-400">{line.label}</span>
                    <span className={isFlagged ? 'text-red-400 font-semibold' : 'text-slate-500'}>
                      {isFlagged ? 'FLAGGED AS DEFECTIVE' : 'Click to flag defect'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">{line.text}</p>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage('quorum')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 py-2 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864]"
            >
              <span>Lock Notice Check &amp; Enter Boardroom</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3 — QUORUM & ATTENDANCE */}
      {stage === 'quorum' && (() => {
        const standingIds = quorumRollCalled
          ? new Set(
              liveContext.attendees
                .filter((a) => a.countsForQuorum && a.stance !== 'absent' && a.stance !== 'recuse')
                .map((a) => a.id)
            )
          : undefined;
        const quorumFadeOut =
          (quorumRollCalled && !quorumComputed.quorumMet) || quorumChoice === false;
        const missingAdjDraft =
          Boolean(activeScenario.adjournmentNoticeDraft) &&
          activeScenario.adjournmentNoticeDraft!.prompts.some(
            (p) => (adjournmentDrafts[p.id] ?? '').trim().length < 10
          );

        return (
          <div className="space-y-6">
            <MeetingRoomCanvas
              title={activeScenario.title}
              subtitle={`Attendance & Quorum Check · ${quorumComputed.citation}`}
              attendees={liveContext.attendees}
              isTabled={false}
              resolvedObjectionIds={new Set()}
              standingAttendeeIds={standingIds}
              fadeOutAttendees={quorumFadeOut}
              bannerText={
                quorumFadeOut
                  ? `Quorum NOT Met (${quorumComputed.eligiblePresentCount}/${quorumComputed.requiredCount}) — non-head shadows fade out. You must adjourn under Sec. 103(2)!`
                  : quorumRollCalled
                    ? `Quorum Roll-Call: ${quorumComputed.eligiblePresentCount} eligible member(s) standing (${quorumComputed.requiredCount} required).`
                    : 'Call the roll so eligible quorum-counting shadows stand up. Exclude proxies and non-members.'
              }
            />

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-500/35 bg-[#10162B] px-4 py-3 text-xs">
              <p className="text-slate-200">
                <strong className="text-indigo-300">Chairman at Head:</strong>{' '}
                {activeScenario.chairmanName ??
                  liveContext.attendees.find((a) => a.silhouette === 'chairman')?.name ??
                  'Chairman'}{' '}
                · Click to have eligible members stand up for the Sec. 103 count.
              </p>
              <button
                type="button"
                onClick={() => setQuorumRollCalled((v) => !v)}
                className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-indigo-400/60 bg-indigo-500/20 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-indigo-100 hover:bg-indigo-500/30"
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {quorumRollCalled ? 'Reset Roll-Call' : 'Stand Up for Quorum Count'}
                </span>
              </button>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-4">
                <h3 className="text-base font-semibold text-white">1. Verify Statutory Quorum</h3>
                <p className="text-xs text-slate-300">
                  <strong className="text-[#7DD3FC]">Rule ({quorumComputed.citation}):</strong>{' '}
                  {activeScenario.quorumRule.description}
                </p>
                <div className="rounded-lg border border-slate-800 bg-black/30 p-3 text-xs font-mono text-slate-300 space-y-1">
                  <p>Required: {quorumComputed.ruleLabel}</p>
                  <p>
                    Shadows seated: {liveContext.attendees.length} · Eligible quorum-counting:{' '}
                    <strong className="text-white">{quorumComputed.eligiblePresentCount}</strong> · Interested/excluded:{' '}
                    {quorumComputed.interestedExcludedCount}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setQuorumChoice(true)}
                    className={`min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      quorumChoice === true
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-[#22314B] bg-[#0B1322] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    Quorum IS Met
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuorumChoice(false)}
                    className={`min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      quorumChoice === false
                        ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                        : 'border-[#22314B] bg-[#0B1322] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    Quorum NOT Met / N/A
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-4">
                <h3 className="text-base font-semibold text-white">
                  2. Confirm Non-Quorum / Adjournment Rule
                </h3>
                <p className="text-xs text-slate-400">
                  If quorum fails (or this meeting is legally inapplicable), which statutory rule governs?
                </p>
                <div className="space-y-2">
                  {activeScenario.quorumRule.adjournmentOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAdjournmentChoice(opt.id)}
                      className={`w-full rounded-lg border p-3 text-left text-xs transition-colors ${
                        adjournmentChoice === opt.id
                          ? 'border-[#D4A448] bg-[#D4A448]/15 text-white'
                          : 'border-[#22314B] bg-[#0B1322] text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {activeScenario.adjournmentNoticeDraft && (
              <div className="rounded-xl border border-amber-500/40 bg-[#1B170D] p-5 space-y-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300">
                    Sec. 103(2) Proviso · Draft Required
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    {activeScenario.adjournmentNoticeDraft.title}
                  </h3>
                  <p className="mt-1 text-xs text-amber-100/85">
                    {activeScenario.adjournmentNoticeDraft.holidayRuleNote}
                  </p>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  {activeScenario.adjournmentNoticeDraft.prompts.map((p) => (
                    <div key={p.id} className="space-y-1.5">
                      <label className="block text-xs font-semibold text-slate-100">
                        {p.label}
                      </label>
                      <textarea
                        rows={3}
                        value={adjournmentDrafts[p.id] ?? ''}
                        onChange={(e) =>
                          setAdjournmentDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                        }
                        placeholder={p.placeholder}
                        className="w-full rounded-lg border border-amber-500/35 bg-[#090F1D] p-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                disabled={quorumChoice === null || !adjournmentChoice || missingAdjDraft}
                onClick={() => setStage('tabling')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 py-2 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>
                  {activeScenario.adjournmentNoticeDraft
                    ? 'Save Adjournment Draft & Table Status'
                    : 'Table Resolution'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })()}

      {/* STAGE 4 — TABLING THE RESOLUTION */}
      {stage === 'tabling' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-[#D4A448]/40 bg-[#12100a] p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4A448]">
              Resolution Tabled · {activeScenario.resolution.type}
            </p>
            <h3 className="mt-1 text-base font-semibold text-white">
              {activeScenario.resolution.title}
            </h3>
            <p className="mt-2 text-sm italic text-slate-200">
              “{activeScenario.resolution.text}”
            </p>
          </div>

          {/* Interactive Agenda Discussion Deck */}
          {activeScenario.discussionItems && activeScenario.discussionItems.length > 0 && (
            <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7DD3FC]">
                    Meeting Agenda · Items for Discussion
                  </p>
                  <h4 className="text-sm font-semibold text-white">
                    Deliberate {activeScenario.discussionItems.length} Agenda Items ({discussedItemIds.length}/{activeScenario.discussionItems.length} reviewed)
                  </h4>
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {objectingAttendees.length} character(s) objecting
                </span>
              </div>

              <div className="grid gap-2.5 md:grid-cols-2">
                {activeScenario.discussionItems.map((item) => {
                  const isReviewed = discussedItemIds.includes(item.id);
                  const kindStyle =
                    item.kind === 'Special'
                      ? 'border-amber-400/40 bg-amber-500/15 text-amber-300'
                      : item.kind === 'Statutory'
                        ? 'border-purple-400/40 bg-purple-500/15 text-purple-200'
                        : item.kind === 'Procedural'
                          ? 'border-sky-400/40 bg-sky-500/15 text-sky-200'
                          : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setDiscussedItemIds((prev) =>
                          prev.includes(item.id)
                            ? prev.filter((id) => id !== item.id)
                            : [...prev, item.id]
                        )
                      }
                      className={`text-left rounded-lg border p-3.5 space-y-1.5 transition-colors ${
                        isReviewed
                          ? 'border-emerald-500/50 bg-emerald-950/20'
                          : 'border-[#22314B] bg-[#0B1322] hover:border-slate-500'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#D4A448] font-semibold">{item.itemNumber}</span>
                          <span className={`rounded border px-1.5 py-0.5 font-semibold ${kindStyle}`}>
                            {item.kind}
                          </span>
                          <span className="text-slate-400">{item.section}</span>
                        </div>
                        <span className={isReviewed ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
                          {isReviewed ? '✓ Discussed' : 'Mark discussed'}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-white">{item.title}</p>
                      <p className="text-[11px] leading-relaxed text-slate-300">{item.summary}</p>
                      <p className="text-[10px] font-mono text-slate-400">
                        {item.raisedBy ? `Raised by: ${item.raisedBy}` : ''}
                        {item.raisedBy && item.resolutionType ? ' · ' : ''}
                        {item.resolutionType ? `Action: ${item.resolutionType}` : ''}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <MeetingRoomCanvas
            title={activeScenario.title}
            subtitle={`Click every red speech bubble to rule on objections (${resolvedObjectionIds.size}/${objectingAttendees.length} ruled)`}
            attendees={liveContext.attendees}
            isTabled={true}
            resolvedObjectionIds={resolvedObjectionIds}
            visualStanceOverrides={visualStanceOverrides}
            selectedAttendeeId={selectedAttendee?.id ?? null}
            onSelectObjection={(att) => setSelectedAttendee(att)}
            standingAttendeeIds={
              new Set(
                objectingAttendees
                  .filter(
                    (a) =>
                      (a.name.toLowerCase().includes('proxy') ||
                        a.name.toLowerCase().includes('corporate rep')) &&
                      !resolvedObjectionIds.has(a.id)
                  )
                  .map((a) => a.id)
              )
            }
            bannerText={
              allObjectionsRuled
                ? 'All points of order have been ruled. Proceed to Voting when ready.'
                : 'Objecting shadows (including any standing Proxy or Corporate Representative) are raising points of order — click each red speech bubble to rule.'
            }
          />

          {/* Interactive Board Resolution / Government Order / Requisition Verification Card (M5.14) */}
          {activeScenario.corporateRepresentatives &&
            activeScenario.corporateRepresentatives.length > 0 && (
              <div className="rounded-xl border border-cyan-500/40 bg-[#0B1A22] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                      Authority Verification Desk · Sec. 111–113
                    </p>
                    <h4 className="text-sm font-semibold text-white">
                      Inspect &amp; Verify Representative Authorisation / Requisition
                    </h4>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    Writes to meetings[].corporateRepresentatives[]
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-1">
                  {activeScenario.corporateRepresentatives.map((rep) => {
                    const userChoice = verifiedRepIds[rep.id];
                    const isSet = rep.id in verifiedRepIds;
                    const matchesExpected = isSet && userChoice === rep.valid;
                    return (
                      <div
                        key={rep.id}
                        className="rounded-lg border border-[#22314B] bg-[#0F1829] p-4 space-y-3 text-xs"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="space-y-0.5">
                            <p className="font-semibold text-white">{rep.name}</p>
                            <p className="text-slate-300">{rep.representedEntity}</p>
                          </div>
                          <div className="text-right font-mono text-[11px]">
                            <span className="inline-block rounded border border-cyan-400/40 bg-cyan-500/15 px-2 py-0.5 text-cyan-200 font-semibold">
                              {rep.authType}
                            </span>
                            <p className="mt-1 text-slate-400">
                              Ref: {rep.authRef} · {formatDisplayDate(rep.authDate)}
                            </p>
                          </div>
                        </div>

                        <p className="text-slate-300 leading-relaxed">
                          <strong className="text-white">Claimed Rights:</strong> {rep.rightsSummary}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setVerifiedRepIds((prev) => ({ ...prev, [rep.id]: true }))
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              isSet && userChoice
                                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                                : 'border-[#22314B] bg-[#0B1322] text-slate-200 hover:border-emerald-500/50'
                            }`}
                          >
                            Verify Valid Authority (Grant Rights)
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setVerifiedRepIds((prev) => ({ ...prev, [rep.id]: false }))
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              isSet && !userChoice
                                ? 'border-red-400 bg-red-500/20 text-red-200'
                                : 'border-[#22314B] bg-[#0B1322] text-slate-200 hover:border-red-500/50'
                            }`}
                          >
                            Reject Authority / Below Threshold
                          </button>
                        </div>

                        {isSet && (
                          <p
                            className={`rounded border p-2.5 text-[11px] leading-relaxed ${
                              matchesExpected
                                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                                : 'border-amber-500/40 bg-amber-950/30 text-amber-200'
                            }`}
                          >
                            <strong>{matchesExpected ? 'Correct Assessment:' : 'Re-check Statutory Rule:'}</strong>{' '}
                            {rep.note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          {/* Objection Ruling Panel */}
          {selectedAttendee && selectedAttendee.objection && (
            <div className="rounded-xl border border-red-500/50 bg-[#120d14] p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-red-400">
                    Point of Order · {selectedAttendee.name} ({selectedAttendee.role})
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    “{selectedAttendee.objection.text}”
                  </p>
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  CS Tokens left: {csTokens}
                </span>
              </div>

              {objectionDecisions[selectedAttendee.id]?.csConsulted && (
                <div className="rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 p-3 text-xs text-[#bae6fd]">
                  <strong className="text-white">Company Secretary Advice ({selectedAttendee.objection.citation}):</strong>{' '}
                  {selectedAttendee.objection.csAdvice}
                </div>
              )}

              {objectionDecisions[selectedAttendee.id]?.choice === 'sustain' && (
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-3 text-xs text-emerald-100">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    CS Shadow Reads Out the Rule · Objection Sustained ({selectedAttendee.objection.citation})
                  </p>
                  {!objectionDecisions[selectedAttendee.id]?.csConsulted && (
                    <p className="mt-1 leading-relaxed text-emerald-50">
                      {selectedAttendee.objection.csAdvice}
                    </p>
                  )}
                </div>
              )}

              <div className="grid gap-2.5 sm:grid-cols-2">
                {getScrambledResponses(selectedAttendee.id).map((resp) => {
                  const current = objectionDecisions[selectedAttendee.id]?.choice;
                  const isChosen = current === resp.id;
                  const disabledCs =
                    resp.id === 'ask_cs' &&
                    csTokens <= 0 &&
                    !objectionDecisions[selectedAttendee.id]?.csConsulted;

                  return (
                    <button
                      key={resp.id}
                      type="button"
                      disabled={disabledCs}
                      onClick={() => handleRuleObjection(selectedAttendee, resp.id)}
                      className={`min-h-[44px] rounded-lg border px-4 py-2 text-left text-xs font-semibold transition-colors ${
                        isChosen
                          ? 'border-[#D4A448] bg-[#D4A448]/20 text-white'
                          : 'border-[#22314B] bg-[#0B1322] text-slate-200 hover:border-slate-500'
                      } disabled:opacity-40 disabled:cursor-not-allowed`}
                    >
                      {resp.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Interactive Drag-and-Drop Board Calendar Timeline (M5.15 — Sec. 173) */}
          {activeScenario.boardFrequencyAudit && (() => {
            const bf = activeScenario.boardFrequencyAudit;
            const tm = computeBoardTimelineMetrics(bf, timelineAssignments);
            const assignedMeetingIds = new Set(Object.values(timelineAssignments));

            const assignMeetingToSlot = (slotId: string, meetingId: string) => {
              setTimelineAssignments((prev) => {
                const next: Record<string, string> = {};
                for (const [k, v] of Object.entries(prev)) {
                  if (v !== meetingId && k !== slotId) next[k] = v;
                }
                next[slotId] = meetingId;
                return next;
              });
              setSelectedMeetingTokenId(null);
            };

            const clearSlot = (slotId: string) => {
              setTimelineAssignments((prev) => {
                const next = { ...prev };
                delete next[slotId];
                return next;
              });
            };

            return (
              <div className="rounded-xl border border-lime-500/40 bg-[#101C12] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-lime-300">
                      Board Calendar Timeline Desk · Sec. 173(1) / 173(5) / 173(4)
                    </p>
                    <h4 className="text-sm font-semibold text-white">
                      Drag Meetings onto the Compliant Annual Timeline
                    </h4>
                  </div>
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      tm.isCompliant
                        ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                        : 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {tm.isCompliant ? 'Timeline Compliant' : 'Needs Compliant Placement'}
                  </span>
                </div>

                {/* Shadow calendar readout */}
                <div className="rounded-lg border border-lime-500/30 bg-[#0B140D] p-3 text-xs text-lime-100">
                  <strong className="text-lime-300">{bf.calendarReadoutBy} reads calendar:</strong>{' '}
                  {bf.calendarReadoutQuote}
                </div>

                {/* Quick statutory computation inputs */}
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  {bf.kind === 'first_meeting' && bf.lastValidDate && (
                    <label className="space-y-1">
                      <span className="font-mono text-[11px] text-slate-300">
                        Compute last valid First Board Meeting date (YYYY-MM-DD):
                      </span>
                      <input
                        type="date"
                        value={lastValidDateInput}
                        onChange={(e) => setLastValidDateInput(e.target.value)}
                        className="w-full rounded-lg border border-[#2A3D2C] bg-[#0B130D] px-3 py-1.5 font-mono text-xs text-white"
                      />
                      {lastValidDateInput && (
                        <span
                          className={`block font-mono text-[10px] ${
                            lastValidDateInput === bf.lastValidDate
                              ? 'text-emerald-300'
                              : 'text-amber-300'
                          }`}
                        >
                          {lastValidDateInput === bf.lastValidDate
                            ? 'Exact — 30th day from 1 April 2031 is 30 April 2031!'
                            : 'Check day count: COI 01 Apr 2031 + 30 days → 2031-04-30.'}
                        </span>
                      )}
                    </label>
                  )}
                  <label className="space-y-1">
                    <span className="font-mono text-[11px] text-slate-300">
                      Minimum meetings required this year:
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      placeholder="Enter number..."
                      value={minMeetingsInput}
                      onChange={(e) => setMinMeetingsInput(e.target.value)}
                      className="w-full rounded-lg border border-[#2A3D2C] bg-[#0B130D] px-3 py-1.5 font-mono text-xs text-white"
                    />
                    {minMeetingsInput !== '' && (
                      <span
                        className={`block font-mono text-[10px] ${
                          Number(minMeetingsInput) === bf.expectedMinMeetings
                            ? 'text-emerald-300'
                            : 'text-amber-300'
                        }`}
                      >
                        {Number(minMeetingsInput) === bf.expectedMinMeetings
                          ? `Correct — minimum ${bf.expectedMinMeetings} meeting(s) required.`
                          : `Re-check statutory rule (expected ${bf.expectedMinMeetings}).`}
                      </span>
                    )}
                  </label>
                </div>

                {/* Draggable meeting tokens */}
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Step 1: Drag (or click to select) each Board Meeting card
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {bf.initialMeetings.map((m) => {
                      const placed = assignedMeetingIds.has(m.id);
                      const isSelected = selectedMeetingTokenId === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          draggable
                          onDragStart={(e) => {
                            setDraggedMeetingId(m.id);
                            e.dataTransfer.setData('text/plain', m.id);
                          }}
                          onDragEnd={() => setDraggedMeetingId(null)}
                          onClick={() =>
                            setSelectedMeetingTokenId((cur) => (cur === m.id ? null : m.id))
                          }
                          className={`rounded-lg border px-3 py-2 text-left text-xs transition-all cursor-grab active:cursor-grabbing ${
                            isSelected
                              ? 'border-lime-300 bg-lime-400/20 text-white ring-1 ring-lime-300'
                              : placed
                                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                                : 'border-[#2E4231] bg-[#0B130D] text-slate-100 hover:border-lime-400/60'
                          }`}
                        >
                          <span className="font-semibold block">{m.label}</span>
                          <span className="font-mono text-[10px] text-slate-400">
                            {placed ? 'Placed on timeline' : m.note}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline Drop Slots */}
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Step 2: Drop (or click slot) to schedule onto the calendar timeline
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {bf.timelineSlots.map((slot) => {
                      const assignedId = timelineAssignments[slot.id];
                      const assignedObj = bf.initialMeetings.find((m) => m.id === assignedId);
                      return (
                        <div
                          key={slot.id}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            const id = e.dataTransfer.getData('text/plain') || draggedMeetingId;
                            if (id) assignMeetingToSlot(slot.id, id);
                          }}
                          onClick={() => {
                            if (selectedMeetingTokenId) {
                              assignMeetingToSlot(slot.id, selectedMeetingTokenId);
                            } else if (assignedId) {
                              clearSlot(slot.id);
                            }
                          }}
                          className={`rounded-lg border-2 border-dashed p-3 text-xs transition-colors cursor-pointer ${
                            assignedObj
                              ? slot.compliant
                                ? 'border-emerald-400/70 bg-emerald-950/35 text-emerald-100'
                                : 'border-red-400/70 bg-red-950/35 text-red-100'
                              : selectedMeetingTokenId
                                ? 'border-lime-400/70 bg-lime-950/25 text-slate-200'
                                : 'border-[#2E4231] bg-[#0B130D] text-slate-300 hover:border-lime-500/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 font-mono text-[10px]">
                            <span className="font-semibold text-lime-200">{slot.half}</span>
                            <span className={slot.compliant ? 'text-emerald-400' : 'text-red-400'}>
                              {slot.compliant ? 'Valid' : 'Trap/Late'}
                            </span>
                          </div>
                          <p className="mt-1 font-semibold text-white">{slot.label}</p>
                          <p className="mt-1 text-[10px] text-slate-400">{slot.hint}</p>
                          {assignedObj && (
                            <p className="mt-2 rounded bg-black/35 px-2 py-1 font-mono text-[10px] font-semibold text-white">
                              {assignedObj.label} (click to remove)
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Live stats */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#2A3D2C] bg-[#0B130D] px-3 py-2 font-mono text-[11px] text-slate-300">
                  <span>
                    Placed: <strong className="text-white">{tm.count}</strong> ·{' '}
                    {bf.kind === 'first_meeting'
                      ? `Days post-COI: ${tm.gapDays ?? '—'} (≤ 30d)`
                      : bf.kind === 'gap_120'
                        ? `Max consecutive gap: ${tm.maxGap ?? '—'}d (≤ 120d)`
                        : `Half-year gap: ${tm.minGap ?? '—'}d (≥ 90d)`}
                  </span>
                  <span className={tm.isCompliant ? 'text-emerald-300 font-semibold' : 'text-amber-300'}>
                    {tm.isCompliant ? 'Statutory Schedule Satisfied' : bf.explanation}
                  </span>
                </div>
              </div>
            );
          })()}

          {/* Interactive Sec. 173(3) Notice & ID Ratification Desk (M5.16) */}
          {activeScenario.boardNoticeAudit && (() => {
            const bn = activeScenario.boardNoticeAudit;
            const choices: {
              id: 'flag_short_notice' | 'valid_short_notice' | 'circulate_for_ratification' | 'treat_final';
              label: string;
              sub: string;
            }[] = [
              {
                id: 'flag_short_notice',
                label: 'Flag Defective 4-Day Notice (No Urgency)',
                sub: 'Defer routine business & re-issue 7-day notice u/s 173(3).',
              },
              {
                id: 'valid_short_notice',
                label: 'Valid Shorter Notice (ID Present — Final)',
                sub: 'Urgent business + ≥ 1 ID present: binding immediately.',
              },
              {
                id: 'circulate_for_ratification',
                label: 'Circulate for Ratification (ID Absent)',
                sub: 'Circulate to all directors; final ONLY on ≥ 1 ID ratification.',
              },
              {
                id: 'treat_final',
                label: 'Treat Decision as Final Immediately',
                sub: 'Skip circulation & ID ratification (trap if ID absent).',
              },
            ];
            const isCorrect = boardNoticeDecision === bn.expectedDecision;
            return (
              <div className="rounded-xl border border-sky-500/40 bg-[#0D1827] p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                      Sec. 173(3) Shorter-Notice &amp; ID Ratification Desk
                    </p>
                    <h4 className="text-sm font-semibold text-white">
                      Determine Legal Status of Board Decisions ({bn.noticeDays} Days’ Notice ·{' '}
                      {bn.idPresent ? 'ID Present' : 'ID Absent'})
                    </h4>
                  </div>
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      bn.idPresent
                        ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                        : 'border-red-400/50 bg-red-500/15 text-red-300'
                    }`}
                  >
                    {bn.idPresent ? 'ID Attending' : 'ID ABSENT'}
                  </span>
                </div>

                <div className="grid gap-2 text-[11px] text-slate-300 sm:grid-cols-2">
                  <div className="rounded border border-[#22314B] bg-[#0B1322] p-2.5">
                    <strong className="text-sky-200">Electronic Notice:</strong> {bn.electronicNoticeRule}
                  </div>
                  <div className="rounded border border-[#22314B] bg-[#0B1322] p-2.5">
                    <strong className="text-sky-200">SS-1 Check:</strong> {bn.ss1Ref}
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {choices.map((ch) => {
                    const selected = boardNoticeDecision === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setBoardNoticeDecision(ch.id)}
                        className={`rounded-lg border p-3 text-left text-xs transition-colors ${
                          selected
                            ? ch.id === bn.expectedDecision
                              ? 'border-emerald-400 bg-emerald-500/20 text-white'
                              : 'border-amber-400 bg-amber-500/20 text-white'
                            : 'border-[#22314B] bg-[#0B1322] text-slate-200 hover:border-sky-400/60'
                        }`}
                      >
                        <p className="font-semibold">{ch.label}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">{ch.sub}</p>
                      </button>
                    );
                  })}
                </div>

                {boardNoticeDecision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-amber-500/40 bg-amber-950/30 text-amber-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct Statutory Ruling:' : 'Re-check Sec. 173(3) Provisos:'}</strong>{' '}
                    {bn.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 174 Drag-to-Adjourn & Holiday Date Selector Desk (M5.17) */}
          {activeScenario.boardQuorumAudit && (() => {
            const bq = activeScenario.boardQuorumAudit;
            const chosenOpt = bq.dateOptions?.find((o) => o.date === selectedAdjournDate);
            return (
              <div className="rounded-xl border border-rose-500/40 bg-[#1B1014] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                      Sec. 174 Quorum &amp; Adjournment Desk · Rule 3 Roll Call
                    </p>
                    <h4 className="text-sm font-semibold text-white">
                      Drag “Adjourn” onto the Statutory Date Slot
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                    <span className="rounded border border-slate-700 bg-black/30 px-2 py-0.5 text-slate-300">
                      Total: {bq.totalDirectors}
                    </span>
                    <span
                      className={`rounded border px-2 py-0.5 ${
                        bq.interestedDirectorsCount > 0
                          ? 'border-red-500/60 bg-red-950/50 text-red-200'
                          : 'border-slate-700 bg-black/30 text-slate-300'
                      }`}
                    >
                      Interested (Red Ring): {bq.interestedDirectorsCount}
                    </span>
                    <span className="rounded border border-slate-700 bg-black/30 px-2 py-0.5 text-slate-300">
                      VC Roll Call: {bq.vcCount}
                    </span>
                  </div>
                </div>

                <p className="rounded-lg border border-rose-500/30 bg-black/30 p-3 text-xs text-rose-100 leading-relaxed">
                  <strong className="text-rose-300">Roll Call Status:</strong> {bq.rule3Note}
                  {bq.holidayLabel && (
                    <span className="mt-1 block text-amber-300 font-semibold">
                      National Holiday Alert: {bq.holidayLabel}
                    </span>
                  )}
                </p>

                {/* Draggable Adjourn Token */}
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    draggable
                    onDragStart={(e) => {
                      setAdjournTokenDragging(true);
                      e.dataTransfer.setData('text/plain', 'adjourn');
                    }}
                    onDragEnd={() => setAdjournTokenDragging(false)}
                    className={`inline-flex items-center gap-2 rounded-lg border-2 border-rose-400/80 bg-rose-500/20 px-4 py-2 text-xs font-semibold text-white cursor-grab active:cursor-grabbing ${
                      adjournTokenDragging ? 'opacity-60' : ''
                    }`}
                  >
                    <Calendar className="h-4 w-4 text-rose-300" aria-hidden="true" />
                    <span>ADJOURN → Drag onto Date</span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    (Or click a date slot directly on touch devices.)
                  </span>
                </div>

                {/* Drop Target Date Slots */}
                {bq.dateOptions && (
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {bq.dateOptions.map((opt) => {
                      const active = selectedAdjournDate === opt.date;
                      return (
                        <button
                          key={opt.date}
                          type="button"
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            setAdjournTokenDragging(false);
                            setSelectedAdjournDate(opt.date);
                          }}
                          onClick={() => setSelectedAdjournDate(opt.date)}
                          className={`rounded-lg border-2 border-dashed p-3 text-left text-xs transition-colors ${
                            active
                              ? opt.isCorrect
                                ? 'border-emerald-400 bg-emerald-950/35 text-emerald-100'
                                : 'border-red-400 bg-red-950/35 text-red-100'
                              : 'border-[#40252E] bg-[#120A0D] text-slate-200 hover:border-rose-400/70'
                          }`}
                        >
                          <p className="font-mono font-semibold text-white">{opt.label}</p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {active ? opt.reason : 'Drop ADJOURN card here or click to select'}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {chosenOpt && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      chosenOpt.isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{chosenOpt.isCorrect ? 'Correct Adjournment:' : 'Wrong Adjournment Date Flagged:'}</strong>{' '}
                    {bq.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 175 Circulation Assent / Dissent Panel (M5.18) */}
          {activeScenario.circulationAudit && (() => {
            const ca = activeScenario.circulationAudit;
            const actions: {
              id: 'approve_circulation' | 'convert_to_board_meeting' | 'reject_prohibited_179';
              label: string;
              sub: string;
            }[] = [
              {
                id: 'approve_circulation',
                label: 'Approve Valid Circular Resolution',
                sub: 'Pass under Sec. 175(1) & Rule 5; note at next Board Meeting.',
              },
              {
                id: 'convert_to_board_meeting',
                label: 'Convert to Board Meeting (≥ 1/3 Demand)',
                sub: 'Sec. 175(1) proviso bars circulation when ≥ 1/3 demand a meeting.',
              },
              {
                id: 'reject_prohibited_179',
                label: 'Reject Prohibited Item (Sec. 179(3) / Rule 8)',
                sub: 'Borrowing monies etc. must be passed at a duly convened meeting.',
              },
            ];
            const isCorrect = circulationDecision === ca.expectedAction;
            return (
              <div className="rounded-xl border border-teal-500/40 bg-[#0B1C1B] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-teal-300">
                      Sec. 175 Circulation Assent / Dissent Panel · Rule 5 &amp; Rule 8
                    </p>
                    <h4 className="text-sm font-semibold text-white">{ca.itemSummary}</h4>
                  </div>
                  <span className="font-mono text-[10px] rounded border border-teal-400/40 bg-teal-500/15 px-2 py-0.5 text-teal-200">
                    1/3 bar: {ca.oneThirdThreshold}/{ca.totalDirectors} directors
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-teal-200">Circulation Check:</strong> {ca.rule5Note}
                  {ca.sec179Ref && (
                    <span className="mt-1 block font-semibold text-amber-300">
                      Prohibition Trigger: {ca.sec179Ref}
                    </span>
                  )}
                </p>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  {ca.directorVotes.map((dv) => {
                    const badgeCls =
                      dv.vote === 'assent'
                        ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                        : dv.vote === 'require_meeting'
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                          : 'border-red-400/50 bg-red-500/20 text-red-200';
                    const voteLabel =
                      dv.vote === 'assent'
                        ? 'ASSENT'
                        : dv.vote === 'require_meeting'
                          ? 'REQUIRE MEETING (1/3)'
                          : 'DISSENT';
                    return (
                      <div
                        key={dv.directorName}
                        className="rounded-lg border border-[#1E3B39] bg-[#071312] p-3 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-white">{dv.directorName}</span>
                          <span className={`rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold ${badgeCls}`}>
                            {voteLabel}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400">{dv.role}</p>
                        <p className="text-[11px] text-slate-200 leading-snug">{dv.comment}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  {actions.map((act) => {
                    const selected = circulationDecision === act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setCirculationDecision(act.id)}
                        className={`rounded-lg border p-3 text-left text-xs transition-colors ${
                          selected
                            ? act.id === ca.expectedAction
                              ? 'border-emerald-400 bg-emerald-500/20 text-white'
                              : 'border-red-400 bg-red-500/20 text-white'
                            : 'border-[#1E3B39] bg-[#071312] text-slate-200 hover:border-teal-400/70'
                        }`}
                      >
                        <p className="font-semibold">{act.label}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{act.sub}</p>
                      </button>
                    );
                  })}
                </div>

                {circulationDecision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct Ruling:' : 'Invalid Circulation Flagged:'}</strong>{' '}
                    {ca.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 179(3) + Rule 8 Drag-and-Drop Powers Sorting Desk (M5.19) */}
          {activeScenario.boardPowersAudit && (() => {
            const bp = activeScenario.boardPowersAudit;
            const unsorted = bp.itemsToClassify.filter((it) => !powerAssignments[it.id]);
            const meetingOnlyItems = bp.itemsToClassify.filter(
              (it) => powerAssignments[it.id] === 'meeting_only'
            );
            const circItems = bp.itemsToClassify.filter(
              (it) => powerAssignments[it.id] === 'circulation_permitted'
            );
            const assignPower = (id: string, bucket: 'meeting_only' | 'circulation_permitted') => {
              setPowerAssignments((prev) => ({ ...prev, [id]: bucket }));
              setSelectedPowerTokenId(null);
              setDraggedPowerId(null);
            };
            const unassignPower = (id: string) => {
              setPowerAssignments((prev) => {
                const next = { ...prev };
                delete next[id];
                return next;
              });
            };
            const allSorted = unsorted.length === 0;
            const allCorrect =
              allSorted &&
              bp.itemsToClassify.every((it) => powerAssignments[it.id] === it.expectedBucket);
            return (
              <div className="rounded-xl border border-rose-500/40 bg-[#1B0D14] p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-rose-300">
                      Sec. 179(3) + Rule 8 Sorting Desk · {bp.sectionRef}
                    </p>
                    <p className="text-xs text-slate-300">
                      Drag each item into <strong>Meeting only</strong> or{' '}
                      <strong>Circulation permitted</strong> (or click a card, then click a bucket).
                    </p>
                  </div>
                  <span className="rounded border border-rose-500/40 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-200">
                    {bp.itemsToClassify.length - unsorted.length}/{bp.itemsToClassify.length} Sorted
                  </span>
                </div>

                {/* Unsorted draggable tray */}
                {unsorted.length > 0 && (
                  <div className="flex flex-wrap gap-2 rounded-lg border border-dashed border-rose-500/40 bg-[#12080D] p-3">
                    {unsorted.map((item) => {
                      const isSel = selectedPowerTokenId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          draggable
                          onDragStart={() => setDraggedPowerId(item.id)}
                          onDragEnd={() => setDraggedPowerId(null)}
                          onClick={() =>
                            setSelectedPowerTokenId((prev) => (prev === item.id ? null : item.id))
                          }
                          className={`cursor-grab rounded-lg border px-3 py-2 text-left text-xs transition-colors active:cursor-grabbing ${
                            isSel
                              ? 'border-rose-300 bg-rose-500/20 text-white'
                              : 'border-[#3B202C] bg-[#24121B] text-slate-100 hover:border-rose-400/60'
                          }`}
                        >
                          <p className="font-semibold">{item.label}</p>
                          <p className="font-mono text-[10px] text-rose-300">{item.citation}</p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Two drop zones */}
                <div className="grid gap-3 md:grid-cols-2">
                  {(
                    [
                      {
                        key: 'meeting_only' as const,
                        title: 'Meeting Only (Sec. 179(3) / Rule 8)',
                        sub: 'Must be passed at a duly convened Board Meeting (never circulation)',
                        items: meetingOnlyItems,
                        borderCls: 'border-rose-400/50 bg-rose-950/25',
                        headCls: 'text-rose-200',
                      },
                      {
                        key: 'circulation_permitted' as const,
                        title: 'Circulation Permitted (Sec. 175)',
                        sub: 'Routine administrative items outside Sec. 179(3) / Rule 8',
                        items: circItems,
                        borderCls: 'border-teal-400/50 bg-teal-950/25',
                        headCls: 'text-teal-200',
                      },
                    ]
                  ).map((zone) => (
                    <div
                      key={zone.key}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (draggedPowerId) assignPower(draggedPowerId, zone.key);
                      }}
                      onClick={() => {
                        if (selectedPowerTokenId) assignPower(selectedPowerTokenId, zone.key);
                      }}
                      className={`min-h-[120px] rounded-lg border-2 border-dashed p-3 space-y-2 transition-colors ${zone.borderCls} ${
                        selectedPowerTokenId ? 'cursor-pointer ring-1 ring-white/30' : ''
                      }`}
                    >
                      <div>
                        <p className={`text-xs font-semibold ${zone.headCls}`}>{zone.title}</p>
                        <p className="text-[10px] text-slate-400">{zone.sub}</p>
                      </div>
                      <div className="space-y-1.5">
                        {zone.items.map((item) => {
                          const ok = item.expectedBucket === zone.key;
                          return (
                            <div
                              key={item.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                unassignPower(item.id);
                              }}
                              title="Click to move back"
                              className={`cursor-pointer rounded border p-2 text-xs ${
                                ok
                                  ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-100'
                                  : 'border-red-500/50 bg-red-950/40 text-red-100'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold">{item.label}</span>
                                <span className="font-mono text-[10px] shrink-0">
                                  {ok ? 'OK' : 'FLAG'}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[10px] opacity-90">{item.reason}</p>
                            </div>
                          );
                        })}
                        {zone.items.length === 0 && (
                          <p className="text-[11px] italic text-slate-500">
                            Drop or click-assign items here…
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {allSorted && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      allCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>
                      {allCorrect ? 'All Powers Classified Correctly:' : 'Classification Error — Risk of 179_3_by_circulation:'}
                    </strong>{' '}
                    {bp.explanation}
                  </p>
                )}

                {/* Shadow CS MGT-14 Demand Challenge (M5.19-C) */}
                {bp.mgt14ChallengeNote && (
                  <div className="rounded-lg border border-amber-500/40 bg-amber-950/20 p-3 space-y-2.5">
                    <p className="font-mono text-[11px] font-semibold text-amber-300">
                      Shadow CS Challenge — Should We File Form MGT-14 (Sec. 117(3)(g))?
                    </p>
                    <p className="text-xs text-slate-200">
                      Aarav Ventures <strong>Pvt. Ltd.</strong> passed a Sec. 179(3) Board resolution.
                      The Shadow CS insists on filing Form MGT-14 within 30 days. Choose your ruling:
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setMgt14ExemptDecision('not_required_private')}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                          mgt14ExemptDecision === 'not_required_private'
                            ? 'border-emerald-400 bg-emerald-500/20 text-white'
                            : 'border-[#3B2E1A] bg-[#16120B] text-slate-200 hover:border-emerald-400/50'
                        }`}
                      >
                        <p className="font-semibold">No MGT-14 — Pvt Co Exempt (GSR 464(E))</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">
                          Sec. 117(3)(g) doesn&apos;t apply to private companies; (a)–(f) still apply to SR.
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMgt14ExemptDecision('file_mgt14')}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                          mgt14ExemptDecision === 'file_mgt14'
                            ? 'border-red-400 bg-red-500/20 text-white'
                            : 'border-[#3B2E1A] bg-[#16120B] text-slate-200 hover:border-red-400/50'
                        }`}
                      >
                        <p className="font-semibold">File Form MGT-14 Within 30 Days</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">
                          Follow the Shadow CS&apos;s demand under Sec. 117(3)(g).
                        </p>
                      </button>
                    </div>
                    {mgt14ExemptDecision && (
                      <p
                        className={`text-[11px] leading-relaxed ${
                          mgt14ExemptDecision === 'not_required_private'
                            ? 'text-emerald-300'
                            : 'text-red-300'
                        }`}
                      >
                        {bp.mgt14ChallengeNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 180 Borrowing Ceiling Calculator & Ruling Panel (M5.20) */}
          {activeScenario.sec180Audit && (() => {
            const s180 = activeScenario.sec180Audit;
            const totalDebt = s180.existingDebtCr + s180.proposedOrDrawnDebtCr;
            const entered = Number(sec180AmountInput.trim());
            const mathEntered = sec180AmountInput.trim() !== '' && Number.isFinite(entered);
            const mathCorrect =
              mathEntered && Math.abs(entered - s180.expectedInputCr) <= 0.05;
            const rulingCorrect = sec180Decision === s180.expectedAction;
            const actions: {
              id: 'sr_specified_limit' | 'br_only_private_exempt' | 'flag_and_reverse_excess';
              label: string;
              sub: string;
            }[] = [
              {
                id: 'sr_specified_limit',
                label: 'Require Specified-Limit SR + MGT-14',
                sub: 'Public Co. u/s 180(1)(c) & 180(2); reject open-ended SR.',
              },
              {
                id: 'br_only_private_exempt',
                label: 'Board Resolution Alone (GSR 464(E))',
                sub: 'Sec. 180 does NOT apply to a compliant private company.',
              },
              {
                id: 'flag_and_reverse_excess',
                label: 'Flag & Reverse Excess Borrowing (Sec. 180(5))',
                sub: 'Debt beyond SR cap invalid unless lender acted in good faith.',
              },
            ];
            return (
              <div className="rounded-xl border border-indigo-500/40 bg-[#0F1226] p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                      Sec. 180 Ceiling Calculator · {s180.entityType === 'Pvt' ? 'Private Company (GSR 464(E))' : 'Public Company'}
                    </p>
                    <p className="text-xs text-slate-300">
                      Shadow CFO pushes for SR/ignoring cap; Shadow CS advises statutory compliance.
                    </p>
                  </div>
                  <span className="rounded border border-indigo-500/40 bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-200">
                    {s180.mgt14Required ? `MGT-14 Due ${s180.mgt14DueDate}` : 'No MGT-14 Required'}
                  </span>
                </div>

                {/* Balance sheet figures grid */}
                <div className="grid gap-2 sm:grid-cols-3 text-xs">
                  <div className="rounded border border-[#252B4D] bg-[#0B0D1D] p-2.5">
                    <p className="text-[10px] text-slate-400">Paid-up + Free Res + Sec. Prem</p>
                    <p className="font-mono font-semibold text-white">
                      ₹{s180.paidUpCapitalCr.toFixed(2)} + ₹{s180.freeReservesCr.toFixed(2)} + ₹{s180.securitiesPremiumCr.toFixed(2)} Cr
                    </p>
                  </div>
                  <div className="rounded border border-[#252B4D] bg-[#0B0D1D] p-2.5">
                    <p className="text-[10px] text-slate-400">Revaluation Reserve (EXCLUDED)</p>
                    <p className="font-mono font-semibold text-amber-300">
                      ₹{s180.revaluationReserveExcludedCr.toFixed(2)} Cr (ignore)
                    </p>
                  </div>
                  <div className="rounded border border-[#252B4D] bg-[#0B0D1D] p-2.5">
                    <p className="text-[10px] text-slate-400">Existing + Proposed/Drawn Debt</p>
                    <p className="font-mono font-semibold text-indigo-200">
                      ₹{s180.existingDebtCr.toFixed(2)} + ₹{s180.proposedOrDrawnDebtCr.toFixed(2)} = ₹{totalDebt.toFixed(2)} Cr
                      {s180.existingSrLimitCr !== undefined ? ` (SR cap ₹${s180.existingSrLimitCr.toFixed(2)} Cr)` : ''}
                    </p>
                  </div>
                </div>

                {/* Numeric calculation input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-200">
                    {s180.promptLabel}
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="number"
                      step="0.05"
                      value={sec180AmountInput}
                      onChange={(e) => setSec180AmountInput(e.target.value)}
                      placeholder={`e.g. ${s180.expectedInputCr.toFixed(2)}`}
                      className="w-40 rounded-lg border border-indigo-500/40 bg-[#0B0D1D] px-3 py-2 font-mono text-sm text-white focus:border-indigo-400 focus:outline-none"
                    />
                    {mathEntered && (
                      <span
                        className={`font-mono text-xs font-semibold ${
                          mathCorrect ? 'text-emerald-300' : 'text-red-300'
                        }`}
                      >
                        {mathCorrect
                          ? `Verified: ₹${s180.expectedInputCr.toFixed(2)} Cr`
                          : `Check math — exclude revaluation reserve / compare against SR limit`}
                      </span>
                    )}
                  </div>
                </div>

                {/* 3 ruling buttons */}
                <div className="grid gap-2 md:grid-cols-3">
                  {actions.map((act) => {
                    const selected = sec180Decision === act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setSec180Decision(act.id)}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                          selected
                            ? act.id === s180.expectedAction
                              ? 'border-emerald-400 bg-emerald-500/20 text-white'
                              : 'border-red-400 bg-red-500/20 text-white'
                            : 'border-[#252B4D] bg-[#0B0D1D] text-slate-200 hover:border-indigo-400/50'
                        }`}
                      >
                        <p className="font-semibold">{act.label}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{act.sub}</p>
                      </button>
                    );
                  })}
                </div>

                {sec180Decision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      rulingCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{rulingCorrect ? 'Correct Ruling:' : '180_breach Flagged:'}</strong>{' '}
                    {s180.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 184 Director Interest & Recusal Panel (M5.21) */}
          {activeScenario.sec184Audit && (() => {
            const s184 = activeScenario.sec184Audit;
            const actions: {
              id: 'flag_mbp1_omission' | 'recuse' | 'participate_after_disclosure';
              label: string;
              sub: string;
            }[] = [
              {
                id: 'flag_mbp1_omission',
                label: 'Flag Omitted MBP-1 Change',
                sub: 'Sec. 184(1) requires disclosing any change in interest in Form MBP-1.',
              },
              {
                id: 'recuse',
                label: 'Recuse & Exclude from Quorum',
                sub: 'Public Co. (Sec. 184(2) & 174(3)): no participation, excluded from quorum.',
              },
              {
                id: 'participate_after_disclosure',
                label: 'Participate After Disclosure',
                sub: 'Private Co. exception (GSR 464(E)): disclose first, then may participate.',
              },
            ];
            const isCorrect = sec184Decision === s184.expectedAction;
            return (
              <div className="rounded-xl border border-red-500/40 bg-[#1F0F12] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-red-300">
                      Sec. 184 Interest &amp; Recusal Desk · {s184.entityType === 'Pvt' ? 'Private Company (GSR 464(E))' : 'Public Company'}
                    </p>
                    <p className="text-xs text-slate-300">
                      Interested shadow (<strong className="text-red-300">{s184.directorName}</strong>) is ringed in red above — related to <strong>{s184.relatedEntity}</strong>.
                    </p>
                  </div>
                  <span className="rounded border border-red-500/40 bg-red-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-red-200">
                    Form {s184.formRef}
                  </span>
                </div>

                <div className="grid gap-2 sm:grid-cols-2 text-xs">
                  <div className="rounded border border-[#3E1F25] bg-[#14090B] p-2.5">
                    <p className="text-[10px] text-slate-400">Nature of Interest</p>
                    <p className="font-medium text-white">{s184.interestNature}</p>
                    {s184.omittedChangeLabel && (
                      <p className="mt-1 text-[11px] text-amber-300">{s184.omittedChangeLabel}</p>
                    )}
                  </div>
                  <div className="rounded border border-[#3E1F25] bg-[#14090B] p-2.5">
                    <p className="text-[10px] text-slate-400">Sec. 174(3) Quorum Interaction</p>
                    <p className="text-[11px] text-slate-200 leading-relaxed">{s184.quorumInteractionNote}</p>
                  </div>
                </div>

                <div className="grid gap-2 md:grid-cols-3">
                  {actions.map((act) => {
                    const selected = sec184Decision === act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setSec184Decision(act.id)}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                          selected
                            ? act.id === s184.expectedAction
                              ? 'border-emerald-400 bg-emerald-500/20 text-white'
                              : 'border-red-400 bg-red-500/20 text-white'
                            : 'border-[#3E1F25] bg-[#14090B] text-slate-200 hover:border-red-400/50'
                        }`}
                      >
                        <p className="font-semibold">{act.label}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{act.sub}</p>
                      </button>
                    );
                  })}
                </div>

                {sec184Decision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Compliant Ruling:' : '184_2_not_complied Flagged:'}</strong>{' '}
                    {s184.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 177 Audit Committee Desk (M5.22) */}
          {activeScenario.auditCommitteeAudit && (() => {
            const ac = activeScenario.auditCommitteeAudit;
            const entered = Number(acNumericInput.trim());
            const numEntered = acNumericInput.trim() !== '' && Number.isFinite(entered);
            const numCorrect = numEntered && entered === ac.expectedNumericAnswer;
            const actions: {
              id: 'refuse_not_covered' | 'flag_frequency_breach' | 'approve_rpt_after_recusal' | 'reject_rpt';
              label: string;
              sub: string;
            }[] = [
              {
                id: 'refuse_not_covered',
                label: 'Refuse Mandatory AC (Not Covered)',
                sub: 'Rule 6: Public Co. only (₹10/₹100/₹50 Cr); JV/WOS/dormant exempt.',
              },
              {
                id: 'flag_frequency_breach',
                label: 'Flag Frequency Breach (200d Gap)',
                sub: 'Listed entity: 2 mtgs & 200d gap breach SEBI LODR Reg. 18(2)(a).',
              },
              {
                id: 'approve_rpt_after_recusal',
                label: 'Approve RPT After Recusal',
                sub: 'Exclude interested member & invitees (CFO/Auditor); 2 ID quorum.',
              },
              {
                id: 'reject_rpt',
                label: 'Reject RPT',
                sub: 'Block RPT if pricing or quorum fails.',
              },
            ];
            const isCorrect = acDecision === ac.expectedAction;
            return (
              <div className="rounded-xl border border-cyan-500/40 bg-[#0B1921] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                      Sec. 177 Audit Committee Desk · {ac.entityType === 'Pvt' ? 'Private Co. (Not Covered)' : 'Listed Public Co. (LODR Reg. 18(2))'}
                    </p>
                    <p className="text-xs text-slate-300">
                      Invitees (<strong>CFO</strong> &amp; <strong>Statutory Auditor</strong>) attend in advisory capacity — they do NOT count toward AC quorum.
                    </p>
                  </div>
                  <span className="rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-200">
                    thresholdMet: {String(ac.expectedThresholdMet)}
                  </span>
                </div>

                <div className="grid gap-2 sm:grid-cols-3 text-xs">
                  <div className="rounded border border-[#193A4A] bg-[#071218] p-2.5">
                    <p className="text-[10px] text-slate-400">PUC / Turnover / Borrowings</p>
                    <p className="font-mono font-semibold text-white">
                      ₹{ac.paidUpCapitalCr} / ₹{ac.turnoverCr} / ₹{ac.borrowingsCr} Cr
                    </p>
                  </div>
                  <div className="rounded border border-[#193A4A] bg-[#071218] p-2.5">
                    <p className="text-[10px] text-slate-400">Meetings / Max Gap</p>
                    <p className={`font-mono font-semibold ${ac.gapDays > 120 ? 'text-red-300' : 'text-emerald-300'}`}>
                      {ac.meetingsThisYear} mtgs · {ac.gapDays}d gap
                    </p>
                  </div>
                  <div className="rounded border border-[#193A4A] bg-[#071218] p-2.5">
                    <p className="text-[10px] text-slate-400">AC Members / Interested</p>
                    <p className="font-mono font-semibold text-cyan-200">
                      {ac.totalMembers} members · {ac.interestedMembers} interested
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-200">
                    {ac.promptLabel}
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="number"
                      value={acNumericInput}
                      onChange={(e) => setAcNumericInput(e.target.value)}
                      placeholder={`e.g. ${ac.expectedNumericAnswer}`}
                      className="w-36 rounded-lg border border-cyan-500/40 bg-[#071218] px-3 py-2 font-mono text-sm text-white focus:border-cyan-400 focus:outline-none"
                    />
                    {numEntered && (
                      <span className={`font-mono text-xs font-semibold ${numCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                        {numCorrect
                          ? `Verified: ${ac.expectedNumericAnswer}`
                          : 'Re-check Rule 6 / gap / disinterested quorum'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
                  {actions.map((act) => {
                    const selected = acDecision === act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setAcDecision(act.id)}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                          selected
                            ? act.id === ac.expectedAction
                              ? 'border-emerald-400 bg-emerald-500/20 text-white'
                              : 'border-red-400 bg-red-500/20 text-white'
                            : 'border-[#193A4A] bg-[#071218] text-slate-200 hover:border-cyan-400/50'
                        }`}
                      >
                        <p className="font-semibold">{act.label}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{act.sub}</p>
                      </button>
                    );
                  })}
                </div>

                {acDecision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct AC Ruling:' : 'Review AC Ruling:'}</strong>{' '}
                    {ac.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 178 NRC / SRC Threshold Desk (M5.23) */}
          {activeScenario.nrcSrcAudit && (() => {
            const ns = activeScenario.nrcSrcAudit;
            const ledgerMemberCount = ledger.registers.members.length;
            const entered = Number(nrcSrcNumericInput.trim());
            const numEntered = nrcSrcNumericInput.trim() !== '' && Number.isFinite(entered);
            const numCorrect = numEntered && entered === ns.expectedNumericAnswer;
            const actions: {
              id: 'refuse_nrc_exempt' | 'constitute_src_required' | 'refuse_src_below_1000';
              label: string;
              sub: string;
            }[] = [
              {
                id: 'refuse_nrc_exempt',
                label: 'Refuse NRC (Pvt. Co. Exempt)',
                sub: 'Rule 6: same thresholds as AC (₹10/₹100/₹50 Cr, public Co. only).',
              },
              {
                id: 'constitute_src_required',
                label: 'Constitute SRC (> 1,000 Holders)',
                sub: 'Sec. 178(5): combined shareholders + debenture + deposit holders > 1,000.',
              },
              {
                id: 'refuse_src_below_1000',
                label: 'No SRC Needed (≤ 1,000 Holders)',
                sub: 'Comparator company with 800 combined holders is exempt.',
              },
            ];
            const isCorrect = nrcSrcDecision === ns.expectedAction;
            return (
              <div className="rounded-xl border border-violet-500/40 bg-[#151026] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                      Sec. 178 {ns.committee} Threshold Desk · Live Ledger Check
                    </p>
                    <p className="text-xs text-slate-300">
                      Aarav Ledger Register of Members: <strong className="text-white">{ledgerMemberCount} entries</strong> (vs Sec. 178(5) threshold &gt; 1,000).
                    </p>
                  </div>
                  <span className="rounded border border-violet-500/40 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-200">
                    type: &apos;{ns.committee}&apos; · thresholdMet: {String(ns.expectedThresholdMet)}
                  </span>
                </div>

                <div className="grid gap-2 sm:grid-cols-2 text-xs">
                  <div className="rounded border border-[#2C204C] bg-[#0D091A] p-2.5">
                    <p className="text-[10px] text-slate-400">Subject Company Combined Holders</p>
                    <p className="font-mono font-semibold text-white">
                      {ns.securityHoldersCount.toLocaleString()} holders ({ns.entityType === 'Pvt' ? 'Private Co.' : 'Public Co.'})
                    </p>
                  </div>
                  <div className="rounded border border-[#2C204C] bg-[#0D091A] p-2.5">
                    <p className="text-[10px] text-slate-400">
                      {ns.comparisonHoldersCount !== undefined ? 'Comparator Company Holders' : 'Rule 6 Thresholds'}
                    </p>
                    <p className="font-mono font-semibold text-violet-200">
                      {ns.comparisonHoldersCount !== undefined
                        ? `${ns.comparisonHoldersCount.toLocaleString()} holders (exempt ≤ 1,000)`
                        : '₹10 Cr PUC / ₹100 Cr TO / ₹50 Cr Debt'}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-200">
                    {ns.promptLabel}
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="number"
                      value={nrcSrcNumericInput}
                      onChange={(e) => setNrcSrcNumericInput(e.target.value)}
                      placeholder={`e.g. ${ns.expectedNumericAnswer}`}
                      className="w-36 rounded-lg border border-violet-500/40 bg-[#0D091A] px-3 py-2 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                    />
                    {numEntered && (
                      <span className={`font-mono text-xs font-semibold ${numCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                        {numCorrect
                          ? `Verified: ${ns.expectedNumericAnswer}`
                          : 'Check Rule 6 / Sec. 178(5) threshold'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid gap-2 md:grid-cols-3">
                  {actions.map((act) => {
                    const selected = nrcSrcDecision === act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setNrcSrcDecision(act.id)}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                          selected
                            ? act.id === ns.expectedAction
                              ? 'border-emerald-400 bg-emerald-500/20 text-white'
                              : 'border-red-400 bg-red-500/20 text-white'
                            : 'border-[#2C204C] bg-[#0D091A] text-slate-200 hover:border-violet-400/50'
                        }`}
                      >
                        <p className="font-semibold">{act.label}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{act.sub}</p>
                      </button>
                    );
                  })}
                </div>

                {nrcSrcDecision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct Ruling:' : 'Review Ruling:'}</strong>{' '}
                    {ns.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 135 CSR Committee Desk (M5.24) */}
          {activeScenario.csrAudit && (() => {
            const csr = activeScenario.csrAudit;
            const entered = Number(csrObligationInput.trim());
            const numEntered = csrObligationInput.trim() !== '' && Number.isFinite(entered);
            const numCorrect = numEntered && Math.abs(entered - csr.expectedNumericAnswer) <= 0.5;
            const isCorrect = csrDecision === csr.expectedAction;
            return (
              <div className="rounded-xl border border-emerald-500/40 bg-[#0A1F18] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                      Sec. 135 CSR Committee Desk · 2% Spend &amp; Sec. 135(9) Check
                    </p>
                    <p className="text-xs text-slate-300">
                      Shadow CFO queries whether a separate CSR Committee (3+ directors, ≥1 ID) must be constituted.
                    </p>
                  </div>
                  <span className="rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200">
                    obligationAmount: ₹{csr.obligationAmountLakhs} lakh
                  </span>
                </div>

                <div className="grid gap-2 sm:grid-cols-3 text-xs">
                  <div className="rounded border border-[#194535] bg-[#061510] p-2.5">
                    <p className="text-[10px] text-slate-400">Net Worth / Turnover / Net Profit</p>
                    <p className="font-mono font-semibold text-white">
                      ₹{csr.netWorthCr} / ₹{csr.turnoverCr} / ₹{csr.netProfitCr} Cr
                    </p>
                  </div>
                  <div className="rounded border border-[#194535] bg-[#061510] p-2.5">
                    <p className="text-[10px] text-slate-400">3-Yr Avg Net Profit</p>
                    <p className="font-mono font-semibold text-emerald-200">
                      ₹{csr.avg3YrProfitCr} Cr (× 2% u/s 135(5))
                    </p>
                  </div>
                  <div className="rounded border border-[#194535] bg-[#061510] p-2.5">
                    <p className="text-[10px] text-slate-400">Sec. 135(9) Cap</p>
                    <p className="font-mono font-semibold text-amber-300">
                      ≤ ₹50 lakh → Board discharges
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-200">
                    {csr.promptLabel}
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="number"
                      value={csrObligationInput}
                      onChange={(e) => setCsrObligationInput(e.target.value)}
                      placeholder={`e.g. ${csr.expectedNumericAnswer}`}
                      className="w-36 rounded-lg border border-emerald-500/40 bg-[#061510] px-3 py-2 font-mono text-sm text-white focus:border-emerald-400 focus:outline-none"
                    />
                    {numEntered && (
                      <span className={`font-mono text-xs font-semibold ${numCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                        {numCorrect
                          ? `Verified: ₹${csr.expectedNumericAnswer} lakh`
                          : 'Formula: avg 3-yr profit (₹ Cr) × 2% × 100 = ₹ lakh'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setCsrDecision('committee_required')}
                    className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                      csrDecision === 'committee_required'
                        ? csr.expectedAction === 'committee_required'
                          ? 'border-emerald-400 bg-emerald-500/20 text-white'
                          : 'border-red-400 bg-red-500/20 text-white'
                        : 'border-[#194535] bg-[#061510] text-slate-200 hover:border-emerald-400/50'
                    }`}
                  >
                    <p className="font-semibold">Committee Required (3+ Directors, ≥1 ID)</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Thresholds crossed &amp; obligation &gt; ₹50 lakh (Sec. 135(1)).
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCsrDecision('board_may_discharge')}
                    className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                      csrDecision === 'board_may_discharge'
                        ? csr.expectedAction === 'board_may_discharge'
                          ? 'border-emerald-400 bg-emerald-500/20 text-white'
                          : 'border-red-400 bg-red-500/20 text-white'
                        : 'border-[#194535] bg-[#061510] text-slate-200 hover:border-emerald-400/50'
                    }`}
                  >
                    <p className="font-semibold">Board May Discharge (Refuse Committee)</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Sec. 135(9): obligation ≤ ₹50 lakh → no separate CSR Committee.
                    </p>
                  </button>
                </div>

                {csrDecision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct CSR Ruling:' : 'Review CSR Ruling:'}</strong>{' '}
                    {csr.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Rule 3 VC Roll Call, Recording & Register Panel (M5.25) */}
          {activeScenario.vcAudit && (() => {
            const vc = activeScenario.vcAudit;
            const actions: {
              id: 'confirm_vc_quorum' | 'confirm_rule4_omitted' | 'flag_missing_register';
              label: string;
              sub: string;
            }[] = [
              {
                id: 'confirm_vc_quorum',
                label: 'Confirm VC Quorum (Sec. 174(2))',
                sub: 'VC directors count toward quorum after Rule 3 roll call.',
              },
              {
                id: 'confirm_rule4_omitted',
                label: 'Rule 4 Omitted (15 June 2021)',
                sub: 'Any agenda (incl. FS) may be transacted via VC subject to SS-1.',
              },
              {
                id: 'flag_missing_register',
                label: 'Flag Missing Register / Recording',
                sub: 'Triggers vc_recording_missing until remediated (Rule 3).',
              },
            ];
            const isCorrect = vcDecision === vc.expectedAction;
            return (
              <div className="rounded-xl border border-sky-500/40 bg-[#0A1624] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                      Rule 3 VC Roll Call &amp; Safeguards Desk · mode: &apos;VC&apos;
                    </p>
                    <p className="text-xs text-slate-300">
                      Blue-ringed shadows joined via Video Conference — verify roll call, recording, and participation register.
                    </p>
                  </div>
                  <span className="rounded border border-sky-500/40 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-200">
                    {vc.vcCount} VC · {vc.inPersonCount} In-Person
                  </span>
                </div>

                {/* Roll Call Table */}
                <div className="overflow-x-auto rounded border border-[#1E3B59] bg-[#07111C]">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#1E3B59] text-[10px] uppercase tracking-wider text-slate-400">
                        <th className="px-3 py-2">Director</th>
                        <th className="px-3 py-2">Location</th>
                        <th className="px-3 py-2">Mode</th>
                        <th className="px-3 py-2">Agenda</th>
                        <th className="px-3 py-2">Private Room</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#152B42]">
                      {vc.rollCall.map((rc) => (
                        <tr key={rc.directorName}>
                          <td className="px-3 py-2 font-medium text-white">{rc.directorName}</td>
                          <td className="px-3 py-2 text-slate-300">{rc.location}</td>
                          <td className="px-3 py-2 font-mono text-[10px]">
                            <span
                              className={`rounded px-1.5 py-0.5 font-semibold ${
                                rc.mode === 'VC'
                                  ? 'bg-sky-500/20 text-sky-300'
                                  : 'bg-slate-700/60 text-slate-200'
                              }`}
                            >
                              {rc.mode}
                            </span>
                          </td>
                          <td className="px-3 py-2 font-mono text-[10px] text-emerald-300">
                            {rc.agendaReceived ? 'Confirmed' : 'No'}
                          </td>
                          <td className="px-3 py-2 font-mono text-[10px] text-emerald-300">
                            {rc.noUnauthorizedPerson ? 'Clear' : 'Breach'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Recording & Register checkboxes */}
                <div className="flex flex-wrap gap-4 rounded border border-[#1E3B59] bg-[#07111C] p-3 text-xs">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-slate-200">
                    <input
                      type="checkbox"
                      checked={vcRecordingDone}
                      onChange={(e) => setVcRecordingDone(e.target.checked)}
                      className="h-4 w-4 accent-sky-400"
                    />
                    <span>Audio-video recording stored with date &amp; time (Rule 3)</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-slate-200">
                    <input
                      type="checkbox"
                      checked={vcRegisterMaintained}
                      onChange={(e) => setVcRegisterMaintained(e.target.checked)}
                      className="h-4 w-4 accent-sky-400"
                    />
                    <span>Participation / attendance register maintained (Rule 3(6) VERIFY)</span>
                  </label>
                </div>

                {(!vcRecordingDone || !vcRegisterMaintained) && (
                  <p className="rounded border border-red-500/40 bg-red-950/30 px-2.5 py-1.5 font-mono text-[11px] text-red-200">
                    Compliance flag active: <strong>vc_recording_missing</strong> (recordingDone: {String(vcRecordingDone)}, registerMaintained: {String(vcRegisterMaintained)})
                  </p>
                )}

                <div className="grid gap-2 md:grid-cols-3">
                  {actions.map((act) => {
                    const selected = vcDecision === act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setVcDecision(act.id)}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                          selected
                            ? act.id === vc.expectedAction
                              ? 'border-emerald-400 bg-emerald-500/20 text-white'
                              : 'border-red-400 bg-red-500/20 text-white'
                            : 'border-[#1E3B59] bg-[#07111C] text-slate-200 hover:border-sky-400/50'
                        }`}
                      >
                        <p className="font-semibold">{act.label}</p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{act.sub}</p>
                      </button>
                    );
                  })}
                </div>

                {vcDecision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct VC Ruling:' : 'Review VC Ruling:'}</strong>{' '}
                    {vc.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Interactive Sec. 118 + SS-1 Board Minutes Timing & Integrity Desk (M5.26) */}
          {activeScenario.ss1MinutesAudit && (() => {
            const sm = activeScenario.ss1MinutesAudit;
            const circDays = dayDiffBetween(sm.meetingDate, ss1CirculatedDate || sm.defaultCirculatedDate);
            const signDays = dayDiffBetween(sm.meetingDate, ss1SignedDate || sm.defaultSignedDate);
            const isDelayed = circDays > sm.maxCirculationDays || signDays > sm.maxSigningDays;
            const isCorrect = ss1Decision === sm.expectedAction;
            return (
              <div className="rounded-xl border border-amber-500/40 bg-[#1B150A] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                      Sec. 118 + SS-1 Board Minutes Desk · Revised SS-1 (01-04-2024)
                    </p>
                    <p className="text-xs text-slate-300">
                      Verify 15-day draft circulation / 30-day signing dates (VERIFY exact SS-1 paras) and reject post-signing tampering.
                    </p>
                  </div>
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isDelayed
                        ? 'border-red-500/50 bg-red-950/40 text-red-200'
                        : 'border-emerald-500/50 bg-emerald-950/40 text-emerald-200'
                    }`}
                  >
                    Circ: Day {circDays} · Sign: Day {signDays}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 text-xs">
                  <label className="space-y-1">
                    <span className="text-[10px] text-slate-400">Draft Circulated Date (≤ 15d)</span>
                    <input
                      type="date"
                      value={ss1CirculatedDate}
                      onChange={(e) => setSs1CirculatedDate(e.target.value)}
                      className="w-full rounded border border-amber-500/40 bg-[#120E06] px-2.5 py-1.5 font-mono text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-[10px] text-slate-400">Minutes Signed Date (≤ 30d)</span>
                    <input
                      type="date"
                      value={ss1SignedDate}
                      onChange={(e) => setSs1SignedDate(e.target.value)}
                      className="w-full rounded border border-amber-500/40 bg-[#120E06] px-2.5 py-1.5 font-mono text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded border border-[#3E3015] bg-[#120E06] px-3 py-2 text-slate-200 self-end">
                    <input
                      type="checkbox"
                      checked={ss1SignedByChair}
                      onChange={(e) => setSs1SignedByChair(e.target.checked)}
                      className="h-4 w-4 accent-amber-400"
                    />
                    <span>Signed by Chairperson</span>
                  </label>
                </div>

                {isDelayed && (
                  <p className="rounded border border-red-500/40 bg-red-950/30 px-2.5 py-1.5 font-mono text-[11px] text-red-200">
                    Compliance flag active: <strong>minutes_delayed</strong> (Draft circulated Day {circDays} vs {sm.maxCirculationDays}d SS-1 limit; Signing Day {signDays} vs {sm.maxSigningDays}d).
                  </p>
                )}

                <div className="grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setSs1Decision('flag_delayed_circulation')}
                    className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                      ss1Decision === 'flag_delayed_circulation'
                        ? sm.expectedAction === 'flag_delayed_circulation'
                          ? 'border-emerald-400 bg-emerald-500/20 text-white'
                          : 'border-red-400 bg-red-500/20 text-white'
                        : 'border-[#3E3015] bg-[#120E06] text-slate-200 hover:border-amber-400/50'
                    }`}
                  >
                    <p className="font-semibold">Flag 25-Day Circulation Delay</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Exceeds SS-1 15-day draft circulation window → log minutes_delayed.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSs1Decision('reject_post_signing_insertion')}
                    className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${
                      ss1Decision === 'reject_post_signing_insertion'
                        ? sm.expectedAction === 'reject_post_signing_insertion'
                          ? 'border-emerald-400 bg-emerald-500/20 text-white'
                          : 'border-red-400 bg-red-500/20 text-white'
                        : 'border-[#3E3015] bg-[#120E06] text-slate-200 hover:border-amber-400/50'
                    }`}
                  >
                    <p className="font-semibold">Reject Post-Signing Extra Page</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Signed minutes cannot be altered; inserted page is invalid (Sec. 118).
                    </p>
                  </button>
                </div>

                {ss1Decision && (
                  <p
                    className={`rounded border p-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-red-500/40 bg-red-950/30 text-red-200'
                    }`}
                  >
                    <strong>{isCorrect ? 'Correct SS-1 Ruling:' : 'Review SS-1 Ruling:'}</strong>{' '}
                    {sm.explanation}
                  </p>
                )}
              </div>
            );
          })()}

          {/* Always-visible selector strip to cycle cleanly across multiple objecting shadows */}
          {objectingAttendees.length > 0 && (
            <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-300">
                Points of Order Raised ({resolvedObjectionIds.size}/{objectingAttendees.length} ruled):
              </p>
              <div className="flex flex-wrap gap-2">
                {objectingAttendees.map((att) => {
                  const isActiveObj = selectedAttendee?.id === att.id;
                  const isRuled = resolvedObjectionIds.has(att.id);
                  return (
                    <button
                      key={att.id}
                      type="button"
                      onClick={() => setSelectedAttendee(att)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isActiveObj
                          ? 'border-[#D4A448] bg-[#D4A448]/20 text-white'
                          : isRuled
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                            : 'border-red-500/50 bg-red-500/10 text-red-200 hover:bg-red-500/20'
                      }`}
                    >
                      {att.name} {isRuled ? '(Ruled)' : '(Pending)'}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!allObjectionsRuled}
              onClick={() => setStage('voting')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 py-2 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Proceed to Voting</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 5 — VOTING */}
      {stage === 'voting' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Scale className="h-5 w-5 text-[#D4A448]" />
              1. Select Voting Mode
            </h3>
            <p className="text-xs text-slate-400">
              Choose the legally required mode based on poll demands (Sec. 109), debenture value weighting, or default voting rules.
            </p>
            <div className="space-y-2.5">
              {activeScenario.voting.allowedModes.map((mode) => {
                const info = VOTING_MODE_LABELS[mode];
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setVotingMode(mode)}
                    className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                      votingMode === mode
                        ? 'border-[#D4A448] bg-[#D4A448]/15 text-white'
                        : 'border-[#22314B] bg-[#0B1322] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <p className="text-sm font-semibold">{info.label}</p>
                    <p className="text-[11px] text-slate-400">{info.cite}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">2. Tally &amp; Declare Result</h3>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-3">
                <p className="text-[10px] uppercase tracking-wider text-emerald-300">For</p>
                <p className="mt-1 font-mono text-xl font-semibold text-white">
                  {voteTally.votesFor}
                </p>
              </div>
              <div className="rounded-lg border border-red-500/30 bg-red-950/30 p-3">
                <p className="text-[10px] uppercase tracking-wider text-red-300">Against</p>
                <p className="mt-1 font-mono text-xl font-semibold text-white">
                  {voteTally.votesAgainst}
                </p>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-3">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Abstain</p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-200">
                  {voteTally.abstentions}
                </p>
              </div>
            </div>
            <p className="text-[11px] font-mono text-slate-400">
              Unit: {voteTally.unitLabel} · Recused / non-voting excluded: {voteTally.recusedOrExcluded} · Threshold:{' '}
              {activeScenario.voting.thresholdType === 'special'
                ? 'Special (≥ 3:1 / 75%)'
                : activeScenario.voting.thresholdType === 'ordinary'
                  ? 'Ordinary (Simple Majority)'
                  : activeScenario.voting.thresholdType === 'board'
                    ? 'Board Majority'
                    : 'Not Applicable'}
            </p>

            {activeScenario.pollDemandAudit && (
              <div className="rounded-lg border border-cyan-400/50 bg-cyan-950/35 p-4 space-y-3 text-xs">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    Sec. 109 Poll Demand · {activeScenario.pollDemandAudit.timingLabel}
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    {activeScenario.pollDemandAudit.demandedBy}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-cyan-100/90">
                    Voting Power: {activeScenario.pollDemandAudit.votingPowerPct}% (min 10%) · Paid-up Value: ₹{activeScenario.pollDemandAudit.paidUpValueInr.toLocaleString()} (min ₹5,00,000)
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPollDemandChoice('honour');
                      setVotingMode('poll');
                    }}
                    className={`min-h-[38px] rounded-md border px-3 py-1.5 text-left font-semibold transition-colors ${
                      pollDemandChoice === 'honour'
                        ? 'border-emerald-400 bg-emerald-500/25 text-white'
                        : 'border-cyan-500/35 bg-[#0B1322] text-slate-200 hover:border-cyan-300'
                    }`}
                  >
                    Honour Poll Demand → Switch to POLL (MGT-13)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPollDemandChoice('dismiss');
                      setVotingMode('show_of_hands');
                    }}
                    className={`min-h-[38px] rounded-md border px-3 py-1.5 text-left font-semibold transition-colors ${
                      pollDemandChoice === 'dismiss'
                        ? 'border-red-400 bg-red-500/25 text-white'
                        : 'border-cyan-500/35 bg-[#0B1322] text-slate-200 hover:border-red-400/70'
                    }`}
                  >
                    Dismiss Poll Demand (Stay on Show of Hands)
                  </button>
                </div>

                {pollDemandChoice && (
                  <p
                    className={`font-mono text-[11px] ${
                      pollDemandChoice === 'honour' ? 'text-emerald-300' : 'text-red-300'
                    }`}
                  >
                    {pollDemandChoice === 'honour'
                      ? 'Valid poll demand honoured — voting switched to POLL (Form MGT-13 Scrutinizer Report within 48h u/s 109(4)).'
                      : 'Warning: dismissing a valid Sec. 109 poll demand logs `poll_demand_not_honoured` on the Company Ledger!'}
                  </p>
                )}
              </div>
            )}

            {activeScenario.castingVote && voteTally.votesFor === voteTally.votesAgainst && (
              <div className="rounded-lg border border-indigo-400/50 bg-indigo-950/35 p-4 space-y-3 text-xs">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                    Equality of Votes ({voteTally.votesFor}:{voteTally.votesAgainst}) · Sec. 104(2) &amp; {activeScenario.castingVote.articlesClauseRef}
                  </p>
                  <p className="mt-1 italic text-slate-200">
                    {activeScenario.castingVote.articlesExtract}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'cast_for', label: 'Exercise Casting Vote — FOR' },
                      { id: 'cast_against', label: 'Exercise Casting Vote — AGAINST' },
                      { id: 'abstain', label: 'Decline Casting Vote (Remains Tied)' },
                      { id: 'barred_by_articles', label: 'Barred by Articles of Association' },
                    ] as const
                  ).map((cv) => (
                    <button
                      key={cv.id}
                      type="button"
                      onClick={() => setCastingVoteChoice(cv.id)}
                      className={`min-h-[38px] rounded-md border px-3 py-1.5 text-left font-semibold transition-colors ${
                        castingVoteChoice === cv.id
                          ? 'border-indigo-300 bg-indigo-500/30 text-white'
                          : 'border-indigo-500/30 bg-[#0B1322] text-slate-200 hover:border-indigo-400/70'
                      }`}
                    >
                      {cv.label}
                    </button>
                  ))}
                </div>

                {castingVoteChoice && (
                  <p
                    className={`font-mono text-[11px] ${
                      castingVoteChoice === activeScenario.castingVote.expectedChoice
                        ? 'text-emerald-300'
                        : 'text-amber-300'
                    }`}
                  >
                    {castingVoteChoice === 'cast_for'
                      ? `Effective Tally: ${voteTally.votesFor + 1} For : ${voteTally.votesAgainst} Against (Casting Vote FOR).`
                      : castingVoteChoice === 'cast_against'
                        ? `Effective Tally: ${voteTally.votesFor} For : ${voteTally.votesAgainst + 1} Against (Casting Vote AGAINST).`
                        : activeScenario.castingVote.note}
                  </p>
                )}
              </div>
            )}

            {activeScenario.votingRightsAudit && (() => {
              const va = activeScenario.votingRightsAudit;
              const entered = adjustedVotesInput.trim() === '' ? null : Number(adjustedVotesInput);
              const isMatch = entered !== null && entered === va.expectedAdjustedVotes;
              const unadjTotal = va.otherVotesFor + va.otherVotesAgainst + va.claimedVotes;
              const unadjPct = unadjTotal > 0 ? Math.round((va.otherVotesFor / unadjTotal) * 1000) / 10 : 0;
              const effAgainst = entered !== null && !Number.isNaN(entered) ? va.otherVotesAgainst + entered : null;
              const effTotal = effAgainst !== null ? va.otherVotesFor + effAgainst : null;
              const effPct =
                effTotal !== null && effTotal > 0
                  ? Math.round((va.otherVotesFor / effTotal) * 1000) / 10
                  : null;

              return (
                <div className="rounded-lg border border-teal-400/45 bg-teal-950/30 p-4 space-y-3 text-xs">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-300">
                      Sec. 106 Voting Rights Adjustment · {va.articlesClauseRef}
                    </p>
                    <p className="mt-1 font-semibold text-white">{va.memberName}</p>
                    <p className="text-[11px] font-mono text-teal-100/90 mt-0.5">
                      {va.sharesHeld.toLocaleString()} shares × ₹{va.faceValue} face value (₹{va.paidUpPerShare} paid up)
                      {va.callsInArrears ? ` · Calls in Arrears: ₹${va.callsInArrears.toLocaleString()}` : ''}
                      {va.lienActive ? ' · Company Lien ACTIVE' : ''}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-1">
                      Unadjusted Claim ({va.claimedVotes.toLocaleString()} Against): {va.otherVotesFor.toLocaleString()} / {unadjTotal.toLocaleString()} = <strong>{unadjPct}%</strong> (threshold {va.resolutionThresholdPct}%)
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="font-semibold text-slate-100 whitespace-nowrap">
                      Compute Eligible Votes:
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={va.sharesHeld}
                      value={adjustedVotesInput}
                      onChange={(e) => setAdjustedVotesInput(e.target.value)}
                      placeholder="Enter adjusted votes"
                      className="w-40 rounded-lg border border-teal-500/50 bg-[#090F1D] px-3 py-1.5 font-mono text-xs text-white placeholder:text-slate-500 focus:border-teal-300 focus:outline-none"
                    />
                    {effPct !== null && (
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          isMatch ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        Adjusted Poll: {va.otherVotesFor.toLocaleString()} / {effTotal!.toLocaleString()} = {effPct}%{' '}
                        {isMatch ? '(Verified)' : '(Recheck Sec. 106 formula)'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}

            {activeScenario.resolutionAudit && (() => {
              const ra = activeScenario.resolutionAudit;
              const fVal = recomputedForInput.trim() === '' ? null : Number(recomputedForInput);
              const aVal = recomputedAgainstInput.trim() === '' ? null : Number(recomputedAgainstInput);
              const totalCast = fVal !== null && aVal !== null && !Number.isNaN(fVal) && !Number.isNaN(aVal) ? fVal + aVal : null;
              const pct = totalCast !== null && totalCast > 0 ? Math.round((fVal! / totalCast) * 1000) / 10 : null;
              const passes3x = fVal !== null && aVal !== null && !Number.isNaN(fVal) && !Number.isNaN(aVal) ? fVal >= aVal * 3 : null;
              const passesSimple = fVal !== null && aVal !== null && !Number.isNaN(fVal) && !Number.isNaN(aVal) ? fVal > aVal : null;

              return (
                <div className="rounded-lg border border-fuchsia-400/50 bg-[#1B0E24] p-4 space-y-3 text-xs">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-fuchsia-300">
                      Sec. 114 &amp; 115 Challenge · Chairman Declares → Objector Challenges → Recompute
                    </p>
                    <p className="mt-1.5 text-amber-200">
                      <strong>Chairman:</strong> {ra.chairmanDeclaration}
                    </p>
                    <p className="mt-1 text-rose-200">
                      <strong>{ra.objectorName}:</strong> {ra.objectorChallenge}
                    </p>
                    {ra.specialNoticeRequired && (
                      <p className="mt-1 font-mono text-[11px] text-amber-300">
                        Special Notice (Sec. 115): {ra.specialNoticeGivenDays ?? 0} days given (minimum 14 days required)
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <label className="space-y-1">
                      <span className="block font-mono text-[10px] text-slate-300">Votes For</span>
                      <input
                        type="number"
                        min={0}
                        value={recomputedForInput}
                        onChange={(e) => setRecomputedForInput(e.target.value)}
                        placeholder={String(ra.votesFor)}
                        className="w-full rounded-lg border border-fuchsia-500/40 bg-[#090F1D] px-2.5 py-1.5 font-mono text-xs text-white placeholder:text-slate-500 focus:border-fuchsia-300 focus:outline-none"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="block font-mono text-[10px] text-slate-300">Votes Against</span>
                      <input
                        type="number"
                        min={0}
                        value={recomputedAgainstInput}
                        onChange={(e) => setRecomputedAgainstInput(e.target.value)}
                        placeholder={String(ra.votesAgainst)}
                        className="w-full rounded-lg border border-fuchsia-500/40 bg-[#090F1D] px-2.5 py-1.5 font-mono text-xs text-white placeholder:text-slate-500 focus:border-fuchsia-300 focus:outline-none"
                      />
                    </label>
                    <div className="space-y-1 col-span-2 sm:col-span-1">
                      <span className="block font-mono text-[10px] text-slate-300">Classify Resolution</span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setRecomputedType('ordinary')}
                          className={`flex-1 rounded-md border px-2 py-1.5 text-[11px] font-semibold ${
                            recomputedType === 'ordinary'
                              ? 'border-fuchsia-300 bg-fuchsia-500/30 text-white'
                              : 'border-fuchsia-500/30 bg-[#090F1D] text-slate-300'
                          }`}
                        >
                          Ordinary
                        </button>
                        <button
                          type="button"
                          onClick={() => setRecomputedType('special')}
                          className={`flex-1 rounded-md border px-2 py-1.5 text-[11px] font-semibold ${
                            recomputedType === 'special'
                              ? 'border-fuchsia-300 bg-fuchsia-500/30 text-white'
                              : 'border-fuchsia-500/30 bg-[#090F1D] text-slate-300'
                          }`}
                        >
                          Special
                        </button>
                      </div>
                    </div>
                  </div>

                  {pct !== null && (
                    <div className="rounded border border-fuchsia-500/30 bg-black/30 px-3 py-2 font-mono text-[11px] text-slate-200">
                      Recomputed: {fVal} For : {aVal} Against ({pct}%) · Simple Majority:{' '}
                      <span className={passesSimple ? 'text-emerald-300' : 'text-red-300'}>
                        {passesSimple ? 'YES' : 'NO'}
                      </span>{' '}
                      · Special 3× Test ({fVal} ≥ {aVal! * 3}):{' '}
                      <span className={passes3x ? 'text-emerald-300' : 'text-red-300'}>
                        {passes3x ? 'PASS' : `FAIL (short by ${Math.max(0, aVal! * 3 - fVal!)})`}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-200">Final Validity Ruling:</span>
                    <button
                      type="button"
                      onClick={() => setRecomputedValid(true)}
                      className={`rounded-md border px-3 py-1 text-[11px] font-semibold ${
                        recomputedValid === true
                          ? 'border-emerald-400 bg-emerald-500/25 text-white'
                          : 'border-slate-600 bg-[#090F1D] text-slate-300'
                      }`}
                    >
                      Valid / Passed
                    </button>
                    <button
                      type="button"
                      onClick={() => setRecomputedValid(false)}
                      className={`rounded-md border px-3 py-1 text-[11px] font-semibold ${
                        recomputedValid === false
                          ? 'border-red-400 bg-red-500/25 text-white'
                          : 'border-slate-600 bg-[#090F1D] text-slate-300'
                      }`}
                    >
                      Invalid / Failed
                    </button>
                  </div>
                </div>
              );
            })()}

            {activeScenario.mgt14Filing && (() => {
              const mf = activeScenario.mgt14Filing;
              const dateMatches = mgt14DueDateInput.trim() === mf.dueDate;
              return (
                <div className="rounded-lg border border-lime-400/45 bg-[#0F1B11] p-4 space-y-3 text-xs">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-lime-300">
                      Form MGT-14 Filing Simulator · Sec. 117 (30 Days from Passing)
                    </p>
                    <p className="mt-1 font-semibold text-white">{mf.resolutionSummary}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-lime-100/90">
                      Passed Date: {formatDisplayDate(mf.resolutionPassedDate)} ({mf.resolutionPassedDate}) ·
                      Statutory Window: 30 days
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setMgt14Action('file')}
                      className={`min-h-[38px] rounded-md border px-3 py-1.5 text-left font-semibold transition-colors ${
                        mgt14Action === 'file'
                          ? 'border-lime-300 bg-lime-500/25 text-white'
                          : 'border-lime-500/30 bg-[#090F1D] text-slate-200 hover:border-lime-400'
                      }`}
                    >
                      Attach &amp; File Form MGT-14 (Sec. 117)
                    </button>
                    <button
                      type="button"
                      onClick={() => setMgt14Action('exempt')}
                      className={`min-h-[38px] rounded-md border px-3 py-1.5 text-left font-semibold transition-colors ${
                        mgt14Action === 'exempt'
                          ? 'border-emerald-300 bg-emerald-500/25 text-white'
                          : 'border-lime-500/30 bg-[#090F1D] text-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      Exempt — No MGT-14 Required
                    </button>
                  </div>

                  {mgt14Action === 'file' && (
                    <div className="space-y-2.5 rounded-md border border-lime-500/25 bg-black/25 p-3">
                      <label className="flex items-start gap-2 cursor-pointer text-slate-200">
                        <input
                          type="checkbox"
                          checked={mgt14Attached}
                          onChange={(e) => setMgt14Attached(e.target.checked)}
                          className="mt-0.5 accent-lime-400"
                        />
                        <span>
                          Attach required documents:{' '}
                          {mf.attachmentsRequired.length > 0
                            ? mf.attachmentsRequired.join(' + ')
                            : 'CTC of Resolution & Explanatory Statement'}
                        </span>
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="font-semibold text-slate-200">
                          Confirm 30-Day Due Date (YYYY-MM-DD):
                        </label>
                        <input
                          type="text"
                          value={mgt14DueDateInput}
                          onChange={(e) => setMgt14DueDateInput(e.target.value)}
                          placeholder="YYYY-MM-DD"
                          className="w-40 rounded border border-lime-500/40 bg-[#090F1D] px-2.5 py-1 font-mono text-xs text-white placeholder:text-slate-500 focus:border-lime-300 focus:outline-none"
                        />
                        {mgt14DueDateInput.trim().length > 0 && (
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              dateMatches ? 'text-emerald-300' : 'text-amber-300'
                            }`}
                          >
                            {dateMatches ? '30-day due date verified' : `Check 30 days from ${mf.resolutionPassedDate}`}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {mgt14Action === 'exempt' && (
                    <p
                      className={`font-mono text-[11px] ${
                        mf.required ? 'text-red-300' : 'text-emerald-300'
                      }`}
                    >
                      {mf.required
                        ? 'Warning: Special Resolutions REQUIRE MGT-14 within 30 days! Choosing Exempt logs `mgt14_not_filed` on the ledger.'
                        : mf.exemptionReason ?? 'Correct — outside Sec. 117(3), so Form MGT-14 is not required (`not_applicable`).'}
                    </p>
                  )}
                </div>
              );
            })()}

            {activeScenario.classMeetingAudit && (() => {
              const ca = activeScenario.classMeetingAudit;
              const consentPct = ca.holders
                .filter((h) => h.consented)
                .reduce((acc, h) => acc + h.pct, 0);
              const meets75 = consentPct >= 75;
              return (
                <div className="rounded-lg border border-pink-400/45 bg-[#1B0E17] p-4 space-y-3 text-xs">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-pink-300">
                      Sec. 48 Class Rights Audit · {ca.classId} ({ca.route === 'written_consent' ? 'Written Consent Route' : 'Separate Class Meeting'})
                    </p>
                    <p className="mt-1 font-semibold text-white">{ca.className}</p>
                    <p className="text-[11px] text-slate-300">{ca.proposedVariation}</p>
                  </div>

                  <div className="space-y-1.5">
                    {ca.holders.map((h) => (
                      <div
                        key={h.name}
                        className="flex items-center justify-between rounded border border-pink-500/20 bg-black/25 px-3 py-1.5 font-mono text-[11px]"
                      >
                        <span className="text-slate-200">{h.name}</span>
                        <span className="flex items-center gap-3">
                          <span className="text-slate-400">
                            ₹{(h.valueInr / 100000).toFixed(0)}L ({h.pct}%)
                          </span>
                          <span className={h.consented ? 'text-emerald-300 font-semibold' : 'text-red-300 font-semibold'}>
                            {h.consented ? 'IN FAVOUR' : 'DISSENT / NO'}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className={`font-mono text-[11px] font-semibold ${meets75 ? 'text-emerald-300' : 'text-red-300'}`}>
                    Total Value in Favour: {consentPct}% vs 75% (3/4 required u/s 48(1)) — {meets75 ? 'THRESHOLD MET' : 'SHORTFALL'}
                  </p>
                  <p className="text-[11px] text-slate-300">{ca.dissentThresholdNote}</p>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-200">Variation Approved?</span>
                    <button
                      type="button"
                      onClick={() => setClassVariationDecision(true)}
                      className={`rounded-md border px-3 py-1 text-[11px] font-semibold ${
                        classVariationDecision === true
                          ? 'border-emerald-400 bg-emerald-500/25 text-white'
                          : 'border-slate-600 bg-[#090F1D] text-slate-300'
                      }`}
                    >
                      Yes — Approved
                    </button>
                    <button
                      type="button"
                      onClick={() => setClassVariationDecision(false)}
                      className={`rounded-md border px-3 py-1 text-[11px] font-semibold ${
                        classVariationDecision === false
                          ? 'border-red-400 bg-red-500/25 text-white'
                          : 'border-slate-600 bg-[#090F1D] text-slate-300'
                      }`}
                    >
                      No — Not Approved
                    </button>
                  </div>
                </div>
              );
            })()}

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              {(
                [
                  { id: 'passed', label: 'Declare PASSED' },
                  { id: 'failed', label: 'Declare FAILED' },
                  { id: 'adjourned', label: 'Declare ADJOURNED' },
                  { id: 'not_applicable', label: 'Refuse (NOT APPLICABLE)' },
                ] as { id: MeetingResolutionResult; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDeclaredResult(opt.id)}
                  className={`min-h-[44px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                    declaredResult === opt.id
                      ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-white'
                      : 'border-[#22314B] bg-[#0B1322] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="button"
                disabled={!declaredResult}
                onClick={() => setStage('minutes')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 py-2 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Draft Minutes</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 6 — MINUTES (BLIND DRAFTING) */}
      {stage === 'minutes' && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-6 space-y-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Record Official Meeting Minutes</h3>
            <p className="mt-1 text-xs text-slate-400">
              {activeScenario.minutesAudit
                ? 'Sec. 118 & ICSI SS-2 (Revised) live completeness audit active below. Record complete minutes, preparation days, and Chairman signature status.'
                : 'Minimum SS-1/SS-2 elements required: date, time, venue, attendance & quorum status, resolution text/subject, voting mode & result, and any dissent, recusal, or adjournment/refusal note. No live checklist hints are shown at 7/10 difficulty.'}
            </p>
          </div>

          {activeScenario.minutesAudit && (() => {
            const ma = activeScenario.minutesAudit;
            const lower = minutesText.toLowerCase();
            const isDelayed = minutesPreparedDays > ma.maxDaysAllowed;
            const checked = ma.ss2Checklist.map((item) => ({
              ...item,
              present: item.keywords.some((kw) => lower.includes(kw.toLowerCase())),
            }));
            const hitCount = checked.filter((c) => c.present).length;
            return (
              <div className="rounded-xl border border-orange-400/40 bg-[#1B120C] p-4 space-y-3 text-xs">
                {ma.incompleteDraft && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-orange-500/30 bg-black/30 p-3">
                    <div className="space-y-0.5 max-w-2xl">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-orange-300">
                        Incomplete Draft Found on File
                      </p>
                      <p className="italic text-slate-200">“{ma.incompleteDraft}”</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMinutesText(ma.incompleteDraft!)}
                      className="rounded-md border border-orange-400/50 bg-orange-500/15 px-3 py-1.5 font-mono text-[11px] font-semibold text-orange-200 hover:bg-orange-500/25"
                    >
                      Load Draft to Edit
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-orange-300 font-semibold">
                      ICSI SS-2 Completeness Check
                    </span>
                    <span className={hitCount === checked.length ? 'text-emerald-300' : 'text-amber-300'}>
                      {hitCount}/{checked.length} elements detected
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                    {checked.map((item) => (
                      <div
                        key={item.id}
                        className={`rounded border px-2.5 py-1.5 text-[11px] ${
                          item.present
                            ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                            : 'border-slate-700 bg-black/25 text-slate-400'
                        }`}
                      >
                        {item.present ? '✓ ' : '○ '}
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-orange-500/20">
                  <label className="flex items-center gap-2">
                    <span className="font-semibold text-slate-200">Days Prepared After Meeting:</span>
                    <input
                      type="number"
                      min={0}
                      max={365}
                      value={minutesPreparedDays}
                      onChange={(e) => setMinutesPreparedDays(Number(e.target.value) || 0)}
                      className="w-20 rounded border border-orange-500/40 bg-[#090F1D] px-2 py-1 font-mono text-xs text-white focus:border-orange-300 focus:outline-none"
                    />
                  </label>
                  <span className={`font-mono text-[11px] font-semibold ${isDelayed ? 'text-red-300' : 'text-emerald-300'}`}>
                    {isDelayed
                      ? `DELAYED (> ${ma.maxDaysAllowed}d) — logs \`minutes_delayed\``
                      : `Within Sec. 118(1) limit (≤ ${ma.maxDaysAllowed}d)`}
                  </span>
                  <label className="flex items-center gap-2 cursor-pointer text-slate-200">
                    <input
                      type="checkbox"
                      checked={signedByChairman}
                      onChange={(e) => setSignedByChairman(e.target.checked)}
                      className="accent-orange-400"
                    />
                    <span>Signed by Chairman (Rule 25)</span>
                  </label>
                </div>
              </div>
            );
          })()}

          <textarea
            value={minutesText}
            onChange={(e) => setMinutesText(e.target.value)}
            rows={10}
            placeholder="Draft the formal minutes of the meeting (or formal refusal note)..."
            className="w-full rounded-xl border border-[#22314B] bg-[#090F1D] p-4 font-mono text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-slate-400">
              Word count: {minutesText.trim().split(/\s+/).filter(Boolean).length}
            </span>
            <button
              type="button"
              data-guide-target="corp-submit-meeting"
              onClick={() => setStage('debrief')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D4A448] px-6 py-2 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864]"
            >
              <span>Submit &amp; Score Meeting</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* DEBRIEF & 5-RUBRIC SCORING */}
      {stage === 'debrief' && evaluation && (
        <div className="space-y-6">
          <div
            className={`rounded-2xl border p-6 ${
              evaluation.breakdown.passed
                ? 'border-emerald-500/50 bg-emerald-950/25'
                : 'border-red-500/50 bg-red-950/25'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                  Meeting Room Evaluation · 7/10 Standard
                </p>
                <h3 className="mt-1 text-2xl font-semibold text-white">
                  {evaluation.breakdown.total}/100 —{' '}
                  <span className={evaluation.breakdown.passed ? 'text-emerald-400' : 'text-red-400'}>
                    {evaluation.breakdown.passed ? 'PASSED' : 'NOT PASSED'}
                  </span>
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Requires total ≥ {PASS_TOTAL_THRESHOLD}/100 AND every rubric ≥ {PASS_RUBRIC_MIN}/20.
                </p>
              </div>

              {!savedToLedger ? (
                <button
                  type="button"
                  onClick={handleCommitToLedger}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 py-2 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Save MeetingRecord to Ledger</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Saved to ledger.meetings
                </span>
              )}
            </div>

            {activeScenario.trapExplanation && (
              <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-950/30 p-3.5 text-xs text-amber-100">
                <strong className="text-amber-300 inline-flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4" />
                  Exam Trap Explanation:
                </strong>{' '}
                {activeScenario.trapExplanation}
              </div>
            )}
          </div>

          {/* 5 Rubric Cards */}
          <div className="grid gap-3 md:grid-cols-5">
            {(
              [
                ['Notice & Procedure', evaluation.breakdown.noticeProcedure, evaluation.breakdown.notes.noticeProcedure],
                ['Quorum & Attendance', evaluation.breakdown.quorumAttendance, evaluation.breakdown.notes.quorumAttendance],
                ['Objection Handling', evaluation.breakdown.objectionHandling, evaluation.breakdown.notes.objectionHandling],
                ['Voting & Result', evaluation.breakdown.votingResult, evaluation.breakdown.notes.votingResult],
                ['Minutes Quality', evaluation.breakdown.minutesQuality, evaluation.breakdown.notes.minutesQuality],
              ] as const
            ).map(([label, score, note]) => (
              <div
                key={label}
                className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 space-y-1.5"
              >
                <p className="text-[11px] font-medium text-slate-400">{label}</p>
                <p
                  className={`font-mono text-2xl font-semibold tabular-nums ${
                    score >= PASS_RUBRIC_MIN ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {score}/20
                </p>
                <p className="text-[11px] leading-snug text-slate-300">{note}</p>
              </div>
            ))}
          </div>

          {/* Notice + Objection Review */}
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3 text-xs">
              <h4 className="text-sm font-semibold text-white">Notice Check Answer Key</h4>
              {activeScenario.notice.lines.map((line) => (
                <div
                  key={line.id}
                  className={`rounded-lg border p-3 ${
                    line.isDefective
                      ? 'border-red-500/40 bg-red-950/20'
                      : 'border-emerald-500/20 bg-emerald-950/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] mb-1">
                    <span className="text-slate-300">{line.label}</span>
                    <span className={line.isDefective ? 'text-red-400' : 'text-emerald-400'}>
                      {line.isDefective ? 'DEFECTIVE' : 'VALID'}
                    </span>
                  </div>
                  {line.defectExplanation && (
                    <p className="text-slate-200">{line.defectExplanation}</p>
                  )}
                  {line.citation && (
                    <p className="mt-1 font-mono text-[10px] text-[#7DD3FC]">{line.citation}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3 text-xs">
              <h4 className="text-sm font-semibold text-white">Objection Rulings Review</h4>
              {evaluation.objLogs.map((log) => (
                <div
                  key={log.attendeeId}
                  className={`rounded-lg border p-3 ${
                    log.correct
                      ? 'border-emerald-500/35 bg-emerald-950/15'
                      : 'border-red-500/40 bg-red-950/20'
                  }`}
                >
                  <p className="font-semibold text-white">
                    {log.attendeeName} —{' '}
                    <span className={log.correct ? 'text-emerald-400' : 'text-red-400'}>
                      {log.correct ? 'Correct' : 'Incorrect'}
                    </span>
                  </p>
                  <p className="text-slate-300">
                    Your ruling: <strong>{log.chosenResponse}</strong> · Expected:{' '}
                    <strong>{log.correctResponse}</strong>
                  </p>
                  <p className="font-mono text-[10px] text-[#7DD3FC]">{log.citation}</p>
                </div>
              ))}

              <div className="border-t border-[#22314B] pt-3">
                <p className="font-semibold text-white">Model Minutes Reference</p>
                <p className="mt-1 leading-relaxed text-slate-300">
                  {activeScenario.minutesExpectations.modelMinutes}
                </p>
              </div>
            </div>
          </div>

          {/* Minutes element checklist */}
          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5">
            <h4 className="text-sm font-semibold text-white mb-3">
              SS-1 / SS-2 Minutes Rubric Check
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5 text-xs">
              {evaluation.minRes.checks.map((chk) => (
                <div
                  key={chk.id}
                  className={`rounded-lg border p-3 ${
                    chk.matched
                      ? 'border-emerald-500/40 bg-emerald-950/15 text-emerald-100'
                      : 'border-amber-500/40 bg-amber-950/15 text-amber-100'
                  }`}
                >
                  <p className="font-semibold inline-flex items-center gap-1">
                    {chk.matched ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    )}
                    <span>{chk.label}</span>
                  </p>
                  <p className="mt-1 font-mono text-[10px]">
                    {chk.earned}/{chk.weight} pts
                  </p>
                  {!chk.matched && <p className="mt-1 text-[11px] text-amber-200/90">{chk.hint}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onClick={() => startScenario(activeScenario)}
              className="min-h-[42px] rounded-lg border border-[#22314B] px-5 text-xs font-medium text-slate-300 hover:text-white"
            >
              Retry Scenario
            </button>
            <button
              type="button"
              onClick={() => setActiveScenario(null)}
              className="min-h-[42px] rounded-lg bg-[#38BDF8] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#7DD3FC]"
            >
              Back to Scenario Hub
            </button>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};
