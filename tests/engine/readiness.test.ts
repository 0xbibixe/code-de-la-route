import { describe, expect, it } from 'vitest';
import type { Box } from '../../src/engine/srs';
import { courseReadiness } from '../../src/engine/readiness';
import { makeCourse, makeLesson } from './fixtures';

const course = makeCourse('c', [makeLesson('c.0', 6), makeLesson('c.1', 6)]);
const all = course.lessons.flatMap((l) => l.questions);

describe('readiness', () => {
  it('empty boxes -> 0', () => {
    expect(courseReadiness(course, {})).toBe(0);
  });
  it('all boxes 5 -> 100', () => {
    const boxes = Object.fromEntries(all.map((q) => [q.id, 5 as Box]));
    expect(courseReadiness(course, boxes)).toBe(100);
  });
  it('half the questions at box 5 and others unseen -> 50', () => {
    const boxes = Object.fromEntries(all.slice(0, 6).map((q) => [q.id, 5 as Box]));
    expect(courseReadiness(course, boxes)).toBe(50);
  });
  it('box 1 counts for 0 and box 3 for half', () => {
    const one = makeCourse('c', [course.lessons[0]!]);
    const qs = course.lessons[0]!.questions;
    expect(courseReadiness(one, Object.fromEntries(qs.map((q) => [q.id, 3 as Box])))).toBe(50);
    expect(courseReadiness(one, Object.fromEntries(qs.map((q) => [q.id, 1 as Box])))).toBe(0);
  });
  it('empty course -> 0', () => {
    expect(courseReadiness(makeCourse('e', []), {})).toBe(0);
  });
});
