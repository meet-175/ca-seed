import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { SEBI_CH2_LAW_REFERENCES } from './sebiCh2LawReferences';
import { SEBI_CH2_PART1_MODULES } from './sebiCh2Part1';
import { SEBI_CH2_PART2_MODULES } from './sebiCh2Part2';

export const SEBI_CH2_STORAGE_KEY = 'deepcase:sebi-ch2:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = SEBI_CH2_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'SEBI & Capital Markets — Chapter 2: SCRA, 1956 & SCRR, 1957 (Sec. 2–27B & Rules 19/19A)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const SEBI_CH2_SCRA_MODULES: DeepCaseModule[] = [
  ...SEBI_CH2_PART1_MODULES,
  ...SEBI_CH2_PART2_MODULES,
].map(hydrateModule);

export const SEBI_CH2_SCRA_CATALOGUE: SecWiseCatalogueEntry[] =
  SEBI_CH2_SCRA_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'Compliance Officer + Board / Promoters (2-Hour Dual-Role)',
    chapter: 'SCRA, 1956 & SCRR, 1957 (Sec. 2–27B & Rules 19/19A)',
    dataFile: 'src/data/corp/sebi/sebiCh2Scra.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getSebiCh2Module(id: string): DeepCaseModule | undefined {
  return SEBI_CH2_SCRA_MODULES.find((m) => m.id === id);
}

export { SEBI_CH2_LAW_REFERENCES };
export type { DeepCaseModule };
