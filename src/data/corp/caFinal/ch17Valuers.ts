import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH17_LAW_REFERENCES } from './ch17LawReferences';
import { CH17_PART1_MODULES } from './ch17Part1';
import { CH17_PART2_MODULES } from './ch17Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH17_STORAGE_KEY = 'deepcase:ch17:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH17_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XVII (Registered Valuers, Sec. 247 & Valuation Rules)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH17_VALUERS_MODULES: DeepCaseModule[] = [
  ...CH17_PART1_MODULES,
  ...CH17_PART2_MODULES,
].map(hydrateModule);

export const CH17_VALUERS_CATALOGUE: SecWiseCatalogueEntry[] = CH17_VALUERS_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XVII — Registered Valuers & Valuation',
  dataFile: 'src/data/corp/caFinal/ch17Valuers.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh17Module(id: string): DeepCaseModule | undefined {
  return CH17_VALUERS_MODULES.find((m) => m.id === id);
}

export { CH17_LAW_REFERENCES };
export type { DeepCaseModule };
