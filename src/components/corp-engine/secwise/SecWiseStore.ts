import {
  SECWISE_STORAGE_KEY,
  type SecWiseHandoffArtifact,
  type SecWiseModuleState,
  type SecWiseRoleAttempt,
  type SecWiseStorageState,
} from '../../../data/corp/secwise/types';

export function loadSecWiseState(storageKey: string = SECWISE_STORAGE_KEY): SecWiseStorageState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { modules: {} };
    }
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return { modules: {} };
    const parsed = JSON.parse(raw) as Partial<SecWiseStorageState>;
    const modules =
      parsed.modules && typeof parsed.modules === 'object' ? parsed.modules : {};
    return { modules };
  } catch {
    return { modules: {} };
  }
}

export function saveSecWiseState(
  state: SecWiseStorageState,
  storageKey: string = SECWISE_STORAGE_KEY
): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function recordSecWiseCmCompletion(
  prev: SecWiseStorageState,
  params: {
    moduleId: string;
    attempt: SecWiseRoleAttempt;
    artifact: SecWiseHandoffArtifact;
  },
  storageKey: string = SECWISE_STORAGE_KEY
): SecWiseStorageState {
  const existing: SecWiseModuleState = prev.modules[params.moduleId] ?? {};
  const next: SecWiseStorageState = {
    modules: {
      ...prev.modules,
      [params.moduleId]: {
        ...existing,
        cm: params.attempt,
        handoff: {
          cmCompleted: true,
          cmDecisions: params.attempt.decisions,
          artifact: params.artifact,
          createdAt: params.attempt.completedAt,
        },
      },
    },
  };
  saveSecWiseState(next, storageKey);
  return next;
}

export function recordSecWiseBmCompletion(
  prev: SecWiseStorageState,
  params: {
    moduleId: string;
    attempt: SecWiseRoleAttempt;
  },
  storageKey: string = SECWISE_STORAGE_KEY
): SecWiseStorageState {
  const existing: SecWiseModuleState = prev.modules[params.moduleId] ?? {};
  const next: SecWiseStorageState = {
    modules: {
      ...prev.modules,
      [params.moduleId]: {
        ...existing,
        bm: params.attempt,
      },
    },
  };
  saveSecWiseState(next, storageKey);
  return next;
}

export function getSecWiseModuleState(
  state: SecWiseStorageState,
  moduleId: string
): SecWiseModuleState {
  return state.modules[moduleId] ?? {};
}
