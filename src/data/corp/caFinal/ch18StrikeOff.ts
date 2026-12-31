import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH18_LAW_REFERENCES } from './ch18LawReferences';
import { CH18_PART1_MODULES } from './ch18Part1';
import { CH18_PART2_MODULES } from './ch18Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH18_STORAGE_KEY = 'deepcase:ch18:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH18_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XVIII (Removal of Names / Strike-Off, Sec. 248–252)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH18_STRIKEOFF_MODULES: DeepCaseModule[] = [
  ...CH18_PART1_MODULES,
  ...CH18_PART2_MODULES,
].map(hydrateModule);

export const CH18_STRIKEOFF_CATALOGUE: SecWiseCatalogueEntry[] = CH18_STRIKEOFF_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XVIII — Strike-Off & Revival',
  dataFile: 'src/data/corp/caFinal/ch18StrikeOff.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh18Module(id: string): DeepCaseModule | undefined {
  return CH18_STRIKEOFF_MODULES.find((m) => m.id === id);
}

export { CH18_LAW_REFERENCES };
export type { DeepCaseModule };
