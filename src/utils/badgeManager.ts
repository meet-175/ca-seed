import { BADGE_BY_ID, BadgeDef } from '../data/badges';
import {
  FirmCareerState,
  getClientBest,
  SpecializedClientId,
} from '../types/careerHub';
import type { RunSummary } from './fieldworkScoring';
import { getFirmCareerState, SAVE_FAILED_EVENT } from './saveManager';
import type { CompanyLedger } from '../types/corp/companyLedger';
import { DEPARTMENT_1_ASSIGNMENTS } from '../data/corp/department1';
import { DEPARTMENT_2_ASSIGNMENTS } from '../data/corp/department2';
import { DEPARTMENT_3_ASSIGNMENTS } from '../data/corp/department3';
import { MEETING_SCENARIOS } from '../data/corp/meetingScenarios';

export const BADGES_KEY = 'ca_practice_studio_badges_v1';
export const BADGE_UNLOCKED_EVENT = 'ca-practice-badge-unlocked';

export interface BadgeState {
  earned: Record<string, string>; // badgeId -> ISO timestamp
}

export function getBadgeState(): BadgeState {
  try {
    const raw = localStorage.getItem(BADGES_KEY);
    if (!raw) return { earned: {} };
    const parsed = JSON.parse(raw) as Partial<BadgeState>;
    if (parsed && parsed.earned && typeof parsed.earned === 'object') {
      return { earned: parsed.earned };
    }
  } catch {
    // Ignore storage read errors
  }
  return { earned: {} };
}

function saveBadgeState(state: BadgeState): void {
  try {
    localStorage.setItem(BADGES_KEY, JSON.stringify(state));
  } catch {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(SAVE_FAILED_EVENT));
    }
  }
}

export function earnedBadgeIds(): string[] {
  return Object.keys(getBadgeState().earned);
}

export interface BadgeEvalContext {
  career?: FirmCareerState;
  fieldworkCaseId?: SpecializedClientId;
  summary?: RunSummary;
}

export function evaluateBadges(context?: BadgeEvalContext): BadgeDef[] {
  const career = context?.career ?? getFirmCareerState();
  const state = getBadgeState();
  const newlyEarned: string[] = [];

  const grant = (id: string) => {
    if (!state.earned[id] && BADGE_BY_ID[id]) {
      state.earned[id] = new Date().toISOString();
      newlyEarned.push(id);
    }
  };

  const clientIds = Object.keys(
    career.completedClients
  ) as SpecializedClientId[];
  const bestList = clientIds
    .map((id) => ({ id, best: getClientBest(career, id) }))
    .filter((entry): entry is { id: SpecializedClientId; best: NonNullable<ReturnType<typeof getClientBest>> } =>
      Boolean(entry.best)
    );

  const passedCount = bestList.filter((e) => e.best.bestPassed).length;
  const maxBestScore = bestList.reduce(
    (max, e) => Math.max(max, e.best.bestScore),
    0
  );

  // Career badges
  if (passedCount >= 1) grant('first-signoff');
  if (passedCount >= 5) grant('five-files');
  if (passedCount >= 10) grant('ten-files');
  if (passedCount >= 20) grant('twenty-files');
  if (passedCount >= 3 && career.globalAuditRisk <= 10) grant('clean-standing');
  if (getClientBest(career, 'busy-season')?.bestPassed) {
    grant('busy-season-survivor');
  }
  if (maxBestScore >= 95 || (context?.summary?.score ?? 0) >= 95) {
    grant('high-distinction');
  }
  if (maxBestScore >= 100 || (context?.summary?.score ?? 0) >= 100) {
    grant('perfect-score');
  }
  if (getClientBest(career, 'ethics-tribunal')?.bestPassed) {
    grant('ethics-guardian');
  }
  if (bestList.some((e) => e.best.attempts >= 2 && e.best.bestPassed)) {
    grant('persistence-pays');
  }

  // Field work completion badges
  const vouchingPassed = Boolean(getClientBest(career, 'fw-vouching')?.bestPassed);
  const stockPassed = Boolean(getClientBest(career, 'fw-stock')?.bestPassed);
  const bankPassed = Boolean(getClientBest(career, 'fw-bank')?.bestPassed);
  const payrollPassed = Boolean(getClientBest(career, 'fw-payroll')?.bestPassed);

  const passedFwCount = [vouchingPassed, stockPassed, bankPassed, payrollPassed].filter(Boolean).length;
  if (vouchingPassed) grant('fw-vouching-pass');
  if (stockPassed) grant('fw-stock-pass');
  if (bankPassed) grant('fw-bank-pass');
  if (payrollPassed) grant('fw-payroll-pass');
  if (passedFwCount >= 2) grant('fw-two-labs');
  if (vouchingPassed && stockPassed && bankPassed && payrollPassed) {
    grant('fw-all-four');
  }

  // Real-life cases badges
  const phantomBest = getClientBest(career, 'case-phantom-balance');
  const escrowBest = getClientBest(career, 'case-escrow');
  const phantomPassed = Boolean(phantomBest?.bestPassed);
  const escrowPassed = Boolean(escrowBest?.bestPassed);
  const busyPassed = Boolean(getClientBest(career, 'busy-season')?.bestPassed);
  if (phantomPassed) grant('case-phantom-pass');
  if (escrowPassed) grant('case-escrow-pass');
  if (phantomPassed && escrowPassed) grant('case-both-real');
  if ((phantomBest?.bestScore ?? 0) >= 90 || (escrowBest?.bestScore ?? 0) >= 90) {
    grant('case-forensic-ace');
  }
  if (phantomPassed && escrowPassed && busyPassed) {
    grant('case-all-final-3');
  }

  // Run-level fieldwork precision badges
  if (context?.summary) {
    const s = context.summary;
    if (s.passed && s.falsePositives.length === 0) {
      grant('fw-zero-false-positives');
    }
    if (s.passed && s.withinBudget) {
      grant('fw-under-budget');
    }
    if (s.passed && s.withinBudget && s.falsePositives.length === 0) {
      grant('fw-speed-audit');
    }
    if (s.totalFlags > 0 && s.exactFlags === s.totalFlags) {
      grant('fw-exact-classifier');
    }
    if (s.isCleanSweep) {
      grant('fw-clean-sweep');
      if (
        context.fieldworkCaseId === 'case-phantom-balance' ||
        context.fieldworkCaseId === 'case-escrow'
      ) {
        grant('case-real-clean-sweep');
      }
    }
  }

  if (newlyEarned.length > 0) {
    saveBadgeState(state);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(BADGE_UNLOCKED_EVENT, {
          detail: { badgeIds: newlyEarned },
        })
      );
    }
  }

  return newlyEarned
    .map((id) => BADGE_BY_ID[id])
    .filter((b): b is BadgeDef => Boolean(b));
}

export const CORP_BADGE_IDS: readonly string[] = [
  'corp-role-locked',
  'corp-d1-pass',
  'corp-d2-pass',
  'corp-d3-pass',
  'corp-meeting-first',
  'corp-statutory-trap',
  'corp-shadow-master',
  'corp-dual-role',
  'corp-high-distinction',
  'corp-clean-governance',
  'corp-filing-starter',
  'corp-three-meetings',
];

export function evaluateCorporateBadges(ledger: CompanyLedger): BadgeDef[] {
  const state = getBadgeState();
  const newlyEarned: string[] = [];

  const grant = (id: string) => {
    if (!state.earned[id] && BADGE_BY_ID[id]) {
      state.earned[id] = new Date().toISOString();
      newlyEarned.push(id);
    }
  };

  if (ledger.primaryRole || ledger.roleLocked) {
    grant('corp-role-locked');
  }

  const passedIds = new Set(
    ledger.roleHistory.filter((r) => r.score.passed).map((r) => r.assignmentId)
  );
  const d1Pass = DEPARTMENT_1_ASSIGNMENTS.every((a) => passedIds.has(a.id));
  const d2Pass = DEPARTMENT_2_ASSIGNMENTS.every((a) => passedIds.has(a.id));
  const d3Pass = DEPARTMENT_3_ASSIGNMENTS.every((a) => passedIds.has(a.id));

  if (d1Pass) grant('corp-d1-pass');
  if (d2Pass) grant('corp-d2-pass');
  if (d3Pass) grant('corp-d3-pass');

  const rolesPlayed = new Set(ledger.roleHistory.map((r) => r.role));
  if (rolesPlayed.has('CM') && rolesPlayed.has('BM')) {
    grant('corp-dual-role');
  }

  const passedMeetings = ledger.meetings.filter((m) => m.rubricScore?.passed);
  const passedScenarioIds = new Set(
    passedMeetings.map((m) => m.scenarioId).filter((id): id is string => Boolean(id))
  );

  if (passedIds.size >= 1) {
    grant('corp-filing-starter');
  }
  if (passedMeetings.length >= 1) {
    grant('corp-meeting-first');
  }
  if (passedScenarioIds.size >= 3) {
    grant('corp-three-meetings');
  }
  if (passedScenarioIds.has('mtg-s7-statutory-trap')) {
    grant('corp-statutory-trap');
  }
  const shadowMaster = MEETING_SCENARIOS.every((s) => passedScenarioIds.has(s.id));
  if (shadowMaster) {
    grant('corp-shadow-master');
  }

  const bestAssignmentScore = ledger.roleHistory.reduce(
    (max, r) => Math.max(max, r.score.total),
    0
  );
  const bestMeetingScore = ledger.meetings.reduce(
    (max, m) => Math.max(max, m.rubricScore?.total ?? 0),
    0
  );
  if (Math.max(bestAssignmentScore, bestMeetingScore) >= 85) {
    grant('corp-high-distinction');
  }

  if (d1Pass && d2Pass && d3Pass && shadowMaster) {
    grant('corp-clean-governance');
  }

  if (newlyEarned.length > 0) {
    saveBadgeState(state);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(BADGE_UNLOCKED_EVENT, {
          detail: { badgeIds: newlyEarned },
        })
      );
    }
  }

  return newlyEarned
    .map((id) => BADGE_BY_ID[id])
    .filter((b): b is BadgeDef => Boolean(b));
}

export function getCorporateBadgeCounts(): { earned: number; total: number } {
  const { earned } = getBadgeState();
  const count = CORP_BADGE_IDS.filter((id) => Boolean(earned[id])).length;
  return { earned: count, total: CORP_BADGE_IDS.length };
}

export const FM_BADGE_IDS: readonly string[] = [
  'fm-inter-opened',
  'fm-inter-first-memo',
  'fm-inter-five-memos',
  'fm-inter-l3',
  'fm-final-opened',
  'fm-final-first-mandate',
  'fm-final-five-mandates',
  'fm-dual-master',
];

export function grantBadgeByIds(ids: string[]): BadgeDef[] {
  const state = getBadgeState();
  const newlyEarned: string[] = [];

  for (const id of ids) {
    if (!state.earned[id] && BADGE_BY_ID[id]) {
      state.earned[id] = new Date().toISOString();
      newlyEarned.push(id);
    }
  }

  if (newlyEarned.length > 0) {
    saveBadgeState(state);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(BADGE_UNLOCKED_EVENT, {
          detail: { badgeIds: newlyEarned },
        })
      );
    }
  }

  return newlyEarned
    .map((id) => BADGE_BY_ID[id])
    .filter((b): b is BadgeDef => Boolean(b));
}

export function evaluateMentorBadges(input: {
  consultCount: number;
  balance: number;
}): BadgeDef[] {
  const ids: string[] = [];
  if (input.consultCount >= 1) ids.push('career-senior-first');
  if (input.consultCount >= 10) ids.push('career-senior-regular');
  if (input.balance >= 100) ids.push('career-token-hoarder');
  return grantBadgeByIds(ids);
}

export function evaluateFmBadges(input: {
  visitedInter?: boolean;
  visitedFinal?: boolean;
  interMemos?: number;
  interLevel?: number;
  finalMandates?: number;
}): BadgeDef[] {
  const ids: string[] = [];
  if (input.visitedInter) ids.push('fm-inter-opened');
  if (input.visitedFinal) ids.push('fm-final-opened');
  if (input.visitedInter && input.visitedFinal) ids.push('fm-dual-master');
  if ((input.interMemos ?? 0) >= 1) ids.push('fm-inter-first-memo');
  if ((input.interMemos ?? 0) >= 5) ids.push('fm-inter-five-memos');
  if ((input.interLevel ?? 0) >= 3) ids.push('fm-inter-l3');
  if ((input.finalMandates ?? 0) >= 1) ids.push('fm-final-first-mandate');
  if ((input.finalMandates ?? 0) >= 5) ids.push('fm-final-five-mandates');
  return grantBadgeByIds(ids);
}

export function getFmBadgeCounts(): { earned: number; total: number } {
  const { earned } = getBadgeState();
  const count = FM_BADGE_IDS.filter((id) => Boolean(earned[id])).length;
  return { earned: count, total: FM_BADGE_IDS.length };
}

export function readFmProgressSnapshot(): {
  interMemos: number;
  interLevel: number;
  finalMandates: number;
} {
  let interMemos = 0;
  let interLevel = 0;
  let finalMandates = 0;

  try {
    const rawInter = localStorage.getItem('ca_practice_studio_fm_inter_v1');
    if (rawInter) {
      const parsed = JSON.parse(rawInter) as { state?: Record<string, unknown> } & Record<string, unknown>;
      const s = (parsed.state ?? parsed) as Record<string, unknown>;
      if (Array.isArray(s.completedMemoIds)) interMemos = Math.max(interMemos, s.completedMemoIds.length);
      if (Array.isArray(s.history)) interMemos = Math.max(interMemos, s.history.length);
      if (typeof s.totalMemosCompleted === 'number') interMemos = Math.max(interMemos, s.totalMemosCompleted);
      if (typeof s.careerLevel === 'number') interLevel = Math.max(interLevel, s.careerLevel);
      if (typeof s.level === 'number') interLevel = Math.max(interLevel, s.level);
      if (typeof s.rankIndex === 'number') interLevel = Math.max(interLevel, s.rankIndex + 1);
    }
    const rawHist = localStorage.getItem('ca_practice_studio_fm_inter_history_v1');
    if (rawHist) {
      const hist = JSON.parse(rawHist) as unknown;
      if (Array.isArray(hist)) interMemos = Math.max(interMemos, hist.length);
    }
    const rawFinal = localStorage.getItem('ca_practice_studio_fm_final_v1');
    if (rawFinal) {
      const parsed = JSON.parse(rawFinal) as { state?: Record<string, unknown> } & Record<string, unknown>;
      const s = (parsed.state ?? parsed) as Record<string, unknown>;
      if (Array.isArray(s.completedMandates)) finalMandates = Math.max(finalMandates, s.completedMandates.length);
      if (Array.isArray(s.resolvedMandates)) finalMandates = Math.max(finalMandates, s.resolvedMandates.length);
      if (Array.isArray(s.history)) finalMandates = Math.max(finalMandates, s.history.length);
      if (typeof s.totalMandatesResolved === 'number') finalMandates = Math.max(finalMandates, s.totalMandatesResolved);
      if (typeof s.mandatesCompleted === 'number') finalMandates = Math.max(finalMandates, s.mandatesCompleted);
    }
  } catch {
    // Ignore storage read issues
  }

  return { interMemos, interLevel, finalMandates };
}
