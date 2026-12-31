import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH26_LAW_REFERENCES } from './ch26LawReferences';
import { CH26_PART1_MODULES } from './ch26Part1';
import { CH26_PART2_MODULES } from './ch26Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH26_STORAGE_KEY = 'deepcase:ch26:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH26_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XXVI (Nidhis, Sec. 406 & Nidhi Rules, 2014)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH26_NIDHI_MODULES: DeepCaseModule[] = [
  ...CH26_PART1_MODULES,
  ...CH26_PART2_MODULES,
].map(hydrateModule);

export const CH26_NIDHI_CATALOGUE: SecWiseCatalogueEntry[] = CH26_NIDHI_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XXVI — Nidhis (Sec. 406)',
  dataFile: 'src/data/corp/caFinal/ch26Nidhis.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh26Module(id: string): DeepCaseModule | undefined {
  return CH26_NIDHI_MODULES.find((m) => m.id === id);
}

export { CH26_LAW_REFERENCES };
export type { DeepCaseModule };
