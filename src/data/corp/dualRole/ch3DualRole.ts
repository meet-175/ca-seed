import type { LabDualRoleSpec } from './types';
import { CH3_PART1_DUAL_ROLE_SPECS } from './ch3Part1DualRole';
import { CH3_PART2_DUAL_ROLE_SPECS } from './ch3Part2DualRole';

export const CH3_DUAL_ROLE_STORAGE_KEY = 'dualrole:ch3:v1';

export const CH3_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  ...CH3_PART1_DUAL_ROLE_SPECS,
  ...CH3_PART2_DUAL_ROLE_SPECS,
];

export function getCh3DualRoleSpec(trackId: string): LabDualRoleSpec | undefined {
  return CH3_DUAL_ROLE_SPECS.find((s) => s.scenarioId === trackId);
}
