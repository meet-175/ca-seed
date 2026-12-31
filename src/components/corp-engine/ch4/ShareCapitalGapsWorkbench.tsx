import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
} from 'lucide-react';
import type {
  CompanyLedger,
  CorpRole,
  LedgerMutation,
} from '../../../types/corp/companyLedger';
import {
  CH4_SCENARIOS,
  buildCh4CompletionMutations,
  type Ch4Scenario,
} from '../../../data/corp/ch4ShareCapital';
import { getCh4LawRefById } from '../../../data/corp/lawReferences.ch4';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { optionDisplayLetter, shuffleWithSeed } from '../optionShuffle';

export interface ShareCapitalGapsWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  initialScenarioId?: string;
  onSelectScenarioId?: (scenarioId: string | null) => void;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
}

interface Ch4ScoreSummary {
  statutoryAccuracy: number; // /20
  citationPrecision: number; // /20
  exceptionLogic: number; // /20
  timelineCompliance: number; // /20
  overallReadiness: number; // /20
  total: number; // /100
  passed: boolean;
  correctCount: number;
  decisionCount: number;
}

function evaluateCh4Scenario(
  scenario: Ch4Scenario,
  answers: Record<string, string>
): Ch4ScoreSummary {
  const decisionCount = scenario.decisions.length;
  const correctCount = scenario.decisions.filter((d) =>
    d.options.some((o) => o.id === answers[d.id] && o.isCorrect)
  ).length;
  const pct = decisionCount > 0 ? correctCount / decisionCount : 0;
  const rubricVal = Math.round(pct * 20);
  const total = Math.round(pct * 100);
  const passed =
    total >= PASS_TOTAL_THRESHOLD && rubricVal >= PASS_RUBRIC_MIN;
  return {
    statutoryAccuracy: rubricVal,
    citationPrecision: rubricVal,
    exceptionLogic: rubricVal,
    timelineCompliance: rubricVal,
    overallReadiness: rubricVal,
    total,
    passed,
    correctCount,
    decisionCount,
  };
}

export const ShareCapitalGapsWorkbench: React.FC<ShareCapitalGapsWorkbenchProps> = ({
  ledger,
  role,
  initialScenarioId,
  onSelectScenarioId,
  onCommitMutations,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [answersByScenario, setAnswersByScenario] = useState<
    Record<string, Record<string, string>>
  >({});
  const [submittedByScenario, setSubmittedByScenario] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    setSelectedId(initialScenarioId ?? null);
  }, [initialScenarioId]);

  const handleSelect = (id: string | null) => {
    setSelectedId(id);
    onSelectScenarioId?.(id);
  };

  const activeScenario = useMemo(
    () => CH4_SCENARIOS.find((s) => s.id === selectedId) ?? null,
    [selectedId]
  );

  if (!activeScenario) {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 px-4 py-3 text-xs text-sky-200 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>Analytical review lab:</strong> Completing SC1–SC7 logs your score to{' '}
            {ledger.identity.name}’s <code>roleHistory</code> only — share capital balances are never mutated.
          </span>
          <span className="font-mono text-[11px] text-sky-300">
            Role: {role === 'CM' ? 'Compliance Manager' : 'Board Member'} · Pass ≥ {PASS_TOTAL_THRESHOLD}/100 &amp; ≥ {PASS_RUBRIC_MIN}/20
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CH4_SCENARIOS.map((sc) => {
            const isSubmitted = Boolean(submittedByScenario[sc.id]);
            const summary = evaluateCh4Scenario(sc, answersByScenario[sc.id] ?? {});
            const verifyRefs = sc.lawRefIds
              .map((id) => getCh4LawRefById(id))
              .filter((r) => r?.status === 'VERIFY');
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#E7C878]">
                      {sc.code} · {sc.decisions.length} Decisions
                    </span>
                    {isSubmitted ? (
                      <span
                        className={`font-semibold ${
                          summary.passed ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {summary.total}/100 {summary.passed ? 'PASS' : 'RETRY'}
                      </span>
                    ) : (
                      <span className="text-slate-400">{sc.estimatedMinutes} min</span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{sc.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-300">{sc.subtitle}</p>
                  {verifyRefs.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded border border-amber-400/50 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                      <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      <span>
                        {verifyRefs.length} VERIFY {verifyRefs.length === 1 ? 'item' : 'items'}
                      </span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(sc.id)}
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] transition-colors cursor-pointer"
                >
                  <span>{isSubmitted ? `Review ${sc.code}` : `Start ${sc.code}`}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const scAnswers = answersByScenario[activeScenario.id] ?? {};
  const isSubmitted = Boolean(submittedByScenario[activeScenario.id]);
  const allAnswered = activeScenario.decisions.every((d) => Boolean(scAnswers[d.id]));
  const result = evaluateCh4Scenario(activeScenario, scAnswers);

  const handleSubmit = () => {
    setSubmittedByScenario((prev) => ({
      ...prev,
      [activeScenario.id]: true,
    }));
    const mutations = buildCh4CompletionMutations({
      scenarioId: activeScenario.id,
      role,
      eventDate: ledger.referenceDate,
      scoreTotal: result.total,
      passed: result.passed,
    });
    onCommitMutations(mutations);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => handleSelect(null)}
            className="mb-1 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Chapter IV Scenarios</span>
          </button>
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878]">
            Chapter IV · {activeScenario.code} · Share Capital &amp; Debentures
          </p>
          <h3 className="text-xl font-semibold text-white">{activeScenario.title}</h3>
          <p className="text-xs text-slate-400">{activeScenario.subtitle}</p>
        </div>
        <span className="rounded-lg border border-sky-500/40 bg-sky-950/30 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-200">
          Logs roleHistory Only · Capital Unchanged
        </span>
      </div>

      {/* Briefing */}
      <div className="rounded-xl border border-[#22314B] bg-[#0B1220] p-4 space-y-2 text-xs leading-relaxed text-slate-300">
        {activeScenario.briefing.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {/* Decisions */}
      <div className="space-y-5">
        {activeScenario.decisions.map((decision, idx) => {
          const pickedId = scAnswers[decision.id];
          return (
            <div
              key={decision.id}
              className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="font-semibold text-[#E7C878]">
                      Decision {idx + 1} of {activeScenario.decisions.length}
                    </span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-400">
                      Citations: {decision.requiredCitations.join(', ')}
                    </span>
                    {isSubmitted && decision.hasVerify && (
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
              </div>

              {isSubmitted && decision.hasVerify && decision.verifyNote && (
                <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 px-3 py-2 text-[11px] text-amber-200">
                  <strong>Verification Flag:</strong> {decision.verifyNote}
                </div>
              )}

              <div className="grid gap-2.5 sm:grid-cols-2">
                {shuffleWithSeed(decision.options, `${activeScenario.id}:${decision.id}`).map((opt, optIdx) => {
                  const selected = pickedId === opt.id;
                  const showState = isSubmitted;
                  let styleClass =
                    'border-[#22314B] bg-[#0B1220] text-slate-200 hover:border-slate-500';
                  if (showState && opt.isCorrect) {
                    styleClass = 'border-emerald-500/60 bg-emerald-950/30 text-emerald-100';
                  } else if (showState && selected && !opt.isCorrect) {
                    styleClass = 'border-red-500/60 bg-red-950/30 text-red-100';
                  } else if (selected) {
                    styleClass = 'border-[#D4A448] bg-[#D4A448]/15 text-white';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() =>
                        setAnswersByScenario((prev) => ({
                          ...prev,
                          [activeScenario.id]: {
                            ...(prev[activeScenario.id] ?? {}),
                            [decision.id]: opt.id,
                          },
                        }))
                      }
                      className={`text-left rounded-lg border p-3.5 text-xs leading-relaxed transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 font-mono text-[10px] font-bold uppercase text-slate-400 shrink-0">
                          {optionDisplayLetter(optIdx)}.
                        </span>
                        <div className="space-y-1">
                          <p>{opt.label}</p>
                          {showState && (selected || opt.isCorrect) && (
                            <p className="pt-1 text-[11px] opacity-90">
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

      {/* Actions / Score Summary */}
      {!isSubmitted ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
          <span className="font-mono text-xs text-slate-400">
            Answered: {Object.keys(scAnswers).length}/{activeScenario.decisions.length}
          </span>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Submit &amp; Grade (7/10 Honours)</span>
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
                  {result.passed ? 'Scenario Passed — Honours Standard' : 'Review & Retry'}
                </h4>
                <p className="text-xs text-slate-300">
                  {result.correctCount}/{result.decisionCount} correct · Score{' '}
                  <strong>{result.total}/100</strong> (Requires ≥ {PASS_TOTAL_THRESHOLD}/100 &amp; ≥{' '}
                  {PASS_RUBRIC_MIN}/20 per rubric) · Attempt logged to roleHistory; capital unchanged.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmittedByScenario((prev) => ({
                  ...prev,
                  [activeScenario.id]: false,
                }));
                setAnswersByScenario((prev) => ({
                  ...prev,
                  [activeScenario.id]: {},
                }));
              }}
              className="min-h-[36px] rounded-lg border border-[#22314B] bg-[#0B1220] px-4 text-xs font-semibold text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              Retry Scenario
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-[11px]">
            {[
              ['Statutory', result.statutoryAccuracy],
              ['Citations', result.citationPrecision],
              ['Exceptions', result.exceptionLogic],
              ['Timelines', result.timelineCompliance],
              ['Readiness', result.overallReadiness],
            ].map(([label, val]) => (
              <div
                key={String(label)}
                className="rounded-lg border border-[#22314B] bg-[#090F1D]/70 p-2"
              >
                <div className="text-slate-400">{label}</div>
                <div className="mt-0.5 font-semibold text-white">{val}/20</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
