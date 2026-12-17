/**
 * Learning engine: pure functions, inputs are never mutated.
 *
 * Scales and conventions:
 * - lessonDone[id].score is a ratio 0..1 (1 = perfect). Practice sessions never write it.
 * - coursePassed[slug] is a percentage 0..100.
 * - Achievements `track-<track>` are only produced when the `tracks` map (track -> course slugs)
 *   is passed to evaluateAchievements / markCoursePassed.
 * - streak.count is the stored value, updated only by touchStreak, and may be stale after an
 *   absence. Show currentStreak(streak, now, tz) in the UI.
 * - Hearts are soft feedback: they never block a lesson. Practice and review sessions never cost a
 *   heart (5 correct practice answers give one back); a wrong answer there still demotes the
 *   question to Leitner box 1, so review keeps scheduling it.
 */
export * from './achievements';
export * from './grade';
export * from './hearts';
export * from './readiness';
export * from './session';
export * from './srs';
export * from './streak';
export * from './types';
export * from './xp';
export * from './prune';
export * from './exam';
