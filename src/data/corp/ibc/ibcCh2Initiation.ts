import type { SecWiseCatalogueEntry } from '../secwise/types';
import type { DeepCaseModule, DeepCaseModuleInput } from '../caFinal/types';
import { IBC_CH2_LAW_REFERENCES } from './ibcCh2LawReferences';
import { IBC_CH2_PART1_MODULES } from './ibcCh2Part1';
import { IBC_CH2_PART2_MODULES } from './ibcCh2Part2';

export const IBC_CH2_STORAGE_KEY = 'deepcase:ibc-ch2:v1';

function hydrateModule(input: DeepCaseModuleInput): DeepCaseModule {
  const refs = IBC_CH2_LAW_REFERENCES.filter((r) => r.moduleId === input.id);
  const verifyFlags = refs
    .filter((r) => r.status === 'VERIFY')
    .map((r) => r.citation);
  return {
    ...input,
    chapter:
      'IBC, 2016 — Chapter 2 (Initiation, Admission, Timelines, Withdrawal & Malicious Filing, Sec. 6–12A & 65)',
    effectiveFrom: 'Dec 2026 ICAI Baseline',
    lawRefIds: refs.map((r) => r.id),
    entityContext: `${input.companyProfile.name} (${input.companyProfile.entityType}) · ${input.companyProfile.listingStatus}`,
    verifyFlags,
    ledgerMutations: 'none',
  };
}

export const IBC_CH2_INITIATION_MODULES: DeepCaseModule[] = [
  ...IBC_CH2_PART1_MODULES,
  ...IBC_CH2_PART2_MODULES,
].map(hydrateModule);

export const IBC_CH2_INITIATION_CATALOGUE: SecWiseCatalogueEntry[] =
  IBC_CH2_INITIATION_MODULES.map((m) => ({
    id: m.id,
    section: m.section,
    title: m.title,
    mode: 'Both',
    role: 'IP/RP + CoC/Board (2-Hour Dual-Role)',
    chapter: 'IBC Ch 2 — Initiation & Timelines (Sec. 6–12A & 65)',
    dataFile: 'src/data/corp/ibc/ibcCh2Initiation.ts',
    built: true,
    effectiveFrom: m.effectiveFrom,
  }));

export function getIbcCh2Module(id: string): DeepCaseModule | undefined {
  return IBC_CH2_INITIATION_MODULES.find((m) => m.id === id);
}

export { IBC_CH2_LAW_REFERENCES };
export type { DeepCaseModule };
