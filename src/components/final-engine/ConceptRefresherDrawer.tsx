import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import type { ConceptRefresherConfig } from '../../data/final/types';
import { readLocalStorageJson, writeLocalStorageJson } from './storage';

export interface ConceptRefresherDrawerProps {
  config: ConceptRefresherConfig;
  /** Controlled open-recorded boolean. Omit for standalone drop-in state. */
  hasOpened?: boolean;
  /** Invoked when student opens the refresher (records score deduction). */
  onOpenRefresher?: () => void;
  /** Optional localStorage key used when running standalone. */
  storageKey?: string;
  readOnly?: boolean;
}

export const ConceptRefresherCard: React.FC<ConceptRefresherDrawerProps> = ({
  config,
  hasOpened: controlledOpened,
  onOpenRefresher,
  storageKey,
  readOnly = false,
}) => {
  const [internalOpened, setInternalOpened] = useState<boolean>(() => {
    if (!storageKey) return false;
    return Boolean(readLocalStorageJson<boolean>(storageKey, false).value);
  });
  const [expanded, setExpanded] = useState<boolean>(false);

  useEffect(() => {
    if (controlledOpened !== undefined || !storageKey) return;
    writeLocalStorageJson(storageKey, internalOpened);
  }, [controlledOpened, internalOpened, storageKey]);

  const opened = controlledOpened !== undefined ? controlledOpened : internalOpened;
  const penalty = config.penaltyPoints ?? 3;

  const handleToggle = () => {
    if (!opened) {
      if (readOnly) return;
      if (onOpenRefresher) {
        onOpenRefresher();
      }
      if (controlledOpened === undefined) {
        setInternalOpened(true);
      }
      setExpanded(true);
      return;
    }
    setExpanded((prev) => !prev);
  };

  return (
    <div className="rounded-xl border border-sky-500/35 bg-sky-950/20 overflow-hidden">
      <div className="px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <BookOpen className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5 min-w-0">
            <div className="text-xs font-semibold text-white">
              Quick Concept Refresher — {config.title}
            </div>
            <p className="text-[11px] text-slate-300">
              {opened
                ? `Opened and recorded (${penalty > 0 ? `−${penalty} pts deducted once` : 'recorded'}). Review anytime during this attempt.`
                : `Optional plain-language recap. Opening this refresher is recorded (${penalty > 0 ? `−${penalty} pt score deduction` : 'no point deduction'}).`}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={!opened && readOnly}
          onClick={handleToggle}
          aria-expanded={opened && expanded}
          className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-md border border-sky-400/50 bg-sky-950/60 text-sky-200 hover:bg-sky-900/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
        >
          {opened ? (
            <>
              <span>{expanded ? 'Hide Refresher' : 'View Refresher'}</span>
              {expanded ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </>
          ) : (
            <span>
              Open Concept Refresher{penalty > 0 ? ` (−${penalty} pts)` : ''}
            </span>
          )}
        </button>
      </div>

      {opened && expanded && (
        <div className="px-4 pb-4 pt-3 border-t border-sky-500/25 bg-slate-950/75 space-y-3 text-xs">
          <p className="text-slate-200 leading-relaxed">{config.summary}</p>
          <ul className="space-y-1.5 text-slate-300">
            {config.keyPoints.map((pt, idx) => (
              <li key={idx} className="leading-relaxed">
                · {pt}
              </li>
            ))}
          </ul>
          {config.references && config.references.length > 0 && (
            <div className="pt-1 font-mono text-[11px] text-sky-300">
              References: {config.references.join(' · ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
