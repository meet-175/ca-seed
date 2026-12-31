import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { SEBI_CH8_LAW_REFERENCES } from './sebiCh8LawReferences';
import { SEBI_CH8_PART1_MODULES } from './sebiCh8Part1';
import { SEBI_CH8_PART2_MODULES } from './sebiCh8Part2';

export const SEBI_CH8_STORAGE_KEY = 'deepcase:sebi-ch8:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = SEBI_CH8_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'SEBI & Capital Markets — Chapter 8: SEBI (Delisting of Equity Shares) Regulations, 2021',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const SEBI_CH8_DELISTING_MODULES: DeepCaseModule[] = [
  ...SEBI_CH8_PART1_MODULES,
  ...SEBI_CH8_PART2_MODULES,
].map(hydrateModule);

export const SEBI_CH8_DELISTING_CATALOGUE: SecWiseCatalogueEntry[] =
  SEBI_CH8_DELISTING_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'Compliance Officer / Peer-Reviewed CS + Acquirer / Target IDC (2-Hour Dual-Role)',
    chapter: 'SEBI (Delisting of Equity Shares) Regulations, 2021',
    dataFile: 'src/data/corp/sebi/sebiCh8Delisting.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getSebiCh8Module(id: string): DeepCaseModule | undefined {
  return SEBI_CH8_DELISTING_MODULES.find((m) => m.id === id);
}

export { SEBI_CH8_LAW_REFERENCES };
export type { DeepCaseModule };
