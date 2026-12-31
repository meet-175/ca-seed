import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gavel,
  Scale,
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
  CR2_SEC230_META,
  CR2_SEC230_SCENARIOS,
  CR2_SEC230_VERIFICATION,
  type Cr2Option,
} from '../../data/corp/modules/cr2Sec230Creditors';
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

export interface Sec230CreditorsWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

interface Cr2ScoreResult {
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

export const Sec230CreditorsWorkbench: React.FC<Sec230CreditorsWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [activeId, setActiveId] = useState<string>(() => {
    if (initialScenarioId && CR2_SEC230_META[initialScenarioId]) {
      return initialScenarioId;
    }
    return CR2_SEC230_SCENARIOS[0].id;
  });

  const scenario = useMemo(
    () => CR2_SEC230_SCENARIOS.find((s) => s.id === activeId) ?? CR2_SEC230_SCENARIOS[0],
    [activeId]
  );
  const meta = CR2_SEC230_META[scenario.id];

  const [flaggedNoticeIds, setFlaggedNoticeIds] = useState<string[]>([]);
  const [selectedCoreId, setSelectedCoreId] = useState<string>('');
  const [selectedSecondaryId, setSelectedSecondaryId] = useState<string>('');
  const [selectedVotingMode, setSelectedVotingMode] = useState<string>(scenario.voting.expectedMode);
  const [valueVariantPct, setValueVariantPct] = useState<68 | 78 | 92>(68);
  const [minutesText, setMinutesText] = useState<string>('');
  const [result, setResult] = useState<Cr2ScoreResult | null>(null);
  const [committed, setCommitted] = useState<boolean>(false);
  const activeDualSpec = resolveDept5SpecByCode('CR2');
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
    const next = CR2_SEC230_SCENARIOS.find((s) => s.id === nextId);
    setActiveId(nextId);
    setFlaggedNoticeIds([]);
    setSelectedCoreId('');
    setSelectedSecondaryId('');
    setSelectedVotingMode(next?.voting.expectedMode ?? 'poll');
    setValueVariantPct(68);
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
    const noticeRes = evaluateNoticeCheck(scenario, flaggedNoticeIds);
    const noticeScore = clamp20(noticeRes.score);

    const coreChoice: Cr2Option | undefined = meta.coreOptions.find((o) => o.id === selectedCoreId);
    const coreScore = coreChoice?.isCorrect ? 20 : 0;

    const secChoice: Cr2Option | undefined = meta.secondaryOptions.find(
      (o) => o.id === selectedSecondaryId
    );
    const secondaryScore = secChoice?.isCorrect ? 20 : 0;

    const votingAllowed = scenario.voting.allowedModes.includes(
      selectedVotingMode as typeof scenario.voting.expectedMode
    );
    const votingScore = votingAllowed ? 20 : 0;
    const votingNote = votingAllowed
      ? `Valid voting mode (${VOTING_MODE_LABELS[selectedVotingMode as keyof typeof VOTING_MODE_LABELS].label}) for Sec. 230 class meeting.`
      : 'Select Poll or Postal Ballot (Sec. 230(4) allows in person, proxy, or postal ballot within 1 month).';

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

    const effectiveValuePct = meta.hasBonusAffidavitVariant ? valueVariantPct : meta.votesInValuePct;
    const effectivePassed = meta.hasBonusAffidavitVariant
      ? valueVariantPct >= 75
      : meta.resolutionPassed;

    const mutation: LedgerMutation = {
      actorRole: role,
      assignmentId: scenario.id,
      action: `Sec. 230 Creditors' Meeting: ${scenario.code}`,
      detail: `${meta.ledgerSummary} Score: ${result.total}/100 (${result.passed ? 'PASSED' : 'REVIEW'}).`,
      patch: (current) => {
        const meetingRecord: MeetingRecord = {
          id: `mtg-${scenario.id}-${Date.now()}`,
          type: 'Creditors_Sec230',
          date: scenario.eventDate,
          noticeDate: scenario.notice.noticeDate,
          agenda: [scenario.resolution.title],
          quorumMet: scenario.quorumRule.expectedQuorumMet,
          tribunalOrderRef: meta.tribunalOrderRef,
          classType: meta.classType,
          noticeForm: meta.noticeForm,
          objectionThresholdMet: meta.objectionThresholdMet,
          votesInValuePct: effectiveValuePct,
          resolutionPassed: effectivePassed,
          sanctionedByTribunal: meta.sanctionedByTribunal,
          resolutions: [
            {
              id: `res-${scenario.id}`,
              title: scenario.resolution.title,
              type: 'Special',
              text: scenario.resolution.text,
              status: effectivePassed ? 'Approved' : 'Rejected',
              proposedByRole: role,
            },
          ],
          minutes: minutesText.trim(),
          status: meta.classType === 'mixed_defect' ? 'Adjourned' : 'Concluded',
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
        if (meta.flagType && !(meta.hasBonusAffidavitVariant && valueVariantPct >= 75)) {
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
        labTitle="Dept 5 · CR2 Sec. 230"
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
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-300">
              Module CR2 · Sec. 230 Creditors’ Meeting (Compromise / Arrangement)
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-50">
              NCLT-Ordered Scheme · Form CAA-2 · Class Segregation · 3/4th Value Test
            </h2>
            <p className="mt-1 max-w-3xl text-xs text-slate-300">
              Sec. 230(1)–(6), (9), proviso to Sec. 230(1)/(4), and Rules 6 &amp; 8 of CAA Rules, 2016.
              Reuses Shadow Boardroom, NoticeValidator, VotingTabulator, and MinutesRecorder.
            </p>
          </div>
          <span className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-200">
            Notice 21 clear days: VERIFY (bench-dependent)
          </span>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {CR2_SEC230_SCENARIOS.map((s) => {
            const m = CR2_SEC230_META[s.id];
            const active = s.id === scenario.id;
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
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-bold text-[#38BDF8]">{s.code}</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-200">
                    {m.noticeForm}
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
        subtitle={`${meta.tribunalOrderRef} · ${scenario.eventDate} · ${scenario.venue}`}
        attendees={scenario.attendees}
        isTabled={false}
        resolvedObjectionIds={new Set()}
        fadeOutAttendees={meta.classType === 'mixed_defect'}
        bannerText={
          meta.classType === 'mixed_defect'
            ? 'DEFECT: SECURED & UNSECURED CLASSES NOT SEGREGATED'
            : meta.hasBonusAffidavitVariant
              ? `SEC. 230(6) VALUE TEST: ${valueVariantPct}% (${valueVariantPct >= 90 ? '92% AFFIDAVIT → DISPENSATION u/s 230(9)' : valueVariantPct >= 75 ? 'CARRIED (NEEDS NCLT SANCTION)' : 'NOT CARRIED (<75%)'})`
              : !meta.objectionThresholdMet
                ? '2% DEBT OBJECTION — BELOW 5% THRESHOLD (NOT MAINTAINABLE)'
                : 'NCLT-ORDERED MEETING — FORM CAA-2 & 1-MONTH POSTAL BALLOT'
        }
      />

      {/* Interactive 68% / 78% / 92% Variant Calculator for CR2-D */}
      {meta.hasBonusAffidavitVariant && (
        <div className="rounded-xl border border-sky-500/40 bg-[#0F172A] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7DD3FC]">
                Interactive Sec. 230(6) &amp; Bonus Sec. 230(9) Variant Switcher
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                Compare outcomes across the 68% fail case, 78% carry-subject-to-NCLT-sanction case, and 92% affidavit dispensation case.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {([68, 78, 92] as const).map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setValueVariantPct(pct)}
                  className={`min-h-[36px] rounded-lg border px-3 font-mono text-xs font-bold transition ${
                    valueVariantPct === pct
                      ? pct === 68
                        ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                        : pct === 78
                          ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                          : 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {pct}% in value {pct === 92 ? '(Affidavit)' : ''}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs text-slate-100">
            {valueVariantPct === 68 && (
              <span>
                <strong className="text-rose-300">NOT CARRIED (Sec. 230(6)):</strong> Majority in number achieved, but <strong>68% &lt; 75% (3/4th)</strong> in value. Logs <code className="text-rose-200">sec230_resolution_below_75pct</code>.
              </span>
            )}
            {valueVariantPct === 78 && (
              <span>
                <strong className="text-amber-200">CARRIED — PENDING NCLT SANCTION (Sec. 230(6)):</strong> Dual test met (majority in number + <strong>78% ≥ 75%</strong> in value). Binding <strong>ONLY if sanctioned</strong> by order of the Tribunal.
              </span>
            )}
            {valueVariantPct === 92 && (
              <span>
                <strong className="text-emerald-300">DISPENSATION ELIGIBLE (Sec. 230(9) Bonus):</strong> <strong>92% ≥ 90%</strong> in value consent by <strong>affidavit</strong> — the Tribunal <strong>may dispense</strong> with calling the meeting.
              </span>
            )}
          </div>
        </div>
      )}

      {/* Order & Ledger Summary Strip */}
      <div className="grid gap-3 md:grid-cols-3 text-xs">
        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-[#38BDF8]">
            <Scale className="h-4 w-4" aria-hidden="true" />
            NCLT Order &amp; Class
          </p>
          <p className="mt-1.5 font-semibold text-slate-100">{meta.tribunalOrderRef}</p>
          <p className="mt-0.5 text-slate-300">
            Class: <strong className="capitalize">{meta.classType.replace('_', ' ')}</strong> · Notice: <strong>{meta.noticeForm}</strong>
          </p>
        </div>
        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-emerald-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Objection &amp; Threshold
          </p>
          <p className="mt-1.5 font-semibold text-slate-100">
            Objection maintainable: {meta.objectionThresholdMet ? 'YES' : 'NO (2% < 5%)'}
          </p>
          <p className="mt-0.5 text-slate-300">Proviso: ≥10% shareholding OR ≥5% audited debt</p>
        </div>
        <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-amber-300">
            <Gavel className="h-4 w-4" aria-hidden="true" />
            Voting Tabulator Preview
          </p>
          <p className="mt-1.5 font-semibold text-slate-100">
            For: {votePreview.votesFor} · Against: {votePreview.votesAgainst} ({votePreview.unitLabel})
          </p>
          <p className="mt-0.5 text-slate-300">
            Value ratio: {votePreview.majorityRatioPct}% · Mode: {VOTING_MODE_LABELS[scenario.voting.expectedMode].label}
          </p>
        </div>
      </div>

      {/* Assessment Panel */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F172A] p-4 sm:p-5 space-y-5">
        <div className="flex items-center gap-2 border-b border-[#22314B] pb-3">
          <ClipboardCheck className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-slate-50">
              Sec. 230 Creditors’ Meeting Assessment (100 Marks · 7/10 Standard)
            </h3>
            <p className="text-[11px] text-slate-400">
              Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 AND every rubric ≥ {PASS_RUBRIC_MIN}/20.
            </p>
          </div>
        </div>

        {/* 1. Notice Check */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            1. Form CAA-2 / Notice Check (20 marks — flag defective line(s))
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
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-slate-50'
                    : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                }`}
              >
                <input
                  type="radio"
                  name={`${scenario.id}-core`}
                  disabled={Boolean(result)}
                  checked={selectedCoreId === opt.id}
                  onChange={() => setSelectedCoreId(opt.id)}
                  className="mt-0.5 accent-[#38BDF8]"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* 3. Secondary Check (VERIFY / Baseline / Sec. 230(9) Bonus) */}
        <div>
          <p className="text-xs font-semibold text-slate-100">
            3. {meta.hasBonusAffidavitVariant ? 'Bonus Check — Sec. 230(9) Affidavit' : 'Procedure & Threshold Check'} (20 marks)
          </p>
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
          <p className="text-xs font-semibold text-slate-100">4. Voting Mode (20 marks)</p>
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

        {/* 5. Blind Minutes */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="cr2-minutes-draft"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-100"
            >
              <FileText className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              5. Chairperson’s Report / Minutes (20 marks — Blind Drafting)
            </label>
            <span className="font-mono text-[11px] text-slate-400">{wordCount} words</span>
          </div>
          <textarea
            id="cr2-minutes-draft"
            rows={5}
            disabled={Boolean(result)}
            value={minutesText}
            onChange={(e) => setMinutesText(e.target.value)}
            placeholder="Draft complete Sec. 230 Chairperson’s report / minutes in full operative sentences..."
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
              className="min-h-[40px] rounded-lg bg-[#38BDF8] px-5 text-xs font-bold text-[#082F49] transition hover:bg-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Evaluate Sec. 230 Record
            </button>
          </div>
        ) : (
          <div className="space-y-4 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Final Score (CR2 · 7/10 Standard)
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
                ['Notice / CAA-2', result.noticeScore, result.noticeNote],
                ['Core Sec. 230', result.coreScore, result.coreNote],
                ['Threshold / 230(9)', result.secondaryScore, result.secondaryNote],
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
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300">
          Statutory Verification Flags (CR2 · Sec. 230)
        </p>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          {CR2_SEC230_VERIFICATION.map((v) => (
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
