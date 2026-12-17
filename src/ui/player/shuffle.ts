const MAX_ATTEMPTS = 20;

function fisherYates<T>(items: readonly T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(rng() * (i + 1)));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

const sameOrder = <T>(a: readonly T[], b: readonly T[]): boolean => a.every((v, i) => v === b[i]);

/**
 * Shuffle that never returns the input order (for >= 2 distinct items): reshuffles a few times,
 * then falls back to a rotation by one so a stuck rng cannot loop forever or hand out the answer.
 */
export function shuffleNeverEqual<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  if (items.length < 2) return [...items];
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const candidate = fisherYates(items, rng);
    if (!sameOrder(candidate, items)) return candidate;
  }
  return [...items.slice(1), items[0]!];
}
