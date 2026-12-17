import { describe, expect, it } from 'vitest';
import { currentStreak, freshStreak, touchStreak, type Streak } from '../../src/engine/streak';
import { deepFreeze } from './fixtures';

const TZ = 'Europe/Paris';
const at = (iso: string) => Date.parse(iso);
const DAY = 86_400_000;

describe('touchStreak', () => {
  it('first touch starts at 1', () => {
    const s = touchStreak(freshStreak(), at('2026-05-01T10:00:00Z'), TZ);
    expect(s.count).toBe(1);
    expect(s.lastDay).toBe('2026-05-01');
  });
  it('same day does not increment', () => {
    const a = touchStreak(freshStreak(), at('2026-05-01T08:00:00Z'), TZ);
    const b = touchStreak(a, at('2026-05-01T18:00:00Z'), TZ);
    expect(b.count).toBe(1);
  });
  it('next day increments and tracks best', () => {
    const a = touchStreak(freshStreak(), at('2026-05-01T08:00:00Z'), TZ);
    const b = touchStreak(a, at('2026-05-02T08:00:00Z'), TZ);
    expect(b.count).toBe(2);
    expect(b.best).toBe(2);
  });
  it('one missed day uses grace and keeps streak', () => {
    const a: Streak = { ...freshStreak(), count: 5, best: 5, lastDay: '2026-05-01' };
    const now = at('2026-05-03T08:00:00Z');
    const b = touchStreak(a, now, TZ);
    expect(b.count).toBe(6);
    expect(b.graceUsedAt).toBe(now);
    expect(b.lastDay).toBe('2026-05-03');
  });
  it('second missed day within 7 days resets to 1', () => {
    const a: Streak = { ...freshStreak(), count: 5, best: 5, lastDay: '2026-05-01' };
    const b = touchStreak(a, at('2026-05-03T08:00:00Z'), TZ); // grace used
    const c = touchStreak(b, at('2026-05-05T08:00:00Z'), TZ); // gap 2 again, 2 days later
    expect(c.count).toBe(1);
    expect(c.best).toBe(6);
  });
  it('grace is available again after 7 days', () => {
    const a: Streak = {
      ...freshStreak(),
      count: 5,
      best: 5,
      lastDay: '2026-05-10',
      graceUsedAt: at('2026-05-01T08:00:00Z'),
    };
    const b = touchStreak(a, at('2026-05-12T08:00:00Z'), TZ);
    expect(b.count).toBe(6);
  });
  it('gap of 3 days resets to 1', () => {
    const a: Streak = { ...freshStreak(), count: 9, best: 9, lastDay: '2026-05-01' };
    const b = touchStreak(a, at('2026-05-04T08:00:00Z'), TZ);
    expect(b.count).toBe(1);
    expect(b.best).toBe(9);
  });
  it('clock set backwards keeps streak', () => {
    const a: Streak = { ...freshStreak(), count: 4, best: 4, lastDay: '2026-05-10' };
    const b = touchStreak(a, at('2026-05-01T08:00:00Z'), TZ);
    expect(b).toEqual(a);
  });
  it('DST day boundary counts as next day (Europe/Paris 2026-03-29)', () => {
    // 00:30 CET on the 29th (23:30Z on the 28th) then 00:10 CEST on the 30th: 22h40 apart, next local day.
    const a = touchStreak(freshStreak(), at('2026-03-28T23:30:00Z'), TZ);
    expect(a.lastDay).toBe('2026-03-29');
    const b = touchStreak(a, at('2026-03-29T22:10:00Z'), TZ);
    expect(b.lastDay).toBe('2026-03-30');
    expect(b.count).toBe(2);
    // 25h-ish span (23:30 CEST on 29th -> 00:30 on 31st is 2 days): not a plain 24h boundary.
    const c = touchStreak(b, at('2026-03-30T10:00:00Z') + DAY, TZ);
    expect(c.count).toBe(3);
  });
  it('does not mutate a frozen streak', () => {
    const f = deepFreeze<Streak>({ ...freshStreak(), count: 2, best: 2, lastDay: '2026-05-01' });
    expect(() => touchStreak(f, at('2026-05-02T08:00:00Z'), TZ)).not.toThrow();
  });
});

describe('currentStreak', () => {
  const s: Streak = { ...freshStreak(), count: 6, best: 6, lastDay: '2026-05-10' };
  it('is 0 for a fresh streak', () => {
    expect(currentStreak(freshStreak(), at('2026-05-10T08:00:00Z'), TZ)).toBe(0);
  });
  it('keeps the count for today and yesterday', () => {
    expect(currentStreak(s, at('2026-05-10T12:00:00Z'), TZ)).toBe(6);
    expect(currentStreak(s, at('2026-05-11T12:00:00Z'), TZ)).toBe(6);
  });
  it('keeps the count the day after yesterday only if grace is available', () => {
    const now = at('2026-05-12T12:00:00Z');
    expect(currentStreak(s, now, TZ)).toBe(6);
    expect(currentStreak({ ...s, graceUsedAt: at('2026-05-08T12:00:00Z') }, now, TZ)).toBe(0);
    expect(currentStreak({ ...s, graceUsedAt: at('2026-05-01T12:00:00Z') }, now, TZ)).toBe(6);
  });
  it('is 0 after a longer gap', () => {
    expect(currentStreak(s, at('2026-05-13T12:00:00Z'), TZ)).toBe(0);
  });
  it('clock set backwards keeps the count', () => {
    expect(currentStreak(s, at('2026-05-01T12:00:00Z'), TZ)).toBe(6);
  });
  it('uses local days across DST (Europe/Paris 2026-03-29)', () => {
    const d: Streak = { ...freshStreak(), count: 4, best: 4, lastDay: '2026-03-29' };
    // 00:10 CEST on the 30th is 22:10Z on the 29th: local next day, not same day.
    expect(currentStreak(d, at('2026-03-29T22:10:00Z'), TZ)).toBe(4);
    expect(currentStreak(d, at('2026-04-01T10:00:00Z'), TZ)).toBe(0);
  });
  it('invalid tz falls back to UTC without throwing', () => {
    expect(currentStreak(s, at('2026-05-10T12:00:00Z'), 'Not/AZone')).toBe(6);
    expect(touchStreak(freshStreak(), at('2026-05-10T12:00:00Z'), 'Not/AZone').lastDay).toBe('2026-05-10');
  });
});
