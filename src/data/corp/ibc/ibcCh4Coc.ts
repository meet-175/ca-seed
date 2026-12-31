import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { IBC_CH4_LAW_REFERENCES } from './ibcCh4LawReferences';
import { IBC_CH4_PART1_MODULES } from './ibcCh4Part1';
import { IBC_CH4_PART2_MODULES } from './ibcCh4Part2';

export const IBC_CH4_STORAGE_KEY = 'deepcase:ibc-ch4:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = IBC_CH4_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'IBC, 2016 — Chapter 4 (Committee of Creditors, AR, RP Replacement, Meetings & Sec. 28 Veto, Sec. 21–28)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const IBC_CH4_COC_MODULES: DeepCaseModule[] = [
  ...IBC_CH4_PART1_MODULES,
  ...IBC_CH4_PART2_MODULES,
].map(hydrateModule);

export const IBC_CH4_COC_CATALOGUE: SecWiseCatalogueEntry[] =
  IBC_CH4_COC_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'RP + CoC (2-Hour Dual-Role)',
    chapter: 'IBC Ch 4 — Committee of Creditors (Sec. 21–28)',
    dataFile: 'src/data/corp/ibc/ibcCh4Coc.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getIbcCh4Module(id: string): DeepCaseModule | undefined {
  return IBC_CH4_COC_MODULES.find((m) => m.id === id);
}

export { IBC_CH4_LAW_REFERENCES };
export type { DeepCaseModule };
