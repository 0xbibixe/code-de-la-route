import { describe, expect, it } from 'vitest';
import { xpForSession } from '../../src/engine/xp';

describe('xpForSession', () => {
  it('perfect 8/8 streak 3 → 10+16+5+3 = 34', () => {
    expect(xpForSession({ correct: 8, total: 8, streakDays: 3, practice: false })).toBe(34);
  });
  it('practice → 0', () => {
    expect(xpForSession({ correct: 8, total: 8, streakDays: 3, practice: true })).toBe(0);
  });
  it('imperfect gets no perfect bonus', () => {
    expect(xpForSession({ correct: 5, total: 8, streakDays: 0, practice: false })).toBe(20);
  });
  it('streak bonus caps at 10', () => {
    expect(xpForSession({ correct: 0, total: 8, streakDays: 99, practice: false })).toBe(20);
  });
  it('zero total is not perfect', () => {
    expect(xpForSession({ correct: 0, total: 0, streakDays: 0, practice: false })).toBe(10);
  });
});
