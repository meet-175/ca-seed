import React, { useEffect, useMemo, useState } from 'react';
import { FileCheck2, MessageSquareQuote, Scale } from 'lucide-react';
import type {
  CaseEngineMode,
  CaseExhibit,
  DecisionQuestion,
  DecisionResponse,
  HintLevel,
} from '../../data/final/types';
import { HintLadder } from './HintLadder';
import { readLocalStorageJson, shuffleIds, writeLocalStorageJson } from './storage';

export interface DecisionPanelProps {
  questions: DecisionQuestion[];
  /** Optional list of exhibits to cite. When omitted, citation UI is hidden for standalone drop-in use. */
  exhibits?: CaseExhibit[];
  flaggedExhibitIds?: string[];
  /** Optional controlled decision map. Omit to run standalone inside any workbench. */
  responses?: Record<string, DecisionResponse>;
  /** Optional pre-shuffled option order map. Generated once on mount when omitted. */
  optionOrderMap?: Record<string, string[]>;
  onSelectOption?: (questionId: string, optionId: string) => void;
  onToggleCitedExhibit?: (questionId: string, exhibitId: string) => void;
  /** Optional localStorage key used when running standalone. */
  storageKey?: string;
  /** Optional observer fired on change (no correctness feedback is shown in UI until Debrief). */
  onChange?: (responses: Record<string, DecisionResponse>) => void;
  mode?: CaseEngineMode;
  unlockedHintLevels?: Record<string, HintLevel>;
  onUnlockHint?: (questionId: string, level: HintLevel) => void;
  hintPenalties?: readonly [number, number, number];
  readOnly?: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const DecisionPanel: React.FC<DecisionPanelProps> = ({
  questions,
  exhibits = [],
  flaggedExhibitIds = [],
  responses: controlledResponses,
  optionOrderMap: controlledOrderMap,
  onSelectOption,
  onToggleCitedExhibit,
  storageKey,
  onChange,
  mode = 'final',
  unlockedHintLevels,
  onUnlockHint,
  hintPenalties,
  readOnly = false,
}) => {
  const [internalState, setInternalState] = useState<{
    responses: Record<string, DecisionResponse>;
    optionOrderMap: Record<string, string[]>;
  }>(() => {
    const fallbackOrder: Record<string, string[]> = {};
    for (const q of questions) {
      fallbackOrder[q.id] = shuffleIds(q.options.map((o) => o.id));
    }
    if (!storageKey) {
      return { responses: {}, optionOrderMap: fallbackOrder };
    }
    const loaded = readLocalStorageJson<{
      responses?: Record<string, DecisionResponse>;
      optionOrderMap?: Record<string, string[]>;
    }>(storageKey, {}).value;
    const mergedOrder = { ...fallbackOrder };
    for (const q of questions) {
      const savedOrder = loaded.optionOrderMap?.[q.id];
      const validIds = new Set(q.options.map((o) => o.id));
      if (
        Array.isArray(savedOrder) &&
        savedOrder.length === q.options.length &&
        savedOrder.every((id) => validIds.has(id))
      ) {
        mergedOrder[q.id] = savedOrder;
      }
    }
    return {
      responses: loaded.responses ?? {},
      optionOrderMap: mergedOrder,
    };
  });

  useEffect(() => {
    if (controlledResponses !== undefined || !storageKey) return;
    writeLocalStorageJson(storageKey, internalState);
  }, [controlledResponses, internalState, storageKey]);

  const flaggedSet = useMemo(() => new Set(flaggedExhibitIds), [flaggedExhibitIds]);

  if (questions.length === 0) return null;

  const activeResponses = controlledResponses ?? internalState.responses;
  const activeOrderMap = controlledOrderMap ?? internalState.optionOrderMap;
  const isInter = mode === 'inter';
  const showCitationBlock = exhibits.length > 0;

  const handlePickOption = (questionId: string, optionId: string) => {
    if (readOnly) return;
    if (onSelectOption) {
      onSelectOption(questionId, optionId);
    }
    if (controlledResponses === undefined) {
      const existing = activeResponses[questionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      const nextResponses: Record<string, DecisionResponse> = {
        ...activeResponses,
        [questionId]: { ...existing, selectedOptionId: optionId },
      };
      setInternalState((prev) => ({ ...prev, responses: nextResponses }));
      onChange?.(nextResponses);
    } else if (onChange) {
      const existing = activeResponses[questionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      onChange({
        ...activeResponses,
        [questionId]: { ...existing, selectedOptionId: optionId },
      });
    }
  };

  const handleToggleCite = (questionId: string, exhibitId: string) => {
    if (readOnly) return;
    if (onToggleCitedExhibit) {
      onToggleCitedExhibit(questionId, exhibitId);
    }
    if (controlledResponses === undefined) {
      const existing = activeResponses[questionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      const exists = existing.citedExhibitIds.includes(exhibitId);
      const nextCited = exists
        ? existing.citedExhibitIds.filter((id) => id !== exhibitId)
        : [...existing.citedExhibitIds, exhibitId];
      const nextResponses: Record<string, DecisionResponse> = {
        ...activeResponses,
        [questionId]: { ...existing, citedExhibitIds: nextCited },
      };
      setInternalState((prev) => ({ ...prev, responses: nextResponses }));
      onChange?.(nextResponses);
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          <Scale className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
          <span>{isInter ? 'Your Audit Decisions' : 'Professional Judgement Decisions'}</span>
        </h2>
        <span className="text-xs text-slate-400">
          {showCitationBlock
            ? isInter
              ? 'Pick one answer and tag at least one supporting document · Results appear in the final review'
              : 'Select one option and cite at least one supporting exhibit · Feedback is shown in Debrief'
            : 'Select one option · Feedback is shown in Debrief'}
        </span>
      </div>

      <div className="space-y-5">
        {questions.map((q) => {
          const response: DecisionResponse = activeResponses[q.id] ?? {
            selectedOptionId: null,
            citedExhibitIds: [],
          };
          const order = activeOrderMap[q.id] ?? q.options.map((o) => o.id);
          const orderedOptions = order
            .map((id) => q.options.find((o) => o.id === id))
            .filter((o): o is (typeof q.options)[number] => Boolean(o));

          const citedSet = new Set(response.citedExhibitIds);
          const missingCitation =
            showCitationBlock &&
            q.relevantExhibitIds.length > 0 &&
            Boolean(response.selectedOptionId) &&
            response.citedExhibitIds.length === 0;
          const isComplete =
            Boolean(response.selectedOptionId) &&
            (!showCitationBlock ||
              q.relevantExhibitIds.length === 0 ||
              response.citedExhibitIds.length > 0);

          return (
            <article
              key={q.id}
              className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden"
            >
              {/* Question Header */}
              <div className="p-5 border-b border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-slate-400">{q.title}</span>
                  <span
                    className={
                      isComplete
                        ? 'text-sky-300 font-semibold'
                        : missingCitation
                          ? 'text-amber-300'
                          : 'text-slate-500'
                    }
                  >
                    {isComplete
                      ? showCitationBlock && response.citedExhibitIds.length > 0
                        ? `Recorded · ${response.citedExhibitIds.length} ${isInter ? 'doc' : 'exhibit'}${response.citedExhibitIds.length > 1 ? 's' : ''} tagged`
                        : 'Recorded'
                      : missingCitation
                        ? isInter
                          ? 'Pick at least 1 supporting document'
                          : 'Attach at least 1 supporting exhibit'
                        : 'Waiting for your choice'}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{q.context}</p>

                {/* Optional Confrontation Transcript */}
                {q.dialogue && q.dialogue.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                      <MessageSquareQuote
                        className="w-3.5 h-3.5 text-amber-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {isInter ? 'Client Discussion' : 'Management Meeting Transcript'}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {q.dialogue.map((turn, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1"
                        >
                          <div className="text-xs font-semibold text-amber-300">
                            {turn.speaker}{' '}
                            <span className="font-normal text-slate-400">
                              · {turn.role}
                            </span>
                          </div>
                          <p className="text-sm italic text-slate-200 leading-relaxed">
                            {turn.statement}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <h3 className="text-sm font-semibold text-white pt-1">{q.prompt}</h3>
              </div>

              {/* 4 Shuffled Plausible Options */}
              <div
                className="p-5 space-y-2.5"
                role="radiogroup"
                aria-label={q.title}
              >
                {orderedOptions.map((opt, idx) => {
                  const isSelected = response.selectedOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={readOnly}
                      onClick={() => handlePickOption(q.id, opt.id)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isSelected
                          ? 'border-sky-400 bg-sky-950/35 text-white'
                          : 'border-slate-800 bg-slate-950 text-slate-200 hover:border-slate-600'
                      } ${readOnly ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? 'bg-sky-400 border-sky-300 text-slate-950'
                              : 'bg-slate-900 border-slate-700 text-slate-300'
                          }`}
                        >
                          {OPTION_LETTERS[idx] ?? idx + 1}
                        </span>
                        <span className="text-sm leading-relaxed">{opt.text}</span>
                      </div>
                    </button>
                  );
                })}

                {q.hints && (
                  <div className="pt-2">
                    <HintLadder
                      hints={q.hints}
                      unlockedLevel={unlockedHintLevels?.[q.id]}
                      onUnlockLevel={
                        onUnlockHint ? (lvl) => onUnlockHint(q.id, lvl) : undefined
                      }
                      storageKey={storageKey ? `${storageKey}_hint_${q.id}` : undefined}
                      penalties={hintPenalties}
                      readOnly={readOnly}
                    />
                  </div>
                )}
              </div>

              {/* Supporting Exhibit Citations */}
              {showCitationBlock && (
                <div className="px-5 py-4 border-t border-slate-800 bg-slate-950/60 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                      <FileCheck2
                        className="w-3.5 h-3.5 text-sky-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {isInter
                          ? 'Supporting Documents (tag at least one document)'
                          : 'Supporting Exhibits Required (select at least one exhibit)'}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      {response.citedExhibitIds.length} selected
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {exhibits.map((ex) => {
                      const isCited = citedSet.has(ex.id);
                      const isFlagged = flaggedSet.has(ex.id);

                      return (
                        <button
                          key={ex.id}
                          type="button"
                          disabled={readOnly}
                          onClick={() => handleToggleCite(q.id, ex.id)}
                          aria-pressed={isCited}
                          className={`text-left px-3 py-2.5 min-h-[44px] rounded-md border text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                            isCited
                              ? 'border-sky-400 bg-sky-950/40 text-sky-100'
                              : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600'
                          } ${readOnly ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono">
                            <span className="font-semibold text-white">{ex.code}</span>
                            <span className="text-[11px] text-amber-300">
                              {isFlagged ? 'Flagged' : ''}
                            </span>
                          </div>
                          <div className="truncate text-slate-300 mt-0.5">
                            {ex.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {missingCitation && (
                    <p className="text-xs text-amber-300">
                      {isInter
                        ? 'Please tag at least one document that backs up your answer.'
                        : 'Citation required: attach at least one exhibit to substantiate your judgement.'}
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
