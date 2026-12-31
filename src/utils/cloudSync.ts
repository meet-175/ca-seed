import { loadFirestore, OperationType } from '../lib/firebase';

export type ProgressSlotId =
  | 'audit-core'
  | 'corp-ledger'
  | 'fm-inter'
  | 'fm-final'
  | 'trophies-misc'
  | 'mistakes';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

export interface CloudSyncState {
  status: SyncStatus;
  lastSyncedAtIso: string | null;
  lastError: string | null;
  pendingSlots: number;
  cloudBytesUsed: number;
}

export const CLOUD_SYNC_EVENT = 'ca-studio:cloud-synced';
export const MISTAKE_TRACKER_STORAGE_KEY = 'ca_practice_studio_mistakes_v1';

const SYNC_SCHEMA_VERSION = 1;
const MAX_SLOT_CHARS = 580_000;
const DEBOUNCE_MS = 2500;
const TIMESTAMPS_META_KEY = 'ca_studio_sync_meta_v1';

const SLOT_KEYS_EXACT: Record<ProgressSlotId, readonly string[]> = {
  'audit-core': [
    'ca_practice_studio_saves_v1',
    'ca_practice_studio_firm_career_v1',
    'ca_practice_studio_clause_results_v1',
    'ca_practice_studio_sa330_result_v1',
    'ca_practice_studio_level_v1',
  ],
  'corp-ledger': [
    'corp_affairs_company_ledger_v1',
    'ca_practice_studio_filing_attempts_v1',
    'corp_ledger_diffs_v1',
    'ca_boardroom_filing_handoff_v1',
  ],
  'fm-inter': [
    'ca_practice_studio_fm_inter_v1',
    'ca_practice_studio_fm_inter_history_v1',
  ],
  'fm-final': ['ca_practice_studio_fm_final_v1'],
  'trophies-misc': [
    'ca-studio:reading-prefs:v1',
    'ca_practice_studio_study_streak_v1',
  ],
  mistakes: [MISTAKE_TRACKER_STORAGE_KEY],
};

const ALL_SLOT_IDS: readonly ProgressSlotId[] = [
  'audit-core',
  'corp-ledger',
  'fm-inter',
  'fm-final',
  'trophies-misc',
  'mistakes',
];

function classifyStorageKey(key: string): ProgressSlotId | null {
  if (key === TIMESTAMPS_META_KEY) return null;
  for (const slotId of ALL_SLOT_IDS) {
    if (SLOT_KEYS_EXACT[slotId].includes(key)) return slotId;
  }
  if (
    key.startsWith('deepcase:') ||
    key.startsWith('ca_inter_') ||
    key.startsWith('auditlab.sa330.') ||
    key.startsWith('ca_guide_') ||
    key.startsWith('ca_studio_guide_') ||
    key.startsWith('ca_corp_')
  ) {
    return 'trophies-misc';
  }
  return null;
}

interface LocalSyncMeta {
  slotTimestamps: Partial<Record<ProgressSlotId, number>>;
  lastHashes: Partial<Record<ProgressSlotId, string>>;
}

function quickHash(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `${(h >>> 0).toString(36)}_${str.length}`;
}

function readLocalMeta(rawGet: (k: string) => string | null): LocalSyncMeta {
  try {
    const raw = rawGet(TIMESTAMPS_META_KEY);
    if (!raw) return { slotTimestamps: {}, lastHashes: {} };
    const parsed = JSON.parse(raw) as Partial<LocalSyncMeta>;
    return {
      slotTimestamps:
        parsed.slotTimestamps && typeof parsed.slotTimestamps === 'object'
          ? parsed.slotTimestamps
          : {},
      lastHashes:
        parsed.lastHashes && typeof parsed.lastHashes === 'object' ? parsed.lastHashes : {},
    };
  } catch {
    return { slotTimestamps: {}, lastHashes: {} };
  }
}

function writeLocalMeta(
  meta: LocalSyncMeta,
  rawSet: (k: string, v: string) => void
): void {
  try {
    rawSet(TIMESTAMPS_META_KEY, JSON.stringify(meta));
  } catch {
    // ignore storage quota errors
  }
}

function collectSlotPayload(slotId: ProgressSlotId): Record<string, string> {
  const entries: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (classifyStorageKey(k) === slotId) {
        const val = localStorage.getItem(k);
        if (val !== null) entries[k] = val;
      }
    }
  } catch {
    // ignore storage errors
  }
  return entries;
}

/**
 * Safely serialize slot payload within Firestore document limit.
 * If oversized (e.g., many old Audit Desk snapshots), trim oldest entries in saves array
 * while preserving trophies, career stats, and recent active work.
 */
function encodeBoundedSlot(
  slotId: ProgressSlotId,
  entries: Record<string, string>
): string | null {
  if (Object.keys(entries).length === 0) return null;
  let json = JSON.stringify(entries);
  if (json.length <= MAX_SLOT_CHARS) return json;

  // Attempt graceful compaction for audit-core saves or corp-ledger diffs
  if (slotId === 'audit-core' && entries.ca_practice_studio_saves_v1) {
    try {
      const parsed = JSON.parse(entries.ca_practice_studio_saves_v1) as {
        schemaVersion?: number;
        slots?: Array<{ updatedAt?: string }>;
      };
      if (Array.isArray(parsed.slots) && parsed.slots.length > 3) {
        const sorted = [...parsed.slots].sort((a, b) =>
          String(b.updatedAt ?? '').localeCompare(String(a.updatedAt ?? ''))
        );
        for (let keep = Math.min(12, sorted.length); keep >= 1; keep -= 1) {
          const compact = {
            ...entries,
            ca_practice_studio_saves_v1: JSON.stringify({
              ...parsed,
              slots: sorted.slice(0, keep),
            }),
          };
          json = JSON.stringify(compact);
          if (json.length <= MAX_SLOT_CHARS) return json;
        }
      }
    } catch {
      // fall through
    }
  }

  if (slotId === 'corp-ledger' && entries.corp_ledger_diffs_v1) {
    const withoutDiffs = { ...entries };
    delete withoutDiffs.corp_ledger_diffs_v1;
    json = JSON.stringify(withoutDiffs);
    if (json.length <= MAX_SLOT_CHARS) return json;
  }

  return json.length <= MAX_SLOT_CHARS ? json : null;
}

type Listener = (state: CloudSyncState) => void;

let activeUid: string | null = null;
let origSetItem: ((key: string, value: string) => void) | null = null;
let isHydrating = false;
let debounceTimer: number | null = null;
const dirtySlots = new Set<ProgressSlotId>();
const listeners = new Set<Listener>();
let state: CloudSyncState = {
  status: 'idle',
  lastSyncedAtIso: null,
  lastError: null,
  pendingSlots: 0,
  cloudBytesUsed: 0,
};

let emitQueued = false;

function emit(patch: Partial<CloudSyncState>): void {
  state = { ...state, ...patch };
  if (emitQueued) return;
  emitQueued = true;
  const flush = () => {
    emitQueued = false;
    const snapshot = state;
    for (const listener of listeners) {
      listener(snapshot);
    }
  };
  if (typeof queueMicrotask === 'function') {
    queueMicrotask(flush);
  } else {
    Promise.resolve().then(flush);
  }
}

export function getSyncState(): CloudSyncState {
  return state;
}

export function subscribeSyncState(listener: Listener): () => void {
  listeners.add(listener);
  listener(state);
  return () => {
    listeners.delete(listener);
  };
}

function getRawSet(): (key: string, value: string) => void {
  return origSetItem ?? ((k: string, v: string) => localStorage.setItem(k, v));
}

function getRawGet(): (key: string) => string | null {
  return (k: string) => localStorage.getItem(k);
}

async function pushSlot(uid: string, slotId: ProgressSlotId, force = false): Promise<number> {
  const entries = collectSlotPayload(slotId);
  const payloadJson = encodeBoundedSlot(slotId, entries);
  if (!payloadJson) return 0;

  const meta = readLocalMeta(getRawGet());
  const hash = quickHash(payloadJson);
  if (!force && meta.lastHashes[slotId] === hash) {
    return payloadJson.length;
  }

  const clientUpdatedAtMs = Math.max(Date.now(), meta.slotTimestamps[slotId] ?? 0);
  const { db, fs } = await loadFirestore();
  const ref = fs.doc(db, 'users', uid, 'progress', slotId);

  await fs.setDoc(ref, {
    uid,
    slotId,
    payloadJson,
    sizeBytes: payloadJson.length,
    clientUpdatedAtMs,
    schemaVersion: SYNC_SCHEMA_VERSION,
    updatedAt: fs.serverTimestamp(),
  });

  meta.lastHashes[slotId] = hash;
  meta.slotTimestamps[slotId] = clientUpdatedAtMs;
  writeLocalMeta(meta, getRawSet());
  return payloadJson.length;
}

async function flushDirtySlots(force = false): Promise<void> {
  const uid = activeUid;
  if (!uid) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    emit({ status: 'offline', pendingSlots: dirtySlots.size });
    return;
  }

  const targets = force ? [...ALL_SLOT_IDS] : [...dirtySlots];
  if (targets.length === 0) return;

  emit({ status: 'syncing', pendingSlots: targets.length, lastError: null });
  let totalBytes = 0;
  try {
    for (const slotId of targets) {
      totalBytes += await pushSlot(uid, slotId, force);
      dirtySlots.delete(slotId);
    }
    emit({
      status: 'synced',
      lastSyncedAtIso: new Date().toISOString(),
      pendingSlots: dirtySlots.size,
      lastError: null,
      ...(force ? { cloudBytesUsed: totalBytes } : {}),
    });
  } catch (err) {
    const msg =
      err instanceof Error
        ? err.message
        : `Cloud ${OperationType.WRITE} failed — saved safely on this device.`;
    emit({
      status: 'error',
      pendingSlots: dirtySlots.size,
      lastError: /quota/i.test(msg)
        ? 'Daily cloud sync quota reached; progress stays saved locally.'
        : 'Cloud sync paused (progress is safely saved on this device).',
    });
  }
}

function schedulePush(slotId: ProgressSlotId): void {
  dirtySlots.add(slotId);
  const meta = readLocalMeta(getRawGet());
  meta.slotTimestamps[slotId] = Date.now();
  writeLocalMeta(meta, getRawSet());

  emit({ pendingSlots: dirtySlots.size });
  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
  }
  debounceTimer = window.setTimeout(() => {
    debounceTimer = null;
    void flushDirtySlots(false);
  }, DEBOUNCE_MS);
}

function installLocalStorageWatcher(): void {
  if (origSetItem || typeof window === 'undefined') return;
  const nativeSet = window.localStorage.setItem.bind(window.localStorage);
  origSetItem = nativeSet;

  window.localStorage.setItem = (key: string, value: string): void => {
    nativeSet(key, value);
    if (isHydrating || !activeUid) return;
    const slotId = classifyStorageKey(key);
    if (slotId) {
      schedulePush(slotId);
    }
  };
}

function removeLocalStorageWatcher(): void {
  if (!origSetItem || typeof window === 'undefined') return;
  window.localStorage.setItem = origSetItem;
  origSetItem = null;
}

export async function pullAndMergeCloudProgress(uid: string): Promise<boolean> {
  if (!uid) return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    emit({ status: 'offline' });
    return false;
  }

  emit({ status: 'syncing', lastError: null });
  let hydratedAny = false;
  let totalBytes = 0;

  try {
    const { db, fs } = await loadFirestore();
    const colRef = fs.collection(db, 'users', uid, 'progress');
    const snap = await fs.getDocs(fs.query(colRef, fs.limit(12)));

    const meta = readLocalMeta(getRawGet());
    const rawSet = getRawSet();
    const cloudSeen = new Set<ProgressSlotId>();

    for (const docSnap of snap.docs) {
      const slotId = docSnap.id as ProgressSlotId;
      if (!ALL_SLOT_IDS.includes(slotId)) continue;
      cloudSeen.add(slotId);

      const data = docSnap.data() as {
        payloadJson?: unknown;
        clientUpdatedAtMs?: unknown;
        sizeBytes?: unknown;
      };
      if (typeof data.payloadJson !== 'string') continue;

      const cloudTs =
        typeof data.clientUpdatedAtMs === 'number' && Number.isFinite(data.clientUpdatedAtMs)
          ? data.clientUpdatedAtMs
          : 0;
      const localTs = meta.slotTimestamps[slotId] ?? 0;
      totalBytes += data.payloadJson.length;

      const localEntries = collectSlotPayload(slotId);
      const hasLocal = Object.keys(localEntries).length > 0;

      if (!hasLocal || cloudTs > localTs) {
        try {
          const parsed = JSON.parse(data.payloadJson) as Record<string, unknown>;
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            isHydrating = true;
            try {
              for (const [k, v] of Object.entries(parsed)) {
                if (typeof v === 'string' && classifyStorageKey(k) === slotId) {
                  rawSet(k, v);
                }
              }
            } finally {
              isHydrating = false;
            }
            meta.slotTimestamps[slotId] = cloudTs;
            meta.lastHashes[slotId] = quickHash(data.payloadJson);
            hydratedAny = true;
          }
        } catch {
          // skip corrupt snapshot
        }
      } else if (hasLocal && localTs > cloudTs) {
        dirtySlots.add(slotId);
      } else {
        meta.lastHashes[slotId] = quickHash(data.payloadJson);
      }
    }

    // Any slot that exists locally but not in cloud yet gets queued for initial upload
    for (const slotId of ALL_SLOT_IDS) {
      if (!cloudSeen.has(slotId)) {
        const localEntries = collectSlotPayload(slotId);
        if (Object.keys(localEntries).length > 0) {
          dirtySlots.add(slotId);
        }
      }
    }

    writeLocalMeta(meta, rawSet);

    if (hydratedAny && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(CLOUD_SYNC_EVENT));
    }

    if (dirtySlots.size > 0) {
      await flushDirtySlots(false);
    }

    emit({
      status: 'synced',
      lastSyncedAtIso: new Date().toISOString(),
      cloudBytesUsed: totalBytes,
      pendingSlots: dirtySlots.size,
      lastError: null,
    });
    return hydratedAny;
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    emit({
      status: 'error',
      lastError: /quota/i.test(msg)
        ? 'Daily cloud sync quota reached; progress stays saved locally.'
        : 'Could not reach cloud sync right now. Working offline from local saves.',
    });
    return false;
  }
}

export function initCloudSyncForUser(uid: string): void {
  if (!uid || activeUid === uid) return;
  activeUid = uid;
  installLocalStorageWatcher();
  void pullAndMergeCloudProgress(uid);
}

export function teardownCloudSync(): void {
  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  activeUid = null;
  dirtySlots.clear();
  removeLocalStorageWatcher();
  emit({ status: 'idle', lastError: null, pendingSlots: 0 });
}

export async function triggerManualCloudSync(): Promise<void> {
  if (!activeUid) return;
  await pullAndMergeCloudProgress(activeUid);
  await flushDirtySlots(true);
}
