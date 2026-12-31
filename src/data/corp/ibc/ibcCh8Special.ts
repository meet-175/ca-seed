import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { IBC_CH8_LAW_REFERENCES } from './ibcCh8LawReferences';
import { IBC_CH8_PART1_MODULES } from './ibcCh8Part1';
import { IBC_CH8_PART2_MODULES } from './ibcCh8Part2';

export const IBC_CH8_STORAGE_KEY = 'deepcase:ibc-ch8:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = IBC_CH8_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'IBC, 2016 — Chapter 8 (Special Tracks: PPIRP, Fast-Track, Voluntary Liquidation, Appeals & Personal Guarantors, Sec. 54A–62 & 94–121)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const IBC_CH8_SPECIAL_MODULES: DeepCaseModule[] = [
  ...IBC_CH8_PART1_MODULES,
  ...IBC_CH8_PART2_MODULES,
].map(hydrateModule);

export const IBC_CH8_SPECIAL_CATALOGUE: SecWiseCatalogueEntry[] =
  IBC_CH8_SPECIAL_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'RP / Liquidator + CoC / Board / Guarantor (2-Hour Dual-Role)',
    chapter: 'IBC Ch 8 — Special Tracks (Sec. 54A–62 & 94–121)',
    dataFile: 'src/data/corp/ibc/ibcCh8Special.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getIbcCh8Module(id: string): DeepCaseModule | undefined {
  return IBC_CH8_SPECIAL_MODULES.find((m) => m.id === id);
}

export { IBC_CH8_LAW_REFERENCES };
export type { DeepCaseModule };
