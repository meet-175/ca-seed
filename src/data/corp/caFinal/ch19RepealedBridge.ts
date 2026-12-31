import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH19_LAW_REFERENCES } from './ch19LawReferences';
import { CH19_PART1_MODULES } from './ch19Part1';
import { CH19_PART2_MODULES } from './ch19Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH19_STORAGE_KEY = 'deepcase:ch19:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH19_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XIX Bridge (Legacy Sick Co Repeal & IBC Distress Triage)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH19_REPEALED_BRIDGE_MODULES: DeepCaseModule[] = [
  ...CH19_PART1_MODULES,
  ...CH19_PART2_MODULES,
].map(hydrateModule);

export const CH19_REPEALED_BRIDGE_CATALOGUE: SecWiseCatalogueEntry[] = CH19_REPEALED_BRIDGE_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XIX Bridge — Distress Triage & IBC',
  dataFile: 'src/data/corp/caFinal/ch19RepealedBridge.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh19Module(id: string): DeepCaseModule | undefined {
  return CH19_REPEALED_BRIDGE_MODULES.find((m) => m.id === id);
}

export { CH19_LAW_REFERENCES };
export type { DeepCaseModule };
