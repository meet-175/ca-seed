import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH11_LAW_REFERENCES } from './ch11LawReferences';
import { CH11_PART1_MODULES } from './ch11Part1';
import { CH11_PART2_MODULES } from './ch11Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH11_STORAGE_KEY = 'deepcase:ch11:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH11_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XI (Directors, Sec. 149–172)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH11_DIRECTORS_MODULES: DeepCaseModule[] = [
  ...CH11_PART1_MODULES,
  ...CH11_PART2_MODULES,
].map(hydrateModule);

export const CH11_DIRECTORS_CATALOGUE: SecWiseCatalogueEntry[] = CH11_DIRECTORS_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XI — Directors',
  dataFile: 'src/data/corp/caFinal/ch11Directors.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh11Module(id: string): DeepCaseModule | undefined {
  return CH11_DIRECTORS_MODULES.find((m) => m.id === id);
}

export { CH11_LAW_REFERENCES };
export type { DeepCaseModule };
