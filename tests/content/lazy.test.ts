import { describe, expect, it } from 'vitest';
import { COURSE_CATALOG, CONTENT_SLUGS, loadCourse } from '../../src/content';

describe('lazy course content', () => {
  it('knows every content slug without loading bodies, all in the catalogue (the folder may be empty)', () => {
    const catalog = new Set(COURSE_CATALOG.map((e) => e.slug));
    CONTENT_SLUGS.forEach((slug) => expect(catalog.has(slug), slug).toBe(true));
  });

  it('loads and validates every present theme on demand', async () => {
    for (const slug of CONTENT_SLUGS) {
      const course = await loadCourse(slug);
      expect(course.slug).toBe(slug);
      expect(course.lessons.length).toBeGreaterThan(0);
    }
  });

  it('rejects an unknown slug', async () => {
    await expect(loadCourse('nope')).rejects.toThrow(/absent/);
  });
});
