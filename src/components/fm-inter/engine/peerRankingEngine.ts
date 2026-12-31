/**
 * Deterministic Synthetic Peer Cohort Ranking Engine (`fmInter`).
 *
 * Synthesizes a reproducible peer cohort conditioned on the player's current
 * career level and seed so rankings stay stable across reloads with no backend.
 */

import type { PlayerDeskState } from '../../../types/fmInter/core';
import { hashString, mulberry32 } from './outcomeEngine';

export interface CohortRanking {
  rank: number;
  total: number;
  percentile: number;
  peerAvgReputation: number;
  peerAvgCleanBook: number;
  peerAvgPP: number;
  playerPP: number;
  playerComposite: number;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

/** Simple Box–Muller normal sample bounded safely to [-3, 3]. */
function sampleNormal(rng: () => number): number {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return clamp(z, -3, 3);
}

function derivePlayerPp(state: PlayerDeskState): number {
  const scored = state.bookOfReports.filter(
    (r) => r.status === 'APPROVED' || typeof r.score === 'number'
  );
  if (scored.length === 0) return Math.round(state.careerState.cyclesAtCurrentLevel * 35);
  return Math.round(scored.reduce((sum, r) => sum + (r.score ?? 65), 0));
}

function computeComposite(reputation: number, cleanBook: number, pp: number, level: number): number {
  const ppTarget = Math.max(100, level * 110);
  const ppNorm = clamp((pp / ppTarget) * 100, 0, 120);
  return reputation * 0.4 + cleanBook * 0.4 + ppNorm * 0.2;
}

/**
 * Ranks the player against a deterministic synthetic cohort centered on
 * distributions appropriate for the player's current career level.
 */
export function computeCohortRanking(
  state: PlayerDeskState,
  cohortSize = 100
): CohortRanking {
  const total = Math.max(2, Math.round(cohortSize));
  const level = state.careerState.level;
  const rng = mulberry32(hashString(`${state.randomSeed}:cohort:L${level}`));

  // Conditional level-based peer centers
  const repMean = clamp(24 + (level - 1) * 9.5, 22, 86);
  const cleanBookMean = clamp(62 + (level - 1) * 3.2, 60, 86);
  const ppMean = Math.max(45, (level - 1) * 95 + state.careerState.cyclesAtCurrentLevel * 45 + 60);

  const playerPP = derivePlayerPp(state);
  const playerComposite = computeComposite(
    state.reputation,
    state.cleanBookScore,
    playerPP,
    level
  );

  let repSum = 0;
  let cleanSum = 0;
  let ppSum = 0;
  let betterCount = 0;

  const peerCount = total - 1;
  for (let i = 0; i < peerCount; i++) {
    const pRep = clamp(repMean + sampleNormal(rng) * 14, 10, 98);
    const pClean = clamp(cleanBookMean + sampleNormal(rng) * 11, 30, 98);
    const pPp = Math.max(0, ppMean + sampleNormal(rng) * Math.max(30, ppMean * 0.35));

    repSum += pRep;
    cleanSum += pClean;
    ppSum += pPp;

    const peerComposite = computeComposite(pRep, pClean, pPp, level);
    if (peerComposite > playerComposite) {
      betterCount += 1;
    }
  }

  const rank = betterCount + 1;
  // Top Y%: 1/100 => top 1%, 50/100 => top 50%
  const percentile = Math.max(1, Math.min(100, Math.round((rank / total) * 100)));

  return {
    rank,
    total,
    percentile,
    peerAvgReputation: round1(repSum / peerCount),
    peerAvgCleanBook: round1(cleanSum / peerCount),
    peerAvgPP: Math.round(ppSum / peerCount),
    playerPP,
    playerComposite: round1(playerComposite),
  };
}
