/**
 * Master Registry for the 400-Company CA Inter FM Universe (`FM-001` to `FM-400`).
 *
 * Combines all 8 sector batches into `ALL_400_COMPANIES`, provides O(1) indexed
 * lookup via `getCompanyById`, deterministic level/tier-filtered pipeline
 * generation (`getPipelineForDesk`), and composable sector/cap/search filters.
 */

import type {
  CapBucket,
  CareerLevel,
  CompanyRecord,
  FactorTag,
  FirmTier,
} from '../../types/fmInter/core';
import { COMPANIES_BATCH_1 } from './batches/companiesBatch1';
import { COMPANIES_BATCH_2 } from './batches/companiesBatch2';
import { COMPANIES_BATCH_3 } from './batches/companiesBatch3';
import { COMPANIES_BATCH_4 } from './batches/companiesBatch4';
import { COMPANIES_BATCH_5 } from './batches/companiesBatch5';
import { COMPANIES_BATCH_6 } from './batches/companiesBatch6';
import { COMPANIES_BATCH_7 } from './batches/companiesBatch7';
import { COMPANIES_BATCH_8 } from './batches/companiesBatch8';

// ---------------------------------------------------------------------------
// Unified Dataset & O(1) Indexes
// ---------------------------------------------------------------------------

export const ALL_400_COMPANIES: readonly CompanyRecord[] = [
  ...COMPANIES_BATCH_1,
  ...COMPANIES_BATCH_2,
  ...COMPANIES_BATCH_3,
  ...COMPANIES_BATCH_4,
  ...COMPANIES_BATCH_5,
  ...COMPANIES_BATCH_6,
  ...COMPANIES_BATCH_7,
  ...COMPANIES_BATCH_8,
];

const COMPANY_BY_ID: ReadonlyMap<string, CompanyRecord> = new Map(
  ALL_400_COMPANIES.map((company) => [company.id, company])
);

const COMPANY_BY_TICKER: ReadonlyMap<string, CompanyRecord> = new Map(
  ALL_400_COMPANIES.map((company) => [company.ticker.toUpperCase(), company])
);

export const ALL_SECTORS: readonly string[] = Array.from(
  new Set(ALL_400_COMPANIES.map((c) => c.sector))
).sort((a, b) => a.localeCompare(b));

export const COMPANIES_MAP: Readonly<Record<string, CompanyRecord>> = Object.fromEntries(
  ALL_400_COMPANIES.map((company) => [company.id, company])
);

/** O(1) lookup by company ID (e.g. `'FM-042'`). */
export function getCompanyById(id: string): CompanyRecord | undefined {
  return COMPANY_BY_ID.get(id);
}

/** O(1) lookup by MSE-style ticker symbol (case-insensitive). */
export function getCompanyByTicker(ticker: string): CompanyRecord | undefined {
  return COMPANY_BY_TICKER.get(ticker.trim().toUpperCase());
}

/** Returns all unique sectors across the 400-company universe. */
export function getAllSectors(): string[] {
  return [...ALL_SECTORS];
}

// ---------------------------------------------------------------------------
// Deterministic Seeded PRNG (Mulberry32)
// ---------------------------------------------------------------------------

function hashSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ---------------------------------------------------------------------------
// Level / Firm-Tier Pipeline Generator
// ---------------------------------------------------------------------------

export interface PipelineEligibilityProfile {
  allowedCapBuckets: readonly CapBucket[];
  /** Target cap mix weights matching desk mandates. */
  preferredCapWeights: Record<CapBucket, number>;
  /** Maximum fraction of messy-data / forensic companies per pipeline. */
  maxMessyRatio: number;
  /** Whether distressed / special-situation turnarounds are allowed. */
  allowTurnarounds: boolean;
  /** Minimum liquidity score preferred for the desk tier. */
  minPreferredLiquidity: number;
}

export function getDeskEligibilityProfile(
  level: CareerLevel,
  firmTier: FirmTier
): PipelineEligibilityProfile {
  const isSmallBoutique = firmTier === 'T1_BOUTIQUE';
  const isMidDomestic = firmTier === 'T2_MID_DOMESTIC';
  const isGlobal = firmTier === 'T4_GLOBAL';

  // Early analysts (L1-L2) get cleaner, larger/liquid names with limited messy data.
  if (level <= 2) {
    return {
      allowedCapBuckets: isSmallBoutique ? ['SMALL', 'MID', 'LARGE'] : ['MID', 'LARGE'],
      preferredCapWeights: isSmallBoutique
        ? { SMALL: 0.35, MID: 0.45, LARGE: 0.2 }
        : { SMALL: 0.0, MID: 0.5, LARGE: 0.5 },
      maxMessyRatio: 0.25,
      allowTurnarounds: false,
      minPreferredLiquidity: isGlobal ? 70 : 50,
    };
  }

  // Mid-level (L3-L4): full cap spectrum, messy-data reconciliation, turnarounds unlocked.
  if (level <= 4) {
    return {
      allowedCapBuckets: isGlobal ? ['MID', 'LARGE', 'SMALL'] : ['SMALL', 'MID', 'LARGE'],
      preferredCapWeights: isSmallBoutique
        ? { SMALL: 0.5, MID: 0.35, LARGE: 0.15 }
        : isMidDomestic
          ? { SMALL: 0.35, MID: 0.4, LARGE: 0.25 }
          : isGlobal
            ? { SMALL: 0.15, MID: 0.35, LARGE: 0.5 }
            : { SMALL: 0.25, MID: 0.4, LARGE: 0.35 },
      maxMessyRatio: 0.42,
      allowTurnarounds: true,
      minPreferredLiquidity: isGlobal ? 55 : 30,
    };
  }

  // Senior / Partner levels (L5-L8): full complexity including fraud traps, messy data, and special situations.
  return {
    allowedCapBuckets: ['SMALL', 'MID', 'LARGE'],
    preferredCapWeights: isSmallBoutique
      ? { SMALL: 0.55, MID: 0.3, LARGE: 0.15 }
      : isMidDomestic
        ? { SMALL: 0.35, MID: 0.4, LARGE: 0.25 }
        : isGlobal
          ? { SMALL: 0.15, MID: 0.35, LARGE: 0.5 }
          : { SMALL: 0.25, MID: 0.4, LARGE: 0.35 },
    maxMessyRatio: 0.55,
    allowTurnarounds: true,
    minPreferredLiquidity: 20,
  };
}

function isTurnaroundCandidate(company: CompanyRecord): boolean {
  const latestPat = company.financials3Y[2].pat;
  return (
    latestPat < 0 ||
    company.caFinalExtensionHooks?.isCashBurningTurnaround === true ||
    company.caFinalExtensionHooks?.isDistressedTurnaround === true ||
    company.caFinalExtensionHooks?.isSpecialSituation === true
  );
}

/**
 * Generates a deterministic, level/tier-appropriate investment pipeline for the desk.
 * Guarantees diversity across cap buckets and sectors while respecting career difficulty.
 */
export function getPipelineForDesk(
  level: CareerLevel,
  firmTier: FirmTier,
  seed: number | string,
  cycle: number,
  count = 12
): CompanyRecord[] {
  const safeCount = Math.max(1, Math.min(ALL_400_COMPANIES.length, Math.floor(count)));
  const profile = getDeskEligibilityProfile(level, firmTier);
  const rng = createRng(hashSeed(`${seed}|L${level}|${firmTier}|C${cycle}`));

  // Primary eligible pool based on desk level & firm tier
  let pool = ALL_400_COMPANIES.filter((company) => {
    if (!profile.allowedCapBuckets.includes(company.capBucket)) return false;
    if (!profile.allowTurnarounds && isTurnaroundCandidate(company)) return false;
    if (company.liquidityScore < profile.minPreferredLiquidity) return false;
    return true;
  });

  // Safety fallback if filter became too narrow
  if (pool.length < safeCount) {
    pool = ALL_400_COMPANIES.filter((c) => profile.allowedCapBuckets.includes(c.capBucket));
  }
  if (pool.length < safeCount) {
    pool = [...ALL_400_COMPANIES];
  }

  // Partition by cap bucket and shuffle each bucket deterministically
  const byCap: Record<CapBucket, CompanyRecord[]> = {
    LARGE: shuffleWithRng(
      pool.filter((c) => c.capBucket === 'LARGE'),
      rng
    ),
    MID: shuffleWithRng(
      pool.filter((c) => c.capBucket === 'MID'),
      rng
    ),
    SMALL: shuffleWithRng(
      pool.filter((c) => c.capBucket === 'SMALL'),
      rng
    ),
  };

  // Compute target counts per cap bucket
  const targetLarge = Math.round(safeCount * profile.preferredCapWeights.LARGE);
  const targetMid = Math.round(safeCount * profile.preferredCapWeights.MID);
  const targetSmall = Math.max(0, safeCount - targetLarge - targetMid);
  const capTargets: Record<CapBucket, number> = {
    LARGE: targetLarge,
    MID: targetMid,
    SMALL: targetSmall,
  };

  const selected: CompanyRecord[] = [];
  const selectedIds = new Set<string>();
  const sectorCounts = new Map<string, number>();
  const maxMessy = Math.max(1, Math.ceil(safeCount * profile.maxMessyRatio));
  let messyCount = 0;

  const canPick = (company: CompanyRecord, relaxSectorCap: boolean, relaxMessyCap: boolean) => {
    if (selectedIds.has(company.id)) return false;
    const isMessy = company.messyDataDiscrepancies.length > 0;
    if (!relaxMessyCap && isMessy && messyCount >= maxMessy) return false;
    const sCount = sectorCounts.get(company.sector) ?? 0;
    if (!relaxSectorCap && sCount >= 2) return false;
    return true;
  };

  const pick = (company: CompanyRecord) => {
    selected.push(company);
    selectedIds.add(company.id);
    sectorCounts.set(company.sector, (sectorCounts.get(company.sector) ?? 0) + 1);
    if (company.messyDataDiscrepancies.length > 0) messyCount++;
  };

  // Pass 1: Respect cap targets, sector diversity (<=2/sector), and messy cap
  for (const bucket of ['LARGE', 'MID', 'SMALL'] as const) {
    const target = capTargets[bucket];
    let pickedInBucket = 0;
    for (const candidate of byCap[bucket]) {
      if (pickedInBucket >= target || selected.length >= safeCount) break;
      if (canPick(candidate, false, false)) {
        pick(candidate);
        pickedInBucket++;
      }
    }
  }

  // Pass 2: Fill remainder from shuffled pool respecting messy cap
  if (selected.length < safeCount) {
    for (const candidate of shuffleWithRng(pool, rng)) {
      if (selected.length >= safeCount) break;
      if (canPick(candidate, true, false)) {
        pick(candidate);
      }
    }
  }

  // Pass 3: Relax all caps to guarantee requested count
  if (selected.length < safeCount) {
    for (const candidate of shuffleWithRng(ALL_400_COMPANIES, rng)) {
      if (selected.length >= safeCount) break;
      if (canPick(candidate, true, true)) {
        pick(candidate);
      }
    }
  }

  return shuffleWithRng(selected, rng);
}

// ---------------------------------------------------------------------------
// Sector / Cap / Factor / Search Filtering
// ---------------------------------------------------------------------------

export interface CompanyFilterOptions {
  sector?: string | 'ALL';
  capBucket?: CapBucket | 'ALL';
  factorTag?: FactorTag | 'ALL';
  query?: string;
  hasMessyDataOnly?: boolean;
  lossMakingOnly?: boolean;
  minLiquidity?: number;
  sortBy?: 'id' | 'marketCapDesc' | 'marketCapAsc' | 'liquidityDesc' | 'nameAsc';
}

/**
 * Filters and optionally sorts the 400-company universe without exposing any
 * hidden spoiler attributes (`latentQuality`, `baseOutcomeDistribution`, etc.).
 */
export function filterCompanies(options: CompanyFilterOptions = {}): CompanyRecord[] {
  const {
    sector = 'ALL',
    capBucket = 'ALL',
    factorTag = 'ALL',
    query = '',
    hasMessyDataOnly = false,
    lossMakingOnly = false,
    minLiquidity = 0,
    sortBy = 'id',
  } = options;

  const q = query.trim().toLowerCase();

  const filtered = ALL_400_COMPANIES.filter((company) => {
    if (sector !== 'ALL' && company.sector !== sector) return false;
    if (capBucket !== 'ALL' && company.capBucket !== capBucket) return false;
    if (factorTag !== 'ALL' && !company.factorTags.includes(factorTag)) return false;
    if (hasMessyDataOnly && company.messyDataDiscrepancies.length === 0) return false;
    if (lossMakingOnly && company.financials3Y[2].pat >= 0) return false;
    if (company.liquidityScore < minLiquidity) return false;
    if (q) {
      const hay = `${company.id} ${company.name} ${company.ticker} ${company.sector}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  switch (sortBy) {
    case 'marketCapDesc':
      return filtered.sort((a, b) => b.marketCapCr - a.marketCapCr);
    case 'marketCapAsc':
      return filtered.sort((a, b) => a.marketCapCr - b.marketCapCr);
    case 'liquidityDesc':
      return filtered.sort((a, b) => b.liquidityScore - a.liquidityScore);
    case 'nameAsc':
      return filtered.sort((a, b) => a.name.localeCompare(b.name));
    case 'id':
    default:
      return filtered.sort((a, b) => a.id.localeCompare(b.id));
  }
}

/** Basic non-spoiler summary counts for the registry header & analytics cards. */
export function getUniverseSummaryStats() {
  const capCounts: Record<CapBucket, number> = { LARGE: 0, MID: 0, SMALL: 0 };
  const sectorCounts: Record<string, number> = {};
  let messyDataCount = 0;
  let lossMakingCount = 0;
  let specialSituationCount = 0;

  for (const c of ALL_400_COMPANIES) {
    capCounts[c.capBucket]++;
    sectorCounts[c.sector] = (sectorCounts[c.sector] ?? 0) + 1;
    if (c.messyDataDiscrepancies.length > 0) messyDataCount++;
    if (c.financials3Y[2].pat < 0) lossMakingCount++;
    if (c.caFinalExtensionHooks?.isSpecialSituation === true) specialSituationCount++;
  }

  return {
    totalCompanies: ALL_400_COMPANIES.length,
    capCounts,
    sectorCount: Object.keys(sectorCounts).length,
    sectorCounts,
    messyDataCount,
    lossMakingCount,
    specialSituationCount,
  };
}
