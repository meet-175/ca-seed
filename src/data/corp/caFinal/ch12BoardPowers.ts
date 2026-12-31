import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH12_LAW_REFERENCES } from './ch12LawReferences';
import { CH12_PART1_MODULES } from './ch12Part1';
import { CH12_PART2_MODULES } from './ch12Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH12_STORAGE_KEY = 'deepcase:ch12:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH12_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XII (Meetings of Board & Its Powers, Sec. 173–195)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH12_BOARD_POWERS_MODULES: DeepCaseModule[] = [
  ...CH12_PART1_MODULES,
  ...CH12_PART2_MODULES,
].map(hydrateModule);

export const CH12_BOARD_POWERS_CATALOGUE: SecWiseCatalogueEntry[] = CH12_BOARD_POWERS_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XII — Board & Powers',
  dataFile: 'src/data/corp/caFinal/ch12BoardPowers.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh12Module(id: string): DeepCaseModule | undefined {
  return CH12_BOARD_POWERS_MODULES.find((m) => m.id === id);
}

export { CH12_LAW_REFERENCES };
export type { DeepCaseModule };
