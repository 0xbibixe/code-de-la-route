import { describe, expect, it } from 'vitest';
import {
  HEARTS_MAX,
  loseHeart,
  practiceReward,
  regenHearts,
  type Hearts,
} from '../../src/engine/hearts';
import { deepFreeze } from './fixtures';

const MIN = 60_000;
const h = (count: number, since = 0): Hearts => ({ count, since });

describe('hearts', () => {
  it('loseHeart floors at 0', () => {
    expect(loseHeart(h(1), 10).count).toBe(0);
    expect(loseHeart(h(0), 10).count).toBe(0);
  });
  it('loseHeart from full starts the regen clock', () => {
    expect(loseHeart(h(HEARTS_MAX, 0), 5 * MIN)).toEqual({ count: 4, since: 5 * MIN });
    expect(loseHeart(h(3, 7), 5 * MIN)).toEqual({ count: 2, since: 7 });
  });
  it('regen adds 1 per 30min capped at 5', () => {
    expect(regenHearts(h(2, 0), 29 * MIN).count).toBe(2);
    expect(regenHearts(h(2, 0), 30 * MIN).count).toBe(3);
    expect(regenHearts(h(2, 0), 65 * MIN)).toEqual({ count: 4, since: 60 * MIN });
    expect(regenHearts(h(2, 0), 10_000 * MIN)).toEqual({ count: 5, since: 10_000 * MIN });
  });
  it('regen ignores clock set backwards', () => {
    expect(regenHearts(h(2, 100 * MIN), 0)).toEqual(h(2, 100 * MIN));
  });
  it('practiceReward adds 1 per 5 correct', () => {
    expect(practiceReward(h(2), 4).count).toBe(2);
    expect(practiceReward(h(2), 5).count).toBe(3);
    expect(practiceReward(h(2), 12).count).toBe(4);
    expect(practiceReward(h(4), 50).count).toBe(5);
  });
  it('does not mutate frozen inputs', () => {
    const f = deepFreeze(h(3, 0));
    expect(() => {
      loseHeart(f, 1);
      regenHearts(f, 99 * MIN);
      practiceReward(f, 10);
    }).not.toThrow();
  });
});
