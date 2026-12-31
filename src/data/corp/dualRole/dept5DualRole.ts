import type { Dept5DualRoleSpec } from '../../../components/corp-engine/dualRole/Dept5DualRoleControls';
import { DEPT5_CORE_DUAL_ROLE } from './dept5CoreDualRole';
import { DEPT5_GENERAL_DUAL_ROLE } from './dept5GeneralDualRole';
import { DEPT5_BOARD_DUAL_ROLE } from './dept5BoardDualRole';

export const DEPT5_DUAL_ROLE_STORAGE_KEY = 'dualrole:dept5:v1';

export const DEPT5_ALL_SPECS: Dept5DualRoleSpec[] = [
  ...DEPT5_CORE_DUAL_ROLE,
  ...DEPT5_GENERAL_DUAL_ROLE,
  ...DEPT5_BOARD_DUAL_ROLE,
];

export const DEPT5_ALL_SCENARIO_IDS: string[] = DEPT5_ALL_SPECS.map((s) => s.scenarioId);

const BY_CODE = new Map<string, Dept5DualRoleSpec>(
  DEPT5_ALL_SPECS.map((spec) => [spec.code.toUpperCase(), spec])
);

const BY_ID = new Map<string, Dept5DualRoleSpec>(
  DEPT5_ALL_SPECS.map((spec) => [spec.scenarioId, spec])
);

/**
 * Resolves a scenario code (e.g. 'M5.15-A', 'M5.1-B', 'CR1-A') to its Dept5DualRoleSpec.
 */
export function resolveDept5SpecByCode(code?: string): Dept5DualRoleSpec | undefined {
  if (!code) return undefined;
  const normalized = code.trim().toUpperCase().replace(/-[A-Z0-9]+$/, '');
  return BY_CODE.get(normalized);
}

/**
 * Resolves a spec directly by its canonical scenarioId (e.g. 'm5-15-board-frequency', 'cr1-debenture-meeting').
 */
export function resolveDept5SpecById(scenarioId?: string): Dept5DualRoleSpec | undefined {
  if (!scenarioId) return undefined;
  return BY_ID.get(scenarioId);
}

/**
 * Maps committeeTypeId ('audit_committee', 'nrc', 'src', 'csr') to its canonical Dept5DualRoleSpec.
 */
export function resolveDept5SpecByCommitteeType(committeeTypeId?: string): Dept5DualRoleSpec | undefined {
  if (!committeeTypeId) return undefined;
  if (committeeTypeId === 'audit_committee') return BY_CODE.get('M5.22');
  if (committeeTypeId === 'nrc' || committeeTypeId === 'src') return BY_CODE.get('M5.23');
  if (committeeTypeId === 'csr') return BY_CODE.get('M5.24');
  return undefined;
}
