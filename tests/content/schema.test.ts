import { describe, expect, it } from 'vitest';
import { CourseSchema, LessonSchema, MediaSchema, QuestionSchema, SourceSchema, validateCourse } from '../../src/content/schema';
import demoFixture from '../fixtures/demo-fixture.json';

const source = {
  url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842300/',
  date: '2024-01-01',
  ref: 'Code de la route R412-9',
  verified: '2026-12-17',
};

const mcq = (n: number, over: Record<string, unknown> = {}) => ({
  id: `c.0.${n}`,
  type: 'mcq',
  prompt: 'Quelle est la bonne réponse ?',
  explanation: 'Parce que.',
  choices: ['A', 'B', 'C'],
  answerIndex: 1,
  source,
  ...over,
});

const multi = (over: Record<string, unknown> = {}) => ({
  id: 'c.0.1',
  type: 'multi',
  prompt: 'Cochez les bonnes réponses.',
  explanation: 'Parce que.',
  choices: ['A', 'B', 'C', 'D'],
  answerIndexes: [0, 2],
  source,
  ...over,
});

const lesson = (questions: unknown[] = [1, 2, 3, 4, 5].map((n) => mcq(n))) => ({
  id: 'c.0',
  title: 'Leçon',
  summary: 'Résumé court.',
  keyPoints: ['a', 'b', 'c'],
  questions,
});

const course = (lessons: unknown[] = [lesson()]) => ({
  slug: 'c',
  title: 'Thème',
  theme: 1,
  track: 'regles',
  level: 'debutant',
  description: 'Une ligne.',
  lessons,
});

/** Issues of a failed parse as "path: message", so a test pins the exact rule that fired. */
function issuesOf(result: { success: boolean; error?: { issues: Array<{ path: PropertyKey[]; message: string }> } }) {
  expect(result.success).toBe(false);
  return (result.error?.issues ?? []).map((i) => `${i.path.map(String).join('.')}: ${i.message}`);
}

describe('content schema', () => {
  it('rejects mcq with answerIndex out of range', () => {
    expect(issuesOf(QuestionSchema.safeParse(mcq(1, { answerIndex: 3 })))).toEqual(['answerIndex: answerIndex hors limites']);
  });
  it('rejects mcq with duplicate choices', () => {
    expect(issuesOf(QuestionSchema.safeParse(mcq(1, { choices: ['A', 'A', 'B'] })))).toEqual(['choices: choix en double']);
  });
  it('rejects order with duplicate items', () => {
    const q = { id: 'c.0.1', type: 'order', prompt: 'Ordre ?', explanation: 'x', items: ['a', 'b', 'a'], source };
    expect(issuesOf(QuestionSchema.safeParse(q))).toEqual(['items: éléments en double']);
  });
  it('rejects blank without ___', () => {
    const q = { id: 'c.0.1', type: 'blank', prompt: 'Pas de trou', explanation: 'x', options: ['a', 'b'], answerIndex: 0, source };
    expect(issuesOf(QuestionSchema.safeParse(q))).toEqual(["prompt: le prompt doit contenir '___'"]);
  });
  it('rejects lesson with 4 questions', () => {
    const issues = issuesOf(LessonSchema.safeParse(lesson([1, 2, 3, 4].map((n) => mcq(n)))));
    expect(issues).toHaveLength(1);
    expect(issues[0]).toMatch(/^questions: /);
  });
  it('accepts a valid course', () => {
    const parsed = CourseSchema.safeParse(course());
    expect(parsed.success).toBe(true);
    if (parsed.success) expect(validateCourse(parsed.data)).toEqual([]);
  });
  it('rejects an unknown track', () => {
    expect(CourseSchema.safeParse({ ...course(), track: 'fondamentaux' }).success).toBe(false);
  });
});

describe('source (mandatory on every question)', () => {
  it('rejects a question without source', () => {
    const { source: _omit, ...withoutSource } = mcq(1);
    void _omit;
    expect(QuestionSchema.safeParse(withoutSource).success).toBe(false);
  });
  it('rejects non-https or credentialed urls', () => {
    for (const url of ['http://www.legifrance.gouv.fr/', 'javascript:alert(1)', 'data:text/html,hi', 'https://user:pw@evil.test/', 'pas une url']) {
      expect(SourceSchema.safeParse({ ...source, url }).success, url).toBe(false);
    }
  });
  it('requires ISO dates for date and verified', () => {
    for (const bad of ['17/12/2026', '2026-1-1', '', 'demain']) {
      expect(SourceSchema.safeParse({ ...source, date: bad }).success, bad).toBe(false);
      expect(SourceSchema.safeParse({ ...source, verified: bad }).success, bad).toBe(false);
    }
  });
  it('allows a source without ref but never without verified', () => {
    const { ref: _ref, ...noRef } = source;
    void _ref;
    expect(SourceSchema.safeParse(noRef).success).toBe(true);
    const { verified: _v, ...noVerified } = source;
    void _v;
    expect(SourceSchema.safeParse(noVerified).success).toBe(false);
  });
});

describe('multi question', () => {
  it('accepts several right answers', () => {
    expect(QuestionSchema.safeParse(multi()).success).toBe(true);
  });
  it('rejects answerIndexes out of range, duplicated or empty', () => {
    expect(issuesOf(QuestionSchema.safeParse(multi({ answerIndexes: [0, 4] })))).toEqual(['answerIndexes: answerIndexes hors limites']);
    expect(issuesOf(QuestionSchema.safeParse(multi({ answerIndexes: [1, 1] })))).toEqual(['answerIndexes: index en double']);
    expect(QuestionSchema.safeParse(multi({ answerIndexes: [] })).success).toBe(false);
  });
  it('rejects duplicate choices', () => {
    expect(issuesOf(QuestionSchema.safeParse(multi({ choices: ['A', 'a', 'B'], answerIndexes: [0] })))).toEqual(['choices: choix en double']);
  });
});

describe('media', () => {
  it('accepts sign, scene and clip with an alt text', () => {
    for (const kind of ['sign', 'scene', 'clip']) {
      expect(MediaSchema.safeParse({ kind, ref: 'x', alt: 'Description' }).success, kind).toBe(true);
    }
  });
  it('requires alt and a known kind', () => {
    expect(MediaSchema.safeParse({ kind: 'sign', ref: 'B1' }).success).toBe(false);
    expect(MediaSchema.safeParse({ kind: 'sign', ref: 'B1', alt: '  ' }).success).toBe(false);
    expect(MediaSchema.safeParse({ kind: 'photo', ref: 'B1', alt: 'x' }).success).toBe(false);
  });
});

describe('demo fixture', () => {
  it('is a schema-valid theme with every question type, media and sources', () => {
    const parsed = CourseSchema.parse(demoFixture);
    expect(validateCourse(parsed)).toEqual([]);
    const types = new Set(parsed.lessons.flatMap((l) => l.questions.map((q) => q.type)));
    expect([...types].sort()).toEqual(['blank', 'match', 'mcq', 'multi', 'order', 'truefalse']);
    const kinds = parsed.lessons.flatMap((l) => l.questions.flatMap((q) => (q.media ? [q.media.kind] : [])));
    expect(kinds).toEqual(expect.arrayContaining(['scene', 'sign']));
  });
});
