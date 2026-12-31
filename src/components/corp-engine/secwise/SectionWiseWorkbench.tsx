import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Info,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  SECWISE_BM_RUBRIC_LABELS,
  SECWISE_CM_RUBRIC_LABELS,
  SECWISE_NO_CM_BANNER,
  SECWISE_TEACHING_BANNER,
  type SecWiseDecision,
  type SecWiseModule,
  type SecWiseModuleState,
  type SecWiseRole,
  type SecWiseRoleAttempt,
  type SecWiseHandoffArtifact,
} from '../../../data/corp/secwise/types';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { optionDisplayLetter, shuffleWithSeed } from '../optionShuffle';

export interface SectionWiseWorkbenchProps {
  module: SecWiseModule;
  moduleState: SecWiseModuleState;
  initialRole?: SecWiseRole;
  backLabel?: string;
  complianceRoleLabel?: string;
  complianceRoleShort?: string;
  boardRoleLabel?: string;
  boardRoleShort?: string;
  teachingBanner?: string;
  noCmBanner?: string;
  cmRubricLabels?: readonly string[];
  bmRubricLabels?: readonly string[];
  onSaveCm: (moduleId: string, attempt: SecWiseRoleAttempt, artifact: SecWiseHandoffArtifact) => void;
  onSaveBm: (moduleId: string, attempt: SecWiseRoleAttempt) => void;
  onBack: () => void;
}

function scoreSecWiseDecisions(decisions: SecWiseDecision[], answers: Record<string, string>) {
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

export const SectionWiseWorkbench: React.FC<SectionWiseWorkbenchProps> = ({
  module,
  moduleState,
  initialRole,
  backLabel = 'Back to Ch IV Section-Wise Index',
  complianceRoleLabel = 'Compliance Manager',
  complianceRoleShort = 'CM',
  boardRoleLabel = 'Board Member',
  boardRoleShort = 'BM',
  teachingBanner = SECWISE_TEACHING_BANNER,
  noCmBanner,
  cmRubricLabels = SECWISE_CM_RUBRIC_LABELS,
  bmRubricLabels = SECWISE_BM_RUBRIC_LABELS,
  onSaveCm,
  onSaveBm,
  onBack,
}) => {
  const cmCompleted = Boolean(moduleState.handoff?.cmCompleted && moduleState.cm);
  const [selectedRole, setSelectedRole] = useState<SecWiseRole | null>(() => {
    if (initialRole === 'BM' && !cmCompleted) return 'CM';
    return initialRole ?? null;
  });
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const isCM = selectedRole === 'CM';

  const resolvedNoCmBanner =
    noCmBanner ??
    (complianceRoleShort === 'CM' && boardRoleShort === 'BM'
      ? SECWISE_NO_CM_BANNER
      : `${complianceRoleShort} path not completed yet for this module. Playing as ${boardRoleShort} skips the cross-role handoff check — switch to ${complianceRoleShort} first to generate the handoff artifact.`);

  const activeDecisions: SecWiseDecision[] = useMemo(() => {
    if (!selectedRole) return [];
    if (selectedRole === 'CM') return module.cmPath.decisions;
    if (cmCompleted) return module.bmPath.decisions;
    return [module.bmPath.standaloneDecision, ...module.bmPath.decisions.slice(1)];
  }, [selectedRole, cmCompleted, module]);

  const rubricLabels = isCM ? cmRubricLabels : bmRubricLabels;
  const allAnswered = activeDecisions.length > 0 && activeDecisions.every((d) => Boolean(answers[d.id]));
  const result = scoreSecWiseDecisions(activeDecisions, answers);

  const handleChooseRole = (nextRole: SecWiseRole) => {
    setSelectedRole(nextRole);
    setAnswers({});
    setSubmitted(false);
  };

  const handleSubmit = () => {
    if (!selectedRole) return;
    setSubmitted(true);
    const attempt: SecWiseRoleAttempt = {
      score: result.score,
      rubrics: result.rubrics,
      decisions: activeDecisions.map((d) => answers[d.id] ?? ''),
      completedAt: new Date().toISOString(),
    };
    if (selectedRole === 'CM') {
      onSaveCm(module.id, attempt, module.cmPath.handoffArtifact);
    } else {
      onSaveBm(module.id, attempt);
    }
  };

  return (
    <div className="space-y-6">
      {/* Unconditional teaching-only banner */}
      <div
        role="note"
        data-testid="secwise-teaching-banner"
        className="rounded-xl border border-amber-500/40 bg-amber-950/30 px-4 py-3 text-xs text-amber-100 flex items-start gap-2.5"
      >
        <Info className="h-4 w-4 shrink-0 text-amber-300 mt-0.5" aria-hidden="true" />
        <span>{teachingBanner}</span>
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBack}
            className="mb-1 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backLabel}</span>
          </button>
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878]">
            {module.id.toUpperCase()} · Ch. {module.chapter} · {module.section} · eff.{' '}
            {module.effectiveFrom}
          </p>
          <h2 className="text-xl font-semibold text-white">
            {module.section} — {module.title}
          </h2>
          <p className="text-xs text-slate-400">{module.entityContext}</p>
        </div>

        {selectedRole && (
          <div
            role="group"
            aria-label="Switch section role"
            className="inline-flex items-center rounded-lg border border-[#22314B] bg-[#0B1220] p-1"
          >
            <button
              type="button"
              onClick={() => handleChooseRole('CM')}
              className={`min-h-[34px] rounded-md px-3 text-xs font-semibold cursor-pointer transition-colors ${
                isCM ? 'bg-[#D4A448] text-[#090F1D]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {complianceRoleShort} Path
            </button>
            <button
              type="button"
              onClick={() => handleChooseRole('BM')}
              className={`min-h-[34px] rounded-md px-3 text-xs font-semibold cursor-pointer transition-colors ${
                !isCM ? 'bg-[#38BDF8] text-[#082F49]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {boardRoleShort} Path
            </button>
          </div>
        )}
      </div>

      {/* Step 1: Role selection screen */}
      {!selectedRole && (
        <div
          data-testid="secwise-role-select"
          className="rounded-xl border border-[#22314B] bg-[#0F1829] p-6 space-y-5"
        >
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-white">
              Select Your Role for {module.section}
            </h3>
            <p className="text-xs text-slate-400">
              Complete {complianceRoleLabel} ({complianceRoleShort}) first to generate the cross-role handoff artifact, then review and approve as {boardRoleLabel} ({boardRoleShort}). Both paths score 5 rubrics × 20 (pass ≥ {PASS_TOTAL_THRESHOLD}/100 &amp; ≥ {PASS_RUBRIC_MIN}/20 per rubric).
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <button
              type="button"
              onClick={() => handleChooseRole('CM')}
              data-testid="secwise-pick-cm"
              className="text-left rounded-xl border border-[#D4A448]/40 bg-[#0B1220] p-5 hover:border-[#E7C878] transition-colors cursor-pointer space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E7C878]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span>{complianceRoleLabel.toUpperCase()} ({complianceRoleShort})</span>
                </span>
                {moduleState.cm && (
                  <span className="font-mono text-[10px] text-emerald-400">
                    Done ({moduleState.cm.score}/100)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{module.cmPath.briefing}</p>
              <p className="font-mono text-[11px] text-[#E7C878]">
                {module.cmPath.decisions.length} decisions · Creates handoff artifact →
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleChooseRole('BM')}
              data-testid="secwise-pick-bm"
              className="text-left rounded-xl border border-sky-500/40 bg-[#0B1220] p-5 hover:border-sky-300 transition-colors cursor-pointer space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-sky-300">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>{boardRoleLabel.toUpperCase()} ({boardRoleShort})</span>
                </span>
                {moduleState.bm ? (
                  <span className="font-mono text-[10px] text-emerald-400">
                    Done ({moduleState.bm.score}/100)
                  </span>
                ) : cmCompleted ? (
                  <span className="font-mono text-[10px] text-sky-300">Handoff Ready</span>
                ) : (
                  <span className="font-mono text-[10px] text-amber-300">No {complianceRoleShort} Yet</span>
                )}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{module.bmPath.briefing}</p>
              <p className="font-mono text-[11px] text-sky-300">
                {module.bmPath.decisions.length} decisions · {cmCompleted ? 'Includes handoff check →' : 'Standalone exam prep →'}
              </p>
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Active Role Decision Path */}
      {selectedRole && (
        <div className="space-y-5">
          {/* BM-without-CM warning banner */}
          {selectedRole === 'BM' && !cmCompleted && (
            <div
              role="alert"
              data-testid="secwise-no-cm-banner"
              className="rounded-xl border border-amber-400/50 bg-amber-950/30 px-4 py-3 text-xs text-amber-100 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2.5 flex-1 min-w-[220px]">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300 mt-0.5" aria-hidden="true" />
                <span>{resolvedNoCmBanner}</span>
              </div>
              <button
                type="button"
                onClick={() => handleChooseRole('CM')}
                className="shrink-0 min-h-[32px] rounded-lg bg-[#D4A448] px-3 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
              >
                Switch to {complianceRoleShort} Now
              </button>
            </div>
          )}

          {/* Role Briefing */}
          <div className="rounded-xl border border-[#22314B] bg-[#0B1220] p-5 space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {isCM ? `${complianceRoleShort} Role Briefing` : `${boardRoleShort} Role Briefing`}
            </p>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-200">
              {isCM ? module.cmPath.briefing : module.bmPath.briefing}
            </p>
          </div>

          {/* Saved CM Handoff Artifact (visible on BM path once CM completed) */}
          {!isCM && cmCompleted && moduleState.handoff?.artifact && (
            <div
              data-testid="secwise-handoff-artifact"
              className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-300">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{complianceRoleShort} Handoff Artifact ({moduleState.handoff.artifact.type})</span>
                </span>
                <span className="font-mono text-[10px] text-emerald-200">
                  {complianceRoleShort} Score: {moduleState.cm?.score ?? 0}/100
                </span>
              </div>
              <h4 className="text-sm font-semibold text-white">
                {moduleState.handoff.artifact.title}
              </h4>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-200">
                {moduleState.handoff.artifact.content}
              </p>
            </div>
          )}

          {/* Decisions */}
          <div className="space-y-5">
            {activeDecisions.map((decision, idx) => {
              const pickedId = answers[decision.id];
              return (
                <div
                  key={decision.id}
                  className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="font-semibold text-[#E7C878]">
                        {isCM ? complianceRoleShort : boardRoleShort} Decision {idx + 1} of {activeDecisions.length}
                      </span>
                      {decision.isHandoffCheck && (
                        <span className="rounded border border-emerald-400/50 bg-emerald-500/15 px-1.5 py-0.5 font-semibold text-emerald-200">
                          HANDOFF CHECK
                        </span>
                      )}
                      <span className="text-slate-500">·</span>
                      <span className="text-slate-400">
                        Citations: {decision.requiredCitations.join(', ')}
                      </span>
                      {submitted && decision.hasVerify && (
                        <span className="inline-flex items-center gap-1 rounded border border-amber-400/50 bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-200">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          <span>VERIFY</span>
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-white">{decision.prompt}</p>
                    {decision.caseContext && (
                      <p className="font-mono text-[11px] text-sky-300">{decision.caseContext}</p>
                    )}
                  </div>

                  {submitted && decision.hasVerify && decision.verifyNote && (
                    <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 px-3 py-2 text-[11px] text-amber-200">
                      <strong>Verification Flag:</strong> {decision.verifyNote}
                    </div>
                  )}

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {shuffleWithSeed(decision.options, `${module.id}:${decision.id}`).map((opt, optIdx) => {
                      const selected = pickedId === opt.id;
                      let styleClass =
                        'border-[#22314B] bg-[#0B1220] text-slate-200 hover:border-slate-500';
                      if (submitted && opt.isCorrect) {
                        styleClass = 'border-emerald-500/60 bg-emerald-950/30 text-emerald-100';
                      } else if (submitted && selected && !opt.isCorrect) {
                        styleClass = 'border-red-500/60 bg-red-950/30 text-red-100';
                      } else if (selected) {
                        styleClass = 'border-[#D4A448] bg-[#D4A448]/15 text-white';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [decision.id]: opt.id,
                            }))
                          }
                          className={`text-left rounded-lg border p-4 text-sm leading-relaxed transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="mt-0.5 font-mono text-xs font-bold uppercase text-slate-400 shrink-0">
                              {optionDisplayLetter(optIdx)}.
                            </span>
                            <div className="space-y-1.5">
                              <p>{opt.label}</p>
                              {submitted && (selected || opt.isCorrect) && (
                                <p className="pt-1 text-[13px] leading-relaxed opacity-95">
                                  <span className="font-mono font-semibold">{opt.citation}:</span>{' '}
                                  {opt.feedback}
                                </p>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Submit / Rubric Results */}
          {!submitted ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
              <span className="font-mono text-xs text-slate-400">
                Answered: {Object.keys(answers).length}/{activeDecisions.length}
              </span>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>Submit {isCM ? `${complianceRoleShort} Path & Create Handoff` : `${boardRoleShort} Review`}</span>
              </button>
            </div>
          ) : (
            <div
              className={`rounded-xl border p-5 space-y-4 ${
                result.passed
                  ? 'border-emerald-500/50 bg-emerald-950/25'
                  : 'border-amber-500/50 bg-amber-950/25'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {result.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <ShieldCheck className="h-5 w-5 text-amber-300" aria-hidden="true" />
                  )}
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {result.passed
                        ? `${isCM ? `${complianceRoleShort} Path` : `${boardRoleShort} Review`} Passed — Honours Standard`
                        : 'Review & Retry'}
                    </h4>
                    <p className="text-xs text-slate-300">
                      {result.correctCount}/{result.total} correct · Score{' '}
                      <strong>{result.score}/100</strong> (Requires ≥ {PASS_TOTAL_THRESHOLD}/100 &amp; ≥{' '}
                      {PASS_RUBRIC_MIN}/20 per rubric)
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {isCM && (
                    <button
                      type="button"
                      onClick={() => handleChooseRole('BM')}
                      className="min-h-[36px] rounded-lg bg-[#38BDF8] px-4 text-xs font-semibold text-[#082F49] hover:bg-[#7DD3FC] cursor-pointer"
                    >
                      Review as {boardRoleShort} →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setAnswers({});
                    }}
                    className="min-h-[36px] rounded-lg border border-[#22314B] bg-[#0B1220] px-4 text-xs font-semibold text-slate-200 hover:border-slate-500 cursor-pointer"
                  >
                    Retry {isCM ? complianceRoleShort : boardRoleShort}
                  </button>
                </div>
              </div>

              {isCM && (
                <div className="rounded-lg border border-emerald-500/30 bg-[#090F1D]/70 p-3 text-xs text-emerald-100 space-y-1">
                  <p className="font-mono text-[11px] font-semibold text-emerald-300">
                    Saved Handoff Artifact — {module.cmPath.handoffArtifact.title}
                  </p>
                  <p className="text-slate-300">{module.cmPath.handoffArtifact.content}</p>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-[11px]">
                {rubricLabels.map((label, idx) => (
                  <div
                    key={label}
                    className="rounded-lg border border-[#22314B] bg-[#090F1D]/70 p-2"
                  >
                    <div className="text-slate-400">{label}</div>
                    <div className="mt-0.5 font-semibold text-white">{result.rubrics[idx]}/20</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
