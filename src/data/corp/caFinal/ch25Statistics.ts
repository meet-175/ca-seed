import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH25_LAW_REFERENCES } from './ch25LawReferences';
import { CH25_PART1_MODULES } from './ch25Part1';
import { CH25_PART2_MODULES } from './ch25Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH25_STORAGE_KEY = 'deepcase:ch25:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH25_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XXV (Statistics & MSME Reporting, Sec. 405)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH25_STATS_MODULES: DeepCaseModule[] = [
  ...CH25_PART1_MODULES,
  ...CH25_PART2_MODULES,
].map(hydrateModule);

export const CH25_STATS_CATALOGUE: SecWiseCatalogueEntry[] = CH25_STATS_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XXV — Statistics & MSME Reporting',
  dataFile: 'src/data/corp/caFinal/ch25Statistics.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh25Module(id: string): DeepCaseModule | undefined {
  return CH25_STATS_MODULES.find((m) => m.id === id);
}

export { CH25_LAW_REFERENCES };
export type { DeepCaseModule };
