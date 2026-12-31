import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH28_LAW_REFERENCES } from './ch28LawReferences';
import { CH28_PART1_MODULES } from './ch28Part1';
import { CH28_PART2_MODULES } from './ch28Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH28_STORAGE_KEY = 'deepcase:ch28:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH28_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'CA Final Paper 4 — Chapter XXVIII (Special Courts, Compounding, Mediation & Lesser Penalties, Sec. 435–446B)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH28_SPECIAL_COURTS_MODULES: DeepCaseModule[] = [
  ...CH28_PART1_MODULES,
  ...CH28_PART2_MODULES,
].map(hydrateModule);

export const CH28_SPECIAL_COURTS_CATALOGUE: SecWiseCatalogueEntry[] =
  CH28_SPECIAL_COURTS_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'CM + BM (2-Hour Dual-Role)',
    chapter: 'Ch XXVIII — Special Courts (Sec. 435–446B)',
    dataFile: 'src/data/corp/caFinal/ch28SpecialCourts.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getCh28Module(id: string): DeepCaseModule | undefined {
  return CH28_SPECIAL_COURTS_MODULES.find((m) => m.id === id);
}

export { CH28_LAW_REFERENCES };
export type { DeepCaseModule };
