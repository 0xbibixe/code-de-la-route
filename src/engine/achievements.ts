import { EXAM_PASS_SCORE } from './exam';
import type { LearnerState } from './types';

const QUESTIONS_GOAL = 100;

/** Map of track -> course slugs, so "track completed" can be evaluated. */
export type TrackCourses = Readonly<Record<string, readonly string[]>>;

/** Ids newly unlocked by `state` (already-owned achievements are excluded). */
export function evaluateAchievements(state: LearnerState, tracks: TrackCourses = {}): string[] {
  const earned: string[] = [];
  const lessons = Object.values(state.lessonDone);
  const bestStreak = Math.max(state.streak.count, state.streak.best);
  const passed = Object.keys(state.coursePassed);

  if (lessons.length > 0) earned.push('first-lesson');
  if (lessons.some((l) => l.score >= 1)) earned.push('perfect-lesson');
  for (const days of [3, 7, 30]) if (bestStreak >= days) earned.push(`streak-${days}`);
  if (passed.length > 0) earned.push('first-course');
  // Distinct questions answered at least once.
  if (Object.keys(state.lastSeen).length >= QUESTIONS_GOAL) earned.push('questions-100');
  if (state.exams.length > 0) earned.push('first-exam');
  if (state.exams.some((e) => e.score >= EXAM_PASS_SCORE)) earned.push('exam-35');
  for (const [track, slugs] of Object.entries(tracks)) {
    if (slugs.length > 0 && slugs.every((s) => s in state.coursePassed)) earned.push(`track-${track}`);
  }
  const owned = new Set(state.achievements);
  return earned.filter((id) => !owned.has(id));
}
