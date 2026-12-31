import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { SEBI_CH1_LAW_REFERENCES } from './sebiCh1LawReferences';
import { SEBI_CH1_PART1_MODULES } from './sebiCh1Part1';
import { SEBI_CH1_PART2_MODULES } from './sebiCh1Part2';

export const SEBI_CH1_STORAGE_KEY = 'deepcase:sebi-ch1:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = SEBI_CH1_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'SEBI Act, 1992 — Chapter 1 (Board Powers, Investigation, Adjudication, SAT Appeals, Settlement & Recovery, Sec. 4–28A)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const SEBI_CH1_ACT_MODULES: DeepCaseModule[] = [
  ...SEBI_CH1_PART1_MODULES,
  ...SEBI_CH1_PART2_MODULES,
].map(hydrateModule);

export const SEBI_CH1_ACT_CATALOGUE: SecWiseCatalogueEntry[] =
  SEBI_CH1_ACT_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'Compliance / Counsel + Board (2-Hour Dual-Role)',
    chapter: 'SEBI Act Ch 1 — Powers, Adjudication, SAT & Recovery (Sec. 4–28A)',
    dataFile: 'src/data/corp/sebi/sebiCh1Act.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getSebiCh1Module(id: string): DeepCaseModule | undefined {
  return SEBI_CH1_ACT_MODULES.find((m) => m.id === id);
}

export { SEBI_CH1_LAW_REFERENCES };
export type { DeepCaseModule };
