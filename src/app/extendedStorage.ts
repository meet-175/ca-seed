import type { CaGameId } from '../data/caGamesCatalog';

export type VariantIndex = 0 | 1;

const AUDIT_DESK_PLAY_COUNT_KEY = 'ca_inter_audit_desk_play_count_v1';
const AUDIT_DESK_SLOT_VARIANTS_KEY = 'ca_inter_audit_desk_slot_variants_v1';
const SA501_SLOT_VARIANTS_KEY = 'ca_inter_sa501_slot_variants_v1';
const SA505_SLOT_VARIANTS_KEY = 'ca_inter_sa505_slot_variants_v1';
const SA550_SLOT_VARIANTS_KEY = 'ca_inter_sa550_slot_variants_v1';

const EXTENDED_PREFIX_BY_GAME_ID: Partial<Record<CaGameId, string>> = {
  'audit-desk-full': 'ca_inter_audit_desk_ext_v1',
  'audit-desk-sa210': 'ca_inter_sa210_ext_v1',
  'audit-desk-sa230': 'ca_inter_sa230_ext_v1',
  'audit-desk-planning': 'ca_inter_planning_ext_v1',
  'audit-desk-sa505': 'ca_inter_sa505_ext_v1',
  'audit-desk-sa501': 'ca_inter_sa501_ext_v1',
  'audit-desk-sa550': 'ca_inter_sa550_ext_v1',
  'audit-desk-sa570': 'ca_inter_sa570_ext_v1',
  'audit-desk-sa450': 'ca_inter_sa450_ext_v1',
  'audit-desk-sa560': 'ca_inter_sa560_ext_v1',
  'audit-desk-sa580': 'ca_inter_sa580_ext_v1',
  'audit-desk-sa700': 'ca_inter_sa700_ext_v1',
  'audit-desk-warroom': 'ca_inter_warroom_ext_v1',
};

function clearSlotKeys(basePrefix: string, slotKey: string): void {
  if (typeof window === 'undefined') return;
  const exact = `${basePrefix}::${slotKey}`;
  const nested = `${exact}::`;
  const toRemove: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k && (k === exact || k.startsWith(nested))) {
      toRemove.push(k);
    }
  }
  for (const k of toRemove) {
    try {
      window.localStorage.removeItem(k);
    } catch {
      // Ignore storage errors
    }
  }
}

export function clearExtendedAttemptForGameId(
  gameId: CaGameId,
  slotKey: string
): boolean {
  const prefix = EXTENDED_PREFIX_BY_GAME_ID[gameId];
  if (!prefix) return false;
  clearSlotKeys(prefix, slotKey);
  return true;
}

function readVariantMap(key: string): Record<string, VariantIndex> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeVariantMap(key: string, map: Record<string, VariantIndex>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function resolveVariant(storageKey: string, slotKey: string): VariantIndex {
  const map = readVariantMap(storageKey);
  const existing = map[slotKey];
  if (existing === 0 || existing === 1) return existing;
  map[slotKey] = 0;
  writeVariantMap(storageKey, map);
  return 0;
}

function advanceToggleVariant(storageKey: string, slotKey: string): VariantIndex {
  const map = readVariantMap(storageKey);
  const next: VariantIndex = map[slotKey] === 0 ? 1 : 0;
  map[slotKey] = next;
  writeVariantMap(storageKey, map);
  return next;
}

export function resolveAuditDeskVariant(slotKey: string): VariantIndex {
  return resolveVariant(AUDIT_DESK_SLOT_VARIANTS_KEY, slotKey);
}

export function advanceAuditDeskVariant(slotKey: string): VariantIndex {
  if (typeof window === 'undefined') return 0;
  let nextIdx: VariantIndex = 0;
  try {
    const rawCount = window.localStorage.getItem(AUDIT_DESK_PLAY_COUNT_KEY);
    if (rawCount === null) {
      window.localStorage.setItem(AUDIT_DESK_PLAY_COUNT_KEY, '0');
      nextIdx = 0;
    } else {
      const parsed = Number.parseInt(rawCount, 10);
      const nextCount = Number.isFinite(parsed) ? parsed + 1 : 1;
      window.localStorage.setItem(AUDIT_DESK_PLAY_COUNT_KEY, String(nextCount));
      nextIdx = (nextCount % 2) as VariantIndex;
    }
  } catch {
    nextIdx = 0;
  }
  const map = readVariantMap(AUDIT_DESK_SLOT_VARIANTS_KEY);
  map[slotKey] = nextIdx;
  writeVariantMap(AUDIT_DESK_SLOT_VARIANTS_KEY, map);
  return nextIdx;
}

export function resolveSa505Variant(slotKey: string): VariantIndex {
  return resolveVariant(SA505_SLOT_VARIANTS_KEY, slotKey);
}
export function advanceSa505Variant(slotKey: string): VariantIndex {
  return advanceToggleVariant(SA505_SLOT_VARIANTS_KEY, slotKey);
}

export function resolveSa501Variant(slotKey: string): VariantIndex {
  return resolveVariant(SA501_SLOT_VARIANTS_KEY, slotKey);
}
export function advanceSa501Variant(slotKey: string): VariantIndex {
  return advanceToggleVariant(SA501_SLOT_VARIANTS_KEY, slotKey);
}

export function resolveSa550Variant(slotKey: string): VariantIndex {
  return resolveVariant(SA550_SLOT_VARIANTS_KEY, slotKey);
}
export function advanceSa550Variant(slotKey: string): VariantIndex {
  return advanceToggleVariant(SA550_SLOT_VARIANTS_KEY, slotKey);
}
