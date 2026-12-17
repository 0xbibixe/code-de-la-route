import { describe, expect, it } from 'vitest';
import {
  clampProgress,
  daysUntil,
  formatTimeLeft,
  nextWeekStart,
  parseExamDate,
  perfectLessonsThisWeek,
  questStatus,
  streakWeek,
  weekKey,
  weekStart,
} from '../../src/ui/lib/quests';
import { parseRewards } from '../../src/ui/lib/rewards';

// Thursday 17 December 2026, 14:30 local.
const NOW = new Date(2026, 11, 17, 14, 30).getTime();
const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h).getTime();

describe('week helpers', () => {
  it('starts the week on Monday at midnight', () => {
    const s = weekStart(NOW);
    expect([s.getFullYear(), s.getMonth(), s.getDate(), s.getHours()]).toEqual([2026, 11, 14, 0]);
    expect(weekKey(NOW)).toBe('2026-12-14');
    expect(weekKey(at(2026, 12, 20))).toBe('2026-12-14');
    expect(weekKey(at(2026, 12, 21))).toBe('2026-12-21');
  });

  it('knows when the next week starts', () => {
    expect(new Date(nextWeekStart(NOW)).getDate()).toBe(21);
  });

  it('counts only perfect lessons of the current week', () => {
    const done = {
      a: { score: 1, at: at(2026, 12, 15) },
      b: { score: 1, at: at(2026, 12, 9) },
      c: { score: 0.8, at: at(2026, 12, 16) },
      d: { score: 1, at: at(2026, 12, 17, 9) },
    };
    expect(perfectLessonsThisWeek(done, NOW)).toBe(2);
  });
});

describe('formatTimeLeft', () => {
  it('rounds up in h, min or days and never shows zero', () => {
    expect(formatTimeLeft(7 * 3_600_000 - 1000)).toBe('7 h');
    expect(formatTimeLeft(10 * 60_000)).toBe('10 min');
    expect(formatTimeLeft(0)).toBe('1 min');
    expect(formatTimeLeft(-5)).toBe('1 min');
    expect(formatTimeLeft(3 * 86_400_000)).toBe('3 j');
  });
});

describe('streakWeek', () => {
  it('ticks the days covered by the streak, Monday first, and marks today', () => {
    const week = streakWeek({ lastDay: '2026-12-17' }, 3, NOW);
    expect(week.map((d) => d.label).join('')).toBe('LMMJVSD');
    expect(week.map((d) => d.done)).toEqual([false, true, true, true, false, false, false]);
    expect(week.filter((d) => d.today).map((d) => d.name)).toEqual(['jeudi']);
  });

  it('ticks nothing when the streak lapsed or no day is known', () => {
    expect(streakWeek({ lastDay: '2026-12-17' }, 0, NOW).some((d) => d.done)).toBe(false);
    expect(streakWeek({ lastDay: null }, 4, NOW).some((d) => d.done)).toBe(false);
    expect(streakWeek({ lastDay: 'nope' }, 4, NOW).some((d) => d.done)).toBe(false);
  });

  it('ignores streak days that fall in a previous week', () => {
    const week = streakWeek({ lastDay: '2026-12-15' }, 5, NOW);
    expect(week.map((d) => d.done)).toEqual([true, true, false, false, false, false, false]);
  });
});

describe('exam date', () => {
  it('parses strings and epochs, rejects anything else', () => {
    expect(parseExamDate('2027-01-20')).toBe('2027-01-20');
    expect(parseExamDate(at(2027, 1, 20))).toBe('2027-01-20');
    for (const bad of [undefined, null, '', '2027-13-45', '20/01/2027', 0, -3, NaN, {}, []]) {
      expect(parseExamDate(bad)).toBeNull();
    }
  });

  it('counts calendar days', () => {
    expect(daysUntil('2026-12-17', NOW)).toBe(0);
    expect(daysUntil('2026-12-24', NOW)).toBe(7);
    expect(daysUntil('2026-12-10', NOW)).toBe(-7);
  });
});

describe('quest status and progress', () => {
  it('moves from progress to ready to claimed', () => {
    expect(questStatus({ value: 10, target: 30 }, false)).toBe('progress');
    expect(questStatus({ value: 30, target: 30 }, false)).toBe('ready');
    expect(questStatus({ value: 50, target: 30 }, true)).toBe('claimed');
  });

  it('clamps progress', () => {
    expect(clampProgress(50, 30)).toBe(30);
    expect(clampProgress(-4, 30)).toBe(0);
    expect(clampProgress(5, 0)).toBe(0);
  });
});

describe('parseRewards', () => {
  it('reads defensively', () => {
    expect(parseRewards(null)).toEqual({ chests: [], daily: null, weekly: null });
    expect(parseRewards('not json')).toEqual({ chests: [], daily: null, weekly: null });
    expect(parseRewards('42')).toEqual({ chests: [], daily: null, weekly: null });
    expect(parseRewards(JSON.stringify({ chests: ['a', 3, ''], daily: '2026-12-17', weekly: 9 }))).toEqual({
      chests: ['a'],
      daily: '2026-12-17',
      weekly: null,
    });
  });
});
