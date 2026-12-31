import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH23_LAW_REFERENCES } from './ch23LawReferences';
import { CH23_PART1_MODULES } from './ch23Part1';
import { CH23_PART2_MODULES } from './ch23Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH23_STORAGE_KEY = 'deepcase:ch23:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH23_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter: 'CA Final Paper 4 — Chapter XXIII (Government Companies, Sec. 394–395 & PSU Governance)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH23_GOVT_MODULES: DeepCaseModule[] = [
  ...CH23_PART1_MODULES,
  ...CH23_PART2_MODULES,
].map(hydrateModule);

export const CH23_GOVT_CATALOGUE: SecWiseCatalogueEntry[] = CH23_GOVT_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM + BM (2-Hour Dual-Role)',
  chapter: 'Ch XXIII — Govt Companies & PSUs',
  dataFile: 'src/data/corp/caFinal/ch23GovtCompanies.ts',
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export function getCh23Module(id: string): DeepCaseModule | undefined {
  return CH23_GOVT_MODULES.find((m) => m.id === id);
}

export { CH23_LAW_REFERENCES };
export type { DeepCaseModule };
