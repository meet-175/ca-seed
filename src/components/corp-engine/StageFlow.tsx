import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Search,
  Check,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react';
import type {
  CompanyLedger,
  CorpAssignmentDefinition,
  CorpRole,
  DocumentSubmission,
  ExecuteSubmission,
  LedgerMutation,
  RubricBreakdown,
  StageKey,
} from '../../types/corp/companyLedger';
import { getLawReferenceById } from '../../data/corp/lawReferences';
import { getLawReferenceD2ById } from '../../data/corp/lawReferences.d2';
import { getLawReferenceD3ById } from '../../data/corp/lawReferences.d3';
import { getLawReferenceD4ById } from '../../data/corp/lawReferences.d4';
import { DocumentWorkspace } from './DocumentWorkspace';
import { FilingSimulator } from './FilingSimulator';
import { evaluateAssignment, PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from './ScoringEngine';
import { formatDisplayDate } from './DeadlineEngine';
import { CORP_DIFFICULTY_PROFILE } from '../../data/corp/difficultyConfig';
import { shuffleWithSeed } from './optionShuffle';

const STAGES: { key: StageKey; num: string; label: string }[] = [
  { key: 'instruction', num: '1', label: 'Instruction' },
  { key: 'investigate', num: '2', label: 'Investigate' },
  { key: 'law', num: '3', label: 'Determine Law' },
  { key: 'prepare', num: '4', label: 'Prepare Documents' },
  { key: 'execute', num: '5', label: 'Execute' },
  { key: 'review', num: '6', label: 'Review' },
];

interface StageFlowProps {
  assignment: CorpAssignmentDefinition;
  role: CorpRole;
  ledger: CompanyLedger;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onExit: () => void;
}

export const StageFlow: React.FC<StageFlowProps> = ({
  assignment,
  role,
  ledger,
  onCommitMutations,
  onExit,
}) => {
  const path = role === 'CM' ? assignment.cmPath : assignment.bmPath;
  const accentBtn =
    role === 'CM'
      ? 'bg-[#D4A448] text-[#090F1D] hover:bg-[#E2B864]'
      : 'bg-[#38BDF8] text-[#090F1D] hover:bg-[#7DD3FC]';

  const [stageIdx, setStageIdx] = useState(0);
  const [lawSearch, setLawSearch] = useState('');
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [sequenceOrder, setSequenceOrder] = useState<string[]>(() =>
    path.law.sequenceSteps.map((s) => s.id)
  );
  const [doc, setDoc] = useState<DocumentSubmission>({
    draftText: '',
    templateValues: {},
    flaggedErrorIds: [],
    fixText: '',
  });
  const [exec, setExec] = useState<ExecuteSubmission>({
    selectedForms: [],
    calculatedDueDate: '',
    justificationText: '',
  });
  const [evaluation, setEvaluation] = useState<RubricBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const stage = STAGES[stageIdx];
  const ledgerNote = useMemo(
    () => (path.investigate.ledgerNote ? path.investigate.ledgerNote(ledger) : null),
    [ledger, path.investigate]
  );

  const filteredLaws = useMemo(() => {
    const q = lawSearch.trim().toLowerCase();
    return path.law.selectableLawIds
      .map((id) => getLawReferenceById(id) ?? getLawReferenceD2ById(id) ?? getLawReferenceD3ById(id) ?? getLawReferenceD4ById(id))
      .filter((r): r is NonNullable<typeof r> => Boolean(r))
      .filter(
        (r) =>
          !q ||
          r.citation.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q)
      );
  }, [lawSearch, path.law.selectableLawIds]);

  const toggleLaw = (id: string) => {
    if (evaluation) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const moveStep = (index: number, delta: -1 | 1) => {
    if (evaluation) return;
    const target = index + delta;
    if (target < 0 || target >= sequenceOrder.length) return;
    const copy = [...sequenceOrder];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setSequenceOrder(copy);
  };

  const handleSubmitForReview = () => {
    const score = evaluateAssignment({
      path,
      selectedLawIds,
      sequenceOrder,
      doc,
      exec,
      ledgerBefore: ledger,
    });
    setEvaluation(score);
    setStageIdx(5);
    if (!committed) {
      const mutations = path.review.applyMutations({
        ledger,
        score,
        doc,
        exec,
      });
      onCommitMutations(mutations);
      setCommitted(true);
    }
  };

  const canGoNext = stageIdx < 4;

  return (
    <div className="space-y-6">
      {/* Header & Stage Rail */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={onExit}
              className="mb-2 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Dashboard</span>
            </button>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              {assignment.code}. {assignment.title}
            </h2>
            <p className="text-xs text-slate-400">
              {path.roleTitle} · Difficulty {CORP_DIFFICULTY_PROFILE.rating}/{CORP_DIFFICULTY_PROFILE.outOf} · Event Date{' '}
              <span className="font-mono tabular-nums">{formatDisplayDate(assignment.eventDate)}</span>
            </p>
          </div>
        </div>

        {/* 6-Stage Stepper */}
        <nav
          aria-label="Assignment stages"
          className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar"
        >
          {STAGES.map((st, idx) => {
            const active = idx === stageIdx;
            const reachable = idx <= (evaluation ? 5 : 4);
            return (
              <button
                key={st.key}
                type="button"
                disabled={!reachable}
                onClick={() => setStageIdx(idx)}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? role === 'CM'
                      ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                      : 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#7DD3FC]'
                    : reachable
                      ? 'border-[#22314B] bg-[#0F1829] text-slate-300 hover:border-slate-500'
                      : 'border-[#1A263D] bg-[#0B1220] text-slate-500 cursor-not-allowed'
                }`}
              >
                <span className="font-mono tabular-nums">{st.num}.</span>
                <span>{st.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Stage Surface */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-7">
        {stage.key === 'instruction' && (
          <div className="space-y-5">
            <div className="border-b border-[#22314B] pb-4">
              <p className="text-xs text-slate-400">
                From: <span className="text-slate-200">{path.instruction.fromName}</span> ({path.instruction.fromTitle}) ·{' '}
                <span className="font-mono tabular-nums">{formatDisplayDate(path.instruction.date)}</span>
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-white">
                {path.instruction.subject}
              </h3>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-slate-200 max-w-3xl">
              {path.instruction.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-4">
              <p className="text-xs font-semibold text-[#D4A448]">Your Mandate</p>
              <p className="mt-1 text-sm text-slate-200">{path.instruction.keyTask}</p>
            </div>
          </div>
        )}

        {stage.key === 'investigate' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Investigate Documents &amp; Ledger Excerpts</h3>
              <p className="mt-1 text-sm text-slate-300">{path.investigate.brief}</p>
            </div>

            {ledgerNote && (
              <div className="rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 p-4 text-sm text-[#BAE6FD]">
                <span className="font-semibold">Shared Company Ledger Handoff: </span>
                {ledgerNote}
              </div>
            )}

            <div className="space-y-4">
              {path.investigate.exhibits.map((ex) => (
                <article
                  key={ex.id}
                  className="rounded-lg border border-[#22314B] bg-[#090F1D] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-xs text-slate-400">
                        {ex.category} · <span className="font-mono tabular-nums">{formatDisplayDate(ex.date)}</span>
                      </p>
                      <h4 className="mt-0.5 text-base font-semibold text-white">{ex.title}</h4>
                    </div>
                    {ex.highlightFlag && (
                      <span
                        className={`text-xs font-medium ${
                          ex.highlightFlag === 'critical'
                            ? 'text-red-400'
                            : ex.highlightFlag === 'warning'
                              ? 'text-[#E7C878]'
                              : ex.highlightFlag === 'ok'
                                ? 'text-emerald-400'
                                : 'text-[#7DD3FC]'
                        }`}
                      >
                        {ex.highlightFlag === 'critical'
                          ? 'High-risk finding'
                          : ex.highlightFlag === 'warning'
                            ? 'Requires scrutiny'
                            : ex.highlightFlag === 'ok'
                              ? 'Verified record'
                              : 'Reference brief'}
                      </span>
                    )}
                  </div>

                  {ex.table && (
                    <div className="overflow-x-auto pt-1">
                      <table className="w-full min-w-[440px] text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#22314B] text-slate-400">
                            {ex.table.columns.map((c) => (
                              <th key={c} className="py-2 pr-4 font-medium">{c}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1A263D]">
                          {ex.table.rows.map((r, ri) => (
                            <tr key={ri}>
                              {r.map((cell, ci) => (
                                <td key={ci} className="py-2 pr-4 text-slate-200">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="space-y-2 text-sm text-slate-300">
                    {ex.body.map((b, bi) => (
                      <p key={bi}>{b}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {path.investigate.criticalQuestion && (
              <div className="rounded-lg border border-[#22314B] bg-[#0B1322] p-5 space-y-3">
                <p className="text-sm font-semibold text-white">
                  {path.investigate.criticalQuestion.question}
                </p>
                <div className="space-y-2">
                  {shuffleWithSeed(path.investigate.criticalQuestion.options, `${assignment.id}:${path.role}:critical`).map((opt) => {
                    const picked = doc.criticalQuestionOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(evaluation)}
                        onClick={() =>
                          setDoc((prev) => ({ ...prev, criticalQuestionOptionId: opt.id }))
                        }
                        className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                          picked
                            ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-white'
                            : 'border-[#22314B] bg-[#090F1D] text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <p>{opt.label}</p>
                        {picked && (CORP_DIFFICULTY_PROFILE.revealCriticalQaImmediately || Boolean(evaluation)) && (
                          <p className={`mt-1.5 text-xs ${opt.isBest ? 'text-emerald-300' : 'text-amber-300'}`}>
                            {opt.feedback}
                          </p>
                        )}
                        {picked && !CORP_DIFFICULTY_PROFILE.revealCriticalQaImmediately && !evaluation && (
                          <p className="mt-1.5 text-xs text-[#7DD3FC]">
                            Question recorded — evaluated in Stage 6 (Review).
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {stage.key === 'law' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Determine Applicable Law &amp; Sequence</h3>
              <p className="mt-1 text-sm text-slate-300">{path.law.prompt}</p>
            </div>

            {/* Searchable Law Selector (not free text) */}
            <div className="space-y-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={lawSearch}
                  onChange={(e) => setLawSearch(e.target.value)}
                  placeholder="Search sections, rules, or forms (e.g. Rule 8A, Sec. 164, INC-20A)..."
                  className="min-h-[42px] w-full rounded-lg border border-[#22314B] bg-[#090F1D] pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
                />
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {filteredLaws.map((ref) => {
                  const active = selectedLawIds.includes(ref.id);
                  return (
                    <button
                      key={ref.id}
                      type="button"
                      disabled={Boolean(evaluation)}
                      onClick={() => toggleLaw(ref.id)}
                      className={`flex items-start justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#D4A448] bg-[#D4A448]/10'
                          : 'border-[#22314B] bg-[#090F1D] hover:border-slate-500'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-white">{ref.citation}</span>
                          <span
                            className={`font-mono font-semibold ${
                              ref.status === 'VERIFIED' ? 'text-emerald-400' : 'text-amber-300'
                            }`}
                          >
                            {ref.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{ref.title}</p>
                      </div>
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          active
                            ? 'border-[#D4A448] bg-[#D4A448] text-[#090F1D]'
                            : 'border-slate-600'
                        }`}
                        aria-hidden="true"
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400">
                Selected: {selectedLawIds.length} provision(s) · Wrong/decoy selections reduce Legal Accuracy (no immediate fail).
              </p>
            </div>

            {/* Procedural Sequence Reorder */}
            <div className="space-y-3 border-t border-[#22314B] pt-5">
              <p className="text-sm font-medium text-white">{path.law.sequencePrompt}</p>
              <div className="space-y-2">
                {sequenceOrder.map((stepId, idx) => {
                  const step = path.law.sequenceSteps.find((s) => s.id === stepId);
                  if (!step) return null;
                  return (
                    <div
                      key={stepId}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#22314B] bg-[#090F1D] px-4 py-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#D4A448]">
                          {idx + 1}
                        </span>
                        <span className="text-sm text-slate-200">{step.label}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0 || Boolean(evaluation)}
                          onClick={() => moveStep(idx, -1)}
                          aria-label={`Move step ${idx + 1} up`}
                          className="flex h-8 w-8 items-center justify-center rounded border border-[#22314B] text-slate-300 hover:border-slate-500 disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === sequenceOrder.length - 1 || Boolean(evaluation)}
                          onClick={() => moveStep(idx, 1)}
                          aria-label={`Move step ${idx + 1} down`}
                          className="flex h-8 w-8 items-center justify-center rounded border border-[#22314B] text-slate-300 hover:border-slate-500 disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {stage.key === 'prepare' && (
          <DocumentWorkspace
            spec={path.prepare}
            value={doc}
            onChange={setDoc}
            readOnly={Boolean(evaluation)}
          />
        )}

        {stage.key === 'execute' && (
          <FilingSimulator
            spec={path.execute}
            value={exec}
            onChange={setExec}
            readOnly={Boolean(evaluation)}
          />
        )}

        {stage.key === 'review' && evaluation && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-5">
              <div>
                <p className="text-xs text-slate-400">
                  {path.review.mentorName} · {path.review.mentorTitle}
                </p>
                <h3 className="mt-1 flex items-center gap-2 text-2xl font-semibold text-white">
                  {evaluation.passed ? (
                    <ShieldCheck className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-6 w-6 text-red-400" aria-hidden="true" />
                  )}
                  <span>{evaluation.passed ? 'Passed — Ledger Updated' : 'Did Not Pass — Defect Logged'}</span>
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-slate-300">
                  {evaluation.passed ? path.review.passSummary : path.review.failSummary}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400">Total Score</p>
                <p
                  className={`font-mono text-3xl font-semibold tabular-nums ${
                    evaluation.passed ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {evaluation.total}/100
                </p>
                <p className="text-xs text-slate-400">
                  Pass: ≥ {PASS_TOTAL_THRESHOLD} total &amp; ≥ {PASS_RUBRIC_MIN} each
                </p>
              </div>
            </div>

            {/* 5 Independent Rubrics */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {(
                [
                  ['Legal Accuracy', evaluation.legalAccuracy, evaluation.notes.legalAccuracy],
                  ['Procedural Seq.', evaluation.proceduralSequence, evaluation.notes.proceduralSequence],
                  ['Document Accuracy', evaluation.documentAccuracy, evaluation.notes.documentAccuracy],
                  ['Deadline Accuracy', evaluation.deadlineAccuracy, evaluation.notes.deadlineAccuracy],
                  ['Final Compliance', evaluation.finalCompliance, evaluation.notes.finalCompliance],
                ] as const
              ).map(([label, score, note]) => {
                const ok = score >= PASS_RUBRIC_MIN;
                return (
                  <div
                    key={label}
                    className={`rounded-lg border p-3.5 ${
                      ok
                        ? 'border-[#22314B] bg-[#090F1D]'
                        : 'border-red-500/60 bg-red-950/20'
                    }`}
                  >
                    <p className="text-xs text-slate-400">{label}</p>
                    <p
                      className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                        ok ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {score}/20
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-slate-400">{note}</p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 rounded-lg border border-[#22314B] bg-[#090F1D] p-5 text-sm">
              <p className="font-semibold text-white">Statutory Rationale &amp; Deadline Note</p>
              <p className="text-slate-300">{path.law.rationale}</p>
              <p className="text-slate-400">{path.execute.deadlineExplanation}</p>
              <p className="border-t border-[#1A263D] pt-3 text-xs text-[#7DD3FC]">
                Cross-role ledger consequence: {path.review.crossRoleHandoff}
              </p>
            </div>

            {path.prepare.mode === 'draft' && (
              <div className="rounded-lg border border-[#22314B] bg-[#0B1322] p-4 text-xs">
                <p className="font-semibold text-slate-200">Model Answer Reference</p>
                <p className="mt-1.5 leading-relaxed text-slate-300">{path.prepare.modelAnswer}</p>
              </div>
            )}
            {path.prepare.mode === 'error-id' && (
              <div className="rounded-lg border border-[#22314B] bg-[#0B1322] p-4 text-xs">
                <p className="font-semibold text-slate-200">Model Fix Summary</p>
                <p className="mt-1.5 leading-relaxed text-slate-300">{path.prepare.modelFixSummary}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (stageIdx > 0 ? setStageIdx(stageIdx - 1) : onExit())}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#22314B] bg-[#0F1829] px-4 text-sm font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{stageIdx > 0 ? 'Previous Stage' : 'Dashboard'}</span>
        </button>

        {stageIdx < 4 && (
          <button
            type="button"
            disabled={!canGoNext}
            onClick={() => setStageIdx(stageIdx + 1)}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap transition-colors ${accentBtn}`}
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        {stageIdx === 4 && !evaluation && (
          <button
            type="button"
            onClick={handleSubmitForReview}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap transition-colors ${accentBtn}`}
          >
            <span>Submit for Review</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        {stageIdx === 5 && (
          <button
            type="button"
            onClick={onExit}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 text-sm font-semibold whitespace-nowrap transition-colors ${accentBtn}`}
          >
            <span>Return to Company Dashboard</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
};
