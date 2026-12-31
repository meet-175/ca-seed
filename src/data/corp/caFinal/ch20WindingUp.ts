import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH20_LAW_REFERENCES } from './ch20LawReferences';
import { CH20_PART1_MODULES } from './ch20Part1';
import { CH20_PART2_MODULES } from './ch20Part2';
import { CH20_PART3_MODULES } from './ch20Part3';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH20_STORAGE_KEY = 'deepcase:ch20:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH20_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XX (Winding Up, Sec. 270–365)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH20_WINDING_UP_MODULES: DeepCaseModule[] = [
  ...CH20_PART1_MODULES,
  ...CH20_PART2_MODULES,
  ...CH20_PART3_MODULES,
].map(hydrateModule);

export const CH20_WINDING_UP_CATALOGUE: SecWiseCatalogueEntry[] = CH20_WINDING_UP_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XX — Winding Up (Sec. 270–365)',
  dataFile: 'src/data/corp/caFinal/ch20WindingUp.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh20Module(id: string): DeepCaseModule | undefined {
  return CH20_WINDING_UP_MODULES.find((m) => m.id === id);
}

export { CH20_LAW_REFERENCES };
export type { DeepCaseModule };
