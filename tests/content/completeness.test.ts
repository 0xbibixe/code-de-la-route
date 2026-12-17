import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COURSE_CATALOG } from '../../src/content/catalog';
import { CourseSchema, type Course } from '../../src/content/schema';

/** Checks whatever theme files exist: an empty folder (content still being written) passes. */
const DIR = resolve(process.cwd(), 'src/content/courses');
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.json')) : [];
const courses: Course[] = files.map((f) => CourseSchema.parse(JSON.parse(readFileSync(resolve(DIR, f), 'utf8'))));
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe('content completeness', () => {
  it('every theme file is named after a catalogue slug and matches its catalogue entry', () => {
    const catalog = new Map(COURSE_CATALOG.map((e) => [e.slug, e]));
    for (const c of courses) {
      const entry = catalog.get(c.slug);
      expect(entry, c.slug).toBeDefined();
      expect(c.theme, c.slug).toBe(entry?.theme);
      expect(c.track, c.slug).toBe(entry?.track);
    }
    for (const f of files) expect(courses.some((c) => `${c.slug}.json` === f), f).toBe(true);
  });

  it('every lesson has at least 5 questions', () => {
    const thin = courses.flatMap((c) => c.lessons.filter((l) => l.questions.length < 5).map((l) => l.id));
    expect(thin).toEqual([]);
  });

  it('lesson and question ids are unique across all themes and follow slug.N / slug.N.M', () => {
    const lessonIds = courses.flatMap((c) => c.lessons.map((l) => l.id));
    const questionIds = courses.flatMap((c) => c.lessons.flatMap((l) => l.questions.map((q) => q.id)));
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    expect(new Set(questionIds).size).toBe(questionIds.length);
    const bad: string[] = [];
    for (const c of courses) {
      expect(c.slug).toMatch(SLUG);
      c.lessons.forEach((l, i) => {
        if (l.id !== `${c.slug}.${i}`) bad.push(l.id);
        l.questions.forEach((q, n) => {
          if (q.id !== `${c.slug}.${i}.${n + 1}`) bad.push(q.id);
        });
      });
    }
    expect(bad).toEqual([]);
  });
});
