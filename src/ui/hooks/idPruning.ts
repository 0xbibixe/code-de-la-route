import { useEffect } from 'react';
import { useLearner } from '../../store';
import { slugOfId, type CourseSnapshot, type CourseStore } from './courseStore';
import { useCourseStore } from './useCourses';

/**
 * Which stored question ids are still meaningful. An id is dropped only when we know it is gone:
 * its course has no content file, or its course is loaded and does not contain it. Ids of courses
 * not loaded yet (or that failed to load) are kept until their content can be checked.
 */
export function idKeeper(store: CourseStore, snapshot: CourseSnapshot): (id: string) => boolean {
  const loaded = new Map<string, ReadonlySet<string>>();
  const idsOf = (slug: string): ReadonlySet<string> | null => {
    const entry = snapshot[slug];
    if (entry?.status !== 'ready') return null;
    const cached = loaded.get(slug);
    if (cached) return cached;
    const ids = new Set(entry.course.lessons.flatMap((l) => l.questions.map((q) => q.id)));
    loaded.set(slug, ids);
    return ids;
  };
  return (id) => {
    const slug = slugOfId(id);
    if (!store.has(slug)) return false;
    return idsOf(slug)?.has(id) ?? true;
  };
}

/**
 * Keeps the learner's review data in step with the content: prunes now, whenever a course body
 * loads, and after every store rehydrate. Does nothing when no content is known at all, so a
 * broken content index can never wipe progress. Returns a stop function.
 */
export function startIdPruning(store: CourseStore): () => void {
  if (store.slugs.length === 0) return () => {};
  const run = () => useLearner.getState().pruneIds(idKeeper(store, store.getSnapshot()));
  run();
  const offCourses = store.subscribe(run);
  const offHydrate = useLearner.persist.onFinishHydration(run);
  return () => {
    offCourses();
    offHydrate();
  };
}

/** Mount once inside CoursesProvider (app root). */
export function IdPruner() {
  const store = useCourseStore();
  useEffect(() => startIdPruning(store), [store]);
  return null;
}
