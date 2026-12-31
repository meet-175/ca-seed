import React, { useEffect, useState } from 'react';
import { Lightbulb, Lock } from 'lucide-react';
import type { HintLevel, ThreeLevelHints } from '../../data/final/types';
import { readLocalStorageJson, writeLocalStorageJson } from './storage';

export interface HintLadderProps {
  hints: ThreeLevelHints;
  /** Controlled highest unlocked level (0..3). Omit to use internal drop-in state. */
  unlockedLevel?: 0 | HintLevel;
  /** Controlled callback invoked when student reveals a level. */
  onUnlockLevel?: (nextLevel: HintLevel) => void;
  /** Optional localStorage key used when running uncontrolled in an existing workbench. */
  storageKey?: string;
  /** Optional score deduction labels for levels 1, 2, 3 (defaults to [1, 1, 2]). */
  penalties?: readonly [number, number, number];
  readOnly?: boolean;
  label?: string;
}

const HINT_META: {
  level: HintLevel;
  title: string;
  bodyKey: keyof ThreeLevelHints;
}[] = [
  { level: 1, title: 'Hint 1 — Where to look', bodyKey: 'level1' },
  { level: 2, title: 'Hint 2 — Concept & method', bodyKey: 'level2' },
  { level: 3, title: 'Hint 3 — Guided step-by-step clue', bodyKey: 'level3' },
];

export const HintLadder: React.FC<HintLadderProps> = ({
  hints,
  unlockedLevel: controlledLevel,
  onUnlockLevel,
  storageKey,
  penalties = [1, 1, 2],
  readOnly = false,
  label = 'Need a hand? Progressive Hints (3 Levels)',
}) => {
  const [internalLevel, setInternalLevel] = useState<0 | HintLevel>(() => {
    if (!storageKey) return 0;
    const saved = readLocalStorageJson<0 | HintLevel>(storageKey, 0).value;
    return saved === 1 || saved === 2 || saved === 3 ? saved : 0;
  });

  useEffect(() => {
    if (controlledLevel !== undefined || !storageKey) return;
    writeLocalStorageJson(storageKey, internalLevel);
  }, [controlledLevel, internalLevel, storageKey]);

  const activeLevel = controlledLevel !== undefined ? controlledLevel : internalLevel;
  const nextLevel = activeLevel < 3 ? ((activeLevel + 1) as HintLevel) : null;
  const nextPenalty = nextLevel ? penalties[nextLevel - 1] : 0;

  const handleRevealNext = () => {
    if (readOnly || !nextLevel) return;
    if (onUnlockLevel) {
      onUnlockLevel(nextLevel);
    }
    if (controlledLevel === undefined) {
      setInternalLevel(nextLevel);
    }
  };

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-200">
          <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-400 tabular-nums">
            {activeLevel}/3 unlocked
          </span>
          {nextLevel && !readOnly && (
            <button
              type="button"
              onClick={handleRevealNext}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-amber-500/40 bg-amber-950/35 text-amber-200 hover:bg-amber-950/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>
                Show Hint {nextLevel}
                {nextPenalty > 0 ? ` (−${nextPenalty} pt${nextPenalty === 1 ? '' : 's'})` : ''}
              </span>
            </button>
          )}
        </div>
      </div>

      {activeLevel > 0 && (
        <div className="space-y-2">
          {HINT_META.filter((m) => m.level <= activeLevel).map((meta) => (
            <div
              key={meta.level}
              className="p-3 rounded-md border border-amber-500/25 bg-amber-950/15 text-xs space-y-1"
            >
              <div className="font-mono font-semibold text-amber-300">{meta.title}</div>
              <p className="text-slate-200 leading-relaxed">{hints[meta.bodyKey]}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
