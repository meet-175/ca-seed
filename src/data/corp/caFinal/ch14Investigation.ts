import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH14_LAW_REFERENCES } from './ch14LawReferences';
import { CH14_PART1_MODULES } from './ch14Part1';
import { CH14_PART2_MODULES } from './ch14Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH14_STORAGE_KEY = 'deepcase:ch14:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH14_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XIV (Inspection, Inquiry & Investigation, Sec. 206–229)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH14_INVESTIGATION_MODULES: DeepCaseModule[] = [
  ...CH14_PART1_MODULES,
  ...CH14_PART2_MODULES,
].map(hydrateModule);

export const CH14_INVESTIGATION_CATALOGUE: SecWiseCatalogueEntry[] = CH14_INVESTIGATION_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XIV — Inspection & Investigation',
  dataFile: 'src/data/corp/caFinal/ch14Investigation.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh14Module(id: string): DeepCaseModule | undefined {
  return CH14_INVESTIGATION_MODULES.find((m) => m.id === id);
}

export { CH14_LAW_REFERENCES };
export type { DeepCaseModule };
