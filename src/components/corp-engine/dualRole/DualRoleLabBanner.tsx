import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  SECWISE_BM_RUBRIC_LABELS,
  SECWISE_NO_CM_BANNER,
  type SecWiseDecision,
  type SecWiseHandoffArtifact,
  type SecWiseModuleState,
  type SecWiseRole,
  type SecWiseRoleAttempt,
} from '../../../data/corp/secwise/types';
import type { LabDualRoleSpec } from '../../../data/corp/dualRole/types';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { optionDisplayLetter, shuffleWithSeed } from '../optionShuffle';

export interface DualRoleLabBannerProps {
  labTitle: string;
  activeRole: SecWiseRole;
  cmDone: number;
  bmDone: number;
  totalScenarios: number;
  onChangeRole: (role: SecWiseRole) => void;
}

export const DualRoleLabBanner: React.FC<DualRoleLabBannerProps> = ({
  labTitle,
  activeRole,
  cmDone,
  bmDone,
  totalScenarios,
  onChangeRole,
}) => {
  const isCM = activeRole === 'CM';

  return (
    <div
      data-testid="dual-role-banner"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22314B] bg-[#0F1829] px-4 py-3"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
            isCM ? 'bg-[#D4A448]/15 text-[#E7C878]' : 'bg-[#38BDF8]/15 text-[#38BDF8]'
          }`}
        >
          {isCM ? <Briefcase className="h-4 w-4" aria-hidden="true" /> : <Users className="h-4 w-4" aria-hidden="true" />}
        </span>
        <div className="space-y-0.5">
          <div className="text-xs font-semibold text-white">
            Dual-Role Workbench · {labTitle}
          </div>
          <div className="font-mono text-[11px] text-slate-400">
            CM: <span className="text-[#E7C878] font-semibold">{cmDone}/{totalScenarios}</span> · BM:{' '}
            <span className="text-[#38BDF8] font-semibold">{bmDone}/{totalScenarios}</span> · Complete CM to generate handoff artifact, then review as BM
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label={`Switch role for ${labTitle}`}
        className="inline-flex items-center rounded-lg border border-[#22314B] bg-[#0B1220] p-1"
      >
        <button
          type="button"
          onClick={() => onChangeRole('CM')}
          className={`min-h-[34px] rounded-md px-3 text-xs font-semibold cursor-pointer transition-colors ${
            isCM ? 'bg-[#D4A448] text-[#090F1D]' : 'text-slate-300 hover:text-white'
          }`}
        >
          CM Path
        </button>
        <button
          type="button"
          onClick={() => onChangeRole('BM')}
          className={`min-h-[34px] rounded-md px-3 text-xs font-semibold cursor-pointer transition-colors ${
            !isCM ? 'bg-[#38BDF8] text-[#082F49]' : 'text-slate-300 hover:text-white'
          }`}
        >
          BM Path
        </button>
      </div>
    </div>
  );
};

export interface DualRoleHandoffSaveBarProps {
  spec: LabDualRoleSpec;
  moduleState?: SecWiseModuleState;
  onSaveCm: (scenarioId: string, artifact: SecWiseHandoffArtifact) => void;
  onSwitchToBm: (scenarioId: string) => void;
}

export const DualRoleHandoffSaveBar: React.FC<DualRoleHandoffSaveBarProps> = ({
  spec,
  moduleState,
  onSaveCm,
  onSwitchToBm,
}) => {
  const cmDone = Boolean(moduleState?.handoff?.cmCompleted && moduleState?.cm);

  return (
    <div
      data-testid={`cm-handoff-bar-${spec.scenarioId}`}
      className="rounded-xl border border-[#D4A448]/40 bg-[#0F1829] p-4 space-y-3"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 max-w-3xl">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#E7C878]">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CM Handoff Artifact · {spec.code} · {spec.handoffArtifact.type}</span>
          </div>
          <h4 className="text-sm font-semibold text-white">{spec.handoffArtifact.title}</h4>
          <p className="text-xs leading-relaxed text-slate-300">{spec.handoffArtifact.content}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {cmDone ? (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-3 py-2 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CM Saved</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onSaveCm(spec.scenarioId, spec.handoffArtifact)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#D4A448] px-3.5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] transition-colors cursor-pointer"
            >
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Generate {spec.code} Handoff</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onSwitchToBm(spec.scenarioId)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#38BDF8]/50 bg-[#0B1220] px-3.5 text-xs font-semibold text-[#38BDF8] hover:border-[#38BDF8] transition-colors cursor-pointer"
          >
            <span>Open BM Review</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

function scoreBmDecisions(decisions: SecWiseDecision[], answers: Record<string, string>) {
  const total = decisions.length;
  const correctCount = decisions.filter((d) =>
    d.options.some((o) => o.id === answers[d.id] && o.isCorrect)
  ).length;
  const pct = total > 0 ? correctCount / total : 0;
  const val = Math.round(pct * 20);
  const rubrics = [val, val, val, val, val];
  const score = rubrics.reduce((a, b) => a + b, 0);
  const passed = score >= PASS_TOTAL_THRESHOLD && rubrics.every((r) => r >= PASS_RUBRIC_MIN);
  return { correctCount, total, rubrics, score, passed };
}

export interface DualRoleBmPanelProps {
  spec: LabDualRoleSpec;
  moduleState?: SecWiseModuleState;
  onSaveBm: (scenarioId: string, attempt: SecWiseRoleAttempt) => void;
  onSwitchToCm: () => void;
}

export const DualRoleBmPanel: React.FC<DualRoleBmPanelProps> = ({
  spec,
  moduleState,
  onSaveBm,
  onSwitchToCm,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const cmCompleted = Boolean(moduleState?.handoff?.cmCompleted && moduleState?.cm);
  const activeDecisions: SecWiseDecision[] = useMemo(() => {
    if (cmCompleted) return spec.bmDecisions;
    return [spec.standaloneDecision, ...spec.bmDecisions.slice(1)];
  }, [cmCompleted, spec]);

  const allAnswered = activeDecisions.length > 0 && activeDecisions.every((d) => Boolean(answers[d.id]));
  const result = scoreBmDecisions(activeDecisions, answers);

  const handleSubmit = () => {
    setSubmitted(true);
    onSaveBm(spec.scenarioId, {
      score: result.score,
      rubrics: result.rubrics,
      decisions: activeDecisions.map((d) => answers[d.id] ?? ''),
      completedAt: new Date().toISOString(),
    });
  };

  return (
    <div data-testid={`bm-panel-${spec.scenarioId}`} className="space-y-4">
      {!cmCompleted ? (
        <div
          role="alert"
          data-testid="dual-role-no-cm-banner"
          className="rounded-xl border border-amber-500/40 bg-amber-950/30 px-4 py-3 text-xs text-amber-100 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 max-w-2xl">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300 mt-0.5" aria-hidden="true" />
            <span>{SECWISE_NO_CM_BANNER}</span>
          </div>
          <button
            type="button"
            onClick={onSwitchToCm}
            className="rounded-lg border border-amber-400/50 bg-[#0B1220] px-3 py-1.5 font-semibold text-amber-200 hover:border-amber-300 cursor-pointer"
          >
            Switch to CM Path
          </button>
        </div>
      ) : (
        <div
          data-testid="bm-handoff-artifact-card"
          className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 space-y-1.5"
        >
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CM Handoff Artifact Under Board Review · {spec.code}</span>
          </div>
          <h4 className="text-sm font-semibold text-white">{moduleState?.handoff?.artifact.title ?? spec.handoffArtifact.title}</h4>
          <p className="text-xs leading-relaxed text-emerald-100/90">
            {moduleState?.handoff?.artifact.content ?? spec.handoffArtifact.content}
          </p>
        </div>
      )}

      <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            Board Member Review · {spec.code} · {spec.title}
          </p>
          {moduleState?.bm && (
            <span className="font-mono text-xs text-emerald-300">
              Saved BM Score: {moduleState.bm.score}/100
            </span>
          )}
        </div>
        <p className="text-sm leading-relaxed text-slate-300">{spec.bmBriefing}</p>
      </div>

      <div className="space-y-4">
        {activeDecisions.map((dec, idx) => {
          const selectedId = answers[dec.id];
          const selectedOpt = dec.options.find((o) => o.id === selectedId);
          const shuffled = shuffleWithSeed(dec.options, `${spec.scenarioId}:BM:${dec.id}`);

          return (
            <section
              key={dec.id}
              className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#38BDF8]/15 px-2 py-0.5 font-semibold text-[#38BDF8]">
                    BM D{idx + 1}
                  </span>
                  {dec.isHandoffCheck && (
                    <span className="rounded border border-emerald-500/40 bg-emerald-950/40 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Cross-Role Handoff Check
                    </span>
                  )}
                  {!cmCompleted && idx === 0 && (
                    <span className="rounded border border-amber-500/40 bg-amber-950/40 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                      Standalone Board Decision
                    </span>
                  )}
                </div>
                <span className="text-slate-400">{dec.requiredCitations.join(' · ')}</span>
              </div>

              <h4 className="text-sm font-semibold text-white">{dec.prompt}</h4>

              <div className="grid gap-2 sm:grid-cols-2">
                {shuffled.map((opt, optIdx) => {
                  const chosen = selectedId === opt.id;
                  let cls = 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-[#38BDF8]/60';
                  if (submitted && opt.isCorrect) {
                    cls = 'border-emerald-500 bg-emerald-950/40 text-emerald-100';
                  } else if (submitted && chosen && !opt.isCorrect) {
                    cls = 'border-rose-500 bg-rose-950/40 text-rose-100';
                  } else if (chosen) {
                    cls = 'border-[#38BDF8] bg-[#38BDF8]/10 text-white';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [dec.id]: opt.id }))}
                      className={`rounded-xl border p-3.5 text-left text-xs leading-relaxed transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span className="mr-1.5 font-mono font-bold text-[#38BDF8]">
                        {optionDisplayLetter(optIdx)}.
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && selectedOpt && (
                <div
                  className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed space-y-1 ${
                    selectedOpt.isCorrect
                      ? 'border-emerald-500/35 bg-emerald-950/25 text-emerald-100'
                      : 'border-rose-500/35 bg-rose-950/25 text-rose-100'
                  }`}
                >
                  <div>
                    <span className="font-mono font-semibold mr-1.5">{selectedOpt.citation}:</span>
                    {selectedOpt.feedback}
                  </div>
                  {dec.hasVerify && dec.verifyNote && (
                    <div className="text-amber-200 text-[11px]">Note: {dec.verifyNote}</div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {!submitted ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-5 text-xs font-semibold transition-colors ${
              allAnswered
                ? 'bg-[#38BDF8] text-[#082F49] hover:bg-sky-300 cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Submit BM Governance Review ({Object.keys(answers).length}/{activeDecisions.length})</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 w-full justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-4">
            <div className="space-y-1">
              <div className="font-mono text-sm font-bold text-white">
                BM Score: {result.score}/100 ({result.correctCount}/{result.total} correct) ·{' '}
                <span className={result.passed ? 'text-emerald-400' : 'text-amber-300'}>
                  {result.passed ? 'PASS' : 'REVIEW'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
                {SECWISE_BM_RUBRIC_LABELS.map((lbl, i) => (
                  <span key={lbl}>
                    {lbl}: <span className="text-slate-200">{result.rubrics[i]}/20</span>
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="rounded-lg border border-[#22314B] bg-[#090F1D] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              Retry BM Review
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
