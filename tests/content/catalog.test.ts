import { describe, expect, it } from 'vitest';
import { COURSE_CATALOG } from '../../src/content/catalog';
import { TRACKS } from '../../src/content/schema';

const slugsOfTheme = (themes: number[]): string[] =>
  COURSE_CATALOG.filter((e) => themes.includes(e.theme)).map((e) => e.slug);

describe('catalog', () => {
  it('has 12 unique kebab-case slugs and themes 1..12', () => {
    expect(COURSE_CATALOG).toHaveLength(12);
    expect(new Set(COURSE_CATALOG.map((c) => c.slug)).size).toBe(12);
    expect(COURSE_CATALOG.map((c) => c.theme)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    for (const e of COURSE_CATALOG) expect(e.slug, e.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('maps themes to the agreed tracks', () => {
    const trackOf = (theme: number) => COURSE_CATALOG.find((e) => e.theme === theme)?.track;
    expect([1, 5].map(trackOf)).toEqual(['regles', 'regles']);
    expect(trackOf(2)).toBe('conducteur');
    expect([3, 11, 12].map(trackOf)).toEqual(['route', 'route', 'route']);
    expect(trackOf(4)).toBe('usagers');
    expect([6, 7, 8, 9].map(trackOf)).toEqual(['vehicule', 'vehicule', 'vehicule', 'vehicule']);
    expect(trackOf(10)).toBe('secours');
  });

  it('uses every track at least once and only known tracks', () => {
    const used = new Set(COURSE_CATALOG.map((e) => e.track));
    for (const t of TRACKS) expect(used.has(t), t).toBe(true);
    expect(slugsOfTheme([3, 11, 12])).toHaveLength(3);
  });

  it('gives each entry a title and a short description', () => {
    for (const e of COURSE_CATALOG) {
      expect(e.title.length, e.slug).toBeGreaterThan(3);
      expect(e.description.length, e.slug).toBeLessThanOrEqual(200);
    }
  });
});
