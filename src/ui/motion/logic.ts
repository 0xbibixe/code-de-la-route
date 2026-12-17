import type { Track } from '../../content/schema';
import type { LessonRecord } from '../../engine/types';
import type { EmblemState } from '../../assets/tracks';
import type { CourseView } from '../hooks/useCourses';

/** Local hour from which a live streak with no XP today counts as "en danger". */
export const STREAK_RISK_HOUR = 18;

/** YYYY-MM-DD of `d` in the device's local time zone (the same clock as getHours). */
const localDayOf = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/**
 * Streak reminder (sleepy Étincelle): a live streak (`count` is the display streak), no activity
 * today, evening local time. A practice session keeps the streak without earning XP, so "no activity"
 * means both no XP today and a streak not already touched today.
 */
export function isStreakAtRisk(
  streak: { readonly count: number; readonly lastDay: string | null },
  todayXp: number,
  now: Date,
): boolean {
  const activeToday = todayXp > 0 || streak.lastDay === localDayOf(now);
  return streak.count > 0 && !activeToday && now.getHours() >= STREAK_RISK_HOUR;
}

/**
 * Track emblem state. gold: the track achievement is earned, or every course of the track that has
 * an official quiz is passed. unlocked: at least one course of the track is started (a lesson done
 * or a quiz passed). locked: nothing started yet.
 */
export function trackEmblemState(
  track: Track,
  views: readonly CourseView[],
  done: Readonly<Record<string, LessonRecord>>,
  passed: Readonly<Record<string, number>>,
  achievements: readonly string[],
): EmblemState {
  if (achievements.includes(`track-${track}`)) return 'gold';
  const courses = views.filter((v) => v.track === track);
  const quiz = courses.filter((v) => v.hasQuiz);
  if (quiz.length > 0 && quiz.every((v) => v.slug in passed)) return 'gold';
  const started = courses.some(
    (v) => v.slug in passed || (v.course?.lessons.some((l) => done[l.id] !== undefined) ?? false),
  );
  return started ? 'unlocked' : 'locked';
}
