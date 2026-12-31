import type { CompanyLedger } from '../../types/corp/companyLedger';

export const PUBLIC_ONLY_LOCK_REASON =
  'Public Only — Convert to a Public company under Section 14 first (open the Convert to Public card in the Command Centre).';

/**
 * Chapter III track IDs that are always playable for both Private and Public companies:
 * - ch3-1 / pa1: Route Triage (teaches both private and public paths)
 * - ch3-2 / pa2: Private Placement (Sec. 42 applies to both private and public)
 * - ch3-12 / ch3_12: Demat Bridge & PAS-6 (Rule 9A both-permitted module; applicability uses paid-up/turnover inside the module)
 */
const ALWAYS_OPEN_IDS = new Set([
  'ch3-1',
  'ch3_1',
  'pa1',
  'ch3-2',
  'ch3_2',
  'pa2',
  'ch3-12',
  'ch3_12',
]);

/**
 * Chapter III track IDs that require a Public company (identity.type === 'Public').
 * Note: In this codebase, ch3_9 is Liability Tribunal (Public Only) and ch3_12 is Demat Bridge (Rule 9A, always open).
 * Both hyphenated ('ch3-3') and underscored ('ch3_3') track IDs are accepted.
 */
const PUBLIC_ONLY_IDS = new Set([
  'ch3-3',
  'ch3_3',
  'ch3-4',
  'ch3_4',
  'ch3-5',
  'ch3_5',
  'ch3-6',
  'ch3_6',
  'ch3-7',
  'ch3_7',
  'ch3-8',
  'ch3_8',
  'ch3-9',
  'ch3_9',
  'ch3-10',
  'ch3_10',
  'ch3-11',
  'ch3_11',
  'ch3-13',
  'ch3_13',
]);

/**
 * Returns a human-readable lock reason when a Chapter III workbench requires
 * Sec. 14 conversion to a Public company, or `null` if it is currently playable.
 * Unknown IDs fail-safe open (`null`).
 */
export function getChapter3LockReason(
  workbenchId: string,
  ledger: CompanyLedger
): string | null {
  const normalized = workbenchId.trim().toLowerCase();
  if (ALWAYS_OPEN_IDS.has(normalized)) return null;
  if (!PUBLIC_ONLY_IDS.has(normalized)) return null;
  return ledger.identity.type === 'Public' ? null : PUBLIC_ONLY_LOCK_REASON;
}

export const CHAPTER3_HOME_TRACK_IDS = [
  'pa1',
  'pa2',
  'ch3_3',
  'ch3_4',
  'ch3_5',
  'ch3_6',
  'ch3_7',
  'ch3_8',
  'ch3_9',
  'ch3_10',
  'ch3_11',
  'ch3_12',
  'ch3_13',
] as const;

export function countChapter3Playability(ledger: CompanyLedger): {
  total: number;
  playable: number;
  publicOnlyTotal: number;
  publicOnlyPlayable: number;
} {
  let playable = 0;
  let publicOnlyTotal = 0;
  let publicOnlyPlayable = 0;

  for (const id of CHAPTER3_HOME_TRACK_IDS) {
    const isPublicOnly = PUBLIC_ONLY_IDS.has(id);
    const locked = getChapter3LockReason(id, ledger) !== null;
    if (!locked) playable += 1;
    if (isPublicOnly) {
      publicOnlyTotal += 1;
      if (!locked) publicOnlyPlayable += 1;
    }
  }

  return {
    total: CHAPTER3_HOME_TRACK_IDS.length,
    playable,
    publicOnlyTotal,
    publicOnlyPlayable,
  };
}
