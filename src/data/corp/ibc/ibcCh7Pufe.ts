import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { IBC_CH7_LAW_REFERENCES } from './ibcCh7LawReferences';
import { IBC_CH7_PART1_MODULES } from './ibcCh7Part1';
import { IBC_CH7_PART2_MODULES } from './ibcCh7Part2';

export const IBC_CH7_STORAGE_KEY = 'deepcase:ibc-ch7:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = IBC_CH7_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'IBC, 2016 — Chapter 7 (PUFE Transactions & Fraudulent/Wrongful Trading, Sec. 43–51 & 66)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const IBC_CH7_PUFE_MODULES: DeepCaseModule[] = [
  ...IBC_CH7_PART1_MODULES,
  ...IBC_CH7_PART2_MODULES,
].map(hydrateModule);

export const IBC_CH7_PUFE_CATALOGUE: SecWiseCatalogueEntry[] =
  IBC_CH7_PUFE_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'RP / Forensic + CoC (2-Hour Dual-Role)',
    chapter: 'IBC Ch 7 — PUFE & Wrongful Trading (Sec. 43–51 & 66)',
    dataFile: 'src/data/corp/ibc/ibcCh7Pufe.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getIbcCh7Module(id: string): DeepCaseModule | undefined {
  return IBC_CH7_PUFE_MODULES.find((m) => m.id === id);
}

export { IBC_CH7_LAW_REFERENCES };
export type { DeepCaseModule };
