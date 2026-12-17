import { describe, expect, it } from 'vitest';
import { buildSession, SESSION_SIZE } from '../../src/engine/session';
import type { Box } from '../../src/engine/srs';
import { deepFreeze, makeLesson, seeded } from './fixtures';

describe('buildSession', () => {
  it('yields at most SESSION_SIZE distinct questions from a long lesson', () => {
    const lesson = makeLesson('c.0', 14);
    const ids = buildSession(lesson, {}, seeded(1)).map((q) => q.id);
    expect(SESSION_SIZE).toBeLessThanOrEqual(10);
    expect(ids).toHaveLength(SESSION_SIZE);
    expect(new Set(ids).size).toBe(SESSION_SIZE);
  });

  it('a short lesson yields each question exactly once, never a repeat', () => {
    for (const n of [5, 6, 8]) {
      for (let seed = 1; seed <= 30; seed += 1) {
        const ids = buildSession(makeLesson('c.0', n), {}, seeded(seed)).map((q) => q.id);
        expect(ids).toHaveLength(n);
        expect(new Set(ids).size).toBe(n);
      }
    }
  });

  it('handles multi questions like any other type (each asked once, types alternate)', () => {
    const lesson = makeLesson('c.0', 12); // cycles through all six types, multi included
    const session = buildSession(lesson, {}, seeded(7));
    expect(session.some((q) => q.type === 'multi')).toBe(true);
    expect(new Set(session.map((q) => q.id)).size).toBe(session.length);
    session.slice(1).forEach((q, i) => expect(q.type === session[i]!.type && q.type === 'multi').toBe(false));
  });

  it('prefers unseen and low-box questions', () => {
    const lesson = makeLesson('c.0', 14);
    const boxes: Record<string, Box> = {};
    lesson.questions.slice(0, 8).forEach((q) => (boxes[q.id] = 5));
    const ids = buildSession(lesson, boxes, seeded(3)).map((q) => q.id);
    for (const q of lesson.questions.slice(8)) expect(ids).toContain(q.id); // 6 unseen all in
    expect(ids.filter((id) => boxes[id] === 5)).toHaveLength(SESSION_SIZE - 6);
  });

  it('prefers lower boxes among seen questions', () => {
    const lesson = makeLesson('c.0', 14);
    const boxes: Record<string, Box> = {};
    lesson.questions.forEach((q, i) => (boxes[q.id] = i < 10 ? 2 : 5));
    const ids = buildSession(lesson, boxes, seeded(4)).map((q) => q.id);
    for (const q of lesson.questions.slice(10)) expect(ids).not.toContain(q.id);
  });

  it('avoids immediate repeat of type when variety allows', () => {
    const lesson = makeLesson('c.0', 10);
    const types = buildSession(lesson, {}, seeded(7)).map((q) => q.type);
    expect(types.every((t, i) => i === 0 || t !== types[i - 1])).toBe(true);
  });

  it('is deterministic for a given rng and varies across seeds', () => {
    const lesson = makeLesson('c.0', 10);
    const a = buildSession(lesson, {}, seeded(9)).map((q) => q.id);
    const b = buildSession(lesson, {}, seeded(9)).map((q) => q.id);
    expect(a).toEqual(b);
    const others = [1, 2, 3, 4].map((s) => buildSession(lesson, {}, seeded(s)).map((q) => q.id).join());
    expect(new Set(others).size).toBeGreaterThan(1);
  });

  it('does not mutate a frozen lesson or boxes', () => {
    const lesson = deepFreeze(makeLesson('c.0', 6));
    const boxes = deepFreeze<Record<string, Box>>({ 'c.0.1': 3 });
    expect(() => buildSession(lesson, boxes, seeded(2))).not.toThrow();
  });

  it('empty lesson returns [] without throwing', () => {
    expect(buildSession(makeLesson('c.0', 0), {}, seeded(1))).toEqual([]);
  });

  it('a 1-question lesson yields that question once', () => {
    const ids = buildSession(makeLesson('c.0', 1), {}, seeded(1)).map((q) => q.id);
    expect(ids).toEqual(['c.0.1']);
  });
});
