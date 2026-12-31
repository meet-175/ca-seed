import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type {
  HandoffArtifact,
  PublicModuleState,
  PublicRoleAttempt,
  PublicTrackRole,
  PublicTrackStorageState,
} from '../../../data/corp/publicTrack/types';
import {
  getPublicModuleProgress,
  loadPublicTrackState,
  recordPublicBmCompletion,
  recordPublicCmCompletion,
  setPublicTrackRole,
} from './PublicHandoffStore';

interface PublicRoleContextValue {
  state: PublicTrackStorageState;
  currentRole: PublicTrackRole;
  setRole: (role: PublicTrackRole) => void;
  saveCmCompletion: (
    moduleId: string,
    attempt: PublicRoleAttempt,
    artifact: HandoffArtifact
  ) => void;
  saveBmCompletion: (moduleId: string, attempt: PublicRoleAttempt) => void;
  getModuleState: (moduleId: string) => PublicModuleState;
}

const PublicRoleContext = createContext<PublicRoleContextValue | null>(null);

export const PublicRoleContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<PublicTrackStorageState>(() => loadPublicTrackState());

  const setRole = useCallback((role: PublicTrackRole) => {
    setState((prev) => setPublicTrackRole(prev, role));
  }, []);

  const saveCmCompletion = useCallback(
    (moduleId: string, attempt: PublicRoleAttempt, artifact: HandoffArtifact) => {
      setState((prev) => recordPublicCmCompletion(prev, { moduleId, attempt, artifact }));
    },
    []
  );

  const saveBmCompletion = useCallback((moduleId: string, attempt: PublicRoleAttempt) => {
    setState((prev) => recordPublicBmCompletion(prev, { moduleId, attempt }));
  }, []);

  const getModuleState = useCallback(
    (moduleId: string) => getPublicModuleProgress(state, moduleId),
    [state]
  );

  const value = useMemo<PublicRoleContextValue>(
    () => ({
      state,
      currentRole: state.currentRole,
      setRole,
      saveCmCompletion,
      saveBmCompletion,
      getModuleState,
    }),
    [state, setRole, saveCmCompletion, saveBmCompletion, getModuleState]
  );

  return <PublicRoleContext.Provider value={value}>{children}</PublicRoleContext.Provider>;
};

export function usePublicRole(): PublicRoleContextValue {
  const ctx = useContext(PublicRoleContext);
  if (!ctx) {
    throw new Error('usePublicRole must be used inside PublicRoleContextProvider');
  }
  return ctx;
}
