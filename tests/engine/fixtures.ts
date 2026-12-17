import type { Course, Lesson, Question } from '../../src/content/schema';
import { SRC } from '../fixtures/source';

const TYPES = ['mcq', 'truefalse', 'blank', 'order', 'match', 'multi'] as const;

export function makeQuestion(id: string, type: (typeof TYPES)[number] = 'mcq'): Question {
  const base = { id, prompt: `Prompt ${id} ___`, explanation: `Expl ${id}`, source: SRC };
  switch (type) {
    case 'mcq':
      return { ...base, type, choices: ['a', 'b', 'c'], answerIndex: 1 };
    case 'multi':
      return { ...base, type, choices: ['a', 'b', 'c'], answerIndexes: [0, 2] };
    case 'truefalse':
      return { ...base, type, answer: true };
    case 'blank':
      return { ...base, type, options: ['x', 'y'], answerIndex: 0 };
    case 'order':
      return { ...base, type, items: ['one', 'two', 'three'] };
    case 'match':
      return {
        ...base,
        type,
        pairs: [
          { left: 'l1', right: 'r1' },
          { left: 'l2', right: 'r2' },
          { left: 'l3', right: 'r3' },
        ],
      };
  }
}

export function makeLesson(id: string, count: number, mixTypes = true): Lesson {
  return {
    id,
    title: `Lesson ${id}`,
    summary: 'summary',
    keyPoints: ['k1', 'k2', 'k3'],
    questions: Array.from({ length: count }, (_, i) =>
      makeQuestion(`${id}.${i + 1}`, mixTypes ? TYPES[i % TYPES.length]! : 'mcq'),
    ),
  };
}

export function makeCourse(slug: string, lessons: Lesson[]): Course {
  return {
    slug,
    title: slug,
    theme: 1,
    track: 'regles',
    level: 'debutant',
    description: 'fixture',
    lessons,
  };
}

/** Deterministic mulberry32 rng. */
export function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function deepFreeze<T>(o: T): T {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    Object.values(o as object).forEach(deepFreeze);
  }
  return o;
}
