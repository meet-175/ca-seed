import React, { useEffect, useState } from 'react';
import { Calculator } from 'lucide-react';
import type {
  CalculationQuestion,
  CaseEngineMode,
  HintLevel,
} from '../../data/final/types';
import { HintLadder } from './HintLadder';
import { getEffectiveTolerance, parseNumericInput } from './scoring';
import { readLocalStorageJson, writeLocalStorageJson } from './storage';

export interface CalculationPanelProps {
  questions: CalculationQuestion[];
  /** Optional controlled inputs. Omit for standalone drop-in use inside any workbench. */
  values?: Record<string, string>;
  onChangeValue?: (questionId: string, rawValue: string) => void;
  /** Optional localStorage key when running uncontrolled. */
  storageKey?: string;
  /** Optional observer notified whenever inputs update (includes tolerance check counts). */
  onChange?: (summary: {
    values: Record<string, string>;
    correctCount: number;
    totalCount: number;
  }) => void;
  mode?: CaseEngineMode;
  unlockedHintLevels?: Record<string, HintLevel>;
  onUnlockHint?: (questionId: string, level: HintLevel) => void;
  hintPenalties?: readonly [number, number, number];
  readOnly?: boolean;
}

export const CalculationPanel: React.FC<CalculationPanelProps> = ({
  questions,
  values: controlledValues,
  onChangeValue,
  storageKey,
  onChange,
  mode = 'final',
  unlockedHintLevels,
  onUnlockHint,
  hintPenalties,
  readOnly = false,
}) => {
  const [internalValues, setInternalValues] = useState<Record<string, string>>(() => {
    if (!storageKey) return {};
    return readLocalStorageJson<Record<string, string>>(storageKey, {}).value;
  });

  useEffect(() => {
    if (controlledValues !== undefined || !storageKey) return;
    writeLocalStorageJson(storageKey, internalValues);
  }, [controlledValues, internalValues, storageKey]);

  if (questions.length === 0) return null;

  const activeValues = controlledValues ?? internalValues;
  const isInter = mode === 'inter';

  const handleValueUpdate = (questionId: string, rawValue: string) => {
    if (readOnly) return;
    const nextValues = { ...activeValues, [questionId]: rawValue };
    if (onChangeValue) {
      onChangeValue(questionId, rawValue);
    }
    if (controlledValues === undefined) {
      setInternalValues(nextValues);
    }
    if (onChange) {
      const correctCount = questions.filter((q) => {
        const parsed = parseNumericInput(nextValues[q.id]);
        if (parsed === null) return false;
        return Math.abs(parsed - q.expectedValue) <= getEffectiveTolerance(q) + 1e-9;
      }).length;
      onChange({
        values: nextValues,
        correctCount,
        totalCount: questions.length,
      });
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          <Calculator className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
          <span>
            {isInter ? 'Workings & Calculations' : 'Quantitative Working Schedules'}
          </span>
        </h2>
        <span className="text-xs font-mono text-slate-400 tabular-nums">
          {questions.filter((q) => parseNumericInput(activeValues[q.id]) !== null).length}{' '}
          / {questions.length} entered
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {questions.map((q) => {
          const raw = activeValues[q.id] ?? '';
          const parsed = parseNumericInput(raw);
          const hasInvalidText = raw.trim().length > 0 && parsed === null;

          return (
            <div
              key={q.id}
              className="p-5 rounded-xl border border-slate-800 bg-slate-900 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-400">
                  <span>{q.unitLabel}</span>
                  <span>
                    {parsed !== null
                      ? 'Saved'
                      : hasInvalidText
                        ? 'Enter valid number'
                        : 'Pending'}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-slate-100">{q.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{q.prompt}</p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor={`calc-input-${q.id}`}
                    className="block text-[11px] text-slate-400"
                  >
                    {q.formatHint}
                  </label>
                  <div className="flex items-center rounded-md border border-slate-700 bg-slate-950 focus-within:border-sky-400 overflow-hidden">
                    {q.prefix && (
                      <span className="px-3 text-xs font-mono text-slate-400 select-none">
                        {q.prefix}
                      </span>
                    )}
                    <input
                      id={`calc-input-${q.id}`}
                      type="text"
                      inputMode="decimal"
                      disabled={readOnly}
                      value={raw}
                      onChange={(e) => handleValueUpdate(q.id, e.target.value)}
                      placeholder="0.00"
                      className="w-full min-h-[42px] px-3 py-2 text-sm font-mono tabular-nums text-white placeholder:text-slate-600 bg-transparent focus:outline-none disabled:opacity-60"
                    />
                    {q.suffix && (
                      <span className="px-3 text-xs font-mono text-slate-400 select-none">
                        {q.suffix}
                      </span>
                    )}
                  </div>
                  {hasInvalidText && (
                    <p className="text-xs text-amber-300">
                      Please enter a numeric figure (digits and optional decimal point).
                    </p>
                  )}
                </div>

                {q.hints && (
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
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
