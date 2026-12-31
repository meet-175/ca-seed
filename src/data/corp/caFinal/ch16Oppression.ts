import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH16_LAW_REFERENCES } from './ch16LawReferences';
import { CH16_PART1_MODULES } from './ch16Part1';
import { CH16_PART2_MODULES } from './ch16Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH16_STORAGE_KEY = 'deepcase:ch16:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH16_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XVI (Oppression & Mismanagement, Sec. 241–246)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH16_OPPRESSION_MODULES: DeepCaseModule[] = [
  ...CH16_PART1_MODULES,
  ...CH16_PART2_MODULES,
].map(hydrateModule);

export const CH16_OPPRESSION_CATALOGUE: SecWiseCatalogueEntry[] = CH16_OPPRESSION_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XVI — Oppression & Mismanagement',
  dataFile: 'src/data/corp/caFinal/ch16Oppression.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh16Module(id: string): DeepCaseModule | undefined {
  return CH16_OPPRESSION_MODULES.find((m) => m.id === id);
}

export { CH16_LAW_REFERENCES };
export type { DeepCaseModule };
