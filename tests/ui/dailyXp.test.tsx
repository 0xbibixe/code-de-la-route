import { act, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderApp } from './render';
import { fixtureCourse } from '../fixtures/course';
import { COURSE_CATALOG } from '../../src/content/catalog';
import { TRACKS } from '../../src/content/schema';
import { createInitialState } from '../../src/engine/types';
import { localDay } from '../../src/engine';
import { useLearner } from '../../src/store';
import { ensureBaseline, msUntilMidnight, recordXpChange, startDailyBaseline } from '../../src/ui/hooks/dailyXp';
import { markPassed, TRACK_COURSES } from '../../src/ui/hooks/learner';
import { PREF_KEYS, readDaily } from '../../src/ui/lib/prefs';

const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
const ring = () => screen.getByRole('progressbar', { name: /objectif du jour/i });
const addXp = (n: number) => act(() => useLearner.setState((s) => ({ xp: s.xp + n })));

describe('daily goal baseline', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    vi.setSystemTime(new Date(2026, 11, 16, 10, 0, 0));
  });
  afterEach(() => vi.useRealTimers());

  it('XP from a lesson finished before opening Home still counts', () => {
    useLearner.setState({ ...createInitialState(), xp: 100 });
    // Yesterday's baseline is stale: today must start from the total before the lesson.
    localStorage.setItem(PREF_KEYS.daily, JSON.stringify({ day: '2026-12-15', baseXp: 40 }));
    const stop = startDailyBaseline(tz);
    addXp(25); // lesson finished in the player, Home never mounted
    stop();
    renderApp('/', [fixtureCourse]);
    expect(ring()).toHaveAttribute('aria-valuenow', '25');
  });

  it('a lesson finishing after midnight counts for the new day', () => {
    vi.setSystemTime(new Date(2026, 11, 16, 23, 58, 0));
    useLearner.setState({ ...createInitialState(), xp: 200 });
    const stop = startDailyBaseline(tz);
    vi.setSystemTime(new Date(2026, 11, 17, 0, 1, 0)); // timer not fired yet (tab throttled)
    useLearner.setState({ xp: 230 });
    expect(readDaily()).toEqual({ day: localDay(Date.now(), tz), baseXp: 200 });
    stop();
  });

  it('midnight rollover resets the ring of an open tab', () => {
    vi.setSystemTime(new Date(2026, 11, 16, 23, 50, 0));
    useLearner.setState({ ...createInitialState(), xp: 50 });
    renderApp('/', [fixtureCourse]);
    addXp(20);
    expect(ring()).toHaveAttribute('aria-valuenow', '20');
    act(() => {
      vi.advanceTimersByTime(12 * 60_000);
    });
    expect(ring()).toHaveAttribute('aria-valuenow', '0');
    expect(readDaily()?.day).toBe(localDay(Date.now(), tz));
  });

  it('a corrupt stored value is ignored', () => {
    for (const bad of ['{oops', 'null', '42', JSON.stringify({ day: 'hier', baseXp: 3 }), JSON.stringify({ day: '2026-12-16', baseXp: -5 })]) {
      localStorage.setItem(PREF_KEYS.daily, bad);
      expect(readDaily()).toBeNull();
    }
    useLearner.setState({ ...createInitialState(), xp: 70 });
    localStorage.setItem(PREF_KEYS.daily, '{oops');
    renderApp('/', [fixtureCourse]);
    expect(ring()).toHaveAttribute('aria-valuenow', '0');
    expect(readDaily()).toEqual({ day: localDay(Date.now(), tz), baseXp: 70 });
  });

  it('XP going down (reset) rebases today', () => {
    ensureBaseline(300, Date.now(), tz);
    recordXpChange(320, 0, Date.now(), tz);
    expect(readDaily()?.baseXp).toBe(0);
  });

  it('msUntilMidnight counts down to the next local day', () => {
    expect(msUntilMidnight(new Date(2026, 11, 16, 23, 0, 0).getTime(), tz)).toBe(3_600_000);
  });
});

describe('track achievements', () => {
  it('only quiz courses are required for a track', () => {
    for (const [track, slugs] of Object.entries(TRACK_COURSES)) {
      for (const slug of slugs) expect(COURSE_CATALOG.find((c) => c.slug === slug)?.hasQuiz).toBe(true);
      expect(slugs.length).toBeGreaterThan(0);
      expect(TRACKS).toContain(track);
    }
  });

  it.each(TRACKS.map((t) => [t]))('track-%s is attainable by passing every quiz course of the track', (track) => {
    useLearner.setState(createInitialState());
    COURSE_CATALOG.filter((c) => c.track === track && c.hasQuiz).forEach((c) => markPassed(c.slug));
    expect(useLearner.getState().achievements).toContain(`track-${track}`);
  });
});
