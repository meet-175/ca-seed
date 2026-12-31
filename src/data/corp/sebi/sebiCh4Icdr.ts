import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { SEBI_CH4_LAW_REFERENCES } from './sebiCh4LawReferences';
import { SEBI_CH4_PART1_MODULES } from './sebiCh4Part1';
import { SEBI_CH4_PART2_MODULES } from './sebiCh4Part2';

export const SEBI_CH4_STORAGE_KEY = 'deepcase:sebi-ch4:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = SEBI_CH4_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'SEBI & Capital Markets — Chapter 4: SEBI (ICDR) Regulations, 2018 (IPO, Rights, Pref, QIP & SME)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const SEBI_CH4_ICDR_MODULES: DeepCaseModule[] = [
  ...SEBI_CH4_PART1_MODULES,
  ...SEBI_CH4_PART2_MODULES,
].map(hydrateModule);

export const SEBI_CH4_ICDR_CATALOGUE: SecWiseCatalogueEntry[] =
  SEBI_CH4_ICDR_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'Compliance Officer / BRLM + Issuer Board / Promoters (2-Hour Dual-Role)',
    chapter: 'SEBI (ICDR) Regulations, 2018',
    dataFile: 'src/data/corp/sebi/sebiCh4Icdr.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getSebiCh4Module(id: string): DeepCaseModule | undefined {
  return SEBI_CH4_ICDR_MODULES.find((m) => m.id === id);
}

export { SEBI_CH4_LAW_REFERENCES };
export type { DeepCaseModule };
