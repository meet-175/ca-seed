import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH21_LAW_REFERENCES } from './ch21LawReferences';
import { CH21_PART1_MODULES } from './ch21Part1';
import { CH21_PART2_MODULES } from './ch21Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH21_STORAGE_KEY = 'deepcase:ch21:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH21_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XXI (Part I Conversion & Producer Companies, Sec. 366–378ZU)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH21_PRODUCER_MODULES: DeepCaseModule[] = [
  ...CH21_PART1_MODULES,
  ...CH21_PART2_MODULES,
].map(hydrateModule);

export const CH21_PRODUCER_CATALOGUE: SecWiseCatalogueEntry[] = CH21_PRODUCER_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XXI — Conversion & Producer Cos',
  dataFile: 'src/data/corp/caFinal/ch21Producer.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh21Module(id: string): DeepCaseModule | undefined {
  return CH21_PRODUCER_MODULES.find((m) => m.id === id);
}

export { CH21_LAW_REFERENCES };
export type { DeepCaseModule };
