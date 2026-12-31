import type { SecWiseCatalogueEntry } from '../secwise/types';
import { CH29_LAW_REFERENCES } from './ch29LawReferences';
import { CH29_PART1_MODULES } from './ch29Part1';
import { CH29_PART2_MODULES } from './ch29Part2';
import type { DeepCaseModule, DeepCaseModuleInput } from './types';

export const CH29_STORAGE_KEY = 'deepcase:ch29:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = CH29_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'CA Final Paper 4 — Chapter XXIX (Miscellaneous Provisions: Fraud, Adjudication, Dormant, Exemptions & Illegal Association, Sec. 447–470)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const CH29_MISC_MODULES: DeepCaseModule[] = [
  ...CH29_PART1_MODULES,
  ...CH29_PART2_MODULES,
].map(hydrateModule);

export const CH29_MISC_CATALOGUE: SecWiseCatalogueEntry[] =
  CH29_MISC_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'CM + BM (2-Hour Dual-Role)',
    chapter: 'Ch XXIX — Miscellaneous (Sec. 447–470)',
    dataFile: 'src/data/corp/caFinal/ch29Misc.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getCh29Module(id: string): DeepCaseModule | undefined {
  return CH29_MISC_MODULES.find((m) => m.id === id);
}

export { CH29_LAW_REFERENCES };
export type { DeepCaseModule };
