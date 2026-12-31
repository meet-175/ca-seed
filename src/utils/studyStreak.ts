export const STUDY_STREAK_STORAGE_KEY = 'ca_practice_studio_study_streak_v1';

export interface StudyStreakState {
  schemaVersion: 1;
  currentStreak: number;
  longestStreak: number;
  lastActiveIstDate: string | null;
  totalCheckInDays: number;
  bonusXp: number;
  examLabel: string;
  examDateIso: string;
}

export interface ExamPreset {
  label: string;
  dateIso: string;
}

export const EXAM_PRESETS: readonly ExamPreset[] = [
  { label: 'CA May 2027', dateIso: '2027-05-02' },
  { label: 'CA Sep 2027', dateIso: '2027-09-01' },
  { label: 'CA Nov 2027', dateIso: '2027-11-01' },
];

export function getIstDateKey(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const y = parts.find((p) => p.type === 'year')?.value ?? String(now.getUTCFullYear());
  const m = parts.find((p) => p.type === 'month')?.value ?? String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = parts.find((p) => p.type === 'day')?.value ?? String(now.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function diffDays(prevKey: string, nextKey: string): number {
  const [py, pm, pd] = prevKey.split('-').map(Number);
  const [ny, nm, nd] = nextKey.split('-').map(Number);
  if (!py || !pm || !pd || !ny || !nm || !nd) return 999;
  const a = Date.UTC(py, pm - 1, pd);
  const b = Date.UTC(ny, nm - 1, nd);
  return Math.round((b - a) / 86_400_000);
}

function defaultState(): StudyStreakState {
  return {
    schemaVersion: 1,
    currentStreak: 0,
    longestStreak: 0,
    lastActiveIstDate: null,
    totalCheckInDays: 0,
    bonusXp: 0,
    examLabel: EXAM_PRESETS[0].label,
    examDateIso: EXAM_PRESETS[0].dateIso,
  };
}

export function loadStudyStreak(): StudyStreakState {
  try {
    const raw = localStorage.getItem(STUDY_STREAK_STORAGE_KEY);
    if (!raw) return defaultState();
    const p = JSON.parse(raw) as Partial<StudyStreakState>;
    return {
      schemaVersion: 1,
      currentStreak: typeof p.currentStreak === 'number' && p.currentStreak >= 0 ? Math.floor(p.currentStreak) : 0,
      longestStreak: typeof p.longestStreak === 'number' && p.longestStreak >= 0 ? Math.floor(p.longestStreak) : 0,
      lastActiveIstDate: typeof p.lastActiveIstDate === 'string' ? p.lastActiveIstDate : null,
      totalCheckInDays: typeof p.totalCheckInDays === 'number' && p.totalCheckInDays >= 0 ? Math.floor(p.totalCheckInDays) : 0,
      bonusXp: typeof p.bonusXp === 'number' && p.bonusXp >= 0 ? Math.floor(p.bonusXp) : 0,
      examLabel: typeof p.examLabel === 'string' && p.examLabel.trim() ? p.examLabel.trim().slice(0, 32) : EXAM_PRESETS[0].label,
      examDateIso:
        typeof p.examDateIso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.examDateIso)
          ? p.examDateIso
          : EXAM_PRESETS[0].dateIso,
    };
  } catch {
    return defaultState();
  }
}

function saveStudyStreak(state: StudyStreakState): void {
  try {
    localStorage.setItem(STUDY_STREAK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function recordDailyStudyCheckIn(): StudyStreakState {
  const prev = loadStudyStreak();
  const today = getIstDateKey();

  if (prev.lastActiveIstDate === today) {
    return prev;
  }

  const gap = prev.lastActiveIstDate ? diffDays(prev.lastActiveIstDate, today) : 999;
  const nextStreak = gap === 1 ? prev.currentStreak + 1 : 1;
  const next: StudyStreakState = {
    ...prev,
    currentStreak: nextStreak,
    longestStreak: Math.max(prev.longestStreak, nextStreak),
    lastActiveIstDate: today,
    totalCheckInDays: prev.totalCheckInDays + 1,
    bonusXp: prev.bonusXp + 25 + Math.min(25, (nextStreak - 1) * 5),
  };
  saveStudyStreak(next);
  return next;
}

export function updateExamTarget(label: string, dateIso: string): StudyStreakState {
  const prev = loadStudyStreak();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return prev;
  const next: StudyStreakState = {
    ...prev,
    examLabel: label.trim().slice(0, 32) || 'Target Exam',
    examDateIso: dateIso,
  };
  saveStudyStreak(next);
  return next;
}

export function getDaysUntilExam(examDateIso: string): number {
  const today = getIstDateKey();
  return diffDays(today, examDateIso);
}

export function computeStudioXp(args: {
  streakBonusXp: number;
  trophiesUnlocked: number;
  completedClients: number;
  savedGamesCount: number;
}): { totalXp: number; level: number; nextLevelXp: number; progressPct: number } {
  const totalXp =
    args.streakBonusXp +
    args.trophiesUnlocked * 120 +
    args.completedClients * 150 +
    args.savedGamesCount * 40;
  const levelSize = 500;
  const level = Math.floor(totalXp / levelSize) + 1;
  const intoLevel = totalXp % levelSize;
  return {
    totalXp,
    level,
    nextLevelXp: level * levelSize,
    progressPct: Math.round((intoLevel / levelSize) * 100),
  };
}
