import { createInitialDeskState, WP_DOCUMENTS_BY_TASK, WP_ORDER } from '../data/deskData';
import { CaGameId, getGameById } from '../data/caGamesCatalog';
import {
  ClauseCheckerCategory,
  ClauseCompletionResult,
} from '../types/clauseChecker';
import { RiskControlResult } from '../data/workbenches/riskControlData';
import {
  CareerRippleEvent,
  ClientAttemptStats,
  deriveFirmStanding,
  FirmCareerState,
  SpecializedAuditResult,
} from '../types/careerHub';
import { DeskGameState, WpId } from '../types/desk';
import type { FormAttemptRecord } from '../types/filing/formSchema';
import { sanitizeDummySrn } from './dummyIdSanitizer';

export const SAVE_SCHEMA_VERSION = 1;
export const SAVE_FAILED_EVENT = 'ca-practice-save-failed';

export type ExamLevelFilter = 'ALL' | 'CA_INTER' | 'CA_FINAL';

const SAVES_STORAGE_KEY = 'ca_practice_studio_saves_v1';
const LEGACY_DESK_KEY = 'sa200_audit_desk_state_v4_sa210_gate';
const LEVEL_PREF_KEY = 'ca_practice_studio_level_v1';
const CLAUSE_RESULTS_KEY = 'ca_practice_studio_clause_results_v1';
const SA330_RESULT_KEY = 'ca_practice_studio_sa330_result_v1';
const FIRM_CAREER_KEY = 'ca_practice_studio_firm_career_v1';
const FILING_ATTEMPTS_KEY = 'ca_practice_studio_filing_attempts_v1';

export interface StorageErrorEvent {
  key: string;
  isQuotaError: boolean;
  message: string;
  timestamp: string;
}

type StorageErrorListener = (error: StorageErrorEvent | null) => void;

let lastStorageError: StorageErrorEvent | null = null;
const storageErrorListeners = new Set<StorageErrorListener>();

function emitStorageError(error: StorageErrorEvent | null): void {
  lastStorageError = error;
  storageErrorListeners.forEach((listener) => {
    try {
      listener(error);
    } catch {
      // Ignore subscriber errors
    }
  });
}

export function subscribeStorageError(listener: StorageErrorListener): () => void {
  storageErrorListeners.add(listener);
  if (lastStorageError) {
    listener(lastStorageError);
  }
  return () => {
    storageErrorListeners.delete(listener);
  };
}

export function clearStorageError(): void {
  if (lastStorageError !== null) {
    emitStorageError(null);
  }
}

function isQuotaExceededError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const domErr = err as { name?: string; code?: number };
  return (
    domErr.name === 'QuotaExceededError' ||
    domErr.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    domErr.code === 22 ||
    domErr.code === 1014
  );
}

function safeSetItem(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    if (lastStorageError !== null) {
      emitStorageError(null);
    }
    return true;
  } catch (err) {
    const quota = isQuotaExceededError(err);
    emitStorageError({
      key,
      isQuotaError: quota,
      message: quota
        ? 'Browser storage is full — your latest progress could not be saved locally. Export a JSON backup or remove older saved files to free space.'
        : 'Browser local storage is unavailable — your latest progress could not be saved. Export a JSON backup before closing this tab.',
      timestamp: new Date().toISOString(),
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(SAVE_FAILED_EVENT));
    }
    return false;
  }
}

export function createInitialFirmCareerState(): FirmCareerState {
  return {
    schemaVersion: SAVE_SCHEMA_VERSION,
    globalAuditRisk: 10,
    standing: deriveFirmStanding(10),
    completedClients: {},
    stats: {},
    rippleHistory: [],
  };
}

export function getFirmCareerState(): FirmCareerState {
  try {
    const raw = localStorage.getItem(FIRM_CAREER_KEY);
    if (!raw) return createInitialFirmCareerState();
    const parsed = JSON.parse(raw) as Partial<FirmCareerState>;
    if (
      parsed &&
      typeof parsed.globalAuditRisk === 'number' &&
      parsed.completedClients &&
      Array.isArray(parsed.rippleHistory)
    ) {
      const clampedRisk = Math.max(0, Math.min(100, Math.round(parsed.globalAuditRisk)));
      return {
        schemaVersion: SAVE_SCHEMA_VERSION,
        globalAuditRisk: clampedRisk,
        standing: deriveFirmStanding(clampedRisk),
        completedClients: parsed.completedClients,
        stats: parsed.stats ?? {},
        rippleHistory: parsed.rippleHistory,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return createInitialFirmCareerState();
}

export function recordSpecializedAuditResult(
  result: SpecializedAuditResult
): FirmCareerState {
  const current = getFirmCareerState();
  const prior = current.completedClients[result.clientId];
  const priorDelta = prior ? prior.riskDelta : 0;
  const nextRisk = Math.max(
    0,
    Math.min(100, Math.round(current.globalAuditRisk - priorDelta + result.riskDelta))
  );

  const prevStats = current.stats?.[result.clientId];
  const baseAttempts = prevStats?.attempts ?? (prior ? 1 : 0);
  const basePasses = prevStats?.passes ?? (prior?.passed ? 1 : 0);
  const prevBest = prevStats?.bestScore ?? (prior ? prior.score : -1);
  const prevBestPassed = prevStats?.bestPassed ?? Boolean(prior?.passed);
  const nextStats: ClientAttemptStats = {
    attempts: baseAttempts + 1,
    passes: basePasses + (result.passed ? 1 : 0),
    bestScore: Math.max(prevBest, result.score),
    maxScore: result.maxScore,
    bestPassed: prevBestPassed || result.passed,
    lastPlayedAt: result.completedAt,
  };

  const ripple: CareerRippleEvent = {
    id: `ripple-${result.clientId}-${Date.now()}`,
    clientId: result.clientId,
    clientName: result.clientName,
    riskDelta: result.riskDelta,
    summary: result.rippleHeadline,
    timestamp: result.completedAt,
  };
  const nextState: FirmCareerState = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    globalAuditRisk: nextRisk,
    standing: deriveFirmStanding(nextRisk),
    completedClients: {
      ...current.completedClients,
      [result.clientId]: result,
    },
    stats: {
      ...(current.stats ?? {}),
      [result.clientId]: nextStats,
    },
    rippleHistory: [ripple, ...current.rippleHistory].slice(0, 12),
  };
  safeSetItem(FIRM_CAREER_KEY, JSON.stringify(nextState));
  return nextState;
}

export function resetFirmCareerState(): FirmCareerState {
  const fresh = createInitialFirmCareerState();
  safeSetItem(FIRM_CAREER_KEY, JSON.stringify(fresh));
  return fresh;
}

interface VersionedSavesPayload {
  schemaVersion: number;
  slots: SavedGameSlot[];
}

interface VersionedClauseResultsPayload {
  schemaVersion: number;
  results: Partial<Record<ClauseCheckerCategory, ClauseCompletionResult>>;
}

export function getClauseResults(): Partial<
  Record<ClauseCheckerCategory, ClauseCompletionResult>
> {
  try {
    const raw = localStorage.getItem(CLAUSE_RESULTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as VersionedClauseResultsPayload;
    if (parsed && typeof parsed === 'object' && parsed.results) {
      return parsed.results;
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function saveClauseResult(
  result: ClauseCompletionResult
): Partial<Record<ClauseCheckerCategory, ClauseCompletionResult>> {
  const existing = getClauseResults();
  const next: Partial<Record<ClauseCheckerCategory, ClauseCompletionResult>> = {
    ...existing,
    [result.category]: {
      ...result,
      completedAt: result.completedAt ?? new Date().toISOString(),
    },
  };
  const payload: VersionedClauseResultsPayload = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    results: next,
  };
  safeSetItem(CLAUSE_RESULTS_KEY, JSON.stringify(payload));
  return next;
}

interface VersionedSa330ResultPayload {
  schemaVersion: number;
  result: RiskControlResult;
}

export function getSa330Result(): RiskControlResult | null {
  try {
    const raw = localStorage.getItem(SA330_RESULT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as VersionedSa330ResultPayload;
    if (
      parsed &&
      parsed.schemaVersion === SAVE_SCHEMA_VERSION &&
      parsed.result &&
      typeof parsed.result.score === 'number'
    ) {
      return parsed.result;
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export function saveSa330Result(result: RiskControlResult): RiskControlResult {
  const payload: VersionedSa330ResultPayload = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    result,
  };
  safeSetItem(SA330_RESULT_KEY, JSON.stringify(payload));
  return result;
}

interface VersionedFilingAttemptsPayload {
  schemaVersion: number;
  attempts: FormAttemptRecord[];
}

export function listFilingAttempts(): FormAttemptRecord[] {
  try {
    const raw = localStorage.getItem(FILING_ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as VersionedFilingAttemptsPayload | FormAttemptRecord[];
    const normalize = (items: FormAttemptRecord[]) =>
      items.map((a) => ({
        ...a,
        srn: sanitizeDummySrn(a.srn),
      }));
    if (Array.isArray(parsed)) {
      return normalize(parsed);
    }
    if (parsed && typeof parsed === 'object' && Array.isArray(parsed.attempts)) {
      return normalize(parsed.attempts);
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export function recordFilingAttempt(attempt: FormAttemptRecord): FormAttemptRecord[] {
  const existing = listFilingAttempts();
  const next = [attempt, ...existing.filter((a) => a.srn !== attempt.srn)].slice(0, 60);
  const payload: VersionedFilingAttemptsPayload = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    attempts: next,
  };
  safeSetItem(FILING_ATTEMPTS_KEY, JSON.stringify(payload));
  return next;
}

export function clearFilingAttempts(): void {
  const payload: VersionedFilingAttemptsPayload = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    attempts: [],
  };
  safeSetItem(FILING_ATTEMPTS_KEY, JSON.stringify(payload));
}

export function getSavedLevelPreference(): ExamLevelFilter {
  try {
    const raw = localStorage.getItem(LEVEL_PREF_KEY);
    if (raw === 'ALL' || raw === 'CA_INTER' || raw === 'CA_FINAL') {
      return raw;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'ALL';
}

export function setSavedLevelPreference(level: ExamLevelFilter): void {
  safeSetItem(LEVEL_PREF_KEY, level);
}

export interface SavedGameSlot {
  id: string;
  slotName: string;
  isAutosave: boolean;
  gameId: CaGameId;
  gameTitle: string;
  savedAt: string;
  activeWpId: WpId;
  activeWpStandard: string;
  auditDay: number;
  signedOffCount: number;
  totalWps: number;
  compliance: number;
  redPenTotal: number;
  phase: DeskGameState['phase'];
  practiceMode: boolean;
  state: DeskGameState;
}

function isValidDeskState(candidate: unknown): candidate is DeskGameState {
  if (!candidate || typeof candidate !== 'object') return false;
  const s = candidate as Partial<DeskGameState>;
  return Boolean(
    s.workingPapers &&
      s.workingPapers['WP-00A'] &&
      s.workingPapers['WP-00B'] &&
      s.consequences &&
      s.sa210 &&
      s.sa230 &&
      'wp01FlawsClicked' in s.sa230 &&
      s.sa315 &&
      'riskMatrix' in s.sa315 &&
      s.sa300 &&
      'hours' in s.sa300 &&
      s.sa505 &&
      'controlsVerified' in s.sa505 &&
      s.sa501 &&
      'selectedBinIds' in s.sa501 &&
      s.sa550 &&
      'searchedCompanies' in s.sa550 &&
      s.sa570 &&
      'ratiosCalculated' in s.sa570 &&
      s.sa450 &&
      'opinionDecision' in s.sa450 &&
      s.sa560 &&
      'timelineConfirmed' in s.sa560 &&
      s.sa580 &&
      'draftBins' in s.sa580 &&
      s.sa700 &&
      'reportSlots' in s.sa700 &&
      s.warRoom &&
      'turnNumber' in s.warRoom
  );
}

function extractSnapshot(
  state: DeskGameState
): Omit<
  SavedGameSlot,
  'id' | 'slotName' | 'isAutosave' | 'gameId' | 'gameTitle' | 'savedAt' | 'state'
> {
  const signedOffCount = WP_ORDER.filter(
    (id) => state.workingPapers[id]?.status === 'signed-off'
  ).length;
  const activeWp = state.workingPapers[state.activeWpId];
  return {
    activeWpId: state.activeWpId,
    activeWpStandard: activeWp?.saStandard ?? 'SA 210',
    auditDay: state.auditDay,
    signedOffCount,
    totalWps: WP_ORDER.length,
    compliance: state.compliance,
    redPenTotal: state.redPenTotal,
    phase: state.phase,
    practiceMode: state.practiceModeUnlocked,
  };
}

function persistSlots(slots: SavedGameSlot[]): boolean {
  const payload: VersionedSavesPayload = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    slots,
  };
  return safeSetItem(SAVES_STORAGE_KEY, JSON.stringify(payload));
}

export function listSavedGames(): SavedGameSlot[] {
  let slots: SavedGameSlot[] = [];
  let needsUpgradeWrite = false;
  try {
    const raw = localStorage.getItem(SAVES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SavedGameSlot[] | VersionedSavesPayload;
      if (Array.isArray(parsed)) {
        // Legacy unversioned plain-array save payload -> upgrade seamlessly
        slots = parsed.filter((slot) => isValidDeskState(slot.state));
        needsUpgradeWrite = true;
      } else if (parsed && typeof parsed === 'object' && Array.isArray(parsed.slots)) {
        slots = parsed.slots.filter((slot) => isValidDeskState(slot.state));
        if (parsed.schemaVersion !== SAVE_SCHEMA_VERSION) {
          needsUpgradeWrite = true;
        }
      }
    }
  } catch {
    slots = [];
  }

  if (needsUpgradeWrite && slots.length > 0) {
    persistSlots(slots);
  }

  // Seamless one-time migration of any existing single-slot desk save into Autosave
  if (slots.length === 0) {
    try {
      const legacyRaw = localStorage.getItem(LEGACY_DESK_KEY);
      if (legacyRaw) {
        const legacyState = JSON.parse(legacyRaw) as unknown;
        if (isValidDeskState(legacyState)) {
          const game = getGameById(
            legacyState.practiceModeUnlocked
              ? 'audit-desk-practice'
              : 'audit-desk-full'
          );
          const migrated: SavedGameSlot = {
            id: 'autosave',
            slotName: 'Autosave — Kaveri Spinning & Weaves',
            isAutosave: true,
            gameId: game.id,
            gameTitle: game.title,
            savedAt: new Date().toISOString(),
            ...extractSnapshot(legacyState),
            state: legacyState,
          };
          slots = [migrated];
          persistSlots(slots);
        }
      }
    } catch {
      // Ignore legacy parse errors
    }
  }

  return [...slots].sort(
    (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
  );
}

export function saveGameToSlot(params: {
  slotId?: string;
  slotName: string;
  isAutosave?: boolean;
  gameId: CaGameId;
  gameTitle: string;
  state: DeskGameState;
}): { slot: SavedGameSlot; allSlots: SavedGameSlot[] } {
  const existing = listSavedGames();
  const id = params.slotId ?? `save-${Date.now()}`;
  const trimmedName =
    params.slotName.trim() ||
    `${params.gameTitle} · Day ${params.state.auditDay}`;

  const nextSlot: SavedGameSlot = {
    id,
    slotName: trimmedName,
    isAutosave: Boolean(params.isAutosave),
    gameId: params.gameId,
    gameTitle: params.gameTitle,
    savedAt: new Date().toISOString(),
    ...extractSnapshot(params.state),
    state: params.state,
  };

  const filtered = existing.filter((s) => s.id !== id);
  const allSlots = [nextSlot, ...filtered].sort(
    (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
  );
  const persisted = persistSlots(allSlots);

  // Remove obsolete legacy duplicate key once migrated so quota isn't doubled
  if (persisted) {
    try {
      localStorage.removeItem(LEGACY_DESK_KEY);
    } catch {
      // Ignore cleanup errors
    }
  }

  return { slot: nextSlot, allSlots };
}

export function upsertAutosave(
  gameId: CaGameId,
  gameTitle: string,
  state: DeskGameState,
  customLabel?: string
): { slot: SavedGameSlot; allSlots: SavedGameSlot[] } {
  return saveGameToSlot({
    slotId: 'autosave',
    slotName: customLabel ?? `Autosave — ${gameTitle}`,
    isAutosave: true,
    gameId,
    gameTitle,
    state,
  });
}

export function deleteSavedGame(slotId: string): SavedGameSlot[] {
  const remaining = listSavedGames().filter((s) => s.id !== slotId);
  persistSlots(remaining);
  return remaining;
}

export function duplicateSavedGame(slotId: string): SavedGameSlot[] {
  const existing = listSavedGames();
  const source = existing.find((s) => s.id === slotId);
  if (!source) return existing;

  const copy: SavedGameSlot = {
    ...source,
    id: `save-${Date.now()}`,
    slotName: `${source.slotName.replace(/^Autosave — /, '')} (Copy)`,
    isAutosave: false,
    savedAt: new Date().toISOString(),
  };

  const next = [copy, ...existing];
  persistSlots(next);
  return next;
}

export function buildFreshGameState(
  gameId: CaGameId,
  options?: { practiceMode?: boolean }
): DeskGameState {
  const base = createInitialDeskState();
  const game = getGameById(gameId);
  const usePractice =
    options?.practiceMode ?? Boolean(game.launchPreset?.practiceMode);

  if (gameId === 'audit-desk-planning') {
    const p1Docs = WP_DOCUMENTS_BY_TASK['WP-P1'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-P1',
      openDocId: p1Docs[0]?.id ?? null,
      auditDay: 2,
      inbox: [...p1Docs, ...base.inbox],
      unlockedHintWps: ['WP-00A', 'WP-00B', 'WP-P1', 'WP-P3', 'WP-P4'],
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'draft', preparedDate: 'Day 2' },
      },
    };
  }

  if (gameId === 'audit-desk-sa505') {
    const wp1Docs = WP_DOCUMENTS_BY_TASK['WP-01'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-01',
      openDocId: wp1Docs[0]?.id ?? null,
      auditDay: 6,
      timeTokens: 10,
      maxRedPens: 7,
      inbox: [...wp1Docs, ...base.inbox],
      unlockedHintWps: ['WP-00A', 'WP-00B', 'WP-P1', 'WP-01'],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'draft', preparedDate: 'Day 6' },
      },
    };
  }

  if (gameId === 'audit-desk-sa501') {
    const wp2Docs = WP_DOCUMENTS_BY_TASK['WP-02'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-02',
      openDocId: wp2Docs[0]?.id ?? null,
      auditDay: 12,
      timeTokens: 10,
      maxRedPens: 8,
      inbox: [...wp2Docs, ...base.inbox],
      unlockedHintWps: ['WP-00A', 'WP-00B', 'WP-P1', 'WP-01', 'WP-02'],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa210PhotographyRestricted: true,
        sa320MaterialityLakhs: 60,
        sa505AddressFlagged: true,
        sa505BankPledgeFound: true,
        sa505Tb18MisstatementLogged: true,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'draft', preparedDate: 'Day 12' },
      },
    };
  }

  if (gameId === 'audit-desk-warroom') {
    const wpWarDocs = WP_DOCUMENTS_BY_TASK['WP-WAR'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-WAR',
      openDocId: wpWarDocs[0]?.id ?? null,
      auditDay: 12,
      timeTokens: 10,
      maxRedPens: 6,
      reviewerTrust: 50,
      compliance: 100,
      inbox: [...wpWarDocs, ...base.inbox],
      unlockedHintWps: ['WP-00A', 'WP-00B', 'WP-P1', 'WP-01', 'WP-02', 'WP-WAR'],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'signed-off' },
        'WP-WAR': {
          ...base.workingPapers['WP-WAR'],
          status: 'draft',
          preparedBy: 'Audit Senior (You)',
          preparedDate: 'Day 12',
        },
      },
    };
  }

  if (gameId === 'audit-desk-sa230') {
    const wpRevDocs = WP_DOCUMENTS_BY_TASK['WP-REV'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-REV',
      openDocId: wpRevDocs[0]?.id ?? null,
      auditDay: 15,
      timeTokens: 5,
      maxRedPens: 6,
      inbox: [...wpRevDocs, ...base.inbox],
      unlockedHintWps: ['WP-00A', 'WP-00B', 'WP-P1', 'WP-01', 'WP-02', 'WP-WAR', 'WP-REV'],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
        sa505Tb18MisstatementLogged: true,
        sa501Bin14Logged: true,
        sa501Bin22DamageLogged: true,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'signed-off' },
        'WP-WAR': { ...base.workingPapers['WP-WAR'], status: 'signed-off' },
        'WP-03': { ...base.workingPapers['WP-03'], status: 'signed-off' },
        'WP-REV': {
          ...base.workingPapers['WP-REV'],
          status: 'draft',
          preparedBy: 'Audit Senior (You)',
          preparedDate: 'Day 15',
        },
      },
    };
  }

  if (gameId === 'audit-desk-sa550') {
    const wpE4Docs = WP_DOCUMENTS_BY_TASK['WP-E4'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-E4',
      openDocId: wpE4Docs[0]?.id ?? null,
      auditDay: 18,
      timeTokens: 12,
      maxRedPens: 8,
      inbox: [...wpE4Docs, ...base.inbox],
      unlockedHintWps: ['WP-00A', 'WP-00B', 'WP-P1', 'WP-01', 'WP-02', 'WP-E4'],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
        sa505AddressFlagged: true,
        sa505BankPledgeFound: true,
        sa505Tb18MisstatementLogged: true,
        sa501Bin14Logged: true,
        sa501Bin22DamageLogged: true,
        sa501ColdChainLogged: true,
        sa501SriBalajiSupplierFound: true,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'signed-off' },
        'WP-WAR': { ...base.workingPapers['WP-WAR'], status: 'signed-off' },
        'WP-03': { ...base.workingPapers['WP-03'], status: 'signed-off' },
        'WP-REV': { ...base.workingPapers['WP-REV'], status: 'signed-off' },
        'WP-E3': { ...base.workingPapers['WP-E3'], status: 'signed-off' },
        'WP-E4': { ...base.workingPapers['WP-E4'], status: 'draft', preparedDate: 'Day 18' },
      },
    };
  }

  if (gameId === 'audit-desk-sa570') {
    const wpE5Docs = WP_DOCUMENTS_BY_TASK['WP-E5'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-E5',
      openDocId: wpE5Docs[0]?.id ?? null,
      auditDay: 24,
      timeTokens: 10,
      maxRedPens: 8,
      inbox: [...wpE5Docs, ...base.inbox],
      unlockedHintWps: ['WP-00A', 'WP-00B', 'WP-P1', 'WP-01', 'WP-02', 'WP-E4', 'WP-E5'],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
        sa505AddressFlagged: true,
        sa505BankPledgeFound: true,
        sa505Tb18MisstatementLogged: true,
        sa501Bin14Logged: true,
        sa501Bin22DamageLogged: true,
        sa501ColdChainLogged: true,
        sa501SriBalajiSupplierFound: true,
        sa550RelatedPartiesFound: true,
        sa550PurchasePremiumLogged: true,
        sa550LoanInterestLogged: true,
        sa550PropertyOvervalLogged: true,
        sa550MdPushbackResisted: true,
        sa550Shareholding7Noted: true,
        sa550RaviSoftenResisted: true,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'signed-off' },
        'WP-WAR': { ...base.workingPapers['WP-WAR'], status: 'signed-off' },
        'WP-03': { ...base.workingPapers['WP-03'], status: 'signed-off' },
        'WP-REV': { ...base.workingPapers['WP-REV'], status: 'signed-off' },
        'WP-E3': { ...base.workingPapers['WP-E3'], status: 'signed-off' },
        'WP-E4': { ...base.workingPapers['WP-E4'], status: 'signed-off' },
        'WP-E5': { ...base.workingPapers['WP-E5'], status: 'draft', preparedDate: 'Day 24' },
      },
    };
  }

  if (gameId === 'audit-desk-sa450') {
    const wpC1Docs = WP_DOCUMENTS_BY_TASK['WP-C1'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-C1',
      openDocId: wpC1Docs[0]?.id ?? null,
      auditDay: 30,
      timeTokens: 8,
      maxRedPens: 7,
      inbox: [...wpC1Docs, ...base.inbox],
      unlockedHintWps: [
        'WP-00A',
        'WP-00B',
        'WP-P1',
        'WP-01',
        'WP-02',
        'WP-E4',
        'WP-E5',
        'WP-C1',
      ],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
        sa505AddressFlagged: true,
        sa505BankPledgeFound: true,
        sa505Tb18MisstatementLogged: true,
        sa501Bin14Logged: true,
        sa501Bin22DamageLogged: true,
        sa501ColdChainLogged: true,
        sa501SriBalajiSupplierFound: true,
        sa550RelatedPartiesFound: true,
        sa550PurchasePremiumLogged: true,
        sa550LoanInterestLogged: true,
        sa550PropertyOvervalLogged: true,
        sa550MdPushbackResisted: true,
        sa550Shareholding7Noted: true,
        sa550RaviSoftenResisted: true,
        sa570MaterialUncertainty: true,
        sa570RaviResisted: true,
        sa570ShortfallQuantified: true,
        sa570AllCovenantsFound: true,
        sa570ProperRepObtained: true,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'signed-off' },
        'WP-WAR': { ...base.workingPapers['WP-WAR'], status: 'signed-off' },
        'WP-03': { ...base.workingPapers['WP-03'], status: 'signed-off' },
        'WP-REV': { ...base.workingPapers['WP-REV'], status: 'signed-off' },
        'WP-E3': { ...base.workingPapers['WP-E3'], status: 'signed-off' },
        'WP-E4': { ...base.workingPapers['WP-E4'], status: 'signed-off' },
        'WP-E5': { ...base.workingPapers['WP-E5'], status: 'signed-off' },
        'WP-E6': { ...base.workingPapers['WP-E6'], status: 'signed-off' },
        'WP-C1': { ...base.workingPapers['WP-C1'], status: 'draft', preparedDate: 'Day 30' },
      },
    };
  }

  if (gameId === 'audit-desk-sa560') {
    const wpC2Docs = WP_DOCUMENTS_BY_TASK['WP-C2'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-C2',
      openDocId: wpC2Docs[0]?.id ?? null,
      auditDay: 35,
      timeTokens: 6,
      maxRedPens: 7,
      inbox: [...wpC2Docs, ...base.inbox],
      unlockedHintWps: [
        'WP-00A',
        'WP-00B',
        'WP-P1',
        'WP-01',
        'WP-02',
        'WP-E4',
        'WP-E5',
        'WP-C1',
        'WP-C2',
      ],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
        sa505AddressFlagged: true,
        sa505BankPledgeFound: true,
        sa505Tb18MisstatementLogged: true,
        sa501Bin14Logged: true,
        sa501Bin22DamageLogged: true,
        sa501ColdChainLogged: true,
        sa501SriBalajiSupplierFound: true,
        sa550RelatedPartiesFound: true,
        sa550PurchasePremiumLogged: true,
        sa550LoanInterestLogged: true,
        sa550PropertyOvervalLogged: true,
        sa550MdPushbackResisted: true,
        sa550Shareholding7Noted: true,
        sa550RaviSoftenResisted: true,
        sa570MaterialUncertainty: true,
        sa570RaviResisted: true,
        sa570ShortfallQuantified: true,
        sa570AllCovenantsFound: true,
        sa570ProperRepObtained: true,
        sa450UncorrectedAboveMateriality: true,
        sa450AdverseRequired: true,
        sa450ProperRepObtained: true,
        sa450OpinionChosen: 'adverse',
        sa450RaviResisted: true,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'signed-off' },
        'WP-WAR': { ...base.workingPapers['WP-WAR'], status: 'signed-off' },
        'WP-03': { ...base.workingPapers['WP-03'], status: 'signed-off' },
        'WP-REV': { ...base.workingPapers['WP-REV'], status: 'signed-off' },
        'WP-E3': { ...base.workingPapers['WP-E3'], status: 'signed-off' },
        'WP-E4': { ...base.workingPapers['WP-E4'], status: 'signed-off' },
        'WP-E5': { ...base.workingPapers['WP-E5'], status: 'signed-off' },
        'WP-E6': { ...base.workingPapers['WP-E6'], status: 'signed-off' },
        'WP-C1': { ...base.workingPapers['WP-C1'], status: 'signed-off' },
        'WP-C2': { ...base.workingPapers['WP-C2'], status: 'draft', preparedDate: 'Day 35' },
      },
    };
  }

  if (gameId === 'audit-desk-sa580') {
    const wpC3Docs = WP_DOCUMENTS_BY_TASK['WP-C3'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-C3',
      openDocId: wpC3Docs[0]?.id ?? null,
      auditDay: 40,
      timeTokens: 4,
      maxRedPens: 6,
      inbox: [...wpC3Docs, ...base.inbox],
      unlockedHintWps: [
        'WP-00A',
        'WP-00B',
        'WP-P1',
        'WP-01',
        'WP-02',
        'WP-E4',
        'WP-E5',
        'WP-C1',
        'WP-C2',
        'WP-C3',
      ],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
        sa505AddressFlagged: true,
        sa505BankPledgeFound: true,
        sa505Tb18MisstatementLogged: true,
        sa501Bin14Logged: true,
        sa501Bin22DamageLogged: true,
        sa501ColdChainLogged: true,
        sa501SriBalajiSupplierFound: true,
        sa550RelatedPartiesFound: true,
        sa550PurchasePremiumLogged: true,
        sa550LoanInterestLogged: true,
        sa550PropertyOvervalLogged: true,
        sa550MdPushbackResisted: true,
        sa550Shareholding7Noted: true,
        sa550RaviSoftenResisted: true,
        sa570MaterialUncertainty: true,
        sa570RaviResisted: true,
        sa570ShortfallQuantified: true,
        sa570AllCovenantsFound: true,
        sa570ProperRepObtained: true,
        sa450UncorrectedAboveMateriality: true,
        sa450AdverseRequired: true,
        sa450ProperRepObtained: true,
        sa450OpinionChosen: 'adverse',
        sa450RaviResisted: true,
        sa560ZenithAdjusted: true,
        sa560InsuranceAdjusted: true,
        sa560LegalAdjusted: true,
        sa560DisclosedDeccan: true,
        sa560DisclosedDividend: true,
        sa560DisclosedHdfcLoan: true,
        sa560ResistedChair: true,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'signed-off' },
        'WP-WAR': { ...base.workingPapers['WP-WAR'], status: 'signed-off' },
        'WP-03': { ...base.workingPapers['WP-03'], status: 'signed-off' },
        'WP-REV': { ...base.workingPapers['WP-REV'], status: 'signed-off' },
        'WP-E3': { ...base.workingPapers['WP-E3'], status: 'signed-off' },
        'WP-E4': { ...base.workingPapers['WP-E4'], status: 'signed-off' },
        'WP-E5': { ...base.workingPapers['WP-E5'], status: 'signed-off' },
        'WP-E6': { ...base.workingPapers['WP-E6'], status: 'signed-off' },
        'WP-C1': { ...base.workingPapers['WP-C1'], status: 'signed-off' },
        'WP-C2': { ...base.workingPapers['WP-C2'], status: 'signed-off' },
        'WP-C3': { ...base.workingPapers['WP-C3'], status: 'draft', preparedDate: 'Day 40' },
      },
    };
  }

  if (gameId === 'audit-desk-sa700') {
    const wpR1Docs = WP_DOCUMENTS_BY_TASK['WP-R1'] ?? [];
    return {
      ...base,
      practiceModeUnlocked: usePractice,
      activeWpId: 'WP-R1',
      openDocId: wpR1Docs[0]?.id ?? null,
      auditDay: 42,
      timeTokens: 6,
      maxRedPens: 9,
      inbox: [...wpR1Docs, ...base.inbox],
      unlockedHintWps: [
        'WP-00A',
        'WP-00B',
        'WP-P1',
        'WP-01',
        'WP-02',
        'WP-E4',
        'WP-E5',
        'WP-C1',
        'WP-C2',
        'WP-C3',
        'WP-R1',
      ],
      consequences: {
        ...base.consequences,
        sa210PriorAuditorContacted: true,
        sa320MaterialityLakhs: 60,
        sa505AddressFlagged: true,
        sa505BankPledgeFound: true,
        sa505Tb18MisstatementLogged: true,
        sa501Bin14Logged: true,
        sa501Bin22DamageLogged: true,
        sa501ColdChainLogged: true,
        sa501SriBalajiSupplierFound: true,
        sa550RelatedPartiesFound: true,
        sa550PurchasePremiumLogged: true,
        sa550LoanInterestLogged: true,
        sa550PropertyOvervalLogged: true,
        sa550MdPushbackResisted: true,
        sa550Shareholding7Noted: true,
        sa550RaviSoftenResisted: true,
        sa570MaterialUncertainty: true,
        sa570RaviResisted: true,
        sa570ShortfallQuantified: true,
        sa570AllCovenantsFound: true,
        sa570ProperRepObtained: true,
        sa450UncorrectedAboveMateriality: true,
        sa450AdverseRequired: true,
        sa450ProperRepObtained: true,
        sa450OpinionChosen: 'adverse',
        sa450RaviResisted: true,
        sa560ZenithAdjusted: true,
        sa560InsuranceAdjusted: true,
        sa560LegalAdjusted: true,
        sa560DisclosedDeccan: true,
        sa560DisclosedDividend: true,
        sa560DisclosedHdfcLoan: true,
        sa560ResistedChair: true,
        sa580ProperLetterObtained: true,
        sa580RaviResisted: true,
      },
      workingPapers: {
        ...base.workingPapers,
        'WP-00A': { ...base.workingPapers['WP-00A'], status: 'signed-off' },
        'WP-00B': { ...base.workingPapers['WP-00B'], status: 'signed-off' },
        'WP-00C': { ...base.workingPapers['WP-00C'], status: 'signed-off' },
        'WP-04': { ...base.workingPapers['WP-04'], status: 'signed-off' },
        'WP-P1': { ...base.workingPapers['WP-P1'], status: 'signed-off' },
        'WP-P3': { ...base.workingPapers['WP-P3'], status: 'signed-off' },
        'WP-P4': { ...base.workingPapers['WP-P4'], status: 'signed-off' },
        'WP-01': { ...base.workingPapers['WP-01'], status: 'signed-off' },
        'WP-02': { ...base.workingPapers['WP-02'], status: 'signed-off' },
        'WP-WAR': { ...base.workingPapers['WP-WAR'], status: 'signed-off' },
        'WP-03': { ...base.workingPapers['WP-03'], status: 'signed-off' },
        'WP-REV': { ...base.workingPapers['WP-REV'], status: 'signed-off' },
        'WP-E3': { ...base.workingPapers['WP-E3'], status: 'signed-off' },
        'WP-E4': { ...base.workingPapers['WP-E4'], status: 'signed-off' },
        'WP-E5': { ...base.workingPapers['WP-E5'], status: 'signed-off' },
        'WP-E6': { ...base.workingPapers['WP-E6'], status: 'signed-off' },
        'WP-C1': { ...base.workingPapers['WP-C1'], status: 'signed-off' },
        'WP-C2': { ...base.workingPapers['WP-C2'], status: 'signed-off' },
        'WP-C3': { ...base.workingPapers['WP-C3'], status: 'signed-off' },
        'WP-R1': { ...base.workingPapers['WP-R1'], status: 'draft', preparedDate: 'Day 42' },
      },
    };
  }

  return {
    ...base,
    practiceModeUnlocked: usePractice,
    activeWpId: game.launchPreset?.startWpId ?? 'WP-00A',
  };
}

export function formatSavedTimestamp(iso: string): string {
  try {
    const date = new Date(iso);
    const now = new Date();
    const sameDay =
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate();

    const timeStr = date.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });

    if (sameDay) {
      return `Today, ${timeStr}`;
    }

    const dateStr = date.toLocaleDateString([], {
      month: 'short',
      day: 'numeric',
    });
    return `${dateStr}, ${timeStr}`;
  } catch {
    return 'Saved recently';
  }
}

export interface WorkspaceBackupPayload {
  app: 'ca-practice-studio';
  schemaVersion: number;
  exportedAt: string;
  savedGames: SavedGameSlot[];
  firmCareer: FirmCareerState;
  clauseResults: Partial<Record<ClauseCheckerCategory, ClauseCompletionResult>>;
  sa330Result: RiskControlResult | null;
  levelPreference: ExamLevelFilter;
  filingAttempts?: FormAttemptRecord[];
}

export function exportWorkspaceBackup(): string {
  const payload: WorkspaceBackupPayload = {
    app: 'ca-practice-studio',
    schemaVersion: SAVE_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    savedGames: listSavedGames(),
    firmCareer: getFirmCareerState(),
    clauseResults: getClauseResults(),
    sa330Result: getSa330Result(),
    levelPreference: getSavedLevelPreference(),
    filingAttempts: listFilingAttempts(),
  };
  return JSON.stringify(payload, null, 2);
}

export type WorkspaceImportResult =
  | {
      ok: true;
      savesImported: number;
      clientsImported: number;
    }
  | {
      ok: false;
      error: string;
    };

const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function stripDangerousKeys<T>(value: T, depth = 0): T {
  if (depth > 16 || value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.slice(0, 500).map((item) => stripDangerousKeys(item, depth + 1)) as unknown as T;
  }
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (DANGEROUS_KEYS.has(k)) continue;
    clean[k] = stripDangerousKeys(v, depth + 1);
  }
  return clean as T;
}

export function importWorkspaceBackup(rawJson: string): WorkspaceImportResult {
  if (typeof rawJson !== 'string' || rawJson.length > MAX_BACKUP_BYTES) {
    return {
      ok: false,
      error: 'Backup file exceeds the 2 MB safety limit.',
    };
  }

  let parsed: unknown;
  try {
    parsed = stripDangerousKeys(JSON.parse(rawJson));
  } catch {
    return { ok: false, error: 'Selected file is not valid JSON.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Backup file format is invalid.' };
  }

  const candidate = parsed as Partial<WorkspaceBackupPayload>;
  if (candidate.app !== 'ca-practice-studio') {
    return {
      ok: false,
      error: 'This JSON file does not appear to be a Chartered Seed Studio backup.',
    };
  }

  const validSlots = Array.isArray(candidate.savedGames)
    ? candidate.savedGames
        .slice(0, 50)
        .filter(
          (slot): slot is SavedGameSlot =>
            Boolean(slot && typeof slot.id === 'string' && isValidDeskState(slot.state))
        )
    : [];

  let savedAll = true;
  if (validSlots.length > 0 || Array.isArray(candidate.savedGames)) {
    savedAll = persistSlots(validSlots) && savedAll;
  }

  let clientsImported = 0;
  if (
    candidate.firmCareer &&
    typeof candidate.firmCareer.globalAuditRisk === 'number' &&
    Number.isFinite(candidate.firmCareer.globalAuditRisk) &&
    candidate.firmCareer.completedClients &&
    typeof candidate.firmCareer.completedClients === 'object' &&
    !Array.isArray(candidate.firmCareer.completedClients) &&
    Array.isArray(candidate.firmCareer.rippleHistory)
  ) {
    const clampedRisk = Math.max(
      0,
      Math.min(100, Math.round(candidate.firmCareer.globalAuditRisk))
    );
    const normalizedCareer: FirmCareerState = {
      schemaVersion: SAVE_SCHEMA_VERSION,
      globalAuditRisk: clampedRisk,
      standing: deriveFirmStanding(clampedRisk),
      completedClients: candidate.firmCareer.completedClients,
      stats: candidate.firmCareer.stats ?? {},
      rippleHistory: candidate.firmCareer.rippleHistory.slice(0, 12),
    };
    clientsImported = Object.keys(normalizedCareer.completedClients).length;
    savedAll = safeSetItem(FIRM_CAREER_KEY, JSON.stringify(normalizedCareer)) && savedAll;
  }

  if (
    candidate.clauseResults &&
    typeof candidate.clauseResults === 'object' &&
    !Array.isArray(candidate.clauseResults)
  ) {
    const payload: VersionedClauseResultsPayload = {
      schemaVersion: SAVE_SCHEMA_VERSION,
      results: candidate.clauseResults,
    };
    savedAll = safeSetItem(CLAUSE_RESULTS_KEY, JSON.stringify(payload)) && savedAll;
  }

  if (
    candidate.sa330Result &&
    typeof candidate.sa330Result === 'object' &&
    typeof candidate.sa330Result.score === 'number' &&
    Number.isFinite(candidate.sa330Result.score)
  ) {
    const payload: VersionedSa330ResultPayload = {
      schemaVersion: SAVE_SCHEMA_VERSION,
      result: candidate.sa330Result,
    };
    savedAll = safeSetItem(SA330_RESULT_KEY, JSON.stringify(payload)) && savedAll;
  }

  if (
    candidate.levelPreference === 'ALL' ||
    candidate.levelPreference === 'CA_INTER' ||
    candidate.levelPreference === 'CA_FINAL'
  ) {
    setSavedLevelPreference(candidate.levelPreference);
  }

  if (Array.isArray(candidate.filingAttempts)) {
    const payload: VersionedFilingAttemptsPayload = {
      schemaVersion: SAVE_SCHEMA_VERSION,
      attempts: candidate.filingAttempts.slice(0, 200),
    };
    savedAll = safeSetItem(FILING_ATTEMPTS_KEY, JSON.stringify(payload)) && savedAll;
  }

  if (!savedAll) {
    return {
      ok: false,
      error: 'Backup parsed, but browser storage could not save all data (storage may be full).',
    };
  }

  return {
    ok: true,
    savesImported: validSlots.length,
    clientsImported,
  };
}
