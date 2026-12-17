import { CourseSchema, validateCourse, type Course } from './schema';

export { COURSE_CATALOG } from './catalog';
export type { CatalogEntry } from './catalog';
export { validateCourse } from './schema';
export type { Course, Lesson, Question, Track, Level } from './schema';

/**
 * Lazy glob: each course JSON becomes its own chunk, fetched on demand, so the initial bundle
 * only carries the catalogue metadata. The service worker precaches every chunk for offline use.
 */
const modules = import.meta.glob<unknown>('./courses/*.json', { import: 'default' });

const slugOfPath = (path: string): string => path.replace(/^.*\/([^/]+)\.json$/, '$1');

const loaders: ReadonlyMap<string, () => Promise<unknown>> = new Map(
  Object.entries(modules).map(([path, load]) => [slugOfPath(path), load]),
);

/** Slugs that have a content file (known without loading any course body). */
export const CONTENT_SLUGS: readonly string[] = [...loaders.keys()];

/** Parse and validate one raw course; throws a French message naming the source on failure. */
export function parseCourse(raw: unknown, label: string): Course {
  const parsed = CourseSchema.safeParse(raw);
  if (!parsed.success) throw new Error(`Cours invalide (${label}): ${parsed.error.message}`);
  const errors = validateCourse(parsed.data);
  if (errors.length > 0) throw new Error(`Cours invalide (${label}): ${errors.join('; ')}`);
  return parsed.data;
}

/** Fetch (lazy chunk) and validate one course. Rejects when the file is missing or invalid. */
export async function loadCourse(slug: string): Promise<Course> {
  const load = loaders.get(slug);
  if (!load) throw new Error(`Cours absent : ${slug}`);
  const course = parseCourse(await load(), `${slug}.json`);
  if (course.slug !== slug) throw new Error(`Cours invalide (${slug}.json): slug « ${course.slug} » inattendu`);
  return course;
}
