import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gavel,
  Scale,
  ShieldAlert,
  ShieldCheck,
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
  CR1_DEBENTURE_MEETING_SCENARIOS,
  CR1_DEBENTURE_META,
  CR1_DEBENTURE_VERIFICATION,
  type Cr1Option,
} from '../../data/corp/modules/cr1DebentureMeeting';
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

export interface DebentureMeetingWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

interface Cr1ScoreResult {
  noticeScore: number;
  triggerScore: number;
  quorumScore: number;
  votingScore: number;
  minutesScore: number;
  total: number;
  passed: boolean;
  noticeNote: string;
  triggerNote: string;
  quorumNote: string;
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

export const DebentureMeetingWorkbench: React.FC<DebentureMeetingWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [activeId, setActiveId] = useState<string>(() => {
    if (initialScenarioId && CR1_DEBENTURE_META[initialScenarioId]) {
      return initialScenarioId;
    }
    return CR1_DEBENTURE_MEETING_SCENARIOS[0].id;
  });

  const scenario = useMemo(
    () =>
      CR1_DEBENTURE_MEETING_SCENARIOS.find((s) => s.id === activeId) ??
      CR1_DEBENTURE_MEETING_SCENARIOS[0],
    [activeId]
  );
  const meta = CR1_DEBENTURE_META[scenario.id];

  const [flaggedNoticeIds, setFlaggedNoticeIds] = useState<string[]>([]);
  const [selectedTriggerId, setSelectedTriggerId] = useState<string>('');
  const [selectedQuorumId, setSelectedQuorumId] = useState<string>('');
  const [selectedVotingMode, setSelectedVotingMode] = useState<string>(scenario.voting.expectedMode);
  const [minutesText, setMinutesText] = useState<string>('');
  const [result, setResult] = useState<Cr1ScoreResult | null>(null);
  const [committed, setCommitted] = useState<boolean>(false);
  const activeDualSpec = resolveDept5SpecByCode('CR1');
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
    const next = CR1_DEBENTURE_MEETING_SCENARIOS.find((s) => s.id === nextId);
    setActiveId(nextId);
    setFlaggedNoticeIds([]);
    setSelectedTriggerId('');
    setSelectedQuorumId('');
    setSelectedVotingMode(next?.voting.expectedMode ?? 'poll');
    setMinutesText('');
    setResult(null);
    setCommitted(false);
  };

  // Read live ledger debenture & factory charge records (read-only — Dept 3 untouched)
  const liveDebentures = ledger.capital.debentures ?? [];
  const liveCharges = ledger.registers.chargeRecords ?? [];
  const ledgerTrustDeedClause = liveDebentures.find((d) => d.trustDeedQuorumClause)?.trustDeedQuorumClause;
  const activeClause = meta.trustDeedQuorumClause;
  const isSilentTrustDeed = activeClause === null;

  const scrambledTriggerOptions = useMemo(
    () => scramble(meta.triggerOptions, `${scenario.id}-trig`),
    [meta.triggerOptions, scenario.id]
  );
  const scrambledQuorumOptions = useMemo(
    () => scramble(meta.quorumTrapOptions, `${scenario.id}-qtrap`),
    [meta.quorumTrapOptions, scenario.id]
  );

  // Reuse VotingTabulator on the 6-silhouette roster
  const votePreview = useMemo(
    () => tallyVotes(scenario, scenario.attendees, scenario.voting.expectedMode),
    [scenario]
  );

  const toggleNoticeFlag = (lineId: string) => {
    if (result) return;
    setFlaggedNoticeIds((prev) =>
      prev.includes(lineId) ? prev.filter((id) => id !== lineId) : [...prev, lineId]
    );
  };

  const handleEvaluate = () => {
    // 1. Notice Check (reuses NoticeValidator.ts)
    const noticeRes = evaluateNoticeCheck(scenario, flaggedNoticeIds);
    const noticeScore = clamp20(noticeRes.score);

    // 2. Trigger / Requisition / Trustee Duty (Rule 18(4)(a)/(b) & 18(3)(l))
    const trigChoice: Cr1Option | undefined = meta.triggerOptions.find(
      (o) => o.id === selectedTriggerId
    );
    const triggerScore = trigChoice?.isCorrect ? 20 : 0;

    // 3. Quorum Trap (Trust Deed governs; NEVER invent a statutory quorum!)
    const qChoice: Cr1Option | undefined = meta.quorumTrapOptions.find(
      (o) => o.id === selectedQuorumId
    );
    const quorumScore = qChoice?.isCorrect ? 20 : 0;

    // 4. Voting Mode (Debenture holders vote by value-weighted Poll; officers excluded)
    const votingScore =
      selectedVotingMode === 'poll' ? 20 : selectedVotingMode === 'show_of_hands' ? 6 : 0;
    const votingNote =
      selectedVotingMode === 'poll'
        ? 'Correct — Debenture holders vote on value-weighted Poll (CFO/CS/Auditor cannot vote).'
        : 'Debenture holders’ meetings require value-weighted Poll, not show of hands.';

    // 5. Blind Minutes Drafting (reuses MinutesRecorder.ts verbatim)
    const minRes = evaluateMinutes(scenario, minutesText);
    const minutesScore = clamp20(minRes.score);

    const total = noticeScore + triggerScore + quorumScore + votingScore + minutesScore;
    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      noticeScore >= PASS_RUBRIC_MIN &&
      triggerScore >= PASS_RUBRIC_MIN &&
      quorumScore >= PASS_RUBRIC_MIN &&
      votingScore >= PASS_RUBRIC_MIN &&
      minutesScore >= PASS_RUBRIC_MIN;

    setResult({
      noticeScore,
      triggerScore,
      quorumScore,
      votingScore,
      minutesScore,
      total,
      passed,
      noticeNote: noticeRes.note,
      triggerNote: trigChoice?.rationale ?? 'No trigger decision selected.',
      quorumNote: qChoice?.rationale ?? 'No quorum determination selected.',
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
      action: `Debenture Holders' Meeting: ${scenario.code} (${meta.trigger})`,
      detail: `${meta.ledgerSummary} Score: ${result.total}/100 (${result.passed ? 'PASSED' : 'REVIEW'}).`,
      patch: (current) => {
        const meetingRecord: MeetingRecord = {
          id: `mtg-${scenario.id}-${Date.now()}`,
          type: 'Debenture_Holders',
          date: scenario.eventDate,
          noticeDate: scenario.notice.noticeDate,
          agenda: [scenario.resolution.title],
          quorumMet: meta.expectedQuorumMet,
          trigger: meta.trigger,
          requisitionValuePct: meta.requisitionValuePct,
          trusteeConvened: meta.trusteeConvened,
          trustDeedQuorumClause: meta.trustDeedQuorumClause,
          resolutions: [
            {
              id: `res-${scenario.id}`,
              title: scenario.resolution.title,
              type: scenario.resolution.type === 'Ordinary' ? 'Ordinary' : 'Board',
              text: scenario.resolution.text,
              status: meta.trusteeConvened && !isSilentTrustDeed ? 'Approved' : 'Deferred',
              proposedByRole: role,
            },
          ],
          minutes: minutesText.trim(),
          status: !meta.trusteeConvened
            ? 'Refused'
            : isSilentTrustDeed
              ? 'Adjourned'
              : 'Concluded',
          scenarioId: scenario.id,
          meetingTypeId: scenario.meetingTypeId,
          rubricScore: {
            noticeProcedure: result.noticeScore,
            quorumAttendance: result.quorumScore,
            objectionHandling: result.triggerScore,
            votingResult: result.votingScore,
            minutesQuality: result.minutesScore,
            total: result.total,
            passed: result.passed,
            notes: {
              noticeProcedure: result.noticeNote,
              quorumAttendance: result.quorumNote,
              objectionHandling: result.triggerNote,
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
    Boolean(selectedTriggerId) && Boolean(selectedQuorumId) && minutesText.trim().length > 0;

  return (
    <div className="space-y-5">
      <DualRoleLabBanner
        labTitle="Dept 5 · CR1 Debenture"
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
      {/* Header & CR1 Scenario Switcher */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-300">
              Module CR1 · Debenture Holders’ Meeting (Sec. 71 &amp; Rule 18 SCD Rules, 2014)
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-50">
              ₹2 Cr Secured NCDs — Trustee, Requisition &amp; Trust Deed Quorum
            </h2>
            <p className="mt-1 max-w-3xl text-xs text-slate-300">
              Uses existing Shadow Boardroom, NoticeValidator, VotingTabulator, and MinutesRecorder.
              Negative verification: SCD Rules prescribe <strong>NO statutory quorum</strong> — the
              Debenture Trust Deed governs.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CR1_DEBENTURE_VERIFICATION.map((v) => (
              <span
                key={v.id}
                title={v.note}
                className="rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300"
              >
                {v.citation.split(' ')[0]} {v.citation.split(' ')[1]} · {v.status}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {CR1_DEBENTURE_MEETING_SCENARIOS.map((s) => {
            const m = CR1_DEBENTURE_META[s.id];
            const active = s.id === scenario.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => switchScenario(s.id)}
                className={`flex flex-col rounded-lg border p-3 text-left transition ${
                  active
                    ? 'border-amber-400 bg-amber-500/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-bold text-amber-300">{s.code}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      m.flagType === 'trustee_failed_to_convene'
                        ? 'bg-rose-500/20 text-rose-200'
                        : m.trustDeedQuorumClause === null
                          ? 'bg-amber-500/20 text-amber-200'
                          : 'bg-emerald-500/15 text-emerald-300'
                    }`}
                  >
                    {m.trigger.toUpperCase()}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-snug">{s.title}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-400">{s.subtitle}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shadow Boardroom Canvas (6 required silhouettes) */}
      <MeetingRoomCanvas
        title={`${scenario.code} · ${scenario.title}`}
        subtitle={`${scenario.eventDate} · ${scenario.meetingTime} · ${scenario.venue}`}
        attendees={scenario.attendees}
        isTabled={false}
        resolvedObjectionIds={new Set()}
        fadeOutAttendees={!meta.trusteeConvened}
        bannerText={
          !meta.trusteeConvened
            ? 'TRUSTEE REFUSED VALID 12% REQUISITION — RULE 18(3)(l) BREACH'
            : isSilentTrustDeed
              ? 'QUORUM TRAP — TRUST DEED IS SILENT (NO STATUTORY QUORUM)'
              : 'REQUISITION: 9% INVALID → 12% VALID (RULE 18(4)(a))'
        }
      />

      {/* Debenture Trust Deed & Live Ledger Context */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div
          className={`rounded-xl border p-4 lg:col-span-2 ${
            isSilentTrustDeed
              ? 'border-rose-500/60 bg-rose-950/25'
              : 'border-emerald-500/40 bg-[#0F172A]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              <Scale className="h-4 w-4" aria-hidden="true" />
              Debenture Trust Deed (Ledger Extract)
            </p>
            <span
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                isSilentTrustDeed
                  ? 'bg-rose-500/20 text-rose-200'
                  : 'bg-emerald-500/15 text-emerald-300'
              }`}
            >
              {isSilentTrustDeed ? (
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {isSilentTrustDeed ? 'SILENT — DEFECTIVE DEED' : 'CLAUSE PRESENT'}
            </span>
          </div>
          <p className="mt-1 font-mono text-[11px] text-slate-400">{meta.trustDeedRef}</p>
          <div className="mt-2 rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs leading-relaxed text-slate-100">
            {activeClause ? (
              activeClause
            ) : (
              <span className="font-semibold text-rose-200">
                [NO QUORUM CLAUSE FOUND IN TRUST DEED] — The Debenture Trust Deed omits any quorum
                provision. Because Rule 18 SCD Rules, 2014 prescribes NO statutory quorum, quorum
                CANNOT be assumed.
              </span>
            )}
          </div>
          <p className="mt-2 text-[11px] text-slate-300">{meta.trustDeedStatusNote}</p>
          {ledgerTrustDeedClause && (
            <p className="mt-1 font-mono text-[10px] text-emerald-300">
              Live ledger NCD clause detected: {ledgerTrustDeedClause}
            </p>
          )}
        </div>

        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 space-y-2 text-xs">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Dept 3 NCD Context
          </p>
          <p className="text-slate-200">
            Issue: <strong>₹2.00 Cr secured NCDs</strong> · Charge registered on factory
          </p>
          <p className="text-slate-300">
            Live ledger debentures: <strong>{liveDebentures.length}</strong> · Active charge records:{' '}
            <strong>{liveCharges.length}</strong>
          </p>
          <p className="text-slate-300">
            Requisition value: <strong>{meta.requisitionValuePct}%</strong>
            {meta.initialRequisitionPct ? ` (after initial ${meta.initialRequisitionPct}% rejected)` : ''}
          </p>
          <p className="text-slate-300">
            Trustee convened:{' '}
            <strong className={meta.trusteeConvened ? 'text-emerald-300' : 'text-rose-300'}>
              {meta.trusteeConvened ? 'YES' : 'NO (Refused)'}
            </strong>
          </p>
          <div className="rounded border border-[#22314B] bg-[#0B1220] p-2 text-[11px] text-slate-300">
            <Gavel className="mr-1 inline h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            Voting tabulator preview ({VOTING_MODE_LABELS[scenario.voting.expectedMode].label}): For{' '}
            {votePreview.votesFor} · Against {votePreview.votesAgainst} · Excluded{' '}
            {votePreview.recusedOrExcluded}
          </div>
        </div>
      </div>

      {/* Interactive Assessment */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 sm:p-5 space-y-5">
        <div className="flex items-center gap-2 border-b border-[#22314B] pb-3">
          <ClipboardCheck className="h-5 w-5 text-amber-300" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-slate-50">
              Debenture Holders’ Meeting Assessment (100 Marks · 7/10 Standard)
            </h3>
            <p className="text-[11px] text-slate-400">
              Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 AND every rubric ≥ {PASS_RUBRIC_MIN}/20.
            </p>
          </div>
        </div>

        {/* 1. Notice Check */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            1. Notice &amp; Requisition Validity Check (20 marks — flag defective line(s))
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

        {/* 2. Trigger / Breach / Trustee Duty */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            2. Trigger &amp; Trustee Duty Analysis (20 marks)
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">{meta.triggerDecisionPrompt}</p>
          <div className="mt-2 space-y-2">
            {scrambledTriggerOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  selectedTriggerId === opt.id
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="radio"
                  name={`${scenario.id}-trig`}
                  disabled={Boolean(result)}
                  checked={selectedTriggerId === opt.id}
                  onChange={() => setSelectedTriggerId(opt.id)}
                  className="mt-0.5 accent-[#38BDF8]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 3. Explicit Quorum Trap */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            3. Quorum Trap — Trust Deed vs Rules (20 marks)
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">{meta.quorumTrapPrompt}</p>
          <div className="mt-2 space-y-2">
            {scrambledQuorumOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  selectedQuorumId === opt.id
                    ? 'border-amber-400 bg-amber-500/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="radio"
                  name={`${scenario.id}-qtrap`}
                  disabled={Boolean(result)}
                  checked={selectedQuorumId === opt.id}
                  onChange={() => setSelectedQuorumId(opt.id)}
                  className="mt-0.5 accent-amber-400"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 4. Voting Mode */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            4. Voting Mode Selection (20 marks)
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(['show_of_hands', 'poll', 'postal_ballot', 'e_voting'] as const).map((vm) => (
              <button
                key={vm}
                type="button"
                disabled={Boolean(result)}
                onClick={() => setSelectedVotingMode(vm)}
                className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold transition ${
                  selectedVotingMode === vm
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#7DD3FC]'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                {VOTING_MODE_LABELS[vm].label}
              </button>
            ))}
          </div>
        </div>

        {/* 5. Blind Minutes Drafting */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="cr1-minutes-draft"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-100"
            >
              <FileText className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              5. Minutes / Escalation Record (20 marks — Blind Drafting)
            </label>
            <span className="font-mono text-[11px] text-slate-400">{wordCount} words</span>
          </div>
          <textarea
            id="cr1-minutes-draft"
            rows={5}
            disabled={Boolean(result)}
            value={minutesText}
            onChange={(e) => setMinutesText(e.target.value)}
            placeholder="Record full minutes referencing Rule 18(4)(a)/(b), Rule 18(3)(l), Sec. 71(4), Trust Deed quorum position, and non-voting invitees..."
            className="mt-2 w-full rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none disabled:opacity-70"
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
              className="min-h-[40px] rounded-lg bg-amber-400 px-5 text-xs font-bold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Evaluate Debenture Meeting
            </button>
          </div>
        ) : (
          <div className="space-y-4 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Final Score (CR1 · 7/10 Standard)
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
                ['Notice', result.noticeScore, result.noticeNote],
                ['Trigger / Duty', result.triggerScore, result.triggerNote],
                ['Quorum Trap', result.quorumScore, result.quorumNote],
                ['Voting Mode', result.votingScore, result.votingNote],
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
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
          Statutory Verification Flags (CR1)
        </p>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          {CR1_DEBENTURE_VERIFICATION.map((v) => (
            <div
              key={v.id}
              className="rounded-lg border border-[#22314B] bg-[#0B1220] p-2.5 text-[11px]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-100">{v.citation}</span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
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
