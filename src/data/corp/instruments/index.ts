import type { SecWiseCatalogueEntry, SecWiseModule } from '../secwise/types';
import { INSTRUMENT_MODULES } from './instrumentModules';

export {
  INSTRUMENTS_LAW_REFERENCES,
  INSTRUMENTS_VERIFY_ITEMS,
} from './lawReferences.instruments';

export const INSTRUMENTS_STORAGE_KEY = 'secwise:instruments:v1';

export const INSTRUMENTS_MODULES: SecWiseModule[] = INSTRUMENT_MODULES;

const MODULE_BY_ID: Record<string, SecWiseModule> = Object.fromEntries(
  INSTRUMENTS_MODULES.map((m) => [m.id, m])
);

export const INSTRUMENTS_CATALOGUE: SecWiseCatalogueEntry[] = INSTRUMENTS_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM+BM',
  chapter: m.chapter,
  dataFile: `src/data/corp/instruments/${m.id}.ts`,
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export const INSTRUMENTS_TOTAL_CORE_DECISIONS = INSTRUMENTS_MODULES.reduce(
  (sum, m) => sum + m.cmPath.decisions.length + m.bmPath.decisions.length,
  0
);

export function getInstrumentModule(id: string): SecWiseModule | undefined {
  return MODULE_BY_ID[id];
}
