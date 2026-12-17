import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COURSE_CATALOG } from '../../src/content/catalog';
import { CourseSchema, type Course } from '../../src/content/schema';

const DIR = resolve(process.cwd(), 'src/content/courses');
const files = readdirSync(DIR).filter((f) => f.endsWith('.json'));
const courses: Course[] = files.map((f) => CourseSchema.parse(JSON.parse(readFileSync(resolve(DIR, f), 'utf8'))));

/** Courses whose lesson pages could not be read in full (title/topic-level questions only). */
const KNOWN_PARTIAL = ['ai-capabilities-and-limitations', 'model-context-protocol-advanced-topics'];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe('content completeness', () => {
  it('has exactly 30 course files, one per catalogue slug', () => {
    expect(files).toHaveLength(30);
    const slugs = courses.map((c) => c.slug).sort();
    expect(slugs).toEqual(COURSE_CATALOG.map((e) => e.slug).sort());
    for (const f of files) expect(courses.some((c) => `${c.slug}.json` === f), f).toBe(true);
  });

  it('every lesson has at least 5 questions', () => {
    const thin = courses.flatMap((c) => c.lessons.filter((l) => l.questions.length < 5).map((l) => l.id));
    expect(thin).toEqual([]);
  });

  it('lesson and question ids are unique across all courses and follow slug.N / slug.N.M', () => {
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

  it('lesson counts match the catalogue (478 in total)', () => {
    const bySlug = new Map(courses.map((c) => [c.slug, c]));
    for (const e of COURSE_CATALOG) expect(bySlug.get(e.slug)?.lessons.length, e.slug).toBe(e.lessonCountOfficial);
    expect(courses.reduce((n, c) => n + c.lessons.length, 0)).toBe(478);
  });

  it('at most 2 partial courses, exactly the known ones', () => {
    const partial = courses.filter((c) => c.partial).map((c) => c.slug).sort();
    expect(partial.length).toBeLessThanOrEqual(2);
    expect(partial).toEqual(KNOWN_PARTIAL);
  });
});
