import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Check, Flame, Sparkles } from 'lucide-react';
import {
  EXAM_PRESETS,
  type StudyStreakState,
  computeStudioXp,
  getDaysUntilExam,
  loadStudyStreak,
  recordDailyStudyCheckIn,
  updateExamTarget,
} from '../utils/studyStreak';
import { CLOUD_SYNC_EVENT } from '../utils/cloudSync';

export interface StudyStreakBarProps {
  trophiesUnlocked: number;
  completedClients: number;
  savedGamesCount: number;
}

export const StudyStreakBar: React.FC<StudyStreakBarProps> = ({
  trophiesUnlocked,
  completedClients,
  savedGamesCount,
}) => {
  const [streak, setStreak] = useState<StudyStreakState>(() => loadStudyStreak());
  const [editingExam, setEditingExam] = useState(false);
  const [customDate, setCustomDate] = useState(streak.examDateIso);

  useEffect(() => {
    const updated = recordDailyStudyCheckIn();
    setStreak(updated);
    setCustomDate(updated.examDateIso);
  }, []);

  useEffect(() => {
    const onSync = () => {
      const next = loadStudyStreak();
      setStreak(next);
      setCustomDate(next.examDateIso);
    };
    window.addEventListener(CLOUD_SYNC_EVENT, onSync);
    return () => window.removeEventListener(CLOUD_SYNC_EVENT, onSync);
  }, []);

  const xp = useMemo(
    () =>
      computeStudioXp({
        streakBonusXp: streak.bonusXp,
        trophiesUnlocked,
        completedClients,
        savedGamesCount,
      }),
    [streak.bonusXp, trophiesUnlocked, completedClients, savedGamesCount]
  );

  const daysLeft = getDaysUntilExam(streak.examDateIso);

  const handleSelectPreset = (label: string, dateIso: string) => {
    const next = updateExamTarget(label, dateIso);
    setStreak(next);
    setCustomDate(next.examDateIso);
    setEditingExam(false);
  };

  const handleSaveCustomDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(customDate)) return;
    const next = updateExamTarget('Target Exam', customDate);
    setStreak(next);
    setEditingExam(false);
  };

  return (
    <section
      aria-label="Daily study streak, XP, and exam countdown"
      className="rounded-xl border px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--hairline-subtle)',
      }}
    >
      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        {/* Daily Streak */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/12 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
            <Flame className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold tabular-nums leading-tight" style={{ color: 'var(--ink)' }}>
              {streak.currentStreak} day{streak.currentStreak === 1 ? '' : 's'} streak
            </p>
            <p className="text-[11px] font-mono tabular-nums" style={{ color: 'var(--ink-muted)' }}>
              Best: {streak.longestStreak}d · {streak.totalCheckInDays} logged
            </p>
          </div>
        </div>

        {/* XP & Rank */}
        <div className="flex items-center gap-2.5 min-w-[160px]">
          <div className="w-8 h-8 rounded-lg bg-teal-500/12 border border-teal-500/30 text-teal-600 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-[110px] space-y-1">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
              <span className="font-bold" style={{ color: 'var(--ink)' }}>
                Lv. {xp.level}
              </span>
              <span style={{ color: 'var(--ink-muted)' }}>
                {xp.totalXp} XP
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200/60 dark:bg-slate-700/60 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-teal-500 transition-all"
                style={{ width: `${Math.max(5, xp.progressPct)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Exam Countdown */}
      <div className="flex flex-wrap items-center gap-2.5">
        {!editingExam ? (
          <button
            type="button"
            onClick={() => setEditingExam(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-left transition-colors cursor-pointer hover:border-amber-500/60"
            style={{ borderColor: 'var(--hairline)' }}
          >
            <CalendarDays className="w-4 h-4 theme-accent-icon shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tabular-nums leading-tight" style={{ color: 'var(--ink)' }}>
                {daysLeft > 0
                  ? `${daysLeft} days to ${streak.examLabel}`
                  : daysLeft === 0
                    ? `${streak.examLabel} starts today`
                    : `Set next exam date`}
              </p>
              <p className="text-[10px] font-mono" style={{ color: 'var(--ink-muted)' }}>
                Tap to change target attempt
              </p>
            </div>
          </button>
        ) : (
          <form onSubmit={handleSaveCustomDate} className="flex flex-wrap items-center gap-1.5 text-xs">
            {EXAM_PRESETS.map((preset) => (
              <button
                key={preset.dateIso}
                type="button"
                onClick={() => handleSelectPreset(preset.label, preset.dateIso)}
                className="px-2 py-1 rounded border text-[11px] font-semibold cursor-pointer hover:border-amber-500"
                style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
              >
                {preset.label.replace('CA ', '')}
              </button>
            ))}
            <input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              aria-label="Custom exam date"
              className="px-2 py-1 rounded border bg-transparent text-[11px] font-mono"
              style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
            />
            <button
              type="submit"
              aria-label="Save exam date"
              className="p-1.5 rounded bg-emerald-600 text-white cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
