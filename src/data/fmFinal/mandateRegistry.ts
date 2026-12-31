/**
 * Master Mandate Registry & Pipeline Selector for the CA Final AFM
 * Advisory Desk (`fmFinal`).
 *
 * Combines Batches 1–6 into `ALL_400_MANDATES` covering all 15 ICAI chapters.
 *
 * Decoupling Note:
 *   - Zero modifications to or imports from CA Inter FM (`src/types/fmInter/*`
 *     or `src/components/fm-inter/*`).
 */

import type {
  AdvisoryCareerLevel,
  AdvisoryDeskState,
  AdvisoryFirmTier,
  ChapterTag,
  ClientType,
  Mandate,
  MandateType,
} from '../../types/fmFinal/core';
import { MANDATES_BATCH_1 } from './batches/mandatesBatch1';
import { MANDATES_BATCH_2 } from './batches/mandatesBatch2';
import { MANDATES_BATCH_3 } from './batches/mandatesBatch3';
import { MANDATES_BATCH_4 } from './batches/mandatesBatch4';
import { MANDATES_BATCH_5 } from './batches/mandatesBatch5';
import { MANDATES_BATCH_6 } from './batches/mandatesBatch6';

// ---------------------------------------------------------------------------
// 1. Combined Master Pool (Exactly 400 Mandates)
// ---------------------------------------------------------------------------

export const ALL_400_MANDATES: readonly Mandate[] = [
  ...MANDATES_BATCH_1,
  ...MANDATES_BATCH_2,
  ...MANDATES_BATCH_3,
  ...MANDATES_BATCH_4,
  ...MANDATES_BATCH_5,
  ...MANDATES_BATCH_6,
];

const MANDATE_BY_ID: ReadonlyMap<string, Mandate> = new Map(
  ALL_400_MANDATES.map((m) => [m.mandateId, m])
);

// ---------------------------------------------------------------------------
// 2. Query Selectors
// ---------------------------------------------------------------------------

export function getMandateById(id: string): Mandate | undefined {
  return MANDATE_BY_ID.get(id);
}

export function getMandatesByChapter(chapterTag: ChapterTag): Mandate[] {
  return ALL_400_MANDATES.filter((m) => m.chapterTag === chapterTag);
}

export function getMandatesByType(mandateType: MandateType): Mandate[] {
  return ALL_400_MANDATES.filter((m) => m.type === mandateType);
}

export function getMandatesByClientType(clientType: ClientType): Mandate[] {
  return ALL_400_MANDATES.filter((m) => m.client.clientType === clientType);
}

// ---------------------------------------------------------------------------
// 3. Deterministic Local PRNG & Pipeline Weighting
// ---------------------------------------------------------------------------

function hashString(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LEVEL_PREFERRED_NOTIONAL_CR: Readonly<
  Record<AdvisoryCareerLevel, { ideal: number; max: number }>
> = {
  1: { ideal: 120, max: 450 },
  2: { ideal: 260, max: 850 },
  3: { ideal: 520, max: 1600 },
  4: { ideal: 950, max: 2800 },
  5: { ideal: 1600, max: 4800 },
  6: { ideal: 2500, max: 7500 },
  7: { ideal: 3600, max: 12000 },
  8: { ideal: 5000, max: 25000 },
};

const TIER_AFFINITY_CLIENTS: Readonly<Record<AdvisoryFirmTier, readonly ClientType[]>> = {
  T1_BOUTIQUE_ADVISORY: ['STARTUP_FOUNDER', 'PROMOTER_FAMILY', 'FAMILY_OFFICE'],
  T2_MID_DOMESTIC_IB: ['PROMOTER_FAMILY', 'LISTED_TREASURY', 'STARTUP_FOUNDER', 'PE_VC_FUND'],
  T3_LARGE_DOMESTIC_IB: ['LISTED_TREASURY', 'PE_VC_FUND', 'PSU_GOVERNMENT', 'DISTRESSED_SPECIAL'],
  T4_GLOBAL_BIG4_CORP_FIN: ['MNC_SUBSIDIARY', 'LISTED_TREASURY', 'PE_VC_FUND', 'PSU_GOVERNMENT'],
  T5_RISK_CONSULTING: ['LISTED_TREASURY', 'MNC_SUBSIDIARY', 'PSU_GOVERNMENT'],
  T6_CFO_ADVISORY: ['PROMOTER_FAMILY', 'FAMILY_OFFICE', 'STARTUP_FOUNDER', 'DISTRESSED_SPECIAL'],
};

function getMandateNotionalCr(mandate: Mandate): number {
  const val = mandate.dataRoom?.financials?.notionalCr;
  return typeof val === 'number' && Number.isFinite(val) ? val : 400;
}

/**
 * Generates a deterministic mandate intake queue for the current cycle:
 * - Weighted by player level (higher levels receive larger mandates)
 * - Maximizes chapter variety (avoids repeating chapters already active/picked)
 * - Matches firm-tier client affinities
 */
export function generateMandatePipeline(
  state: Pick<
    AdvisoryDeskState,
    'randomSeed' | 'currentCycle' | 'career' | 'activeMandates' | 'completedMandates'
  >,
  count = 6
): Mandate[] {
  const rng = mulberry32(
    hashString(`pipeline:${state.randomSeed}:${state.currentCycle}:${state.career.level}:${state.career.firm}`)
  );

  const usedIds = new Set<string>([
    ...state.activeMandates.map((m) => m.mandateId),
    ...state.completedMandates.map((m) => m.mandateId),
  ]);
  const activeChapters = new Set<ChapterTag>(state.activeMandates.map((m) => m.chapterTag));
  const pickedChapters = new Set<ChapterTag>();

  const sizePref = LEVEL_PREFERRED_NOTIONAL_CR[state.career.level];
  const preferredClients = TIER_AFFINITY_CLIENTS[state.career.firm];

  const pool = ALL_400_MANDATES.filter((m) => !usedIds.has(m.mandateId));
  const selected: Mandate[] = [];
  const chosenIds = new Set<string>();

  for (let slot = 0; slot < count && pool.length > chosenIds.size; slot++) {
    let totalWeight = 0;
    const weighted: Array<{ mandate: Mandate; weight: number }> = [];

    for (const m of pool) {
      if (chosenIds.has(m.mandateId)) continue;
      const notional = getMandateNotionalCr(m);

      // Level/size match weight
      let weight = 1.0;
      if (notional <= sizePref.max) {
        const dist = Math.abs(Math.log10(Math.max(10, notional)) - Math.log10(sizePref.ideal));
        weight *= Math.max(0.25, 2.2 - dist);
      } else {
        weight *= 0.12;
      }

      // Firm-tier client affinity
      if (preferredClients.includes(m.client.clientType)) {
        weight *= 1.8;
      }

      // Chapter variety bonus / repeat penalty
      if (pickedChapters.has(m.chapterTag)) {
        weight *= 0.08;
      } else if (activeChapters.has(m.chapterTag)) {
        weight *= 0.45;
      } else {
        weight *= 1.5;
      }

      totalWeight += weight;
      weighted.push({ mandate: m, weight });
    }

    if (weighted.length === 0 || totalWeight <= 0) break;

    let cursor = rng() * totalWeight;
    let pickMandate = weighted[weighted.length - 1].mandate;
    for (const item of weighted) {
      cursor -= item.weight;
      if (cursor <= 0) {
        pickMandate = item.mandate;
        break;
      }
    }

    selected.push({
      ...pickMandate,
      deadlineCycle: state.currentCycle + pickMandate.dueInCycles,
    });
    chosenIds.add(pickMandate.mandateId);
    pickedChapters.add(pickMandate.chapterTag);
  }

  return selected;
}
