import type { SecWiseCatalogueEntry, SecWiseModule } from '../secwise/types';
import { LLP_MODULES } from './llpModules';

export { LLP_LAW_REFERENCES, LLP_VERIFY_ITEMS } from './lawReferences.llp';

export const LLP_STORAGE_KEY = 'secwise:llp:v1';

export const LLP_DP_RUBRIC_LABELS = [
  'Review thoroughness',
  'Legal accuracy',
  'Partner governance',
  'Filing attestation quality',
  'Risk escalation',
] as const;

export const LLP_TEACHING_BANNER =
  "LLP Act, 2008 teaching chapter (Designated Partner as board role) — Aarav's corporate ledger is not modified.";

export { LLP_MODULES };

const MODULE_BY_ID: Record<string, SecWiseModule> = Object.fromEntries(
  LLP_MODULES.map((m) => [m.id, m])
);

export const LLP_CATALOGUE: SecWiseCatalogueEntry[] = LLP_MODULES.map((m) => ({
  id: m.id,
  section: m.section,
  title: m.title,
  mode: 'Both',
  role: 'CM+DP',
  chapter: m.chapter,
  dataFile: `src/data/corp/llp/${m.id}.ts`,
  built: true,
  effectiveFrom: m.effectiveFrom,
}));

export const LLP_TOTAL_CORE_DECISIONS = LLP_MODULES.reduce(
  (sum, m) => sum + m.cmPath.decisions.length + m.bmPath.decisions.length,
  0
);

export function getLlpModule(id: string): SecWiseModule | undefined {
  return MODULE_BY_ID[id];
}
