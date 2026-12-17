import { describe, expect, it } from 'vitest';
import { seeded } from '../../../tests/engine/fixtures';
import { shuffleNeverEqual } from './shuffle';

describe('shuffleNeverEqual', () => {
  it('never returns the original order for >= 3 items, over many seeds', () => {
    const items = ['a', 'b', 'c'];
    for (let seed = 0; seed < 500; seed++) {
      expect(shuffleNeverEqual(items, seeded(seed))).not.toEqual(items);
    }
  });

  it('is a permutation and does not mutate its input', () => {
    const items = Object.freeze(['a', 'b', 'c', 'd', 'e']);
    const out = shuffleNeverEqual(items, seeded(3));
    expect([...out].sort()).toEqual([...items].sort());
  });

  it('survives an rng stuck on a constant (falls back to a rotation)', () => {
    const items = ['a', 'b', 'c', 'd'];
    expect(shuffleNeverEqual(items, () => 0.999)).not.toEqual(items);
    expect(shuffleNeverEqual(items, () => 0)).not.toEqual(items);
  });

  it('keeps tiny lists as they are', () => {
    expect(shuffleNeverEqual(['a'], seeded(1))).toEqual(['a']);
  });
});
