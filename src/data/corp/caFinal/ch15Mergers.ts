import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH15_LAW_REFERENCES } from './ch15LawReferences';
import { CH15_PART1_MODULES } from './ch15Part1';
import { CH15_PART2_MODULES } from './ch15Part2';
import { CH15_PART3_MODULES } from './ch15Part3';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH15_STORAGE_KEY = 'deepcase:ch15:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH15_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XV (Compromises, Arrangements & Amalgamations, Sec. 230–240)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH15_MERGERS_MODULES: DeepCaseModule[] = [
  ...CH15_PART1_MODULES,
  ...CH15_PART2_MODULES,
  ...CH15_PART3_MODULES,
].map(hydrateModule);

export const CH15_MERGERS_CATALOGUE: SecWiseCatalogueEntry[] = CH15_MERGERS_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XV — Mergers & Amalgamations',
  dataFile: 'src/data/corp/caFinal/ch15Mergers.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh15Module(id: string): DeepCaseModule | undefined {
  return CH15_MERGERS_MODULES.find((m) => m.id === id);
}

export { CH15_LAW_REFERENCES };
export type { DeepCaseModule };
