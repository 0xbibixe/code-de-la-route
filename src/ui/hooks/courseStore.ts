import type { Course } from '../../content/schema';

/** Where course bodies come from: the lazy JSON chunks in the app, a fixed list in tests. */
export interface CourseSource {
  /** Slugs that have a content file. */
  readonly slugs: readonly string[];
  load(slug: string): Promise<Course>;
}

export type CourseEntry =
  | { readonly status: 'loading' }
  | { readonly status: 'ready'; readonly course: Course }
  | { readonly status: 'missing' }
  | { readonly status: 'error'; readonly error: string };

/** Immutable map slug -> entry. A slug absent from the map has not been requested yet. */
export type CourseSnapshot = Readonly<Record<string, CourseEntry>>;

export interface CourseStore {
  /** Slugs that have a content file. */
  readonly slugs: readonly string[];
  has(slug: string): boolean;
  ensure(slugs: readonly string[]): void;
  /** Reload a course whose load failed (offline chunk fetch, flaky network). No-op otherwise. */
  retry(slug: string): void;
  getSnapshot(): CourseSnapshot;
  subscribe(listener: () => void): () => void;
}

/** Lesson ids are "slug.N" and question ids "slug.N.M"; slugs never contain dots. */
export const slugOfId = (id: string): string => id.split('.')[0] ?? id;

export function createCourseStore(source: CourseSource, initial: CourseSnapshot = {}): CourseStore {
  const known = new Set(source.slugs);
  const listeners = new Set<() => void>();
  let snapshot: CourseSnapshot = initial;

  const set = (slug: string, entry: CourseEntry) => {
    snapshot = { ...snapshot, [slug]: entry };
    listeners.forEach((l) => l());
  };

  const start = (slug: string) => {
    if (!known.has(slug)) {
      set(slug, { status: 'missing' });
      return;
    }
    set(slug, { status: 'loading' });
    source.load(slug).then(
      (course) => set(slug, { status: 'ready', course }),
      (e: unknown) => {
        const error = e instanceof Error ? e.message : String(e);
        // Invalid content must not take the app down: the course falls back to catalogue data.
        console.error('[Pocket Academy] contenu du cours ignoré :', error);
        set(slug, { status: 'error', error });
      },
    );
  };

  return {
    slugs: source.slugs,
    has: (slug) => known.has(slug),
    ensure: (slugs) => {
      new Set(slugs).forEach((slug) => {
        if (snapshot[slug] === undefined) start(slug);
      });
    },
    retry: (slug) => {
      if (snapshot[slug]?.status === 'error') start(slug);
    },
    getSnapshot: () => snapshot,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** A source whose courses are all ready up front (tests, previews). */
export function preloadedSource(courses: readonly Course[]): [CourseSource, CourseSnapshot] {
  const source: CourseSource = {
    slugs: courses.map((c) => c.slug),
    load: (slug) => {
      const course = courses.find((c) => c.slug === slug);
      return course ? Promise.resolve(course) : Promise.reject(new Error(`Cours absent : ${slug}`));
    },
  };
  const initial: CourseSnapshot = Object.fromEntries(courses.map((course) => [course.slug, { status: 'ready', course }]));
  return [source, initial];
}
