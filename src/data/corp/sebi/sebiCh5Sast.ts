import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { SEBI_CH5_LAW_REFERENCES } from './sebiCh5LawReferences';
import { SEBI_CH5_PART1_MODULES } from './sebiCh5Part1';
import { SEBI_CH5_PART2_MODULES } from './sebiCh5Part2';

export const SEBI_CH5_STORAGE_KEY = 'deepcase:sebi-ch5:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = SEBI_CH5_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'SEBI & Capital Markets — Chapter 5: SEBI (SAST) Regulations, 2011 (Takeover Code)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const SEBI_CH5_SAST_MODULES: DeepCaseModule[] = [
  ...SEBI_CH5_PART1_MODULES,
  ...SEBI_CH5_PART2_MODULES,
].map(hydrateModule);

export const SEBI_CH5_SAST_CATALOGUE: SecWiseCatalogueEntry[] =
  SEBI_CH5_SAST_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'Compliance Officer / Offer Manager + Acquirer / Target IDC (2-Hour Dual-Role)',
    chapter: 'SEBI (SAST) Regulations, 2011',
    dataFile: 'src/data/corp/sebi/sebiCh5Sast.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getSebiCh5Module(id: string): DeepCaseModule | undefined {
  return SEBI_CH5_SAST_MODULES.find((m) => m.id === id);
}

export { SEBI_CH5_LAW_REFERENCES };
export type { DeepCaseModule };
