import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { SEBI_CH3_LAW_REFERENCES } from './sebiCh3LawReferences';
import { SEBI_CH3_PART1_MODULES } from './sebiCh3Part1';
import { SEBI_CH3_PART2_MODULES } from './sebiCh3Part2';

export const SEBI_CH3_STORAGE_KEY = 'deepcase:sebi-ch3:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = SEBI_CH3_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'SEBI & Capital Markets — Chapter 3: SEBI (LODR) Regulations, 2015 (Reg. 15–62)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const SEBI_CH3_LODR_MODULES: DeepCaseModule[] = [
  ...SEBI_CH3_PART1_MODULES,
  ...SEBI_CH3_PART2_MODULES,
].map(hydrateModule);

export const SEBI_CH3_LODR_CATALOGUE: SecWiseCatalogueEntry[] =
  SEBI_CH3_LODR_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'CS / Compliance Officer + Board / Audit Committee (2-Hour Dual-Role)',
    chapter: 'SEBI (LODR) Regulations, 2015 (Reg. 15–62)',
    dataFile: 'src/data/corp/sebi/sebiCh3Lodr.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getSebiCh3Module(id: string): DeepCaseModule | undefined {
  return SEBI_CH3_LODR_MODULES.find((m) => m.id === id);
}

export { SEBI_CH3_LAW_REFERENCES };
export type { DeepCaseModule };
