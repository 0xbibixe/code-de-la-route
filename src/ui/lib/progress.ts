import type { Lesson } from '../../content/schema';
import type { LessonRecord } from '../../engine/types';
import type { CourseView } from '../hooks/useCourses';

export type NodeState = 'locked' | 'available' | 'done' | 'gold';

type Done = Readonly<Record<string, LessonRecord>>;

/** Lesson 1 is always open; lesson N+1 opens once lesson N is done. A perfect score is gold. */
export function lessonStates(lessons: readonly Lesson[], done: Done): NodeState[] {
  return lessons.map((lesson, i) => {
    const record = done[lesson.id];
    if (record) return record.score >= 1 ? 'gold' : 'done';
    const prev = lessons[i - 1];
    return i === 0 || (prev !== undefined && done[prev.id] !== undefined) ? 'available' : 'locked';
  });
}

export function nextLessonIndex(lessons: readonly Lesson[], done: Done): number | null {
  const i = lessonStates(lessons, done).indexOf('available');
  return i === -1 ? null : i;
}

export const doneCount = (lessons: readonly Lesson[], done: Done): number =>
  lessons.filter((l) => done[l.id] !== undefined).length;

export interface Unit<T> {
  start: number;
  items: T[];
}

export function chunkUnits<T>(items: readonly T[], size: number): Unit<T>[] {
  const units: Unit<T>[] = [];
  for (let start = 0; start < items.length; start += size) {
    units.push({ start, items: items.slice(start, start + size) });
  }
  return units;
}

const lastActivity = (view: CourseView, done: Done): number =>
  view.course?.lessons.reduce((max, l) => Math.max(max, done[l.id]?.at ?? -1), -1) ?? -1;

/** The course to resume: most recent activity, else the first course that has content. */
export function currentCourseView(views: readonly CourseView[], done: Done): CourseView | null {
  const withContent = views.filter((v) => v.course !== null && v.course.lessons.length > 0);
  if (withContent.length === 0) return null;
  return withContent.reduce((best, v) => (lastActivity(v, done) > lastActivity(best, done) ? v : best));
}

/** Courses the learner has started (at least one lesson done). */
export const startedViews = (views: readonly CourseView[], done: Done): CourseView[] =>
  views.filter((v) => lastActivity(v, done) >= 0);
