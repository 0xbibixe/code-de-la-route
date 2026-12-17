import { describe, expect, it } from 'vitest';
import { buildSteps, encouragement, formatElapsed, plural, spokenElapsed, weekCells, type StepFlags } from './model';

const base: StepFlags = { practice: false, failed: false, streakRose: false, goalReached: false, achievements: [], unitCompleted: false };

describe('buildSteps', () => {
  it('always plays complete, recap and collect for a normal lesson', () => {
    expect(buildSteps(base)).toEqual(['complete', 'recap', 'collect']);
  });

  it('inserts streak, goal, achievements and chest in order', () => {
    const steps = buildSteps({ ...base, streakRose: true, goalReached: true, achievements: ['a', 'b'], unitCompleted: true });
    expect(steps).toEqual(['complete', 'recap', 'collect', 'streak', 'goal', 'achievement:a', 'achievement:b', 'chest']);
  });

  it('practice is a single screen and ignores rewards', () => {
    expect(buildSteps({ ...base, practice: true, streakRose: true, achievements: ['a'] })).toEqual(['complete']);
  });

  it('a failed lesson is a single sober screen', () => {
    expect(buildSteps({ ...base, failed: true, streakRose: true, unitCompleted: true })).toEqual(['failed']);
  });
});

describe('encouragement', () => {
  it.each([
    [100, /Sans faute/],
    [85, /Très bien/],
    [60, /Pas mal/],
    [10, /Courage/],
  ])('%i %% -> %s', (pct, re) => {
    expect(encouragement(pct)).toMatch(re);
  });
});

describe('formatElapsed / spokenElapsed', () => {
  it('formats m:ss', () => {
    expect(formatElapsed(29_000)).toBe('0:29');
    expect(formatElapsed(65_400)).toBe('1:05');
    expect(formatElapsed(-5)).toBe('0:00');
  });

  it('speaks minutes and seconds with plurals', () => {
    expect(spokenElapsed(29_000)).toBe('29 secondes');
    expect(spokenElapsed(1_000)).toBe('1 seconde');
    expect(spokenElapsed(61_000)).toBe('1 minute 1 seconde');
    expect(spokenElapsed(125_000)).toBe('2 minutes 5 secondes');
  });
});

describe('weekCells', () => {
  // Thursday 17 December 2026.
  const thursday = Date.UTC(2026, 11, 17, 12);

  it('is Monday-first with the right letters and flags today', () => {
    const cells = weekCells(thursday, 'UTC', 1);
    expect(cells.map((c) => c.letter).join('')).toBe('LMMJVSD');
    expect(cells.filter((c) => c.today).map((c) => c.label)).toEqual(['jeudi']);
  });

  it('checks the days of the streak run ending today, never the future', () => {
    expect(weekCells(thursday, 'UTC', 1).filter((c) => c.checked).map((c) => c.label)).toEqual(['jeudi']);
    expect(weekCells(thursday, 'UTC', 3).filter((c) => c.checked).map((c) => c.label)).toEqual(['mardi', 'mercredi', 'jeudi']);
    expect(weekCells(thursday, 'UTC', 30).filter((c) => c.checked)).toHaveLength(4);
  });

  it('handles Sunday as the last cell', () => {
    const sunday = Date.UTC(2026, 11, 20, 12);
    const cells = weekCells(sunday, 'UTC', 2);
    expect(cells[6]).toMatchObject({ label: 'dimanche', today: true, checked: true });
    expect(cells[5]!.checked).toBe(true);
    expect(cells[4]!.checked).toBe(false);
  });
});

describe('plural', () => {
  it('agrees with the count', () => {
    expect(plural(1, 'jour', 'jours')).toBe('1 jour');
    expect(plural(0, 'jour', 'jours')).toBe('0 jour');
    expect(plural(7, 'jour', 'jours')).toBe('7 jours');
  });
});
