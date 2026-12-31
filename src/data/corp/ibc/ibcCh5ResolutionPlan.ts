import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { IBC_CH5_LAW_REFERENCES } from './ibcCh5LawReferences';
import { IBC_CH5_PART1_MODULES } from './ibcCh5Part1';
import { IBC_CH5_PART2_MODULES } from './ibcCh5Part2';

export const IBC_CH5_STORAGE_KEY = 'deepcase:ibc-ch5:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = IBC_CH5_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'IBC, 2016 — Chapter 5 (Information Memorandum, Sec. 29A, Resolution Plans, Commercial Wisdom & Clean Slate, Sec. 29–32A)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const IBC_CH5_RESOLUTION_PLAN_MODULES: DeepCaseModule[] = [
  ...IBC_CH5_PART1_MODULES,
  ...IBC_CH5_PART2_MODULES,
].map(hydrateModule);

export const IBC_CH5_RESOLUTION_PLAN_CATALOGUE: SecWiseCatalogueEntry[] =
  IBC_CH5_RESOLUTION_PLAN_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'RP + CoC (2-Hour Dual-Role)',
    chapter: 'IBC Ch 5 — Resolution Plans & Clean Slate (Sec. 29–32A)',
    dataFile: 'src/data/corp/ibc/ibcCh5ResolutionPlan.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getIbcCh5Module(id: string): DeepCaseModule | undefined {
  return IBC_CH5_RESOLUTION_PLAN_MODULES.find((m) => m.id === id);
}

export { IBC_CH5_LAW_REFERENCES };
export type { DeepCaseModule };
