import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gavel,
  HelpCircle,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import type {
  CompanyLedger,
  ComplianceFlag,
  CorpRole,
  LedgerMutation,
  MeetingRecord,
  MeetingScenario,
  MeetingSilhouette,
  ShadowAttendee as ShadowAttendeeData,
} from '../../types/corp/companyLedger';
import {
  COMMITTEE_CATALOGUE_BY_ID,
} from '../../data/corp/committeeCatalogue';
import {
  committeeTypeIdToShortCode,
  resolveCommitteeApplicability,
} from '../../data/corp/committeeApplicabilityResolver';
import {
  COMMITTEE_SCENARIOS,
  type CommitteeScenario,
} from '../../data/corp/committeeScenarios';
import { MeetingRoomCanvas } from './MeetingRoomCanvas';
import { validateCommitteeComposition } from './CompositionValidator';
import { computeCommitteeQuorum } from './CommitteeQuorumEngine';
import { validateCommitteeFrequency } from './FrequencyValidator';
import { VOTING_MODE_LABELS, tallyVotes } from './VotingTabulator';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from './ScoringEngine';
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
  resolveDept5SpecByCommitteeType,
} from '../../data/corp/dualRole/dept5DualRole';
import { DualRoleLabBanner } from './dualRole/DualRoleLabBanner';
import { Dept5CounterpartPanel, Dept5HandoffStrip } from './dualRole/Dept5DualRoleControls';

export interface CommitteeMeetingWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

interface CommitteeRubricResult {
  applicabilityAccuracy: number;
  compositionAccuracy: number;
  quorumHandling: number;
  frequencyCheck: number;
  minutesAndLedger: number;
  total: number;
  passed: boolean;
  notes: {
    applicabilityAccuracy: string;
    compositionAccuracy: string;
    quorumHandling: string;
    frequencyCheck: string;
    minutesAndLedger: string;
  };
  minutesChecks: { id: string; label: string; matched: boolean; earned: number; weight: number; hint: string }[];
  isBareList: boolean;
}

function clamp20(n: number): number {
  return Math.max(0, Math.min(20, Math.round(n)));
}

/** Deterministic scramble per scenario id so correct option position never leaks answers. */
function scramble<T extends { id: string }>(items: T[], seed: string): T[] {
  const hash = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h * 31 + s.charCodeAt(i)) % 997;
    }
    return h;
  };
  return [...items].sort((a, b) => hash(seed + a.id) - hash(seed + b.id));
}

function silhouetteForMember(m: {
  isCommitteeChairperson?: boolean;
  isIndependent: boolean;
  isBoardMember: boolean;
  designation: string;
}): MeetingSilhouette {
  if (m.isCommitteeChairperson) return 'chairman';
  if (m.isIndependent) return 'independent_director';
  if (!m.isBoardMember) return 'cfo';
  if (m.designation.toLowerCase().includes('managing')) return 'md';
  return 'silent_observer';
}

function evaluateCommitteeMinutes(scenario: CommitteeScenario, text: string) {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      score: 0,
      isBareList: false,
      checks: scenario.minutesRequiredElements.map((el) => ({
        id: el.id,
        label: el.label,
        matched: false,
        earned: 0,
        weight: el.weight,
        hint: el.hint,
      })),
      note: 'No minutes drafted.',
    };
  }
  const lower = trimmed.toLowerCase();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const clauses = trimmed
    .split(/[.!?\n;]+/)
    .map((c) => c.trim())
    .filter(Boolean);
  const connSet = new Set([
    'the', 'of', 'and', 'to', 'in', 'for', 'that', 'is', 'be', 'by', 'with', 'as',
    'are', 'or', 'on', 'at', 'from', 'shall', 'must', 'may', 'not', 'within', 'under',
    'pursuant', 'resolved', 'meeting', 'board', 'committee', 'quorum', 'minutes',
  ]);
  const connRatio =
    words.length > 0
      ? words.filter((w) => connSet.has(w.toLowerCase().replace(/[^a-z]/g, ''))).length /
        words.length
      : 0;
  const isBareList =
    words.length < 18 || connRatio < 0.1 || (clauses.length < 2 && connRatio < 0.25);

  let earned = 0;
  const checks = scenario.minutesRequiredElements.map((el) => {
    const matched = el.keywords.some((kw) => lower.includes(kw.toLowerCase()));
    const pts = matched ? el.weight : 0;
    earned += pts;
    return { id: el.id, label: el.label, matched, earned: pts, weight: el.weight, hint: el.hint };
  });

  if (isBareList) {
    earned = Math.min(Math.round(earned * 0.5), 11);
  } else if (words.length < 25) {
    earned = Math.round(earned * 0.65);
  }

  const score = clamp20(earned);
  const missed = checks.filter((c) => !c.matched).map((c) => c.label);
  const note = isBareList
    ? `Draft resembles a bare keyword list (${words.length} words) — capped below pass minimum.`
    : missed.length === 0
      ? 'All required committee governance minutes elements recorded.'
      : `Missing required element(s): ${missed.join(', ')}.`;

  return { score, isBareList, checks, note };
}

function evaluateCommitteeSubmission(params: {
  scenario: CommitteeScenario;
  selectedApplicabilityId: string;
  flaggedCompositionIds: string[];
  selectedQuorumId: string;
  selectedFrequencyId: string;
  minutesText: string;
}): CommitteeRubricResult {
  const {
    scenario,
    selectedApplicabilityId,
    flaggedCompositionIds,
    selectedQuorumId,
    selectedFrequencyId,
    minutesText,
  } = params;

  // 1. Applicability Accuracy (20) — zero floor
  const appChoice = scenario.applicabilityOptions.find((o) => o.id === selectedApplicabilityId);
  const applicabilityAccuracy = appChoice?.isCorrect ? 20 : 0;
  const appNote = appChoice
    ? appChoice.rationale
    : 'No applicability determination selected.';

  // 2. Composition Accuracy (20) — zero floor
  const actualDefects = scenario.compositionFlagOptions.filter((o) => o.isActualDefect);
  const flaggedSet = new Set(flaggedCompositionIds);
  const hits = actualDefects.filter((d) => flaggedSet.has(d.id)).length;
  const falsePositives = scenario.compositionFlagOptions.filter(
    (o) => !o.isActualDefect && flaggedSet.has(o.id)
  ).length;
  const compRaw =
    actualDefects.length > 0
      ? (hits / actualDefects.length) * 20 - falsePositives * 7
      : falsePositives === 0
        ? 20
        : Math.max(0, 20 - falsePositives * 10);
  const compositionAccuracy = clamp20(compRaw);
  const compNote =
    hits === actualDefects.length && falsePositives === 0
      ? 'All statutory composition/conflict issues accurately flagged with zero false positives.'
      : `Flagged ${hits}/${actualDefects.length} actual issue(s)${falsePositives > 0 ? ` with ${falsePositives} incorrect flag(s)` : ''}.`;

  // 3. Quorum & Interested-Member Handling (20)
  const qChoice = scenario.quorumDecisionOptions.find((o) => o.id === selectedQuorumId);
  const quorumHandling = qChoice?.isCorrect ? 20 : 0;
  const qNote = qChoice ? qChoice.rationale : 'No quorum handling option selected.';

  // 4. Frequency Check (20)
  const fChoice = scenario.frequencyDecisionOptions.find((o) => o.id === selectedFrequencyId);
  const frequencyCheck = fChoice?.isCorrect ? 20 : 0;
  const fNote = fChoice ? fChoice.rationale : 'No frequency determination selected.';

  // 5. Minutes & Ledger Write (20) — blind drafting, bare-keyword cap
  const minEval = evaluateCommitteeMinutes(scenario, minutesText);
  const minutesAndLedger = minEval.score;

  const total =
    applicabilityAccuracy +
    compositionAccuracy +
    quorumHandling +
    frequencyCheck +
    minutesAndLedger;

  const passed =
    total >= PASS_TOTAL_THRESHOLD &&
    applicabilityAccuracy >= PASS_RUBRIC_MIN &&
    compositionAccuracy >= PASS_RUBRIC_MIN &&
    quorumHandling >= PASS_RUBRIC_MIN &&
    frequencyCheck >= PASS_RUBRIC_MIN &&
    minutesAndLedger >= PASS_RUBRIC_MIN;

  return {
    applicabilityAccuracy,
    compositionAccuracy,
    quorumHandling,
    frequencyCheck,
    minutesAndLedger,
    total,
    passed,
    notes: {
      applicabilityAccuracy: appNote,
      compositionAccuracy: compNote,
      quorumHandling: qNote,
      frequencyCheck: fNote,
      minutesAndLedger: minEval.note,
    },
    minutesChecks: minEval.checks,
    isBareList: minEval.isBareList,
  };
}

export const CommitteeMeetingWorkbench: React.FC<CommitteeMeetingWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const initialIndex = useMemo(() => {
    if (!initialScenarioId) return 0;
    const idx = COMMITTEE_SCENARIOS.findIndex((s) => s.id === initialScenarioId);
    return idx >= 0 ? idx : 0;
  }, [initialScenarioId]);

  const [activeScenarioId, setActiveScenarioId] = useState<string>(
    COMMITTEE_SCENARIOS[initialIndex]?.id ?? COMMITTEE_SCENARIOS[0].id
  );

  const scenario = useMemo(
    () =>
      COMMITTEE_SCENARIOS.find((s) => s.id === activeScenarioId) ??
      COMMITTEE_SCENARIOS[0],
    [activeScenarioId]
  );

  const catalogueEntry = COMMITTEE_CATALOGUE_BY_ID[scenario.committeeTypeId];
  const isListedScenario = scenario.entityType === 'listed';
  const activeDualSpec = resolveDept5SpecByCommitteeType(scenario.committeeTypeId);
  const [dualRoleState, setDualRoleState] = useState<LabDualRoleStorageState>(() =>
    loadLabDualRoleState(DEPT5_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeDualRole, setActiveDualRole] = useState<SecWiseRole>(() => {
    const stored = loadLabDualRoleState(DEPT5_DUAL_ROLE_STORAGE_KEY).currentRole;
    if (stored) return stored;
    return role === 'CM' ? 'CM' : 'BM';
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
    const attempt: SecWiseRoleAttempt = {
      score: 100,
      rubrics: [20, 20, 20, 20, 20],
      decisions: ['workbench-completed'],
      completedAt: new Date().toISOString(),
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

  const [lodrOverlayActive, setLodrOverlayActive] = useState<boolean>(isListedScenario);
  const [showWhyApplicable, setShowWhyApplicable] = useState<boolean>(false);
  const [selectedApplicabilityId, setSelectedApplicabilityId] = useState<string>('');
  const [flaggedCompositionIds, setFlaggedCompositionIds] = useState<string[]>([]);
  const [selectedQuorumId, setSelectedQuorumId] = useState<string>('');
  const [selectedFrequencyId, setSelectedFrequencyId] = useState<string>('');
  const [minutesText, setMinutesText] = useState<string>('');
  const [result, setResult] = useState<CommitteeRubricResult | null>(null);
  const [committed, setCommitted] = useState<boolean>(false);

  const switchScenario = (nextId: string) => {
    const next = COMMITTEE_SCENARIOS.find((s) => s.id === nextId);
    setActiveScenarioId(nextId);
    setLodrOverlayActive(next?.entityType === 'listed');
    setShowWhyApplicable(false);
    setSelectedApplicabilityId('');
    setFlaggedCompositionIds([]);
    setSelectedQuorumId('');
    setSelectedFrequencyId('');
    setMinutesText('');
    setResult(null);
    setCommitted(false);
  };

  // Live ledger applicability check (resolved dynamically from ledger state)
  const liveApplicability = useMemo(
    () =>
      resolveCommitteeApplicability(
        committeeTypeIdToShortCode(scenario.committeeTypeId),
        ledger
      ),
    [scenario.committeeTypeId, ledger]
  );

  // Validators — pure computation over the scenario roster & overlay
  const compositionCheck = useMemo(
    () =>
      validateCommitteeComposition({
        committeeTypeId: scenario.committeeTypeId,
        members: scenario.committeeRoster,
        entityType: scenario.entityType,
        lodrOverlayActive: isListedScenario && lodrOverlayActive,
        notRequiredToAppointId: scenario.notRequiredToAppointId,
        onlyTwoDirectorsInCompany: scenario.onlyTwoDirectorsInCompany,
      }),
    [scenario, isListedScenario, lodrOverlayActive]
  );

  const quorumCheck = useMemo(
    () =>
      computeCommitteeQuorum({
        committeeTypeId: scenario.committeeTypeId,
        members: scenario.committeeRoster,
        entityType: scenario.entityType,
        lodrOverlayActive: isListedScenario && lodrOverlayActive,
        quorumSpecifiedByBoard: scenario.quorumSpecified,
      }),
    [scenario, isListedScenario, lodrOverlayActive]
  );

  const frequencyCheck = useMemo(
    () =>
      validateCommitteeFrequency({
        committeeTypeId: scenario.committeeTypeId,
        entityType: scenario.entityType,
        lodrOverlayActive: isListedScenario && lodrOverlayActive,
        meetingsThisYear: scenario.meetingsThisYear,
        maxGapDaysObserved: scenario.maxGapDaysObserved,
      }),
    [scenario, isListedScenario, lodrOverlayActive]
  );

  // Adapt committee roster into ShadowAttendee[] for reused MeetingRoomCanvas + ShadowAttendee
  const shadowAttendees: ShadowAttendeeData[] = useMemo(
    () =>
      scenario.committeeRoster.map((m) => ({
        id: m.id,
        role: m.designation,
        name: m.name,
        silhouette: silhouetteForMember(m),
        stance: m.present ? m.stance ?? 'support' : 'absent',
        isInterested: Boolean(m.isInterested),
        countsForQuorum: m.present && !m.isInterested,
        canVote: m.present && !m.isInterested && m.isBoardMember,
        ledgerSource: m.isBoardMember ? 'director' : 'kmp',
        objection: m.isInterested
          ? {
              text: m.disclosureNote ?? 'Interested in agenda item — excluded from quorum & vote.',
              legalPoint: 'Sec. 184(2) / Rule 6A — interested member excluded from quorum and vote.',
              isSustained: true,
              correctResponseId: 'sustain',
              citation: 'Sec. 184(2) & Rule 6A',
              csAdvice: 'Interested member must disclose interest and remain excluded from quorum and voting.',
            }
          : undefined,
      })),
    [scenario.committeeRoster]
  );

  // Reuse VotingTabulator to display eligible vote preview
  const votePreview = useMemo(() => {
    const mode = scenario.resolutions[0]?.votingMode ?? 'show_of_hands';
    const stubScenario = {
      meetingTypeId: scenario.committeeTypeId,
      voting: {
        thresholdType: scenario.scenarioApplicable ? 'ordinary' : 'none',
        expectedResult: scenario.scenarioApplicable ? 'passed' : 'not_applicable',
      },
    } as unknown as MeetingScenario;
    return tallyVotes(stubScenario, shadowAttendees, mode);
  }, [scenario.committeeTypeId, scenario.resolutions, scenario.scenarioApplicable, shadowAttendees]);

  const scrambledAppOptions = useMemo(
    () => scramble(scenario.applicabilityOptions, `${scenario.id}-app`),
    [scenario]
  );
  const scrambledQuorumOptions = useMemo(
    () => scramble(scenario.quorumDecisionOptions, `${scenario.id}-q`),
    [scenario]
  );
  const scrambledFreqOptions = useMemo(
    () => scramble(scenario.frequencyDecisionOptions, `${scenario.id}-f`),
    [scenario]
  );
  const scrambledCompFlags = useMemo(
    () => scramble(scenario.compositionFlagOptions, `${scenario.id}-cf`),
    [scenario]
  );

  const toggleCompositionFlag = (id: string) => {
    if (result) return;
    setFlaggedCompositionIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    const evalResult = evaluateCommitteeSubmission({
      scenario,
      selectedApplicabilityId,
      flaggedCompositionIds,
      selectedQuorumId,
      selectedFrequencyId,
      minutesText,
    });
    setResult(evalResult);
  };

  const handleCommitToLedger = () => {
    if (!result || committed) return;
    const now = ledger.referenceDate;
    const mutations: LedgerMutation[] = [];

    mutations.push({
      actorRole: role,
      assignmentId: scenario.id,
      action: `Committee Governance: ${scenario.code} (${catalogueEntry.shortName})`,
      detail: `${scenario.consequences.ledgerSummary} Score: ${result.total}/100 (${result.passed ? 'PASSED' : 'REVIEW'}).`,
      patch: (current) => {
        const nextMeetings = [...current.meetings];
        const nextFlags = [...current.complianceFlags];
        const nextRpts = [...current.registers.rpts];

        if (scenario.consequences.writeMeetingRecord) {
          const meetingRec: MeetingRecord = {
            id: `mtg-${scenario.id}-${Date.now()}`,
            type: scenario.meetingRecordType,
            date: scenario.eventDate,
            agenda: scenario.agenda.map((a) => a.title),
            quorumMet: quorumCheck.isQuorumMet,
            quorumRequired: quorumCheck.requiredCount,
            quorumActual: quorumCheck.presentEligibleCount,
            resolutions: scenario.resolutions.map((r) => ({
              id: r.id,
              title: r.title,
              type: 'Board',
              text: r.text,
              status: r.proposedAction === 'approve' ? 'Approved' : r.proposedAction === 'refuse' ? 'Rejected' : 'Deferred',
              proposedByRole: role,
            })),
            minutes: minutesText.trim(),
            status: scenario.scenarioApplicable ? 'Concluded' : 'Refused',
            scenarioId: scenario.id,
            committeeTypeId: scenario.committeeTypeId,
            applicable: scenario.scenarioApplicable,
            compositionValid: compositionCheck.isValid,
            quorumSource: quorumCheck.sourceLabel,
            interestedMembers: quorumCheck.excludedInterestedNames,
            frequencyCheck: {
              meetingsThisYear: frequencyCheck.meetingsThisYear,
              requiredPerYear: frequencyCheck.requiredPerYear,
              gapDays: frequencyCheck.maxGapDaysObserved,
              maxGapDays: frequencyCheck.maxGapDaysAllowed,
              compliant: frequencyCheck.compliant,
              ruleSource: frequencyCheck.ruleSource,
            },
            ...(scenario.consequences.extraRecordPatch ?? {}),
          };
          nextMeetings.push(meetingRec);
        }

        if (scenario.consequences.flagType) {
          const flag: ComplianceFlag = {
            id: `flag-${scenario.id}-${Date.now()}`,
            type: scenario.consequences.flagType,
            severity: scenario.consequences.flagSeverity ?? 'medium',
            source: role,
            title: scenario.consequences.flagTitle ?? scenario.title,
            detail: scenario.consequences.flagDetail ?? scenario.consequences.ledgerSummary,
            overdueDays: 0,
            linkedAssignment: scenario.id,
            sourceAssignment: scenario.id,
            resolved: false,
            createdAt: now,
          };
          nextFlags.push(flag);
        }

        if (scenario.consequences.updateRptRegister) {
          nextRpts.push({
            id: `rpt-${scenario.id}-${Date.now()}`,
            label: scenario.consequences.updateRptRegister.label,
            date: scenario.eventDate,
            detail: scenario.consequences.updateRptRegister.detail,
            status: 'Current',
          });
        }

        return {
          meetings: nextMeetings,
          complianceFlags: nextFlags,
          registers: {
            ...current.registers,
            rpts: nextRpts,
          },
        };
      },
    });

    onCommitMutations(mutations);
    setCommitted(true);
  };

  const wordCount = minutesText.trim() ? minutesText.trim().split(/\s+/).filter(Boolean).length : 0;
  const canSubmit =
    Boolean(selectedApplicabilityId) &&
    Boolean(selectedQuorumId) &&
    Boolean(selectedFrequencyId) &&
    minutesText.trim().length > 0;

  return (
    <div className="space-y-5">
      <DualRoleLabBanner
        labTitle={`Dept 5 · ${activeDualSpec?.code ?? 'Committees'}`}
        activeRole={activeDualRole}
        cmDone={dualProgress.cmDone}
        bmDone={dualProgress.bmDone}
        totalScenarios={dualProgress.total}
        onChangeRole={handleChangeDualRole}
      />

      {activeDualSpec && activeDualRole === 'BM' && (
        <Dept5HandoffStrip
          spec={activeDualSpec}
          activeRole="BM"
          moduleState={dualRoleState.scenarios[activeDualSpec.scenarioId]}
          onSaveRole={handleSaveDualRoleNote}
          onSwitchRole={handleChangeDualRole}
        />
      )}

      {/* Header & Scenario Picker */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-300">
              Department 5 · Committee Governance Workbench
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-50">
              Statutory &amp; LODR Board Committees
            </h2>
            <p className="mt-1 max-w-3xl text-xs text-slate-300">
              7/10 difficulty standard · Pass requires total ≥ {PASS_TOTAL_THRESHOLD}/100 AND
              every rubric ≥ {PASS_RUBRIC_MIN}/20 · No score floor · Blind drafting · References
              modules M5.22 (Sec. 177), M5.23 (Sec. 178), and M5.24 (Sec. 135).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold ${
                catalogueEntry.status === 'VERIFIED'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                  : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
              }`}
            >
              {catalogueEntry.status}
            </span>
          </div>
        </div>

        {/* Scenario Pills (S1–S6) */}
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {COMMITTEE_SCENARIOS.map((s) => {
            const active = s.id === scenario.id;
            const cardApp = resolveCommitteeApplicability(
              committeeTypeIdToShortCode(s.committeeTypeId),
              ledger
            );
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => switchScenario(s.id)}
                className={`flex flex-col rounded-lg border p-3 text-left transition ${
                  active
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#38BDF8]">{s.code}</span>
                  <span
                    title={cardApp.reason}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      cardApp.applicable
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-slate-700/70 text-slate-300'
                    }`}
                  >
                    {cardApp.applicable ? 'Playable' : 'Not applicable'}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-snug">{s.title}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-400">{cardApp.reason}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Committee Banner */}
      <div
        className={`rounded-xl border p-4 sm:p-5 ${
          !scenario.scenarioApplicable
            ? 'border-amber-500/40 bg-amber-950/20'
            : 'border-[#22314B] bg-[#111C33]'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-amber-300">
                {scenario.code}
              </span>
              <span className="rounded border border-slate-600 bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-200">
                {scenario.entityType === 'listed'
                  ? 'Listed Public'
                  : scenario.entityType === 'unlisted-public'
                    ? 'Unlisted Public'
                    : 'Private Company'}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold ${
                  scenario.scenarioApplicable
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                }`}
              >
                {scenario.scenarioApplicable ? (
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {scenario.scenarioApplicable ? 'Committee Applicable' : 'Committee Not Applicable'}
              </span>
              {catalogueEntry.status === 'VERIFY' && (
                <span className="rounded border border-amber-400/50 bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-200">
                  VERIFY — check SS-1/Reg. 20 note
                </span>
              )}
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-50">{catalogueEntry.name}</h3>
            <p className="mt-0.5 text-xs text-slate-300">
              {scenario.entityDisplayName} · <strong className="text-slate-200">{catalogueEntry.governingSection}</strong> · Effective {catalogueEntry.effectiveFrom}
            </p>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Linked module: <span className="font-mono text-slate-200">{scenario.linkedModuleRefs.moduleCode}</span> ({scenario.linkedModuleRefs.scenarioIds.join(', ')})
            </p>
          </div>

          {/* LODR Overlay Toggle */}
          <div className="flex flex-col items-end gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-2 text-xs">
              <input
                type="checkbox"
                checked={isListedScenario && lodrOverlayActive}
                disabled={!isListedScenario}
                onChange={(e) => setLodrOverlayActive(e.target.checked)}
                className="h-4 w-4 accent-[#38BDF8]"
              />
              <span className={isListedScenario ? 'text-slate-100' : 'text-slate-500'}>
                SEBI (LODR) Overlay {isListedScenario ? '(Active)' : '(Listed only)'}
              </span>
            </label>
            {!liveApplicability.applicable && (
              <button
                type="button"
                onClick={() => setShowWhyApplicable((v) => !v)}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 hover:underline"
              >
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                What would unlock this?
              </button>
            )}
          </div>
        </div>

        {/* Explainer box when toggled OR when scenario is Not Applicable */}
        {(showWhyApplicable || !scenario.scenarioApplicable || !liveApplicability.applicable) && (
          <div className="mt-3 rounded-lg border border-amber-500/30 bg-[#0B1220]/80 p-3 text-xs text-amber-100">
            <p className="font-semibold text-amber-200">
              {!liveApplicability.applicable
                ? 'Not Applicable Mode — Live Ledger Below Threshold'
                : 'Aarav Live Ledger Cross-Check'}
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-amber-300">
              Live ledger ({ledger.identity.name}): {liveApplicability.reason}
            </p>
            {liveApplicability.thresholdGap && (
              <p className="mt-1 font-mono text-[11px] text-sky-300">
                Closest threshold gap — {liveApplicability.thresholdGap.metric}:{' '}
                {liveApplicability.thresholdGap.current} / {liveApplicability.thresholdGap.required}
              </p>
            )}
            <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-200">
              {scenario.aaravExplainer.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Shadow Boardroom Canvas (reused verbatim!) */}
      <MeetingRoomCanvas
        title={`${scenario.code} · ${catalogueEntry.shortName}`}
        subtitle={`${scenario.entityDisplayName} · ${scenario.eventDate} · ${scenario.venue}`}
        attendees={shadowAttendees}
        isTabled={false}
        resolvedObjectionIds={new Set()}
        fadeOutAttendees={!scenario.scenarioApplicable}
        bannerText={
          !scenario.scenarioApplicable
            ? 'NOT APPLICABLE — COMMITTEE NOT REQUIRED'
            : quorumCheck.excludedInterestedIds.length > 0
              ? `INTERESTED MEMBER EXCLUDED: ${quorumCheck.excludedInterestedNames.join(', ').toUpperCase()}`
              : !frequencyCheck.compliant
                ? `LODR FREQUENCY / GAP BREACH DETECTED`
                : !compositionCheck.isValid
                  ? `COMPOSITION DEFECT DETECTED`
                  : undefined
        }
      />

      {/* Live Status Strip: Quorum Badge + Frequency Counter + Voting Preview */}
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <Users className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              Quorum Engine
            </span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                quorumCheck.verificationBadge === 'VERIFIED'
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'bg-amber-500/15 text-amber-300'
              }`}
            >
              {quorumCheck.verificationBadge}
            </span>
          </div>
          <p className="mt-2 text-sm font-bold text-slate-50">
            {quorumCheck.presentEligibleCount} / {quorumCheck.requiredCount} eligible present
          </p>
          <p className="mt-1 text-[11px] text-[#7DD3FC]">{quorumCheck.sourceLabel}</p>
          {quorumCheck.excludedInterestedNames.length > 0 && (
            <p className="mt-1.5 rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[11px] text-rose-200">
              Excluded (interested): {quorumCheck.excludedInterestedNames.join(', ')}
            </p>
          )}
        </div>

        <div
          className={`rounded-xl border p-4 ${
            frequencyCheck.compliant
              ? 'border-[#22314B] bg-[#0F172A]'
              : 'border-rose-500/50 bg-rose-950/25'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <CalendarClock className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Frequency Check
            </span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                frequencyCheck.compliant
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'bg-rose-500/20 text-rose-200'
              }`}
            >
              {frequencyCheck.compliant ? 'OK' : 'BREACH'}
            </span>
          </div>
          <p className="mt-2 text-sm font-bold text-slate-50">{frequencyCheck.headline}</p>
          <p className="mt-1 text-[11px] text-slate-300">{frequencyCheck.detail}</p>
        </div>

        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <Gavel className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              Voting Tabulator
            </span>
            <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
              {VOTING_MODE_LABELS[scenario.resolutions[0]?.votingMode ?? 'show_of_hands'].label}
            </span>
          </div>
          <p className="mt-2 text-sm font-bold text-slate-50">
            For: {votePreview.votesFor} · Against: {votePreview.votesAgainst} · Abstain:{' '}
            {votePreview.abstentions}
          </p>
          <p className="mt-1 text-[11px] text-slate-300">
            Recused/Excluded: {votePreview.recusedOrExcluded} · Result:{' '}
            {votePreview.computedResult.replace('_', ' ').toUpperCase()}
          </p>
        </div>
      </div>

      {/* Briefing & Composition Check Panel */}
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 lg:col-span-2">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Briefing &amp; Key Facts
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-200">
            {scenario.briefing.context}
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-slate-300">
            {scenario.briefing.keyFacts.map((fact, idx) => (
              <li key={idx}>{fact}</li>
            ))}
          </ul>
          <div className="mt-3 rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/5 p-2.5 text-xs text-sky-100">
            <strong>Objective:</strong> {scenario.briefing.roleObjective}
          </div>
          {catalogueEntry.verificationNote && (
            <div className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/5 p-2.5 text-[11px] text-amber-200">
              <strong>VERIFY Note:</strong> {catalogueEntry.verificationNote}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              Composition &amp; Roster Check
            </p>
            <span
              className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                compositionCheck.isValid
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'bg-rose-500/20 text-rose-200'
              }`}
            >
              {compositionCheck.isValid ? 'Valid Composition' : `${compositionCheck.defects.length} Defect(s)`}
            </span>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#22314B] text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="py-2 pr-3">Member</th>
                  <th className="py-2 pr-3">Role</th>
                  <th className="py-2 pr-2 text-center">ID</th>
                  <th className="py-2 pr-2 text-center">Fin. Lit.</th>
                  <th className="py-2 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E293B]">
                {scenario.committeeRoster.map((m) => (
                  <tr key={m.id}>
                    <td className="py-2 pr-3 font-medium text-slate-100">
                      {m.name}
                      {m.isCommitteeChairperson && (
                        <span className="ml-1.5 rounded bg-amber-500/20 px-1 py-0.5 text-[9px] font-bold text-amber-200">
                          CHAIR
                        </span>
                      )}
                      {m.isCompanyChairperson && (
                        <span className="ml-1.5 rounded bg-rose-500/20 px-1 py-0.5 text-[9px] font-bold text-rose-200">
                          CO. CHAIR
                        </span>
                      )}
                    </td>
                    <td className="py-2 pr-3 text-slate-300">{m.designation}</td>
                    <td className="py-2 pr-2 text-center">
                      {m.isIndependent ? (
                        <CheckCircle2 className="mx-auto h-3.5 w-3.5 text-emerald-400" aria-label="Independent" />
                      ) : (
                        <XCircle className="mx-auto h-3.5 w-3.5 text-slate-600" aria-label="Non-ID" />
                      )}
                    </td>
                    <td className="py-2 pr-2 text-center">
                      {m.isFinancialLiterate ? (
                        <CheckCircle2 className="mx-auto h-3.5 w-3.5 text-emerald-400" aria-label="Financially literate" />
                      ) : (
                        <XCircle className="mx-auto h-3.5 w-3.5 text-rose-400" aria-label="Not literate" />
                      )}
                    </td>
                    <td className="py-2 text-center">
                      {m.isInterested ? (
                        <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-rose-200">
                          Interested
                        </span>
                      ) : m.present ? (
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                          Present
                        </span>
                      ) : (
                        <span className="rounded bg-slate-700 px-1.5 py-0.5 text-[10px] text-slate-300">
                          Absent
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Criterion-by-criterion checklist */}
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {compositionCheck.criteria.map((c) => (
              <div
                key={c.id}
                className={`rounded-lg border p-2.5 text-[11px] ${
                  c.passed
                    ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-100'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-semibold">
                  <span>{c.label}</span>
                  <span>{c.passed ? '✓' : '✗'}</span>
                </div>
                <p className="mt-0.5 text-slate-300">{c.actual}</p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">{c.citation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blind Interactive Assessment (4 Decisions + Blind Minutes Drafting) */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 sm:p-5 space-y-5">
        <div className="flex items-center gap-2 border-b border-[#22314B] pb-3">
          <ClipboardCheck className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-slate-50">
              Governance Determination &amp; Blind Minutes (100 Marks)
            </h3>
            <p className="text-[11px] text-slate-400">
              Five rubrics × 20 marks each. Grading keys remain blind until you submit.
            </p>
          </div>
        </div>

        {/* 1. Applicability */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            1. Statutory Applicability Determination (20 marks)
          </p>
          <div className="mt-2 space-y-2">
            {scrambledAppOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  selectedApplicabilityId === opt.id
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="radio"
                  name={`${scenario.id}-app`}
                  disabled={Boolean(result)}
                  checked={selectedApplicabilityId === opt.id}
                  onChange={() => setSelectedApplicabilityId(opt.id)}
                  className="mt-0.5 accent-[#38BDF8]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 2. Composition / Conflict Flags */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            2. Flag Composition / Governance Defect(s) (20 marks — select all that apply)
          </p>
          <div className="mt-2 space-y-2">
            {scrambledCompFlags.map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  flaggedCompositionIds.includes(item.id)
                    ? 'border-amber-400 bg-amber-500/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="checkbox"
                  disabled={Boolean(result)}
                  checked={flaggedCompositionIds.includes(item.id)}
                  onChange={() => toggleCompositionFlag(item.id)}
                  className="mt-0.5 accent-amber-400"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 3. Quorum & Interested Member Handling */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            3. Quorum &amp; Interested-Member Handling (20 marks)
          </p>
          <div className="mt-2 space-y-2">
            {scrambledQuorumOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  selectedQuorumId === opt.id
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="radio"
                  name={`${scenario.id}-q`}
                  disabled={Boolean(result)}
                  checked={selectedQuorumId === opt.id}
                  onChange={() => setSelectedQuorumId(opt.id)}
                  className="mt-0.5 accent-[#38BDF8]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 4. Frequency Check */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            4. Meeting Frequency &amp; Inter-Meeting Gap Check (20 marks)
          </p>
          <div className="mt-2 space-y-2">
            {scrambledFreqOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  selectedFrequencyId === opt.id
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="radio"
                  name={`${scenario.id}-f`}
                  disabled={Boolean(result)}
                  checked={selectedFrequencyId === opt.id}
                  onChange={() => setSelectedFrequencyId(opt.id)}
                  className="mt-0.5 accent-[#38BDF8]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 5. Blind Minutes Drafting */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="committee-minutes-draft"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-100"
            >
              <FileText className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              5. Committee Minutes &amp; Governance Record (20 marks — Blind Drafting)
            </label>
            <span className="font-mono text-[11px] text-slate-400">{wordCount} words</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">{scenario.minutesPrompt}</p>
          <textarea
            id="committee-minutes-draft"
            rows={5}
            disabled={Boolean(result)}
            value={minutesText}
            onChange={(e) => setMinutesText(e.target.value)}
            placeholder="Draft complete statutory minutes / Board governance note in full operative sentences..."
            className="mt-2 w-full rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none disabled:opacity-70"
          />
        </div>

        {!result ? (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-slate-400">
              Complete all 4 decisions and draft minutes to unlock grading.
            </span>
            <button
              type="button"
              disabled={!canSubmit}
              onClick={handleEvaluate}
              className="min-h-[40px] rounded-lg bg-[#38BDF8] px-5 text-xs font-bold text-[#082F49] transition hover:bg-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Evaluate Committee Record
            </button>
          </div>
        ) : (
          <div className="space-y-4 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Final Score (7/10 Standard)
                </p>
                <p className="mt-0.5 text-2xl font-bold text-slate-50">
                  {result.total} / 100
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold ${
                  result.passed
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
                }`}
              >
                {result.passed ? (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                )}
                {result.passed
                  ? 'PASSED (≥65 & all rubrics ≥11)'
                  : 'NOT PASSED (need ≥65 & every rubric ≥11)'}
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['Applicability', result.applicabilityAccuracy, result.notes.applicabilityAccuracy],
                ['Composition', result.compositionAccuracy, result.notes.compositionAccuracy],
                ['Quorum', result.quorumHandling, result.notes.quorumHandling],
                ['Frequency', result.frequencyCheck, result.notes.frequencyCheck],
                ['Minutes', result.minutesAndLedger, result.notes.minutesAndLedger],
              ].map(([label, score, note]) => {
                const n = Number(score);
                const rubricOk = n >= PASS_RUBRIC_MIN;
                return (
                  <div
                    key={String(label)}
                    className={`rounded-lg border p-2.5 text-xs ${
                      rubricOk
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-rose-500/40 bg-rose-500/10'
                    }`}
                  >
                    <p className="font-semibold text-slate-200">{label}</p>
                    <p className="mt-0.5 font-mono text-base font-bold text-slate-50">
                      {n}/20
                    </p>
                    <p className="mt-1 text-[11px] text-slate-300">{note}</p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg border border-[#22314B] bg-[#0F172A] p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Minutes Checklist (revealed post-submission)
              </p>
              <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                {result.minutesChecks.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-start gap-2 text-[11px] text-slate-200"
                  >
                    {c.matched ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                    )}
                    <span>
                      <strong>{c.label}</strong> ({c.earned}/{c.weight})
                      {!c.matched && <span className="text-slate-400"> — {c.hint}</span>}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#22314B] pt-3">
              <p className="text-[11px] text-slate-300">
                <strong>Ledger write:</strong> {scenario.consequences.ledgerSummary}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => switchScenario(scenario.id)}
                  className="min-h-[38px] rounded-lg border border-[#22314B] px-3 text-xs font-semibold text-slate-200 hover:border-slate-400"
                >
                  Retry Scenario
                </button>
                <button
                  type="button"
                  disabled={committed}
                  onClick={handleCommitToLedger}
                  className="min-h-[38px] rounded-lg bg-emerald-500 px-4 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {committed ? 'Committed to Ledger ✓' : 'Commit Outcome to Ledger'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {activeDualSpec && activeDualRole === 'CM' && (
        <Dept5CounterpartPanel
          key={`CM-${activeDualSpec.scenarioId}`}
          spec={activeDualSpec}
          activeRole="CM"
          moduleState={dualRoleState.scenarios[activeDualSpec.scenarioId]}
          onSaveAttempt={handleSaveDualRoleAttempt}
          onSwitchToOtherRole={() => handleChangeDualRole('BM')}
        />
      )}
    </div>
  );
};
