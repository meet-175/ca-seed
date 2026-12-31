import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  KeyRound,
  ListChecks,
} from 'lucide-react';
import { TimeTokenLogEntry } from '../types/desk';
import { SeniorGuidance } from '../utils/seniorGuide';
import { CharacterAvatar } from './CharacterAvatar';

interface SeniorGuideBarProps {
  guidance: SeniorGuidance;
  deskNotice: string;
  sa200Pillar: string;
  hintUnlocked: boolean;
  timeTokens: number;
  timeTokenHistory: TimeTokenLogEntry[];
  onUnlockHint: () => void;
  onAction: () => void;
  onOpenHowToPlay: () => void;
}

function formatLogClock(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export function SeniorGuideBar({
  guidance,
  deskNotice,
  sa200Pillar,
  hintUnlocked,
  timeTokens,
  timeTokenHistory,
  onUnlockHint,
  onAction,
  onOpenHowToPlay,
}: SeniorGuideBarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showTokenHistory, setShowTokenHistory] = useState(false);

  const completedSteps = guidance.steps.filter((s) => s.done).length;
  const totalSpent = timeTokenHistory.reduce(
    (sum, item) => (item.delta < 0 ? sum + Math.abs(item.delta) : sum),
    0
  );
  const totalEarned = timeTokenHistory.reduce(
    (sum, item) => (item.delta > 0 ? sum + item.delta : sum),
    0
  );

  if (collapsed) {
    return (
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 pt-3">
        <div className="px-3.5 py-2 rounded-md bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <CharacterAvatar
              characterId="arjun-manager"
              size="xs"
              tone="emerald"
            />
            <span className="text-xs font-semibold text-[#0F2942] whitespace-nowrap">
              Arjun Nair · Audit Senior
            </span>
            <span className="text-xs text-slate-400">·</span>
            <span className="font-mono text-[11px] font-semibold text-[#0F766E] whitespace-nowrap">
              {guidance.wpCode} ({guidance.saStandard})
            </span>
            <span className="text-xs text-slate-600 truncate">
              {hintUnlocked
                ? guidance.headline
                : `${completedSteps}/${guidance.steps.length} steps completed`}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setCollapsed(false);
                setShowTokenHistory(true);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap font-mono tabular-nums"
            >
              <Clock className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>
                Token History
                {timeTokenHistory.length > 0 ? ` (${timeTokenHistory.length})` : ''}
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenHowToPlay}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>How to Play</span>
            </button>
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-[#0F2942] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>Show Senior</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Audit Senior Step-by-Step Guide"
      className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 pt-3"
    >
      <div className="rounded-lg bg-white border border-slate-200 shadow-xs overflow-hidden">
        {/* Main Coaching Row */}
        <div className="px-4 py-3 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <CharacterAvatar
              characterId="arjun-manager"
              size="sm"
              tone="emerald"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono">
                <span className="font-semibold text-[#0F2942]">
                  Arjun Nair · Audit Senior
                </span>
                <span className="text-slate-300">/</span>
                <span className="font-semibold text-[#0F766E]">
                  {guidance.wpCode} · {guidance.saStandard} · Step{' '}
                  {guidance.stepNumber} of {guidance.totalSteps}
                </span>
                <span className="text-slate-300 hidden sm:inline">/</span>
                <span className="text-slate-500 hidden sm:inline">
                  {sa200Pillar}
                </span>
              </div>

              {guidance.consequenceAlert && (
                <div className="mt-1.5 px-2.5 py-1.5 rounded border border-amber-300 bg-amber-50 text-[11px] text-amber-950 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#B45309] shrink-0" aria-hidden="true" />
                  <span>{guidance.consequenceAlert}</span>
                </div>
              )}

              {hintUnlocked ? (
                <>
                  <h2 className="mt-1 text-sm font-semibold text-[#0F172A] leading-snug">
                    {guidance.headline}
                  </h2>
                  <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                    {guidance.advice}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#0F766E] font-medium">
                    Senior Note: {guidance.sa200Tip}
                  </p>
                </>
              ) : (
                <div className="mt-1.5">
                  <p className="text-xs text-slate-700">
                    Work through <strong>{guidance.wpCode}</strong> independently
                    to conserve Time Tokens — or ask Arjun Nair to walk you
                    through every step on this working paper for{' '}
                    <strong>1 Time Token</strong> ({timeTokens} left).
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0 lg:pt-0.5">
            {!hintUnlocked ? (
              <button
                type="button"
                disabled={timeTokens <= 0}
                onClick={onUnlockHint}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  timeTokens > 0
                    ? 'bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ask Arjun for Step Guide (−1 Token)</span>
              </button>
            ) : (
              guidance.actionLabel && (
                <button
                  type="button"
                  onClick={onAction}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{guidance.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )
            )}

            {hintUnlocked && (
              <button
                type="button"
                onClick={() => setShowChecklist((v) => !v)}
                aria-expanded={showChecklist}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  showChecklist
                    ? 'bg-slate-100 border-slate-300 text-[#0F2942] font-semibold'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  Steps ({completedSteps}/{guidance.steps.length})
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowTokenHistory((v) => !v)}
              aria-expanded={showTokenHistory}
              aria-controls="senior-token-history-panel"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                showTokenHistory
                  ? 'bg-slate-100 border-slate-300 text-[#0F2942] font-semibold'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>
                Time Token History
                {timeTokenHistory.length > 0 ? ` (${timeTokenHistory.length})` : ''}
              </span>
              {showTokenHistory ? (
                <ChevronUp className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenHowToPlay}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>How to Play</span>
            </button>

            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Minimize Audit Senior guide"
              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs text-slate-500 hover:text-[#0F2942] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Hide</span>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Expandable Working Paper Step Checklist */}
        {hintUnlocked && showChecklist && (
          <div className="px-4 py-3 bg-[#F8FAFC] border-t border-slate-200">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
              {guidance.wpCode} Procedure Checklist — Track Every Required Step
            </p>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5">
              {guidance.steps.map((step, idx) => {
                const isCurrent =
                  !step.done &&
                  guidance.steps.findIndex((s) => !s.done) === idx;
                return (
                  <li
                    key={step.id}
                    className={`flex items-start gap-2 text-xs py-1 px-2 rounded ${
                      isCurrent
                        ? 'bg-white border border-slate-200 text-[#0F172A] font-medium'
                        : step.done
                        ? 'text-slate-500'
                        : 'text-slate-600'
                    }`}
                  >
                    {step.done ? (
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                          isCurrent ? 'text-[#0F2942]' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span className={step.done ? 'line-through' : ''}>
                      <span className="font-mono text-[11px] text-slate-400 mr-1.5">
                        {idx + 1}.
                      </span>
                      {step.label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Collapsible Time Token History Log */}
        {showTokenHistory && (
          <div
            id="senior-token-history-panel"
            className="px-4 py-3 bg-[#F8FAFC] border-t border-slate-200 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                Time Token History — Engagement Audit Trail
              </p>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tabular-nums">
                <span className="text-slate-600">
                  Spent:{' '}
                  <strong className="text-[#991B1B]">−{totalSpent}</strong>
                </span>
                {totalEarned > 0 && (
                  <span className="text-slate-600">
                    Bonus:{' '}
                    <strong className="text-[#059669]">+{totalEarned}</strong>
                  </span>
                )}
                <span className="text-slate-600">
                  Remaining:{' '}
                  <strong className="text-[#0F2942]">{timeTokens}</strong>
                </span>
              </div>
            </div>

            {timeTokenHistory.length === 0 ? (
              <p className="text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5">
                No Time Tokens spent yet. Unlocking Arjun’s step guides, opening the SA Rulebook, or running fieldwork procedures will appear here with the exact audit day and working paper.
              </p>
            ) : (
              <ul className="max-h-52 overflow-y-auto divide-y divide-slate-200/80 bg-white border border-slate-200 rounded-md">
                {timeTokenHistory.map((entry) => {
                  const isEarned = entry.delta > 0;
                  const clockStr = formatLogClock(entry.timestamp);
                  return (
                    <li
                      key={entry.id}
                      className="px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 text-xs"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] tabular-nums">
                          <span className="font-semibold text-[#0F2942]">
                            Day {entry.auditDay}
                          </span>
                          {clockStr && (
                            <>
                              <span className="text-slate-300">·</span>
                              <span className="text-slate-500">{clockStr}</span>
                            </>
                          )}
                          <span className="text-slate-300">·</span>
                          <span className="font-semibold text-[#0F766E]">
                            {entry.wpId} ({entry.saStandard})
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 leading-snug">
                          {entry.reason}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 font-mono text-[11px] tabular-nums">
                        <span
                          className={`font-semibold px-2 py-0.5 rounded border ${
                            isEarned
                              ? 'bg-emerald-50 text-[#059669] border-emerald-200'
                              : 'bg-amber-50 text-[#B45309] border-amber-200'
                          }`}
                        >
                          {isEarned ? `+${entry.delta}` : `−${Math.abs(entry.delta)}`}{' '}
                          {Math.abs(entry.delta) === 1 ? 'Token' : 'Tokens'}
                        </span>
                        <span className="text-slate-500">
                          Bal: <strong className="text-slate-800">{entry.balanceAfter}</strong>
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {/* Quiet Live Desk Log Line */}
        <div className="px-4 py-1.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3 text-[11px] text-slate-600">
          <span className="truncate">
            <strong className="font-mono text-slate-500 mr-1.5">
              Desk Log:
            </strong>
            {deskNotice}
          </span>
          <span className="font-mono text-slate-400 shrink-0 hidden sm:inline">
            {guidance.wpCode} · {completedSteps}/{guidance.steps.length} done
          </span>
        </div>
      </div>
    </section>
  );
}
