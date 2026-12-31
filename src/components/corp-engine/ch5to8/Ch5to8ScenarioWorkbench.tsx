import React, { useState } from 'react';
import {
  AlertTriangle,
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
  buildCh5to8LedgerMutations,
  type Ch5to8Scenario,
} from '../../../data/corp/ch5to8Gaps';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { optionDisplayLetter, shuffleWithSeed } from '../optionShuffle';

export interface Ch5to8ScenarioWorkbenchProps {
  scenario: Ch5to8Scenario;
  ledger: CompanyLedger;
  role: CorpRole;
  readOnly?: boolean;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
}

interface Ch5to8ScoreSummary {
  statutoryAccuracy: number; // /20
  citationPrecision: number; // /20
  proceduralLogic: number; // /20
  timelineCompliance: number; // /20
  overallReadiness: number; // /20
  total: number; // /100
  passed: boolean;
  correctCount: number;
  decisionCount: number;
}

function evaluateScenario(
  scenario: Ch5to8Scenario,
  answers: Record<string, string>
): Ch5to8ScoreSummary {
  const decisionCount = scenario.decisions.length;
  const correctCount = scenario.decisions.filter((d) =>
    d.options.some((o) => o.id === answers[d.id] && o.isCorrect)
  ).length;
  const pct = decisionCount > 0 ? correctCount / decisionCount : 0;
  const rubricVal = Math.round(pct * 20);
  const total = Math.round(pct * 100);
  const passed = total >= PASS_TOTAL_THRESHOLD && rubricVal >= PASS_RUBRIC_MIN;
  return {
    statutoryAccuracy: rubricVal,
    citationPrecision: rubricVal,
    proceduralLogic: rubricVal,
    timelineCompliance: rubricVal,
    overallReadiness: rubricVal,
    total,
    passed,
    correctCount,
    decisionCount,
  };
}

export const Ch5to8ScenarioWorkbench: React.FC<Ch5to8ScenarioWorkbenchProps> = ({
  scenario,
  ledger,
  role,
  readOnly = false,
  onCommitMutations,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = scenario.decisions.every((d) => Boolean(answers[d.id]));
  const result = evaluateScenario(scenario, answers);

  const handleSubmit = () => {
    setSubmitted(true);
    if (readOnly) return;
    const mutations = buildCh5to8LedgerMutations(ledger, {
      scenarioId: scenario.id,
      role,
      eventDate: ledger.referenceDate,
      scoreTotal: result.total,
      passed: result.passed,
      answers,
    });
    if (mutations.length > 0) {
      onCommitMutations(mutations);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-4">
        <div className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878]">
            Chapters V–VIII · {scenario.code} · {scenario.decisions.length} Decisions
          </p>
          <h3 className="text-xl font-semibold text-white">{scenario.title}</h3>
          <p className="text-xs text-slate-400">{scenario.subtitle}</p>
        </div>
        <span className="rounded-lg border border-sky-500/40 bg-sky-950/30 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-200">
          {readOnly ? 'No Ledger Mutation' : scenario.mutationSummary}
        </span>
      </div>

      {/* Briefing */}
      <div className="rounded-xl border border-[#22314B] bg-[#0B1220] p-4 space-y-2 text-xs leading-relaxed text-slate-300">
        {scenario.briefing.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {/* Decisions */}
      <div className="space-y-5">
        {scenario.decisions.map((decision, idx) => {
          const pickedId = answers[decision.id];
          return (
            <div
              key={decision.id}
              className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-[#E7C878]">
                    Decision {idx + 1} of {scenario.decisions.length}
                  </span>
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
                {shuffleWithSeed(decision.options, `${scenario.id}:${decision.id}`).map((opt, optIdx) => {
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
                      className={`text-left rounded-lg border p-3.5 text-xs leading-relaxed transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 font-mono text-[10px] font-bold uppercase text-slate-400 shrink-0">
                          {optionDisplayLetter(optIdx)}.
                        </span>
                        <div className="space-y-1">
                          <p>{opt.label}</p>
                          {submitted && (selected || opt.isCorrect) && (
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
      {!submitted ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
          <span className="font-mono text-xs text-slate-400">
            Answered: {Object.keys(answers).length}/{scenario.decisions.length}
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
                  {PASS_RUBRIC_MIN}/20 per rubric)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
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
              ['Procedure', result.proceduralLogic],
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
