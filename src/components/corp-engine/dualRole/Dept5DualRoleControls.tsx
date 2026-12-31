import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import {
  SECWISE_BM_RUBRIC_LABELS,
  SECWISE_CM_RUBRIC_LABELS,
  SECWISE_NO_CM_BANNER,
  type SecWiseDecision,
  type SecWiseHandoffArtifact,
  type SecWiseModuleState,
  type SecWiseRole,
  type SecWiseRoleAttempt,
} from '../../../data/corp/secwise/types';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { optionDisplayLetter, shuffleWithSeed } from '../optionShuffle';

export type Dept5Direction = 'CM_PRIMARY' | 'BM_PRIMARY';

export interface Dept5DualRoleSpec {
  scenarioId: string;
  code: string; // e.g. 'M5.1', 'CR1', 'M5.15'
  title: string;
  direction: Dept5Direction;
  handoffArtifact: SecWiseHandoffArtifact;
  counterpartBriefing: string;
  counterpartDecisions: SecWiseDecision[]; // BM decisions for CM_PRIMARY; CM decisions for BM_PRIMARY
  standaloneDecision: SecWiseDecision;
}

function scoreDecisions(decisions: SecWiseDecision[], answers: Record<string, string>) {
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

export interface Dept5HandoffStripProps {
  spec: Dept5DualRoleSpec;
  activeRole: SecWiseRole;
  moduleState?: SecWiseModuleState;
  onSaveRole: (scenarioId: string, role: SecWiseRole, artifact: SecWiseHandoffArtifact) => void;
  onSwitchRole: (next: SecWiseRole) => void;
}

export const Dept5HandoffStrip: React.FC<Dept5HandoffStripProps> = ({
  spec,
  activeRole,
  moduleState,
  onSaveRole,
  onSwitchRole,
}) => {
  const isCM = activeRole === 'CM';
  const saved = isCM ? Boolean(moduleState?.cm) : Boolean(moduleState?.bm);
  const oppositeRole: SecWiseRole = isCM ? 'BM' : 'CM';
  const handoffLabel = isCM ? 'CS → Chairperson Handoff Note' : 'Board / Chairperson Sign-Off Note';
  const csNoteAvailable = Boolean(moduleState?.handoff?.cmCompleted && moduleState?.cm);

  return (
    <div className="space-y-3">
      {spec.direction === 'BM_PRIMARY' && activeRole === 'BM' && csNoteAvailable && (
        <div
          data-testid="dept5-cs-handoff-banner"
          className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 space-y-1.5"
        >
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CS Compliance Note Ready for Chairperson · {spec.code}</span>
          </div>
          <h4 className="text-sm font-semibold text-white">{spec.handoffArtifact.title}</h4>
          <p className="text-xs leading-relaxed text-emerald-100/90">{spec.handoffArtifact.content}</p>
        </div>
      )}

      <div
        data-testid={`dept5-handoff-strip-${spec.scenarioId}`}
        className={`rounded-xl border bg-[#0F1829] p-4 ${
          isCM ? 'border-[#D4A448]/40' : 'border-[#38BDF8]/40'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 max-w-3xl">
            <div
              className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${
                isCM ? 'text-[#E7C878]' : 'text-[#38BDF8]'
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{handoffLabel} · {spec.code} · {spec.handoffArtifact.type}</span>
            </div>
            <h4 className="text-sm font-semibold text-white">{spec.handoffArtifact.title}</h4>
            <p className="text-xs leading-relaxed text-slate-300">{spec.handoffArtifact.content}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-3 py-2 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isCM ? 'CM Saved' : 'BM Saved'}</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onSaveRole(spec.scenarioId, activeRole, spec.handoffArtifact)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isCM
                    ? 'bg-[#D4A448] text-[#090F1D] hover:bg-[#E7C878]'
                    : 'bg-[#38BDF8] text-[#082F49] hover:bg-sky-300'
                }`}
              >
                <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save {spec.code} {activeRole} Note</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onSwitchRole(oppositeRole)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0B1220] px-3.5 text-xs font-semibold text-slate-200 hover:border-slate-400 transition-colors cursor-pointer"
            >
              <span>Open {oppositeRole === 'CM' ? 'CS (CM)' : 'Chairperson (BM)'} Path</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export interface Dept5CounterpartPanelProps {
  spec: Dept5DualRoleSpec;
  activeRole: SecWiseRole; // 'BM' for CM_PRIMARY; 'CM' for BM_PRIMARY
  moduleState?: SecWiseModuleState;
  onSaveAttempt: (
    scenarioId: string,
    role: SecWiseRole,
    attempt: SecWiseRoleAttempt,
    artifact?: SecWiseHandoffArtifact
  ) => void;
  onSwitchToOtherRole: () => void;
}

export const Dept5CounterpartPanel: React.FC<Dept5CounterpartPanelProps> = ({
  spec,
  activeRole,
  moduleState,
  onSaveAttempt,
  onSwitchToOtherRole,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const isCM = activeRole === 'CM';
  const accentText = isCM ? 'text-[#E7C878]' : 'text-[#38BDF8]';
  const accentBg = isCM ? 'bg-[#D4A448] text-[#090F1D]' : 'bg-[#38BDF8] text-[#082F49]';
  const rubricLabels = isCM ? SECWISE_CM_RUBRIC_LABELS : SECWISE_BM_RUBRIC_LABELS;
  const savedAttempt = isCM ? moduleState?.cm : moduleState?.bm;

  const priorCompleted = isCM
    ? Boolean(moduleState?.bm)
    : Boolean(moduleState?.handoff?.cmCompleted && moduleState?.cm);

  const activeDecisions = useMemo(() => {
    if (priorCompleted || isCM) return spec.counterpartDecisions;
    return [spec.standaloneDecision, ...spec.counterpartDecisions.slice(1)];
  }, [priorCompleted, isCM, spec]);

  const allAnswered =
    activeDecisions.length > 0 && activeDecisions.every((d) => Boolean(answers[d.id]));
  const result = scoreDecisions(activeDecisions, answers);

  const handleSubmit = () => {
    setSubmitted(true);
    const attempt: SecWiseRoleAttempt = {
      score: result.score,
      rubrics: result.rubrics,
      decisions: activeDecisions.map((d) => answers[d.id] ?? ''),
      completedAt: new Date().toISOString(),
    };
    onSaveAttempt(
      spec.scenarioId,
      activeRole,
      attempt,
      isCM ? spec.handoffArtifact : undefined
    );
  };

  return (
    <div data-testid={`dept5-panel-${activeRole.toLowerCase()}-${spec.scenarioId}`} className="space-y-4">
      {!isCM && !priorCompleted && (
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
            onClick={onSwitchToOtherRole}
            className="rounded-lg border border-amber-400/50 bg-[#0B1220] px-3 py-1.5 font-semibold text-amber-200 hover:border-amber-300 cursor-pointer"
          >
            Switch to CM Path
          </button>
        </div>
      )}

      {!isCM && priorCompleted && (
        <div
          data-testid="bm-handoff-artifact-card"
          className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 space-y-1.5"
        >
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CS Handoff Note Under Chairperson Review · {spec.code}</span>
          </div>
          <h4 className="text-sm font-semibold text-white">{spec.handoffArtifact.title}</h4>
          <p className="text-xs leading-relaxed text-emerald-100/90">{spec.handoffArtifact.content}</p>
        </div>
      )}

      {isCM && (
        <div className="rounded-xl border border-[#D4A448]/40 bg-[#0F1829] p-4 space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#E7C878]">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Company Secretary Compliance Path · Produces CS → Chairperson Note</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            Complete the statutory compliance checks below to generate the signed CS Handoff Note ({spec.handoffArtifact.title}) for the Chairperson &amp; Board.
          </p>
        </div>
      )}

      <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className={`font-mono text-xs uppercase tracking-wider ${accentText}`}>
            {isCM ? 'Company Secretary (CM)' : 'Chairperson / Board (BM)'} · {spec.code} · {spec.title}
          </p>
          {savedAttempt && (
            <span className="font-mono text-xs text-emerald-300">
              Saved {activeRole} Score: {savedAttempt.score}/100
            </span>
          )}
        </div>
        <p className="text-sm leading-relaxed text-slate-300">{spec.counterpartBriefing}</p>
      </div>

      <div className="space-y-4">
        {activeDecisions.map((dec, idx) => {
          const selectedId = answers[dec.id];
          const selectedOpt = dec.options.find((o) => o.id === selectedId);
          const shuffled = shuffleWithSeed(dec.options, `${spec.scenarioId}:${activeRole}:${dec.id}`);

          return (
            <section
              key={dec.id}
              className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className={`rounded px-2 py-0.5 font-semibold ${isCM ? 'bg-[#D4A448]/15 text-[#E7C878]' : 'bg-[#38BDF8]/15 text-[#38BDF8]'}`}>
                    {activeRole} D{idx + 1}
                  </span>
                  {dec.isHandoffCheck && (
                    <span className="rounded border border-emerald-500/40 bg-emerald-950/40 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Cross-Role Handoff Check
                    </span>
                  )}
                  {!isCM && !priorCompleted && idx === 0 && (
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
                  let cls = 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-400';
                  if (submitted && opt.isCorrect) {
                    cls = 'border-emerald-500 bg-emerald-950/40 text-emerald-100';
                  } else if (submitted && chosen && !opt.isCorrect) {
                    cls = 'border-rose-500 bg-rose-950/40 text-rose-100';
                  } else if (chosen) {
                    cls = isCM
                      ? 'border-[#D4A448] bg-[#D4A448]/10 text-white'
                      : 'border-[#38BDF8] bg-[#38BDF8]/10 text-white';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [dec.id]: opt.id }))}
                      className={`rounded-xl border p-3.5 text-left text-xs leading-relaxed transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span className={`mr-1.5 font-mono font-bold ${accentText}`}>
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
                ? `${accentBg} hover:opacity-90 cursor-pointer`
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>
              Submit {isCM ? 'CS Compliance Checklist' : 'Chairperson Governance Review'} (
              {Object.keys(answers).length}/{activeDecisions.length})
            </span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 w-full justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-4">
            <div className="space-y-1">
              <div className="font-mono text-sm font-bold text-white">
                {activeRole} Score: {result.score}/100 ({result.correctCount}/{result.total} correct) ·{' '}
                <span className={result.passed ? 'text-emerald-400' : 'text-amber-300'}>
                  {result.passed ? 'PASS' : 'REVIEW'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
                {rubricLabels.map((lbl, i) => (
                  <span key={lbl}>
                    {lbl}: <span className="text-slate-200">{result.rubrics[i]}/20</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onSwitchToOtherRole}
                className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-3.5 py-2 text-xs font-semibold text-emerald-200 hover:border-emerald-400 cursor-pointer"
              >
                Open {isCM ? 'Chairperson (BM)' : 'CS (CM)'} Path →
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="rounded-lg border border-[#22314B] bg-[#090F1D] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 cursor-pointer"
              >
                Retry {activeRole}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
