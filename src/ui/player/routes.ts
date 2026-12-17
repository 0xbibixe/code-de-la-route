/** Single source of truth for app paths used by the player and its pages. */
export const HOME = '/';
export const CATALOGUE = '/catalogue';
export const REVIEW = '/revision';
export const coursePath = (slug: string): string => `/cours/${slug}`;
/** React-router pattern matching coursePath. */
export const COURSE_ROUTE = coursePath(':slug');
export const lessonPath = (slug: string, lessonId: string): string => `/lecon/${slug}/${lessonId}`;
/** React-router pattern for the lesson route (the integrator wires App to this). */
export const LESSON_ROUTE = '/lecon/:slug/:lessonId';
/** Mock exam: home (rules, scores) and the full-screen run. */
export const EXAM = '/examen';
export const EXAM_PLAY = '/examen/passage';
/** Daily and weekly quests. */
export const QUESTS = '/quetes';
/** Gallery of exercise types, scenes, clips, signs and artwork (reached from the settings). */
export const GALLERY = '/galerie';
