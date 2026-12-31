import type {
  FinalCaseDefinition,
  HintLevel,
  PersistedFinalAttempt,
  WrittenResponseState,
} from '../../data/final/types';

const STORAGE_PREFIX = 'ca_final_engine_v1_';
const INTER_STORAGE_PREFIX = 'ca_inter_engine_v1_';

export function readLocalStorageJson<T>(
  key: string,
  fallback: T
): { value: T; available: boolean } {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { value: fallback, available: false };
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return { value: fallback, available: true };
    }
    return { value: JSON.parse(raw) as T, available: true };
  } catch {
    return { value: fallback, available: false };
  }
}

export function writeLocalStorageJson<T>(key: string, value: T): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeLocalStorageKey(key: string): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function getCaseStorageKey(
  caseId: string,
  mode: 'final' | 'inter' = 'final'
): string {
  return `${mode === 'inter' ? INTER_STORAGE_PREFIX : STORAGE_PREFIX}${caseId}`;
}

/** Fisher-Yates shuffle returning a fresh array without mutating input. */
export function shuffleIds(ids: readonly string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function buildShuffledOptionOrderMap(
  caseData: FinalCaseDefinition
): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const decision of caseData.decisions) {
    map[decision.id] = shuffleIds(decision.options.map((o) => o.id));
  }
  return map;
}

export function createFreshAttempt(caseData: FinalCaseDefinition): PersistedFinalAttempt {
  const now = new Date().toISOString();
  const writtenResponses: Record<string, WrittenResponseState> = {};
  for (const q of caseData.writtenQuestions) {
    writtenResponses[q.id] = {
      answerText: '',
      submitted: false,
      checkedRubricIds: [],
      selfAssessmentConfirmed: false,
    };
  }

  const decisionResponses: PersistedFinalAttempt['decisionResponses'] = {};
  for (const d of caseData.decisions) {
    decisionResponses[d.id] = {
      selectedOptionId: null,
      citedExhibitIds: [],
    };
  }

  const testingFindings: PersistedFinalAttempt['testingFindings'] = {};
  for (const slot of caseData.testingWorkbook?.findingSlots ?? []) {
    testingFindings[slot.id] = {
      condition: '',
      criteria: '',
      effect: '',
    };
  }

  return {
    version: 1,
    caseId: caseData.id,
    attemptId: `${caseData.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    currentStage: 'briefing',
    maxUnlockedStageIndex: 0,
    flaggedExhibitIds: [],
    exhibitNotes: {},
    calculationInputs: {},
    decisionResponses,
    optionOrderMap: buildShuffledOptionOrderMap(caseData),
    writtenResponses,
    selectedSampleIds: [],
    testingFindings,
    conceptRefresherOpened: false,
    unlockedHintLevels: {},
    elapsedSeconds: 0,
    submittedToDebrief: false,
    startedAt: now,
    lastSavedAt: now,
  };
}

function hydrateAttemptForCase(
  raw: Partial<PersistedFinalAttempt>,
  caseData: FinalCaseDefinition
): PersistedFinalAttempt {
  const fresh = createFreshAttempt(caseData);

  const optionOrderMap: Record<string, string[]> = { ...fresh.optionOrderMap };
  for (const decision of caseData.decisions) {
    const validIds = new Set(decision.options.map((o) => o.id));
    const savedOrder = raw.optionOrderMap?.[decision.id];
    if (
      Array.isArray(savedOrder) &&
      savedOrder.length === decision.options.length &&
      savedOrder.every((id) => validIds.has(id))
    ) {
      optionOrderMap[decision.id] = savedOrder;
    }
  }

  const decisionResponses = { ...fresh.decisionResponses };
  for (const decision of caseData.decisions) {
    const saved = raw.decisionResponses?.[decision.id];
    if (saved) {
      decisionResponses[decision.id] = {
        selectedOptionId:
          typeof saved.selectedOptionId === 'string' ? saved.selectedOptionId : null,
        citedExhibitIds: Array.isArray(saved.citedExhibitIds)
          ? saved.citedExhibitIds.filter((id): id is string => typeof id === 'string')
          : [],
      };
    }
  }

  const writtenResponses = { ...fresh.writtenResponses };
  for (const q of caseData.writtenQuestions) {
    const saved = raw.writtenResponses?.[q.id];
    if (saved) {
      writtenResponses[q.id] = {
        answerText: typeof saved.answerText === 'string' ? saved.answerText : '',
        submitted: Boolean(saved.submitted),
        checkedRubricIds: Array.isArray(saved.checkedRubricIds)
          ? saved.checkedRubricIds.filter((id): id is string => typeof id === 'string')
          : [],
        selfAssessmentConfirmed: Boolean(saved.selfAssessmentConfirmed),
      };
    }
  }

  const testingFindings = { ...fresh.testingFindings };
  for (const slot of caseData.testingWorkbook?.findingSlots ?? []) {
    const saved = raw.testingFindings?.[slot.id];
    if (saved) {
      testingFindings[slot.id] = {
        condition: typeof saved.condition === 'string' ? saved.condition : '',
        criteria: typeof saved.criteria === 'string' ? saved.criteria : '',
        effect: typeof saved.effect === 'string' ? saved.effect : '',
      };
    }
  }

  const validExhibitIds = new Set(caseData.exhibits.map((e) => e.id));
  const validSampleIds = new Set(
    (caseData.testingWorkbook?.sampleItems ?? []).map((s) => s.id)
  );

  const unlockedHintLevels: Record<string, HintLevel> = {};
  if (raw.unlockedHintLevels && typeof raw.unlockedHintLevels === 'object') {
    for (const [k, v] of Object.entries(raw.unlockedHintLevels)) {
      if (v === 1 || v === 2 || v === 3) {
        unlockedHintLevels[k] = v;
      }
    }
  }

  return {
    version: 1,
    caseId: caseData.id,
    attemptId: typeof raw.attemptId === 'string' ? raw.attemptId : fresh.attemptId,
    currentStage: raw.currentStage ?? 'briefing',
    maxUnlockedStageIndex:
      typeof raw.maxUnlockedStageIndex === 'number' && raw.maxUnlockedStageIndex >= 0
        ? Math.min(raw.maxUnlockedStageIndex, 6)
        : 0,
    flaggedExhibitIds: Array.isArray(raw.flaggedExhibitIds)
      ? raw.flaggedExhibitIds.filter(
          (id): id is string => typeof id === 'string' && validExhibitIds.has(id)
        )
      : [],
    exhibitNotes:
      raw.exhibitNotes && typeof raw.exhibitNotes === 'object' ? raw.exhibitNotes : {},
    calculationInputs:
      raw.calculationInputs && typeof raw.calculationInputs === 'object'
        ? raw.calculationInputs
        : {},
    decisionResponses,
    optionOrderMap,
    writtenResponses,
    selectedSampleIds: Array.isArray(raw.selectedSampleIds)
      ? raw.selectedSampleIds.filter(
          (id): id is string => typeof id === 'string' && validSampleIds.has(id)
        )
      : [],
    testingFindings,
    conceptRefresherOpened: Boolean(raw.conceptRefresherOpened),
    unlockedHintLevels,
    elapsedSeconds:
      typeof raw.elapsedSeconds === 'number' && raw.elapsedSeconds >= 0
        ? Math.floor(raw.elapsedSeconds)
        : 0,
    submittedToDebrief: Boolean(raw.submittedToDebrief),
    startedAt: typeof raw.startedAt === 'string' ? raw.startedAt : fresh.startedAt,
    lastSavedAt: typeof raw.lastSavedAt === 'string' ? raw.lastSavedAt : fresh.lastSavedAt,
  };
}

export interface LoadAttemptResult {
  attempt: PersistedFinalAttempt;
  resumed: boolean;
  storageAvailable: boolean;
}

export function loadSavedAttempt(
  caseData: FinalCaseDefinition,
  modeOverride?: 'final' | 'inter'
): LoadAttemptResult {
  const mode = modeOverride ?? caseData.mode ?? 'final';
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return {
        attempt: createFreshAttempt(caseData),
        resumed: false,
        storageAvailable: false,
      };
    }

    const rawJson = window.localStorage.getItem(getCaseStorageKey(caseData.id, mode));
    if (!rawJson) {
      return {
        attempt: createFreshAttempt(caseData),
        resumed: false,
        storageAvailable: true,
      };
    }

    const parsed = JSON.parse(rawJson) as Partial<PersistedFinalAttempt>;
    if (!parsed || parsed.caseId !== caseData.id) {
      return {
        attempt: createFreshAttempt(caseData),
        resumed: false,
        storageAvailable: true,
      };
    }

    const hydrated = hydrateAttemptForCase(parsed, caseData);
    const hasProgress =
      hydrated.currentStage !== 'briefing' ||
      hydrated.elapsedSeconds > 0 ||
      hydrated.flaggedExhibitIds.length > 0 ||
      Object.keys(hydrated.exhibitNotes).length > 0 ||
      Object.keys(hydrated.calculationInputs).length > 0 ||
      Boolean(hydrated.conceptRefresherOpened) ||
      Object.keys(hydrated.unlockedHintLevels ?? {}).length > 0 ||
      hydrated.submittedToDebrief;

    return {
      attempt: hydrated,
      resumed: hasProgress,
      storageAvailable: true,
    };
  } catch {
    return {
      attempt: createFreshAttempt(caseData),
      resumed: false,
      storageAvailable: false,
    };
  }
}

export function saveAttempt(
  attempt: PersistedFinalAttempt,
  mode: 'final' | 'inter' = 'final'
): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    const payload: PersistedFinalAttempt = {
      ...attempt,
      lastSavedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(
      getCaseStorageKey(attempt.caseId, mode),
      JSON.stringify(payload)
    );
    return true;
  } catch {
    return false;
  }
}

export function clearSavedAttempt(
  caseId: string,
  mode: 'final' | 'inter' = 'final'
): boolean {
  return removeLocalStorageKey(getCaseStorageKey(caseId, mode));
}

export function formatElapsedTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}
