import { useEffect, useState } from 'react';
import { COURSE_CATALOG } from '../../content';
import { currentStreak, regenHearts, type TrackCourses } from '../../engine';
import type { LearnerSettings } from '../../engine/types';
import { useLearner } from '../../store';

import { localTz } from '../../lib/tz';

export { localTz };

/**
 * track -> slugs of the courses that have an official quiz, so markCoursePassed can award track
 * achievements. Courses without a quiz cannot be marked passed, so they must not be required.
 */
export const TRACK_COURSES: TrackCourses = COURSE_CATALOG.filter((c) => c.hasQuiz).reduce<Record<string, string[]>>(
  (acc, c) => ({ ...acc, [c.track]: [...(acc[c.track] ?? []), c.slug] }),
  {},
);

/** The store exposes no settings action; zustand's setState keeps the update immutable. */
export function updateSettings(patch: Partial<LearnerSettings>): void {
  useLearner.setState((s) => ({ settings: { ...s.settings, ...patch } }));
}

export function markPassed(slug: string): void {
  useLearner.getState().markCoursePassed(slug, 100, TRACK_COURSES);
}

export function unmarkPassed(slug: string): void {
  useLearner.setState((s) => ({
    coursePassed: Object.fromEntries(Object.entries(s.coursePassed).filter(([k]) => k !== slug)),
  }));
}

/** Refresh period of time-derived displays (heart regeneration, streak lapse at midnight). */
export const CLOCK_TICK_MS = 30_000;

const isVisible = (): boolean => typeof document === 'undefined' || document.visibilityState !== 'hidden';

/**
 * Current time, re-read every CLOCK_TICK_MS while the page is visible (no timer runs while it is
 * hidden) and immediately when it becomes visible again.
 */
export function useNow(): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      clearInterval(timer);
      timer = undefined;
    };
    const sync = () => {
      stop();
      if (!isVisible()) return;
      setNow(Date.now());
      timer = setInterval(() => setNow(Date.now()), CLOCK_TICK_MS);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return now;
}

export function useDisplayStreak(tz: string = localTz()): number {
  const streak = useLearner((s) => s.streak);
  const now = useNow();
  return currentStreak(streak, Math.max(now, Date.now()), tz);
}

export function useDisplayHearts(): number {
  const hearts = useLearner((s) => s.hearts);
  const now = useNow();
  return regenHearts(hearts, Math.max(now, Date.now())).count;
}
