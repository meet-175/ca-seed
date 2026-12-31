import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH24_LAW_REFERENCES } from './ch24LawReferences';
import { CH24_PART1_MODULES } from './ch24Part1';
import { CH24_PART2_MODULES } from './ch24Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH24_STORAGE_KEY = 'deepcase:ch24:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH24_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XXIV (Registration Offices & Fees, Sec. 396–404 & MCA21 V3)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH24_REG_MODULES: DeepCaseModule[] = [
  ...CH24_PART1_MODULES,
  ...CH24_PART2_MODULES,
].map(hydrateModule);

export const CH24_REG_CATALOGUE: SecWiseCatalogueEntry[] = CH24_REG_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XXIV — Reg Offices & MCA21 V3',
  dataFile: 'src/data/corp/caFinal/ch24RegOffices.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh24Module(id: string): DeepCaseModule | undefined {
  return CH24_REG_MODULES.find((m) => m.id === id);
}

export { CH24_LAW_REFERENCES };
export type { DeepCaseModule };
