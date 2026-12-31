/**
 * Deterministic seeded option shuffling and option-ID scoring helpers
 * for Corporate Affairs workbenches.
 *
 * Uses FNV-1a 32-bit string hashing + Mulberry32 PRNG + Fisher-Yates shuffle
 * so every decision/step renders in a stable, repeatable order without ever
 * leaking the authored answer position or relying on array indices for scoring.
 */

export function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createMulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Returns a new deterministically shuffled array without mutating `items`.
 * Calling with the same `seed` always produces the exact same order.
 */
export function shuffleWithSeed<T>(items: readonly T[], seed: string): T[] {
  const result = items.slice();
  if (result.length <= 1) return result;
  const rng = createMulberry32(hashSeed(seed));
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

/** Converts a 0-based display index into a visual option label (A, B, C, ...). */
export function optionDisplayLetter(index: number): string {
  if (index >= 0 && index < 26) {
    return String.fromCharCode(65 + index);
  }
  return String(index + 1);
}

/** Scores strictly by option `id`, never by array position. */
export function isCorrectOptionSelection<
  T extends { id: string; isCorrect: boolean },
>(options: readonly T[], selectedOptionId: string | undefined): boolean {
  if (!selectedOptionId) return false;
  return options.some((opt) => opt.id === selectedOptionId && opt.isCorrect);
}
