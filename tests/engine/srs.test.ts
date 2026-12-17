import { describe, expect, it } from 'vitest';
import { dueQuestionIds, nextBox, type Box } from '../../src/engine/srs';
import { deepFreeze } from './fixtures';

const DAY = 86_400_000;

describe('srs', () => {
  it('wrong resets box 1', () => {
    expect(nextBox(4, false)).toBe(1);
    expect(nextBox(1, false)).toBe(1);
  });
  it('correct advances one box', () => {
    expect(nextBox(1, true)).toBe(2);
    expect(nextBox(4, true)).toBe(5);
  });
  it('box 5 stays 5', () => {
    expect(nextBox(5, true)).toBe(5);
  });
  it('dueQuestionIds uses 0,1,3,7,21 day intervals', () => {
    const boxes: Record<string, Box> = { a: 1, b: 2, c: 3, d: 4, e: 5 };
    const now = 100 * DAY;
    const seen = (days: number) => now - days * DAY;
    const lastSeen = { a: seen(0), b: seen(0.5), c: seen(3), d: seen(6), e: seen(21) };
    expect(dueQuestionIds(boxes, lastSeen, now).sort()).toEqual(['a', 'c', 'e']);
  });
  it('questions with a box but no lastSeen are due', () => {
    expect(dueQuestionIds({ a: 5 }, {}, 1000)).toEqual(['a']);
  });
  it('orders due ids: most overdue first, then lowest box, then id (stable)', () => {
    const now = 100 * DAY;
    const boxes: Record<string, Box> = { late: 3, b1: 1, a1: 1, fresh: 2, never: 4, tieB: 2, tieA: 1 };
    const lastSeen = {
      late: now - 10 * DAY, // 7 days overdue
      b1: now - 2 * DAY, // 2 days overdue
      a1: now - 2 * DAY, // 2 days overdue, same box: id decides
      fresh: now - 1 * DAY, // just due
      tieB: now - 1 * DAY - DAY, // box 2: 1 day overdue
      tieA: now - DAY, // box 1: 1 day overdue, lower box wins the tie
    };
    expect(dueQuestionIds(boxes, lastSeen, now)).toEqual(['never', 'late', 'a1', 'b1', 'tieA', 'tieB', 'fresh']);
  });
  it('does not mutate frozen inputs', () => {
    const b = deepFreeze<Record<string, Box>>({ a: 1 });
    const l = deepFreeze({ a: 0 });
    expect(() => dueQuestionIds(b, l, DAY)).not.toThrow();
  });
});
