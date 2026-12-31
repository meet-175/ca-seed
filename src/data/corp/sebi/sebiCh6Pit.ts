import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { SEBI_CH6_LAW_REFERENCES } from './sebiCh6LawReferences';
import { SEBI_CH6_PART1_MODULES } from './sebiCh6Part1';
import { SEBI_CH6_PART2_MODULES } from './sebiCh6Part2';

export const SEBI_CH6_STORAGE_KEY = 'deepcase:sebi-ch6:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = SEBI_CH6_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'SEBI & Capital Markets — Chapter 6: SEBI (PIT) Regulations, 2015 (Insider Trading)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const SEBI_CH6_PIT_MODULES: DeepCaseModule[] = [
  ...SEBI_CH6_PART1_MODULES,
  ...SEBI_CH6_PART2_MODULES,
].map(hydrateModule);

export const SEBI_CH6_PIT_CATALOGUE: SecWiseCatalogueEntry[] =
  SEBI_CH6_PIT_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'Compliance Officer + Board / Audit Committee / Designated Persons (2-Hour Dual-Role)',
    chapter: 'SEBI (PIT) Regulations, 2015',
    dataFile: 'src/data/corp/sebi/sebiCh6Pit.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getSebiCh6Module(id: string): DeepCaseModule | undefined {
  return SEBI_CH6_PIT_MODULES.find((m) => m.id === id);
}

export { SEBI_CH6_LAW_REFERENCES };
export type { DeepCaseModule };
