import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { SEBI_CH7_LAW_REFERENCES } from './sebiCh7LawReferences';
import { SEBI_CH7_PART1_MODULES } from './sebiCh7Part1';
import { SEBI_CH7_PART2_MODULES } from './sebiCh7Part2';

export const SEBI_CH7_STORAGE_KEY = 'deepcase:sebi-ch7:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = SEBI_CH7_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'SEBI & Capital Markets — Chapter 7: SEBI (Buy-Back of Securities) Regulations, 2018',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const SEBI_CH7_BUYBACK_MODULES: DeepCaseModule[] = [
  ...SEBI_CH7_PART1_MODULES,
  ...SEBI_CH7_PART2_MODULES,
].map(hydrateModule);

export const SEBI_CH7_BUYBACK_CATALOGUE: SecWiseCatalogueEntry[] =
  SEBI_CH7_BUYBACK_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'Compliance Officer / Merchant Banker + Board / Promoters (2-Hour Dual-Role)',
    chapter: 'SEBI (Buy-Back of Securities) Regulations, 2018',
    dataFile: 'src/data/corp/sebi/sebiCh7Buyback.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getSebiCh7Module(id: string): DeepCaseModule | undefined {
  return SEBI_CH7_BUYBACK_MODULES.find((m) => m.id === id);
}

export { SEBI_CH7_LAW_REFERENCES };
export type { DeepCaseModule };
