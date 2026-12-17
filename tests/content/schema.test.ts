import { describe, expect, it } from 'vitest';
import { CourseSchema, LessonSchema, QuestionSchema, validateCourse } from '../../src/content/schema';

const mcq = (n: number, over: Record<string, unknown> = {}) => ({
  id: `c.0.${n}`,
  type: 'mcq',
  prompt: 'Quelle est la bonne réponse ?',
  explanation: 'Parce que.',
  choices: ['A', 'B', 'C'],
  answerIndex: 1,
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
  title: 'Cours',
  url: 'https://academy.claude.com/fr/courses/c',
  track: 'fondamentaux',
  level: 'debutant',
  durationMin: 60,
  hasQuiz: true,
  hasBadge: true,
  lessonCountOfficial: 1,
  partial: false,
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
    const q = { id: 'c.0.1', type: 'order', prompt: 'Ordre ?', explanation: 'x', items: ['a', 'b', 'a'] };
    expect(issuesOf(QuestionSchema.safeParse(q))).toEqual(['items: éléments en double']);
  });
  it('rejects blank without ___', () => {
    const q = { id: 'c.0.1', type: 'blank', prompt: 'Pas de trou', explanation: 'x', options: ['a', 'b'], answerIndex: 0 };
    expect(issuesOf(QuestionSchema.safeParse(q))).toEqual(["prompt: le prompt doit contenir '___'"]);
  });
  it('rejects lesson with 4 questions', () => {
    const l = lesson([1, 2, 3, 4].map((n) => mcq(n)));
    const issues = issuesOf(LessonSchema.safeParse(l));
    expect(issues).toHaveLength(1);
    expect(issues[0]).toMatch(/^questions: /);
    expect(issues[0]).toMatch(/5/);
  });
  it('rejects a course url that is not https on academy.claude.com', () => {
    for (const url of [
      'javascript:alert(1)',
      'http://academy.claude.com/fr/courses/c',
      'https://academy.claude.com.evil.test/c',
      'https://evil.test/academy.claude.com/',
      'data:text/html,hi',
    ]) {
      expect(CourseSchema.safeParse({ ...course(), url }).success, url).toBe(false);
    }
  });
  it('accepts a valid course', () => {
    const parsed = CourseSchema.safeParse(course());
    expect(parsed.success).toBe(true);
    if (parsed.success) expect(validateCourse(parsed.data)).toEqual([]);
  });
});
