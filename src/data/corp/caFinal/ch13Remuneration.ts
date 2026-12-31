import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH13_LAW_REFERENCES } from './ch13LawReferences';
import { CH13_PART1_MODULES } from './ch13Part1';
import { CH13_PART2_MODULES } from './ch13Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH13_STORAGE_KEY = 'deepcase:ch13:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH13_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XIII (Managerial Personnel, Sec. 196–205 & Sch. V)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH13_REMUNERATION_MODULES: DeepCaseModule[] = [
  ...CH13_PART1_MODULES,
  ...CH13_PART2_MODULES,
].map(hydrateModule);

export const CH13_REMUNERATION_CATALOGUE: SecWiseCatalogueEntry[] = CH13_REMUNERATION_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XIII — Managerial Personnel',
  dataFile: 'src/data/corp/caFinal/ch13Remuneration.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh13Module(id: string): DeepCaseModule | undefined {
  return CH13_REMUNERATION_MODULES.find((m) => m.id === id);
}

export { CH13_LAW_REFERENCES };
export type { DeepCaseModule };
