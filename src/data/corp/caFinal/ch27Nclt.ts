import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH27_LAW_REFERENCES } from './ch27LawReferences';
import { CH27_PART1_MODULES } from './ch27Part1';
import { CH27_PART2_MODULES } from './ch27Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH27_STORAGE_KEY = 'deepcase:ch27:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH27_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XXVII (NCLT & NCLAT, Sec. 407–434)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH27_NCLT_MODULES: DeepCaseModule[] = [
  ...CH27_PART1_MODULES,
  ...CH27_PART2_MODULES,
].map(hydrateModule);

export const CH27_NCLT_CATALOGUE: SecWiseCatalogueEntry[] = CH27_NCLT_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XXVII — NCLT & NCLAT (Sec. 407–434)',
  dataFile: 'src/data/corp/caFinal/ch27Nclt.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh27Module(id: string): DeepCaseModule | undefined {
  return CH27_NCLT_MODULES.find((m) => m.id === id);
}

export { CH27_LAW_REFERENCES };
export type { DeepCaseModule };
