import { describe, expect, it } from 'vitest';
import { CourseSchema, validateCourse } from '../../src/content/schema';
import { COURSE_CATALOG } from '../../src/content/catalog';
import { fixtureCourse, FIXTURE_SLUG } from '../fixtures/course';
import {
  chunkUnits,
  currentCourseView,
  lessonStates,
  nextLessonIndex,
} from '../../src/ui/lib/progress';
import { mergeCourses, safeLoad } from '../../src/ui/hooks/useCourses';
import { formatDuration, ACHIEVEMENTS, achievementIds } from '../../src/ui/lib/labels';

const L = fixtureCourse.lessons;
const id = (i: number) => `${FIXTURE_SLUG}.${i}`;

describe('fixture', () => {
  it('is a schema-valid course', () => {
    expect(CourseSchema.safeParse(fixtureCourse).success).toBe(true);
    expect(validateCourse(fixtureCourse)).toEqual([]);
  });
});

describe('lessonStates', () => {
  it('first lesson always available, others locked', () => {
    expect(lessonStates(L, {})).toEqual(['available', 'locked', 'locked']);
  });
  it('gold for perfect score, done otherwise', () => {
    expect(lessonStates(L, { [id(0)]: { score: 1, at: 0 }, [id(1)]: { score: 0.5, at: 0 } })).toEqual([
      'gold',
      'done',
      'available',
    ]);
  });
  it('empty list', () => {
    expect(lessonStates([], {})).toEqual([]);
  });
});

describe('nextLessonIndex', () => {
  it('first not-done lesson, or null when all done', () => {
    expect(nextLessonIndex(L, {})).toBe(0);
    expect(nextLessonIndex(L, { [id(0)]: { score: 1, at: 0 } })).toBe(1);
    const all = Object.fromEntries(L.map((l) => [l.id, { score: 1, at: 0 }]));
    expect(nextLessonIndex(L, all)).toBeNull();
  });
});

describe('chunkUnits', () => {
  it('groups by 5 keeping indices', () => {
    const units = chunkUnits(Array.from({ length: 12 }, (_, i) => i), 5);
    expect(units.map((u) => u.items.length)).toEqual([5, 5, 2]);
    expect(units[1]!.start).toBe(5);
  });
});

describe('mergeCourses / safeLoad', () => {
  it('keeps catalogue order and attaches loaded content', () => {
    const views = mergeCourses(COURSE_CATALOG, [fixtureCourse]);
    expect(views).toHaveLength(30);
    expect(views.find((v) => v.slug === FIXTURE_SLUG)?.course).toBe(fixtureCourse);
    expect(views.find((v) => v.slug === 'claude-101')?.course).toBeNull();
  });
  it('appends loaded courses missing from the catalogue', () => {
    const extra = { ...fixtureCourse, slug: 'hors-catalogue' };
    expect(mergeCourses(COURSE_CATALOG, [extra])).toHaveLength(31);
  });
  it('degrades to an empty list when the loader throws', () => {
    const r = safeLoad(() => {
      throw new Error('Cours invalide');
    });
    expect(r.courses).toEqual([]);
    expect(r.error).toMatch(/Cours invalide/);
  });
});

describe('currentCourseView', () => {
  const views = mergeCourses(COURSE_CATALOG, [fixtureCourse]);
  it('null without content', () => {
    expect(currentCourseView(mergeCourses(COURSE_CATALOG, []), {})).toBeNull();
  });
  it('first course with content when nothing done, else most recent', () => {
    expect(currentCourseView(views, {})?.slug).toBe(FIXTURE_SLUG);
    expect(currentCourseView(views, { [id(0)]: { score: 1, at: 5 } })?.slug).toBe(FIXTURE_SLUG);
  });
});

describe('labels', () => {
  it('formats durations in French', () => {
    expect(formatDuration(150)).toBe('2 h 30');
    expect(formatDuration(45)).toBe('45 min');
    expect(formatDuration(120)).toBe('2 h');
    expect(formatDuration(null)).toBe('Durée libre');
  });
  it('has a French title for each achievement id', () => {
    expect(achievementIds()).toHaveLength(14);
    achievementIds().forEach((a) => expect(ACHIEVEMENTS[a]?.title).toBeTruthy());
  });
});
