import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  ShieldCheck,
} from 'lucide-react';
import type {
  CompanyLedger,
  CorpRole,
  LedgerMutation,
} from '../../../types/corp/companyLedger';
import {
  buildCh2LedgerMutations,
  CH2_SCENARIOS,
  isCompanyIncorporated,
  type Ch2Scenario,
} from '../../../data/corp/ch2IncorporationGaps';
import { getCh1Ch2LawRefById } from '../../../data/corp/lawReferences.ch1ch2';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { optionDisplayLetter, shuffleWithSeed } from '../optionShuffle';

export interface IncorporationGapsWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

function evaluateDraftKeywords(
  scenario: Ch2Scenario,
  draftText: string
): { score: number; matchedIds: string[]; passed: boolean } {
  if (!scenario.draftPrompt) {
    return { score: 20, matchedIds: [], passed: true };
  }
  const lower = draftText.toLowerCase();
  let score = 0;
  const matchedIds: string[] = [];
  for (const kw of scenario.draftPrompt.requiredKeywords) {
    if (kw.keywords.some((term) => lower.includes(term.toLowerCase()))) {
      score += kw.weight;
      matchedIds.push(kw.id);
    }
  }
  return {
    score: Math.min(20, score),
    matchedIds,
    passed: score >= 15,
  };
}

export const IncorporationGapsWorkbench: React.FC<IncorporationGapsWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [answersByScenario, setAnswersByScenario] = useState<
    Record<string, Record<string, string>>
  >({});
  const [draftsByScenario, setDraftsByScenario] = useState<Record<string, string>>({});
  const [submittedByScenario, setSubmittedByScenario] = useState<Record<string, boolean>>({});
  const [officeAddressInput, setOfficeAddressInput] = useState(
    'Plot 42, Alkapuri Business District, Vadodara, Gujarat 390007'
  );
  const [companyNameInput, setCompanyNameInput] = useState(
    ledger.identity.type === 'Public' ? 'Aarav Mobility Limited' : 'Aarav Mobility Private Limited'
  );
  const [commitNoticeByScenario, setCommitNoticeByScenario] = useState<Record<string, string>>({});

  const alreadyIncorporated = isCompanyIncorporated(ledger.identity);

  const activeScenario = useMemo(
    () => CH2_SCENARIOS.find((s) => s.id === selectedId) ?? null,
    [selectedId]
  );

  const computeScore = (sc: Ch2Scenario, scAnswers: Record<string, string>, draftText: string) => {
    const decisionCount = sc.decisions.length;
    const correctCount = sc.decisions.filter((d) =>
      d.options.some((o) => o.id === scAnswers[d.id] && o.isCorrect)
    ).length;
    const decPct = decisionCount > 0 ? correctCount / decisionCount : 0;
    const draftEval = evaluateDraftKeywords(sc, draftText);

    const legalAccuracy = Math.round(decPct * 20);
    const proceduralSequence = Math.round(decPct * 20);
    const documentAccuracy = sc.draftPrompt ? draftEval.score : Math.round(decPct * 20);
    const deadlineAccuracy = Math.round(decPct * 20);
    const finalCompliance = Math.round(decPct * 20);
    const total = legalAccuracy + proceduralSequence + documentAccuracy + deadlineAccuracy + finalCompliance;
    const minRubric = Math.min(
      legalAccuracy,
      proceduralSequence,
      documentAccuracy,
      deadlineAccuracy,
      finalCompliance
    );
    return {
      legalAccuracy,
      proceduralSequence,
      documentAccuracy,
      deadlineAccuracy,
      finalCompliance,
      total,
      passed: total >= PASS_TOTAL_THRESHOLD && minRubric >= PASS_RUBRIC_MIN,
      correctCount,
      decisionCount,
      draftEval,
    };
  };

  if (!activeScenario) {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-3 text-xs text-emerald-200 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              <strong>Live Ledger Scenarios:</strong> Passing Sec. 8, Sec. 12, and Sec. 13 mutates{' '}
              {ledger.identity.name} ({ledger.identity.type}).
            </span>
          </span>
          <span className="font-mono text-[11px] text-emerald-300">
            Pass ≥ {PASS_TOTAL_THRESHOLD}/100 &amp; ≥ {PASS_RUBRIC_MIN}/20
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CH2_SCENARIOS.map((sc) => {
            const isSubmitted = Boolean(submittedByScenario[sc.id]);
            const score = computeScore(
              sc,
              answersByScenario[sc.id] ?? {},
              draftsByScenario[sc.id] ?? ''
            );
            const verifyRefs = sc.lawRefIds
              .map((id) => getCh1Ch2LawRefById(id))
              .filter((r) => r?.status === 'VERIFY');
            const isTeachingOnly = Boolean(sc.privateOnlyNotice && alreadyIncorporated);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#E7C878]">
                      Scenario {sc.code} · {sc.decisions.length} Decision{sc.decisions.length > 1 ? 's' : ''}
                    </span>
                    {isSubmitted ? (
                      <span
                        className={`font-semibold ${
                          score.passed ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {score.total}/100 {score.passed ? 'PASS' : 'RETRY'}
                      </span>
                    ) : (
                      <span className="text-slate-400">{sc.estimatedMinutes} min</span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{sc.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-300">{sc.subtitle}</p>
                  <p className="text-[11px] font-mono text-slate-400">
                    {isTeachingOnly ? 'Exam prep only (Public entity)' : sc.mutationSummary}
                  </p>
                  {verifyRefs.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded border border-amber-400/50 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                      <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      <span>{verifyRefs.length} VERIFY item{verifyRefs.length > 1 ? 's' : ''}</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedId(sc.id)}
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] transition-colors cursor-pointer"
                >
                  <span>{isSubmitted ? 'Review Scenario' : `Start ${sc.code}`}</span>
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
  const scDraft = draftsByScenario[activeScenario.id] ?? '';
  const isSubmitted = Boolean(submittedByScenario[activeScenario.id]);
  const allAnswered = activeScenario.decisions.every((d) => Boolean(scAnswers[d.id]));
  const result = computeScore(activeScenario, scAnswers, scDraft);
  const isSec8IncorporatedBanner = activeScenario.id === 'ch2-2a-sec8' && alreadyIncorporated;

  const handleSubmit = () => {
    setSubmittedByScenario((prev) => ({
      ...prev,
      [activeScenario.id]: true,
    }));
    const mutations = buildCh2LedgerMutations(ledger, {
      scenarioId: activeScenario.id,
      role,
      eventDate: ledger.referenceDate,
      scoreTotal: result.total,
      passed: result.passed,
      draftPassed: result.draftEval.passed,
      newOfficeAddress: officeAddressInput,
      newCompanyName: companyNameInput,
    });
    if (mutations.length > 0) {
      onCommitMutations(mutations);
      setCommitNoticeByScenario((prev) => ({
        ...prev,
        [activeScenario.id]: mutations[0].detail,
      }));
    } else {
      setCommitNoticeByScenario((prev) => ({
        ...prev,
        [activeScenario.id]: 'Teaching scenario only — already-incorporated Company Ledger was not mutated.',
      }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="mb-1 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Chapter II Scenarios</span>
          </button>
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878]">
            Chapter II · Scenario {activeScenario.code} · Incorporation Gaps
          </p>
          <h3 className="text-xl font-semibold text-white">{activeScenario.title}</h3>
          <p className="text-xs text-slate-400">{activeScenario.subtitle}</p>
        </div>
        <span
          className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold ${
            isSec8IncorporatedBanner
              ? 'border-amber-400/50 bg-amber-950/30 text-amber-200'
              : 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
          }`}
        >
          {isSec8IncorporatedBanner ? 'Teaching Scenario (No Mutation)' : activeScenario.mutationSummary}
        </span>
      </div>

      {/* Sec. 8(1) licence is granted before registration — banner fires for any already-incorporated entity */}
      {isSec8IncorporatedBanner && (
        <div
          role="alert"
          className="rounded-xl border border-amber-400/60 bg-amber-950/40 p-4 text-xs text-amber-100 flex items-start gap-3"
        >
          <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold">
              Aarav is already incorporated — the Sec 8 licence is granted at the incorporation stage under Sec 8(1) (application in Form INC-12 before registration). An existing company cannot become a Sec 8 company retrospectively. Continue for exam prep only.
            </p>
            <p className="text-amber-200/90">
              Submitting answers scores your exam readiness without setting <code>identity.sec8License</code> on the live ledger.
            </p>
          </div>
        </div>
      )}

      {/* Briefing */}
      <div className="rounded-xl border border-[#22314B] bg-[#0B1220] p-4 space-y-2 text-xs leading-relaxed text-slate-300">
        {activeScenario.briefing.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {/* Optional ledger target input for Sec 12 / Sec 13 */}
      {activeScenario.id === 'ch2-2b-sec12' && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 space-y-2">
          <label htmlFor="ch2-sec12-address" className="block text-xs font-semibold text-white">
            Target Registered Office Address (committed to ledger upon passing)
          </label>
          <input
            id="ch2-sec12-address"
            type="text"
            value={officeAddressInput}
            onChange={(e) => setOfficeAddressInput(e.target.value)}
            className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-2 text-xs text-slate-100 focus:border-[#D4A448] focus:outline-none"
          />
        </div>
      )}

      {activeScenario.id === 'ch2-2c-sec13' && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 space-y-2">
          <label htmlFor="ch2-sec13-name" className="block text-xs font-semibold text-white">
            Proposed New Corporate Name (committed to ledger upon passing)
          </label>
          <input
            id="ch2-sec13-name"
            type="text"
            value={companyNameInput}
            onChange={(e) => setCompanyNameInput(e.target.value)}
            className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-2 text-xs text-slate-100 focus:border-[#D4A448] focus:outline-none"
          />
        </div>
      )}

      {/* Decisions */}
      <div className="space-y-5">
        {activeScenario.decisions.map((decision, idx) => {
          const pickedId = scAnswers[decision.id];
          return (
            <div
              key={decision.id}
              className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
            >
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

      {/* Optional INC-12 drafting exercise for Scenario 2A */}
      {activeScenario.draftPrompt && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-white">
              {activeScenario.draftPrompt.title}
            </h4>
            <p className="text-xs text-slate-400">
              {activeScenario.draftPrompt.instructions}
            </p>
          </div>
          <textarea
            rows={4}
            disabled={isSubmitted}
            value={scDraft}
            onChange={(e) =>
              setDraftsByScenario((prev) => ({
                ...prev,
                [activeScenario.id]: e.target.value,
              }))
            }
            placeholder={activeScenario.draftPrompt.placeholder}
            className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none disabled:opacity-75"
          />
          <div className="flex flex-wrap gap-2 text-[11px] font-mono">
            {activeScenario.draftPrompt.requiredKeywords.map((kw) => {
              const hit = result.draftEval.matchedIds.includes(kw.id);
              return (
                <span
                  key={kw.id}
                  className={`rounded border px-2 py-0.5 ${
                    hit
                      ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-300'
                      : 'border-[#22314B] bg-[#0B1220] text-slate-400'
                  }`}
                >
                  {hit ? '✓ ' : '○ '}
                  {kw.label} ({kw.weight}pt)
                </span>
              );
            })}
          </div>
          {isSubmitted && (
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3 text-xs text-slate-300">
              <strong className="text-[#E7C878]">Model Clause:</strong>{' '}
              {activeScenario.draftPrompt.modelAnswer}
            </div>
          )}
        </div>
      )}

      {/* Actions / Score Summary */}
      {!isSubmitted ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
          <span className="font-mono text-xs text-slate-400">
            Answered: {Object.keys(scAnswers).length}/{activeScenario.decisions.length}
            {activeScenario.draftPrompt
              ? ` · INC-12 Draft: ${result.draftEval.score}/20`
              : ''}
          </span>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Submit, Grade &amp; Commit</span>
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
          {commitNoticeByScenario[activeScenario.id] && (
            <p className="rounded-lg border border-[#22314B] bg-[#090F1D]/70 px-3 py-2 text-xs text-slate-200">
              <strong className="text-[#E7C878]">Ledger Status:</strong>{' '}
              {commitNoticeByScenario[activeScenario.id]}
            </p>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-[11px]">
            {[
              ['Legal', result.legalAccuracy],
              ['Sequence', result.proceduralSequence],
              ['Document', result.documentAccuracy],
              ['Deadlines', result.deadlineAccuracy],
              ['Compliance', result.finalCompliance],
            ].map(([label, val]) => (
              <div key={String(label)} className="rounded-lg border border-[#22314B] bg-[#090F1D]/70 p-2">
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
