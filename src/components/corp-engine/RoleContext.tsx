import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { CompanyLedger, CorpRole } from '../../types/corp/companyLedger';

interface RoleContextValue {
  currentRole: CorpRole | null;
  setCurrentRole: (role: CorpRole) => void;
  roleLocked: boolean;
  canSwitchRoleReplay: boolean;
  switchRoleReplay: () => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

interface RoleContextProviderProps {
  ledger: CompanyLedger;
  totalAssignmentsInDept: number;
  onSelectPrimaryRole: (role: CorpRole) => void;
  onSwitchRoleReplay: (nextRole: CorpRole) => void;
  children: React.ReactNode;
}

export const RoleContextProvider: React.FC<RoleContextProviderProps> = ({
  ledger,
  totalAssignmentsInDept,
  onSelectPrimaryRole,
  onSwitchRoleReplay,
  children,
}) => {
  const [overrideRole, setOverrideRole] = useState<CorpRole | null>(null);
  const currentRole = overrideRole ?? ledger.primaryRole;

  const hasCompletedCurrentRole = useMemo(() => {
    if (!currentRole) return false;
    const completedIds = new Set(
      ledger.roleHistory
        .filter((r) => r.role === currentRole)
        .map((r) => r.assignmentId)
    );
    return (
      ledger.lifecycleCompletedRoles.includes(currentRole) ||
      completedIds.size >= totalAssignmentsInDept
    );
  }, [currentRole, ledger.lifecycleCompletedRoles, ledger.roleHistory, totalAssignmentsInDept]);

  // Unified per-module dual-role switching: players may switch CM <-> BM freely at any time.
  const canSwitchRoleReplay = true;

  const setCurrentRole = useCallback(
    (role: CorpRole) => {
      if (!ledger.primaryRole) {
        onSelectPrimaryRole(role);
      } else if (role !== currentRole) {
        onSwitchRoleReplay(role);
      }
      setOverrideRole(role);
    },
    [currentRole, ledger.primaryRole, onSelectPrimaryRole, onSwitchRoleReplay]
  );

  const switchRoleReplay = useCallback(() => {
    const active = currentRole ?? 'CM';
    const nextRole: CorpRole = active === 'CM' ? 'BM' : 'CM';
    onSwitchRoleReplay(nextRole);
    setOverrideRole(nextRole);
  }, [currentRole, onSwitchRoleReplay]);

  const value = useMemo<RoleContextValue>(
    () => ({
      currentRole,
      setCurrentRole,
      roleLocked: false,
      canSwitchRoleReplay,
      switchRoleReplay,
    }),
    [currentRole, setCurrentRole, canSwitchRoleReplay, switchRoleReplay]
  );

  // Keep lint happy for derived completion helper used by future dept badges
  void hasCompletedCurrentRole;

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
};

export function useCorpRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) {
    throw new Error('useCorpRole must be used inside RoleContextProvider');
  }
  return ctx;
}
