import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import { COURSE_CATALOG, CONTENT_SLUGS, loadCourse, type CatalogEntry, type Course } from '../../content';
import { createCourseStore, preloadedSource, type CourseSnapshot, type CourseStore } from './courseStore';

/** pending: not loaded yet (or loading); missing: no content file; error: invalid content. */
export type CourseStatus = 'pending' | 'ready' | 'missing' | 'error';

/** Catalogue data, plus the parsed course content once loaded (null otherwise). */
export interface CourseView extends CatalogEntry {
  course: Course | null;
  status: CourseStatus;
}

export type CourseLoader = () => Course[];

export function safeLoad(loader: CourseLoader): { courses: Course[]; error: string | null } {
  try {
    return { courses: loader(), error: null };
  } catch (e) {
    const error = e instanceof Error ? e.message : String(e);
    // Invalid content must not take the app down: courses fall back to catalogue data.
    console.error('[Pocket Academy] contenu des cours ignoré :', error);
    return { courses: [], error };
  }
}

const toEntry = (c: Course): CatalogEntry => ({
  slug: c.slug,
  title: c.title,
  url: c.url,
  track: c.track,
  level: c.level,
  durationMin: c.durationMin,
  hasQuiz: c.hasQuiz,
  hasBadge: c.hasBadge,
  lessonCountOfficial: c.lessonCountOfficial,
});

type StatusOf = (slug: string, course: Course | null) => CourseStatus;
const settledStatus: StatusOf = (_slug, course) => (course ? 'ready' : 'missing');

export function mergeCourses(
  catalog: readonly CatalogEntry[],
  loaded: readonly Course[],
  statusOf: StatusOf = settledStatus,
): CourseView[] {
  const bySlug = new Map(loaded.map((c) => [c.slug, c]));
  const known = new Set(catalog.map((e) => e.slug));
  const fromCatalog = catalog.map((entry) => {
    const course = bySlug.get(entry.slug) ?? null;
    return { ...entry, course, status: statusOf(entry.slug, course) };
  });
  const extra = loaded
    .filter((c) => !known.has(c.slug))
    .map((c) => ({ ...toEntry(c), course: c, status: 'ready' as const }));
  return [...fromCatalog, ...extra];
}

function viewsOf(store: CourseStore, snapshot: CourseSnapshot): CourseView[] {
  const loaded = Object.values(snapshot).flatMap((e) => (e.status === 'ready' ? [e.course] : []));
  return mergeCourses(COURSE_CATALOG, loaded, (slug, course) => {
    if (course) return 'ready';
    const entry = snapshot[slug];
    if (!entry) return store.has(slug) ? 'pending' : 'missing';
    return entry.status === 'loading' ? 'pending' : entry.status === 'ready' ? 'ready' : entry.status;
  });
}

/** App-wide store: course bodies are lazy chunks loaded on first use. */
const appStore = createCourseStore({ slugs: CONTENT_SLUGS, load: loadCourse });

const CoursesContext = createContext<CourseStore>(appStore);

/**
 * `loader` (tests) preloads a fixed list synchronously; `store` injects a custom store;
 * without either the app store loads course chunks on demand.
 */
export function CoursesProvider({
  loader,
  store,
  children,
}: {
  loader?: CourseLoader;
  store?: CourseStore;
  children: ReactNode;
}) {
  const [value] = useState<CourseStore>(
    () => store ?? (loader ? createCourseStore(...preloadedSource(safeLoad(loader).courses)) : appStore),
  );
  return <CoursesContext.Provider value={value}>{children}</CoursesContext.Provider>;
}

export const useCourseStore = (): CourseStore => useContext(CoursesContext);

/** Retry loading a course whose chunk failed (bound to the current course store). */
export function useRetryCourse(): (slug: string) => void {
  const store = useCourseStore();
  return store.retry;
}

/** Requests the given course bodies (idempotent). Loading starts after render. */
export function useEnsureCourses(slugs: readonly string[]): void {
  const store = useCourseStore();
  const key = [...new Set(slugs)].sort().join('|');
  useEffect(() => {
    if (key !== '') store.ensure(key.split('|'));
  }, [store, key]);
}

/** Every catalogue course, with content attached for the ones loaded so far. Pass slugs to load them. */
export function useCourses(ensure: readonly string[] = []): CourseView[] {
  const store = useCourseStore();
  useEnsureCourses(ensure);
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return useMemo(() => viewsOf(store, snapshot), [store, snapshot]);
}

export function useCourse(slug: string | undefined): CourseView | null {
  const views = useCourses(slug ? [slug] : []);
  return views.find((v) => v.slug === slug) ?? null;
}

/** Slug of the first catalogue course that has a content file (the default starting point). */
export function useFirstAvailableSlug(): string | null {
  const store = useCourseStore();
  return COURSE_CATALOG.find((e) => store.has(e.slug))?.slug ?? null;
}
