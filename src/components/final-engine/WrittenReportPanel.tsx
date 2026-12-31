import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FilePenLine,
} from 'lucide-react';
import type {
  CaseEngineMode,
  HintLevel,
  WrittenQuestion,
  WrittenResponseState,
} from '../../data/final/types';
import { HintLadder } from './HintLadder';
import { evaluateWrittenQuestionLock } from './scoring';
import { readLocalStorageJson, writeLocalStorageJson } from './storage';

export interface WrittenReportPanelProps {
  questions: WrittenQuestion[];
  /** Optional controlled responses map. Omit for standalone drop-in use inside any workbench. */
  responses?: Record<string, WrittenResponseState>;
  onUpdateAnswer?: (questionId: string, answerText: string) => void;
  onSubmitAnswer?: (questionId: string) => void;
  onToggleRubricPoint?: (questionId: string, rubricId: string) => void;
  onConfirmSelfAssessment?: (questionId: string, confirmed: boolean) => void;
  /** Optional localStorage key when running uncontrolled. */
  storageKey?: string;
  /** Optional observer notifying parent workbenches of rubric points without replacing state. */
  onChange?: (summary: {
    responses: Record<string, WrittenResponseState>;
    earnedPoints: number;
    maxPoints: number;
    allConfirmed: boolean;
  }) => void;
  mode?: CaseEngineMode;
  unlockedHintLevels?: Record<string, HintLevel>;
  onUnlockHint?: (questionId: string, level: HintLevel) => void;
  hintPenalties?: readonly [number, number, number];
  lockedForDebrief?: boolean;
}

const DEFAULT_RESPONSE: WrittenResponseState = {
  answerText: '',
  submitted: false,
  checkedRubricIds: [],
  selfAssessmentConfirmed: false,
};

export const WrittenReportPanel: React.FC<WrittenReportPanelProps> = ({
  questions,
  responses: controlledResponses,
  onUpdateAnswer,
  onSubmitAnswer,
  onToggleRubricPoint,
  onConfirmSelfAssessment,
  storageKey,
  onChange,
  mode = 'final',
  unlockedHintLevels,
  onUnlockHint,
  hintPenalties,
  lockedForDebrief = false,
}) => {
  const [internalResponses, setInternalResponses] = useState<
    Record<string, WrittenResponseState>
  >(() => {
    if (!storageKey) return {};
    return readLocalStorageJson<Record<string, WrittenResponseState>>(storageKey, {}).value;
  });

  useEffect(() => {
    if (controlledResponses !== undefined || !storageKey) return;
    writeLocalStorageJson(storageKey, internalResponses);
  }, [controlledResponses, internalResponses, storageKey]);

  const activeResponses = controlledResponses ?? internalResponses;
  const isInter = mode === 'inter';

  const emitSummary = (nextResponses: Record<string, WrittenResponseState>) => {
    if (!onChange) return;
    let earnedPoints = 0;
    let maxPoints = 0;
    let allConfirmed = questions.length > 0;

    for (const q of questions) {
      const r = nextResponses[q.id] ?? DEFAULT_RESPONSE;
      const checked = new Set(r.checkedRubricIds);
      const lock = evaluateWrittenQuestionLock(q, r.answerText);
      let qRawEarned = 0;
      for (const pt of q.rubric) {
        maxPoints += pt.maxPoints;
        if (r.submitted && checked.has(pt.id)) {
          qRawEarned += pt.maxPoints;
        }
      }
      if (r.submitted) {
        earnedPoints += Math.min(qRawEarned, lock.keyTermCoverageCap, lock.wordCountCap);
      }
      if (!r.submitted || !r.selfAssessmentConfirmed) {
        allConfirmed = false;
      }
    }

    onChange({
      responses: nextResponses,
      earnedPoints,
      maxPoints,
      allConfirmed,
    });
  };

  const updateField = (
    questionId: string,
    updater: (prev: WrittenResponseState) => WrittenResponseState
  ) => {
    const current = activeResponses[questionId] ?? DEFAULT_RESPONSE;
    const updated = updater(current);
    const nextResponses = { ...activeResponses, [questionId]: updated };
    if (controlledResponses === undefined) {
      setInternalResponses(nextResponses);
    }
    emitSummary(nextResponses);
  };

  const handleUpdateText = (questionId: string, answerText: string) => {
    if (lockedForDebrief) return;
    onUpdateAnswer?.(questionId, answerText);
    if (controlledResponses === undefined || onChange) {
      updateField(questionId, (prev) => ({ ...prev, answerText }));
    }
  };

  const handleSubmit = (questionId: string) => {
    if (lockedForDebrief) return;
    onSubmitAnswer?.(questionId);
    if (controlledResponses === undefined || onChange) {
      updateField(questionId, (prev) =>
        prev.answerText.trim() ? { ...prev, submitted: true } : prev
      );
    }
  };

  const handleToggleRubric = (questionId: string, rubricId: string) => {
    if (lockedForDebrief) return;
    onToggleRubricPoint?.(questionId, rubricId);
    if (controlledResponses === undefined || onChange) {
      updateField(questionId, (prev) => {
        const exists = prev.checkedRubricIds.includes(rubricId);
        return {
          ...prev,
          checkedRubricIds: exists
            ? prev.checkedRubricIds.filter((id) => id !== rubricId)
            : [...prev.checkedRubricIds, rubricId],
        };
      });
    }
  };

  const handleConfirm = (questionId: string, confirmed: boolean) => {
    if (lockedForDebrief) return;
    onConfirmSelfAssessment?.(questionId, confirmed);
    if (controlledResponses === undefined || onChange) {
      updateField(questionId, (prev) => ({
        ...prev,
        selfAssessmentConfirmed: confirmed,
      }));
    }
  };

  return (
    <section className="space-y-6">
      {questions.map((q) => {
        const resp: WrittenResponseState = activeResponses[q.id] ?? DEFAULT_RESPONSE;
        const lock = evaluateWrittenQuestionLock(q, resp.answerText);
        const words = lock.wordCount;
        const keyTermChecks = resp.submitted ? lock.keyTermChecks : [];
        const missingTerms = keyTermChecks.filter((k) => !k.met);
        const coveredTerms = keyTermChecks.filter((k) => k.met);

        const maxRubricPoints = q.rubric.reduce((sum, r) => sum + r.maxPoints, 0);
        const checkedSet = new Set(resp.checkedRubricIds);
        const rawRubricEarned = q.rubric.reduce(
          (sum, r) => (checkedSet.has(r.id) ? sum + r.maxPoints : sum),
          0
        );
        const earnedRubricPoints = Math.min(
          rawRubricEarned,
          lock.keyTermCoverageCap,
          lock.wordCountCap
        );

        return (
          <article
            key={q.id}
            className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-800 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                <span className="inline-flex items-center gap-2 text-sky-300 font-semibold">
                  <FilePenLine className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isInter ? 'Written Answer' : 'Written Audit Report'}</span>
                </span>
                <span className="tabular-nums">
                  {resp.submitted
                    ? `Self-Assessment · ${earnedRubricPoints} / ${maxRubricPoints} rubric pts`
                    : `${words}${lock.minWordCount > 0 ? ` / ${lock.minWordCount} min` : ''} words${q.recommendedWords ? ` · Guide: ${q.recommendedWords}` : ''}`}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-white">{q.title}</h2>
              <p className="text-sm text-slate-200 leading-relaxed">{q.prompt}</p>
              <p className="text-xs text-slate-400">{q.guidanceNote}</p>
            </div>

            {!resp.submitted ? (
              /* DRAFTING VIEW */
              <div className="p-5 space-y-4">
                <label htmlFor={`written-answer-${q.id}`} className="sr-only">
                  {q.title}
                </label>
                <textarea
                  id={`written-answer-${q.id}`}
                  rows={10}
                  disabled={lockedForDebrief}
                  value={resp.answerText}
                  onChange={(e) => handleUpdateText(q.id, e.target.value)}
                  placeholder={
                    isInter
                      ? 'Write your answer clearly in plain points, citing key facts, numbers, and audit rules...'
                      : 'Write your formal CA Final audit memorandum here, citing Standards on Auditing, quantified misstatements, and governance actions...'
                  }
                  className="w-full p-4 text-sm text-slate-100 placeholder:text-slate-500 bg-slate-950 border border-slate-700 rounded-lg leading-relaxed focus:outline-none focus:border-sky-400 disabled:opacity-60"
                />

                {q.hints && (
                  <HintLadder
                    hints={q.hints}
                    unlockedLevel={unlockedHintLevels?.[q.id]}
                    onUnlockLevel={
                      onUnlockHint ? (lvl) => onUnlockHint(q.id, lvl) : undefined
                    }
                    storageKey={storageKey ? `${storageKey}_hint_${q.id}` : undefined}
                    penalties={hintPenalties}
                    readOnly={lockedForDebrief}
                  />
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs text-slate-400">
                    {isInter
                      ? 'After you submit, you will see the sample answer, key points check, and scoring checklist.'
                      : 'After submission, the Model Answer, missing key-term check, and point-wise Self-Assessment rubric will appear.'}
                  </p>
                  <button
                    type="button"
                    disabled={lockedForDebrief || resp.answerText.trim().length === 0}
                    onClick={() => handleSubmit(q.id)}
                    className={`min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                      resp.answerText.trim().length > 0 && !lockedForDebrief
                        ? 'bg-sky-400 hover:bg-sky-300 text-slate-950 cursor-pointer'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Submit Written Answer
                  </button>
                </div>
              </div>
            ) : (
              /* POST-SUBMISSION SELF-ASSESSMENT VIEW */
              <div className="p-5 space-y-6">
                <div className="p-4 rounded-lg border border-amber-400/40 bg-amber-950/25 flex items-start gap-3">
                  <ClipboardCheck
                    className="w-5 h-5 text-amber-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 text-xs">
                    <div className="font-semibold text-amber-200">
                      Self-Assessment — Grade Your Written Response Honestly
                    </div>
                    <p className="text-amber-100/80 leading-relaxed">
                      {isInter
                        ? 'Compare your answer side by side with the sample answer below. Tick only the checklist points that you genuinely wrote.'
                        : 'Written responses are evaluated by structured self-assessment. Compare your submitted answer against the Model Answer below, review any flagged missing key terms, and tick only the rubric points you genuinely covered.'}
                    </p>
                  </div>
                </div>

                {/* Key Term Coverage Check */}
                <div className="p-4 rounded-lg border border-slate-800 bg-slate-950 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-100">
                      Automated Key-Term Scan
                    </span>
                    <span className="font-mono text-slate-400 tabular-nums">
                      {coveredTerms.length} of {keyTermChecks.length} key terms detected
                    </span>
                  </div>

                  {missingTerms.length > 0 ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Missing Key Terms Flagged:</span>
                      </div>
                      <p className="text-xs font-mono text-rose-200 leading-relaxed">
                        {missingTerms.map((m) => m.term).join(' · ')}
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>All expected key terms were detected in your response.</span>
                    </div>
                  )}

                  {coveredTerms.length > 0 && (
                    <p className="text-xs text-slate-400 font-mono">
                      Detected: {coveredTerms.map((c) => c.term).join(' · ')}
                    </p>
                  )}
                </div>

                {/* Side-by-Side Comparison */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg border border-slate-800 bg-slate-950 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                      <span className="font-semibold text-slate-200">
                        Your Submitted Answer
                      </span>
                      <span className="tabular-nums">{words} words</span>
                    </div>
                    <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                      {resp.answerText}
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border border-sky-500/35 bg-sky-950/15 space-y-2.5">
                    <div className="text-xs font-mono font-semibold text-sky-300">
                      {isInter ? 'Model Answer (Reference Solution)' : 'Model Answer (ICAI Examiner Standard)'}
                    </div>
                    <div className="space-y-2.5 text-sm text-slate-100 leading-relaxed">
                      {q.modelAnswer.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Point-Wise Self-Assessment Rubric */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      Point-Wise Self-Assessment Rubric
                    </h3>
                    <span className="text-xs font-mono text-sky-300 tabular-nums">
                      Self-Assessed Score: {earnedRubricPoints} / {maxRubricPoints} pts
                      {rawRubricEarned > earnedRubricPoints
                        ? ` (capped from ${rawRubricEarned} · key-term cap ${lock.keyTermCoverageCap}, length cap ${lock.wordCountCap})`
                        : ''}
                    </span>
                  </div>

                  {!lock.meetsMinWordCount && (
                    <div className="p-3 rounded-lg border border-amber-500/40 bg-amber-950/25 text-xs text-amber-200 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
                      <span>
                        Minimum {lock.minWordCount} words required to unlock rubric checkboxes ({words}/{lock.minWordCount} written). Short answers are capped at {lock.wordCountCap} / {maxRubricPoints} pts.
                      </span>
                    </div>
                  )}

                  <div className="rounded-lg border border-slate-800 divide-y divide-slate-800 bg-slate-950">
                    {q.rubric.map((point) => {
                      const status = lock.rubricPointStatuses.find((s) => s.rubricPointId === point.id);
                      const isUnlocked = status ? status.checkboxUnlocked : true;
                      const isDisabled = lockedForDebrief || !isUnlocked;
                      const isChecked = checkedSet.has(point.id);
                      return (
                        <label
                          key={point.id}
                          className={`p-4 flex items-start gap-3.5 transition-colors ${
                            isDisabled
                              ? 'opacity-65 cursor-not-allowed'
                              : 'hover:bg-slate-900/70 cursor-pointer'
                          }`}
                        >
                          <input
                            type="checkbox"
                            disabled={isDisabled}
                            checked={isChecked}
                            onChange={() => {
                              if (!isDisabled) handleToggleRubric(q.id, point.id);
                            }}
                            className="mt-1 w-4 h-4 rounded border-slate-600 bg-slate-900 text-sky-400 focus:ring-sky-400 shrink-0 disabled:opacity-50"
                          />
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-slate-100">
                                {point.criterion}
                              </span>
                              <span className="text-xs font-mono text-slate-400 tabular-nums">
                                +{point.maxPoints} pts
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">
                              {point.detail}
                            </p>
                            {!isUnlocked && (
                              <p className="text-xs font-mono text-amber-300">
                                Locked:{' '}
                                {!lock.meetsMinWordCount
                                  ? `need ${lock.minWordCount - words} more word(s)`
                                  : ''}
                                {!lock.meetsMinWordCount && status && !status.termsMet ? ' · ' : ''}
                                {status && !status.termsMet
                                  ? `missing required term(s): ${status.missingTerms.join(', ')}`
                                  : ''}
                              </p>
                            )}
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  <label
                    className={`p-4 rounded-lg border flex items-start gap-3 text-xs ${
                      resp.selfAssessmentConfirmed
                        ? 'border-emerald-500/45 bg-emerald-950/20 text-emerald-100'
                        : 'border-slate-700 bg-slate-950 text-slate-200'
                    } ${lockedForDebrief ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <input
                      type="checkbox"
                      disabled={lockedForDebrief}
                      checked={resp.selfAssessmentConfirmed}
                      onChange={(e) => handleConfirm(q.id, e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-slate-600 bg-slate-900 text-emerald-400 focus:ring-emerald-400 shrink-0"
                    />
                    <span>
                      I confirm this is my honest <strong>self-assessment</strong> against the Model Answer and point-wise rubric.
                    </span>
                  </label>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
};
