import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { IBC_CH1_LAW_REFERENCES } from './ibcCh1LawReferences';
import { IBC_CH1_PART1_MODULES } from './ibcCh1Part1';
import { IBC_CH1_PART2_MODULES } from './ibcCh1Part2';

export const IBC_CH1_STORAGE_KEY = 'deepcase:ibc-ch1:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = IBC_CH1_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'IBC, 2016 — Chapter 1 (Preliminaries, Definitions, Jurisdiction & Limitation, Sec. 1–5 & 238A)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const IBC_CH1_PRELIM_MODULES: DeepCaseModule[] = [
  ...IBC_CH1_PART1_MODULES,
  ...IBC_CH1_PART2_MODULES,
].map(hydrateModule);

export const IBC_CH1_PRELIM_CATALOGUE: SecWiseCatalogueEntry[] =
  IBC_CH1_PRELIM_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'RP + CoC/Board (2-Hour Dual-Role)',
    chapter: 'IBC Ch 1 — Preliminaries (Sec. 1–5 & 238A)',
    dataFile: 'src/data/corp/ibc/ibcCh1Prelim.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getIbcCh1Module(id: string): DeepCaseModule | undefined {
  return IBC_CH1_PRELIM_MODULES.find((m) => m.id === id);
}

export { IBC_CH1_LAW_REFERENCES };
export type { DeepCaseModule };
