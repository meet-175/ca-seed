import type { SecWiseCatalogueEntry, SecWiseModule } from '../secwise/types';
import { CH2_PVT_SECTION_MODULES } from './ch2PvtSections';
import { CH4_PVT_SECTION_MODULES } from './ch4PvtSections';
import { CH5_TO_6_PVT_SECTION_MODULES } from './ch5to6PvtSections';
import { CH7_PVT_SECTION_MODULES } from './ch7PvtSections';
import { CH9_TO_10_PVT_SECTION_MODULES } from './ch9to10PvtSections';

export {
  PVT_SECTIONS_LAW_REFERENCES,
  PVT_SECTIONS_VERIFY_ITEMS,
} from './lawReferences.pvtSections';

export const PVT_SECTIONS_STORAGE_KEY = 'secwise:pvt:v1';

export const PVT_SECTIONS_MODULES: SecWiseModule[] = [
  ...CH2_PVT_SECTION_MODULES,
  ...CH4_PVT_SECTION_MODULES,
  ...CH5_TO_6_PVT_SECTION_MODULES,
  ...CH7_PVT_SECTION_MODULES,
  ...CH9_TO_10_PVT_SECTION_MODULES,
];

const MODULE_BY_ID: Record<string, SecWiseModule> = Object.fromEntries(
  PVT_SECTIONS_MODULES.map((m) => [m.id, m])
);

export const PVT_SECTIONS_CATALOGUE: SecWiseCatalogueEntry[] = PVT_SECTIONS_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM+BM',
  chapter: m.chapter,
  dataFile: `src/data/corp/pvtSections/${m.id}.ts`,
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export const PVT_SECTIONS_TOTAL_CORE_DECISIONS = PVT_SECTIONS_MODULES.reduce(
  (sum, m) => sum + m.cmPath.decisions.length + m.bmPath.decisions.length,
  0
);

export function getPvtSectionModule(id: string): SecWiseModule | undefined {
  return MODULE_BY_ID[id];
}
