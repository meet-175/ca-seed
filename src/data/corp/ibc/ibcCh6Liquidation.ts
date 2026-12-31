import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { IBC_CH6_LAW_REFERENCES } from './ibcCh6LawReferences';
import { IBC_CH6_PART1_MODULES } from './ibcCh6Part1';
import { IBC_CH6_PART2_MODULES } from './ibcCh6Part2';

export const IBC_CH6_STORAGE_KEY = 'deepcase:ibc-ch6:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = IBC_CH6_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'IBC, 2016 — Chapter 6 (Liquidation Triggers, Estate, Sec. 52/53 Waterfall, Going Concern / Sec. 230 & Dissolution, Sec. 33–54)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const IBC_CH6_LIQUIDATION_MODULES: DeepCaseModule[] = [
  ...IBC_CH6_PART1_MODULES,
  ...IBC_CH6_PART2_MODULES,
].map(hydrateModule);

export const IBC_CH6_LIQUIDATION_CATALOGUE: SecWiseCatalogueEntry[] =
  IBC_CH6_LIQUIDATION_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'Liquidator + SCC (2-Hour Dual-Role)',
    chapter: 'IBC Ch 6 — Liquidation & Dissolution (Sec. 33–54)',
    dataFile: 'src/data/corp/ibc/ibcCh6Liquidation.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getIbcCh6Module(id: string): DeepCaseModule | undefined {
  return IBC_CH6_LIQUIDATION_MODULES.find((m) => m.id === id);
}

export { IBC_CH6_LAW_REFERENCES };
export type { DeepCaseModule };
