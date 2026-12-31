import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gavel,
  Info,
  Scale,
  XCircle,
} from 'lucide-react';
import type {
  CompanyLedger,
  ComplianceFlag,
  CorpRole,
  LedgerMutation,
  MeetingRecord,
} from '../../types/corp/companyLedger';
import {
  CR3_IBC_CONTEXT_NOTE,
  CR3_SEC354_META,
  CR3_SEC354_SCENARIOS,
  CR3_SEC354_VERIFICATION,
  type Cr3Option,
} from '../../data/corp/modules/cr3Sec354WindingUp';
import { MeetingRoomCanvas } from './MeetingRoomCanvas';
import { evaluateNoticeCheck } from './NoticeValidator';
import { VOTING_MODE_LABELS, tallyVotes } from './VotingTabulator';
import { evaluateMinutes } from './MinutesRecorder';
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
  resolveDept5SpecByCode,
} from '../../data/corp/dualRole/dept5DualRole';
import { DualRoleLabBanner } from './dualRole/DualRoleLabBanner';
import { Dept5CounterpartPanel, Dept5HandoffStrip } from './dualRole/Dept5DualRoleControls';

export interface Sec354WindingUpWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

interface Cr3ScoreResult {
  noticeScore: number;
  coreScore: number;
  secondaryScore: number;
  votingScore: number;
  minutesScore: number;
  total: number;
  passed: boolean;
  noticeNote: string;
  coreNote: string;
  secondaryNote: string;
  votingNote: string;
  minutesNote: string;
  minutesChecks: { id: string; label: string; matched: boolean; earned: number; weight: number; hint: string }[];
}

function clamp20(n: number): number {
  return Math.max(0, Math.min(20, Math.round(n)));
}

function scramble<T extends { id: string }>(items: T[], seed: string): T[] {
  const hash = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i += 1) {
      h = (h * 31 + s.charCodeAt(i)) % 997;
    }
    return h;
  };
  return [...items].sort((a, b) => hash(seed + a.id) - hash(seed + b.id));
}

export const Sec354WindingUpWorkbench: React.FC<Sec354WindingUpWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [activeId, setActiveId] = useState<string>(() => {
    if (initialScenarioId && CR3_SEC354_META[initialScenarioId]) {
      return initialScenarioId;
    }
    return CR3_SEC354_SCENARIOS[0].id;
  });

  const scenario = useMemo(
    () => CR3_SEC354_SCENARIOS.find((s) => s.id === activeId) ?? CR3_SEC354_SCENARIOS[0],
    [activeId]
  );
  const meta = CR3_SEC354_META[scenario.id];

  const [flaggedNoticeIds, setFlaggedNoticeIds] = useState<string[]>([]);
  const [selectedCoreId, setSelectedCoreId] = useState<string>('');
  const [selectedSecondaryId, setSelectedSecondaryId] = useState<string>('');
  const [selectedVotingMode, setSelectedVotingMode] = useState<string>('poll');
  const [minutesText, setMinutesText] = useState<string>('');
  const [result, setResult] = useState<Cr3ScoreResult | null>(null);
  const [committed, setCommitted] = useState<boolean>(false);
  const activeDualSpec = resolveDept5SpecByCode('CR3');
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

  const switchScenario = (nextId: string) => {
    setActiveId(nextId);
    setFlaggedNoticeIds([]);
    setSelectedCoreId('');
    setSelectedSecondaryId('');
    setSelectedVotingMode('poll');
    setMinutesText('');
    setResult(null);
    setCommitted(false);
  };

  const scrambledCoreOptions = useMemo(
    () => scramble(meta.coreOptions, `${scenario.id}-core`),
    [meta.coreOptions, scenario.id]
  );
  const scrambledSecondaryOptions = useMemo(
    () => scramble(meta.secondaryOptions, `${scenario.id}-sec`),
    [meta.secondaryOptions, scenario.id]
  );

  const votePreview = useMemo(
    () => tallyVotes(scenario, scenario.attendees, 'poll'),
    [scenario]
  );

  const toggleNoticeFlag = (lineId: string) => {
    if (result) return;
    setFlaggedNoticeIds((prev) =>
      prev.includes(lineId) ? prev.filter((id) => id !== lineId) : [...prev, lineId]
    );
  };

  const handleEvaluate = () => {
    const noticeRes = evaluateNoticeCheck(scenario, flaggedNoticeIds);
    const noticeScore = clamp20(noticeRes.score);

    const coreChoice: Cr3Option | undefined = meta.coreOptions.find((o) => o.id === selectedCoreId);
    const coreScore = coreChoice?.isCorrect ? 20 : 0;

    const secChoice: Cr3Option | undefined = meta.secondaryOptions.find(
      (o) => o.id === selectedSecondaryId
    );
    const secondaryScore = secChoice?.isCorrect ? 20 : 0;

    const votingScore = selectedVotingMode === 'poll' ? 20 : 0;
    const votingNote =
      selectedVotingMode === 'poll'
        ? 'Correct — value-weighted Poll respects Sec. 354(2) debt-value weighting.'
        : 'Select Poll (value-weighted) — Sec. 354(2) requires regard to debt value, not headcount.';

    const minRes = evaluateMinutes(scenario, minutesText);
    const minutesScore = clamp20(minRes.score);

    const total = noticeScore + coreScore + secondaryScore + votingScore + minutesScore;
    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      noticeScore >= PASS_RUBRIC_MIN &&
      coreScore >= PASS_RUBRIC_MIN &&
      secondaryScore >= PASS_RUBRIC_MIN &&
      votingScore >= PASS_RUBRIC_MIN &&
      minutesScore >= PASS_RUBRIC_MIN;

    setResult({
      noticeScore,
      coreScore,
      secondaryScore,
      votingScore,
      minutesScore,
      total,
      passed,
      noticeNote: noticeRes.note,
      coreNote: coreChoice?.rationale ?? 'No determination selected.',
      secondaryNote: secChoice?.rationale ?? 'No secondary check selected.',
      votingNote,
      minutesNote: minRes.note,
      minutesChecks: minRes.checks,
    });
  };

  const handleCommitToLedger = () => {
    if (!result || committed) return;
    const now = ledger.referenceDate;

    const mutation: LedgerMutation = {
      actorRole: role,
      assignmentId: scenario.id,
      action: `Sec. 354 Winding Up Meeting: ${scenario.code}`,
      detail: `${meta.ledgerSummary} Score: ${result.total}/100 (${result.passed ? 'PASSED' : 'REVIEW'}).`,
      patch: (current) => {
        const meetingRecord: MeetingRecord = {
          id: `mtg-${scenario.id}-${Date.now()}`,
          type: meta.meetingType,
          date: scenario.eventDate,
          noticeDate: scenario.notice.noticeDate,
          noticeDays: meta.noticeDays,
          agenda: [scenario.resolution.title],
          tribunalOrderRef: meta.tribunalOrderRef,
          quorumRequired: meta.quorumRequired,
          quorumActual: meta.presentEntitledCount,
          quorumMet: meta.quorumMet,
          valueWeighted: meta.valueWeighted,
          chairmanAppointedByTribunal: meta.chairmanAppointedByTribunal,
          resolutions: [
            {
              id: `res-${scenario.id}`,
              title: scenario.resolution.title,
              type: 'Ordinary',
              text: scenario.resolution.text,
              status: meta.quorumMet ? 'Approved' : 'Deferred',
              proposedByRole: role,
            },
          ],
          minutes: minutesText.trim(),
          status: meta.quorumMet ? 'Concluded' : 'Adjourned',
          scenarioId: scenario.id,
          meetingTypeId: scenario.meetingTypeId,
          rubricScore: {
            noticeProcedure: result.noticeScore,
            quorumAttendance: result.secondaryScore,
            objectionHandling: result.coreScore,
            votingResult: result.votingScore,
            minutesQuality: result.minutesScore,
            total: result.total,
            passed: result.passed,
            notes: {
              noticeProcedure: result.noticeNote,
              quorumAttendance: result.secondaryNote,
              objectionHandling: result.coreNote,
              votingResult: result.votingNote,
              minutesQuality: result.minutesNote,
            },
          },
        };

        const nextFlags: ComplianceFlag[] = [...current.complianceFlags];
        if (meta.flagType) {
          nextFlags.push({
            id: `flag-${scenario.id}-${Date.now()}`,
            type: meta.flagType,
            severity: meta.flagSeverity ?? 'high',
            source: role,
            title: meta.flagTitle ?? scenario.title,
            detail: meta.flagDetail ?? meta.ledgerSummary,
            overdueDays: 0,
            linkedAssignment: scenario.id,
            sourceAssignment: scenario.id,
            resolved: false,
            createdAt: now,
          });
        }

        return {
          meetings: [...current.meetings, meetingRecord],
          complianceFlags: nextFlags,
        };
      },
    };

    onCommitMutations([mutation]);
    setCommitted(true);
  };

  const wordCount = minutesText.trim()
    ? minutesText.trim().split(/\s+/).filter(Boolean).length
    : 0;
  const canSubmit =
    Boolean(selectedCoreId) && Boolean(selectedSecondaryId) && minutesText.trim().length > 0;

  return (
    <div className="space-y-5">
      <DualRoleLabBanner
        labTitle="Dept 5 · CR3 Sec. 354"
        activeRole={activeDualRole}
        cmDone={dualProgress.cmDone}
        bmDone={dualProgress.bmDone}
        totalScenarios={dualProgress.total}
        onChangeRole={handleChangeDualRole}
      />

      {activeDualSpec && activeDualRole === 'CM' && (
        <Dept5HandoffStrip
          spec={activeDualSpec}
          activeRole="CM"
          moduleState={dualRoleState.scenarios[activeDualSpec.scenarioId]}
          onSaveRole={handleSaveDualRoleNote}
          onSwitchRole={handleChangeDualRole}
        />
      )}

      {activeDualSpec && activeDualRole === 'BM' ? (
        <Dept5CounterpartPanel
          key={`BM-${activeDualSpec.scenarioId}`}
          spec={activeDualSpec}
          activeRole="BM"
          moduleState={dualRoleState.scenarios[activeDualSpec.scenarioId]}
          onSaveAttempt={handleSaveDualRoleAttempt}
          onSwitchToOtherRole={() => handleChangeDualRole('CM')}
        />
      ) : (
        <>
      {/* Header & Scenario Switcher */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-purple-300">
              Module CR3 · Sec. 354 Winding Up Meeting (Rules 44–47, 2020)
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-50">
              Creditors’ &amp; Contributories’ Wishes — Value of Debt &amp; Rule 45 Notice
            </h2>
            <p className="mt-1 max-w-3xl text-xs text-slate-300">
              Sec. 354 (w.e.f. 15-12-2016) · Companies (Winding Up) Rules, 2020 (notified 24-01-2020,
              w.e.f. 01-04-2020). Sec. 287(3) &amp; Sec. 292(3) cross-linked via Rule 44.
            </p>
          </div>
          <span className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-200">
            Rules 46/47 sub-rules: VERIFY
          </span>
        </div>

        {/* IBC Context Note */}
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-indigo-500/30 bg-indigo-950/30 p-3 text-xs text-indigo-100">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" aria-hidden="true" />
          <span>{CR3_IBC_CONTEXT_NOTE}</span>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {CR3_SEC354_SCENARIOS.map((s) => {
            const m = CR3_SEC354_META[s.id];
            const active = s.id === scenario.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => switchScenario(s.id)}
                className={`flex flex-col rounded-lg border p-3 text-left transition ${
                  active
                    ? 'border-purple-400 bg-purple-500/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-bold text-purple-300">{s.code}</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-200">
                    {m.noticeDays}d notice
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-snug">{s.title}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-400">{s.subtitle}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shadow Boardroom Canvas */}
      <MeetingRoomCanvas
        title={`${scenario.code} · ${scenario.title}`}
        subtitle={`${meta.tribunalOrderRef} · ${scenario.eventDate} · ${scenario.venue}`}
        attendees={scenario.attendees}
        isTabled={false}
        resolvedObjectionIds={new Set()}
        fadeOutAttendees={!meta.quorumMet}
        bannerText={
          !meta.quorumMet
            ? 'QUORUM FAILURE — ONLY 2 OF 3 REQUIRED PRESENT (ADJOURN)'
            : meta.noticeDays < 14
              ? 'SHORT NOTICE: 10 DAYS < 14 DAYS RULE 45 (INDIVIDUAL NOTICE)'
              : 'SEC. 354(2): DEBT VALUE GOVERNS (NOT HEADCOUNT)'
        }
      />

      {/* Debt-Value vs Headcount Interactive Comparison (CR3-C) */}
      {meta.debtVoteBreakdown && (
        <div className="rounded-xl border border-purple-500/40 bg-[#0F172A] p-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-purple-300">
            Sec. 354(2) Comparison: Headcount vs Value of Each Debt
          </p>
          <div className="mt-3 grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-rose-500/40 bg-rose-950/20 p-3">
              <p className="font-semibold text-rose-200">Headcount (REJECTED — "1 creditor = 1 vote")</p>
              <p className="mt-1 text-slate-200">FOR: <strong>1 creditor</strong> · AGAINST: <strong>2 creditors</strong> (33.3% FOR)</p>
            </div>
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/20 p-3">
              <p className="font-semibold text-emerald-200">Debt Value (APPLIES u/s 354(2))</p>
              <p className="mt-1 text-slate-200">FOR: <strong>₹100L</strong> · AGAINST: <strong>₹9L</strong> (<strong>91.7% in value FOR</strong>)</p>
            </div>
          </div>
        </div>
      )}

      {/* Meta Strip */}
      <div className="grid gap-3 md:grid-cols-3 text-xs">
        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-purple-300">
            <Scale className="h-4 w-4" aria-hidden="true" />
            Tribunal Order &amp; Type
          </p>
          <p className="mt-1.5 font-semibold text-slate-100">{meta.tribunalOrderRef}</p>
          <p className="mt-0.5 text-slate-300">{meta.meetingType.replace(/_/g, ' ')}</p>
        </div>
        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
          <p className="font-mono text-[11px] font-semibold uppercase text-amber-300">
            Notice &amp; Quorum Rules
          </p>
          <p className="mt-1.5 font-semibold text-slate-100">
            Notice: {meta.noticeDays}d (min 14d Rule 45)
          </p>
          <p className="mt-0.5 text-slate-300">
            Quorum: {meta.presentEntitledCount}/{meta.quorumRequired} (total entitled: {meta.totalEntitledCount})
          </p>
        </div>
        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-emerald-300">
            <Gavel className="h-4 w-4" aria-hidden="true" />
            Value-Weighted Tally Preview
          </p>
          <p className="mt-1.5 font-semibold text-slate-100">
            For: {votePreview.votesFor} · Against: {votePreview.votesAgainst} ({votePreview.unitLabel})
          </p>
          <p className="mt-0.5 text-slate-300">Value ratio: {votePreview.majorityRatioPct}%</p>
        </div>
      </div>

      {/* Assessment Panel */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 sm:p-5 space-y-5">
        <div className="flex items-center gap-2 border-b border-[#22314B] pb-3">
          <ClipboardCheck className="h-5 w-5 text-purple-300" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-slate-50">
              Sec. 354 Winding Up Assessment (100 Marks · 7/10 Standard)
            </h3>
            <p className="text-[11px] text-slate-400">
              Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 AND every rubric ≥ {PASS_RUBRIC_MIN}/20.
            </p>
          </div>
        </div>

        {/* 1. Notice Check */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            1. Notice &amp; Rule Check (20 marks — flag defective line(s))
          </p>
          <div className="mt-2 space-y-2">
            {scenario.notice.lines.map((line) => (
              <label
                key={line.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  flaggedNoticeIds.includes(line.id)
                    ? 'border-rose-400 bg-rose-500/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="checkbox"
                  disabled={Boolean(result)}
                  checked={flaggedNoticeIds.includes(line.id)}
                  onChange={() => toggleNoticeFlag(line.id)}
                  className="mt-0.5 accent-rose-400"
                />
                <span>
                  <strong className="text-slate-200">{line.label}:</strong> {line.text}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* 2. Core Determination */}
        <div>
          <p className="text-xs font-semibold text-slate-100">2. Statutory Determination (20 marks)</p>
          <p className="mt-0.5 text-[11px] text-slate-400">{meta.corePrompt}</p>
          <div className="mt-2 space-y-2">
            {scrambledCoreOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  selectedCoreId === opt.id
                    ? 'border-purple-400 bg-purple-500/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="radio"
                  name={`${scenario.id}-core`}
                  disabled={Boolean(result)}
                  checked={selectedCoreId === opt.id}
                  onChange={() => setSelectedCoreId(opt.id)}
                  className="mt-0.5 accent-purple-400"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 3. Secondary Check */}
        <div>
          <p className="text-xs font-semibold text-slate-100">3. Procedure / Exception Check (20 marks)</p>
          <p className="mt-0.5 text-[11px] text-slate-400">{meta.secondaryPrompt}</p>
          <div className="mt-2 space-y-2">
            {scrambledSecondaryOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  selectedSecondaryId === opt.id
                    ? 'border-amber-400 bg-amber-500/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="radio"
                  name={`${scenario.id}-sec`}
                  disabled={Boolean(result)}
                  checked={selectedSecondaryId === opt.id}
                  onChange={() => setSelectedSecondaryId(opt.id)}
                  className="mt-0.5 accent-amber-400"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 4. Voting Mode */}
        <div>
          <p className="text-xs font-semibold text-slate-100">4. Voting Weight Mode (20 marks)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(['show_of_hands', 'poll', 'postal_ballot', 'e_voting'] as const).map((vm) => (
              <button
                key={vm}
                type="button"
                disabled={Boolean(result)}
                onClick={() => setSelectedVotingMode(vm)}
                className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold transition ${
                  selectedVotingMode === vm
                    ? 'border-purple-400 bg-purple-500/15 text-purple-200'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                {VOTING_MODE_LABELS[vm].label}
              </button>
            ))}
          </div>
        </div>

        {/* 5. Blind Minutes */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="cr3-minutes-draft"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-100"
            >
              <FileText className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
              5. Minutes / Chairperson Report (20 marks — Blind Drafting)
            </label>
            <span className="font-mono text-[11px] text-slate-400">{wordCount} words</span>
          </div>
          <textarea
            id="cr3-minutes-draft"
            rows={5}
            disabled={Boolean(result)}
            value={minutesText}
            onChange={(e) => setMinutesText(e.target.value)}
            placeholder="Draft complete Sec. 354 meeting minutes citing Rule 45 (14 days individual), quorum (3 / all if ≤3), Sec. 354(1)(c) report back, or Sec. 354(2) debt value..."
            className="mt-2 w-full rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-purple-400 focus:outline-none disabled:opacity-70"
          />
        </div>

        {!result ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400">
              Complete all determinations and draft minutes to evaluate.
            </span>
            <button
              type="button"
              disabled={!canSubmit}
              onClick={handleEvaluate}
              className="min-h-[40px] rounded-lg bg-purple-400 px-5 text-xs font-bold text-slate-950 transition hover:bg-purple-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Evaluate Sec. 354 Record
            </button>
          </div>
        ) : (
          <div className="space-y-4 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Final Score (CR3 · 7/10 Standard)
                </p>
                <p className="mt-0.5 text-2xl font-bold text-slate-50">{result.total} / 100</p>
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
                {result.passed ? 'PASSED' : 'NOT PASSED'}
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['Notice / R.45', result.noticeScore, result.noticeNote],
                ['Core Sec. 354', result.coreScore, result.coreNote],
                ['Rule / Exception', result.secondaryScore, result.secondaryNote],
                ['Value Voting', result.votingScore, result.votingNote],
                ['Minutes', result.minutesScore, result.minutesNote],
              ].map(([label, score, note]) => {
                const n = Number(score);
                return (
                  <div
                    key={String(label)}
                    className={`rounded-lg border p-2.5 text-xs ${
                      n >= PASS_RUBRIC_MIN
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-rose-500/40 bg-rose-500/10'
                    }`}
                  >
                    <p className="font-semibold text-slate-200">{label}</p>
                    <p className="mt-0.5 font-mono text-base font-bold text-slate-50">{n}/20</p>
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
                  <div key={c.id} className="flex items-start gap-2 text-[11px] text-slate-200">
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
                <strong>Ledger write:</strong> {meta.ledgerSummary}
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

      {/* Verification Reference Table */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-purple-300">
          Statutory Verification Flags (CR3 · Sec. 354 &amp; Winding Up Rules, 2020)
        </p>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          {CR3_SEC354_VERIFICATION.map((v) => (
            <div
              key={v.id}
              className="rounded-lg border border-[#22314B] bg-[#0B1220] p-2.5 text-[11px]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-100">{v.citation}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    v.status === 'VERIFIED'
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-amber-500/20 text-amber-200'
                  }`}
                >
                  {v.status} · {v.effectiveFrom}
                </span>
              </div>
              <p className="mt-1 text-slate-300">{v.note}</p>
            </div>
          ))}
        </div>
      </div>
        </>
      )}
    </div>
  );
};
