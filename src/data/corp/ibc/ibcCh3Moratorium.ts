import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { IBC_CH3_LAW_REFERENCES } from './ibcCh3LawReferences';
import { IBC_CH3_PART1_MODULES } from './ibcCh3Part1';
import { IBC_CH3_PART2_MODULES } from './ibcCh3Part2';

export const IBC_CH3_STORAGE_KEY = 'deepcase:ibc-ch3:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = IBC_CH3_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'IBC, 2016 — Chapter 3 (Moratorium, Essential Supplies, Public Announcement, Control & Going Concern, Sec. 13–20)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const IBC_CH3_MORATORIUM_MODULES: DeepCaseModule[] = [
  ...IBC_CH3_PART1_MODULES,
  ...IBC_CH3_PART2_MODULES,
].map(hydrateModule);

export const IBC_CH3_MORATORIUM_CATALOGUE: SecWiseCatalogueEntry[] =
  IBC_CH3_MORATORIUM_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'IRP/RP + Board/CoC (2-Hour Dual-Role)',
    chapter: 'IBC Ch 3 — Moratorium & Control (Sec. 13–20)',
    dataFile: 'src/data/corp/ibc/ibcCh3Moratorium.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getIbcCh3Module(id: string): DeepCaseModule | undefined {
  return IBC_CH3_MORATORIUM_MODULES.find((m) => m.id === id);
}

export { IBC_CH3_LAW_REFERENCES };
export type { DeepCaseModule };
