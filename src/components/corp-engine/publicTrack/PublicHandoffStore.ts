import {
  PUBLIC_TRACK_STORAGE_KEY,
  type HandoffArtifact,
  type PublicModuleState,
  type PublicRoleAttempt,
  type PublicTrackRole,
  type PublicTrackStorageState,
} from '../../../data/corp/publicTrack/types';

export const DEFAULT_PUBLIC_TRACK_STATE: PublicTrackStorageState = {
  currentRole: 'CM',
  modules: {},
};

export function loadPublicTrackState(): PublicTrackStorageState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { currentRole: 'CM', modules: {} };
    }
    const raw = window.localStorage.getItem(PUBLIC_TRACK_STORAGE_KEY);
    if (!raw) return { currentRole: 'CM', modules: {} };
    const parsed = JSON.parse(raw) as Partial<PublicTrackStorageState>;
    const role: PublicTrackRole = parsed.currentRole === 'BM' ? 'BM' : 'CM';
    const modules =
      parsed.modules && typeof parsed.modules === 'object' ? parsed.modules : {};
    return { currentRole: role, modules };
  } catch {
    return { currentRole: 'CM', modules: {} };
  }
}

export function savePublicTrackState(state: PublicTrackStorageState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(PUBLIC_TRACK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function setPublicTrackRole(
  prev: PublicTrackStorageState,
  role: PublicTrackRole
): PublicTrackStorageState {
  const next: PublicTrackStorageState = {
    ...prev,
    currentRole: role,
  };
  savePublicTrackState(next);
  return next;
}

export function recordPublicCmCompletion(
  prev: PublicTrackStorageState,
  params: {
    moduleId: string;
    attempt: PublicRoleAttempt;
    artifact: HandoffArtifact;
  }
): PublicTrackStorageState {
  const existing: PublicModuleState = prev.modules[params.moduleId] ?? {};
  const next: PublicTrackStorageState = {
    ...prev,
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
  savePublicTrackState(next);
  return next;
}

export function recordPublicBmCompletion(
  prev: PublicTrackStorageState,
  params: {
    moduleId: string;
    attempt: PublicRoleAttempt;
  }
): PublicTrackStorageState {
  const existing: PublicModuleState = prev.modules[params.moduleId] ?? {};
  const next: PublicTrackStorageState = {
    ...prev,
    modules: {
      ...prev.modules,
      [params.moduleId]: {
        ...existing,
        bm: params.attempt,
      },
    },
  };
  savePublicTrackState(next);
  return next;
}

export function getPublicModuleProgress(
  state: PublicTrackStorageState,
  moduleId: string
): PublicModuleState {
  return state.modules[moduleId] ?? {};
}
