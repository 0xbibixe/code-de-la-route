import { describe, expect, it } from 'vitest';
import { COURSE_CATALOG, CONTENT_SLUGS, loadCourse } from '../../src/content';

describe('lazy course content', () => {
  it('knows every content slug without loading bodies, all in the catalogue', () => {
    expect(CONTENT_SLUGS).toHaveLength(30);
    const catalog = new Set(COURSE_CATALOG.map((e) => e.slug));
    CONTENT_SLUGS.forEach((slug) => expect(catalog.has(slug)).toBe(true));
  });

  it('loads and validates one course on demand', async () => {
    const course = await loadCourse('claude-101');
    expect(course.slug).toBe('claude-101');
    expect(course.lessons.length).toBeGreaterThan(0);
  });

  it('rejects an unknown slug', async () => {
    await expect(loadCourse('nope')).rejects.toThrow(/absent/);
  });
});
