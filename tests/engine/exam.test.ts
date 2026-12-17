import { describe, expect, it } from 'vitest';
import type { Course, Media, Question } from '../../src/content/schema';
import {
  EXAM_HISTORY_MAX,
  EXAM_MAX_ANIMATED,
  EXAM_MIN_ILLUSTRATED,
  EXAM_PASS_SCORE,
  EXAM_QUESTION_COUNT,
  EXAM_THEME_WEIGHTS,
  buildExam,
  examRecord,
  gradeExam,
  mulberry32,
  pushExamRecord,
  themeOfQuestionId,
  type ExamRecord,
} from '../../src/engine/exam';
import { SRC } from '../fixtures/source';

const SLUGS = Object.keys(EXAM_THEME_WEIGHTS);

function media(kind: Media['kind'], n: number): Media {
  return { kind, ref: `${kind}-${n}`, alt: `media ${n}` };
}

/** `perTheme` mcq/multi/truefalse questions per theme; every 3rd is a sign, every 4th a scene. */
function course(slug: string, perTheme: number, withMedia = true): Course {
  const questions: Question[] = Array.from({ length: perTheme }, (_, n) => {
    const id = `${slug}.0.${n + 1}`;
    const m = !withMedia ? undefined : n % 3 === 0 ? media('sign', n) : n % 4 === 0 ? media('scene', n) : undefined;
    const base = { id, prompt: `Q ${id}`, explanation: 'x', source: SRC, ...(m ? { media: m } : {}) };
    if (n % 3 === 1) return { ...base, type: 'multi', choices: ['a', 'b', 'c'], answerIndexes: [0, 2] };
    if (n % 3 === 2) return { ...base, type: 'truefalse', answer: true };
    return { ...base, type: 'mcq', choices: ['a', 'b', 'c'], answerIndex: 1 };
  });
  return {
    slug,
    title: slug,
    theme: 1,
    track: 'regles',
    level: 'debutant',
    description: 'd',
    lessons: [{ id: `${slug}.0`, title: 'L', summary: 's', keyPoints: ['1', '2', '3'], questions }],
  };
}

const courses = (perTheme = 60, withMedia = true): Course[] => SLUGS.map((s) => course(s, perTheme, withMedia));
const idsOf = (qs: readonly Question[]): string[] => qs.map((q) => q.id);

describe('exam constants', () => {
  it('match the verified official format', () => {
    expect(EXAM_QUESTION_COUNT).toBe(40);
    expect(EXAM_PASS_SCORE).toBe(35);
  });
  it('theme weights are positive and sum to the question count', () => {
    const sum = Object.values(EXAM_THEME_WEIGHTS).reduce((a, b) => a + b, 0);
    expect(sum).toBe(EXAM_QUESTION_COUNT);
    expect(Object.values(EXAM_THEME_WEIGHTS).every((w) => w >= 1)).toBe(true);
  });
});

describe('buildExam', () => {
  it('draws 40 distinct questions', () => {
    const exam = buildExam(courses(), Math.random, 7);
    expect(exam).toHaveLength(EXAM_QUESTION_COUNT);
    expect(new Set(idsOf(exam)).size).toBe(EXAM_QUESTION_COUNT);
  });

  it('is reproducible with a seed and differs between seeds', () => {
    const a = idsOf(buildExam(courses(), Math.random, 42));
    const b = idsOf(buildExam(courses(), () => 0.5, 42));
    const c = idsOf(buildExam(courses(), Math.random, 43));
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
  });

  it('uses the injected rng when no seed is given', () => {
    const a = idsOf(buildExam(courses(), mulberry32(1)));
    const b = idsOf(buildExam(courses(), mulberry32(1)));
    expect(a).toEqual(b);
  });

  it('has at least one question per theme and follows the weights', () => {
    const exam = buildExam(courses(), Math.random, 3);
    const counts = new Map<string, number>();
    exam.forEach((q) => counts.set(themeOfQuestionId(q.id), (counts.get(themeOfQuestionId(q.id)) ?? 0) + 1));
    for (const slug of SLUGS) {
      expect(counts.get(slug)).toBe(EXAM_THEME_WEIGHTS[slug]);
    }
  });

  it('keeps one question per theme even for a tiny theme weight', () => {
    const exam = buildExam(courses(5), Math.random, 9);
    const themes = new Set(exam.map((q) => themeOfQuestionId(q.id)));
    expect(themes.size).toBe(SLUGS.length);
  });

  it('caps animated media and reaches the illustrated minimum', () => {
    for (let seed = 1; seed <= 25; seed++) {
      const exam = buildExam(courses(), Math.random, seed);
      const animated = exam.filter((q) => q.media && q.media.kind !== 'sign').length;
      const illustrated = exam.filter((q) => q.media).length;
      expect(animated).toBeLessThanOrEqual(EXAM_MAX_ANIMATED);
      expect(illustrated).toBeGreaterThanOrEqual(EXAM_MIN_ILLUSTRATED);
    }
  });

  it('degrades gracefully with a small pool: no duplicates, fewer than 40', () => {
    const exam = buildExam(courses(2, false), Math.random, 5);
    expect(exam.length).toBe(Math.min(EXAM_QUESTION_COUNT, SLUGS.length * 2));
    expect(new Set(idsOf(exam)).size).toBe(exam.length);
  });

  it('redistributes the quota of a short theme to the others', () => {
    const list = courses().map((c) => (c.slug === SLUGS[0] ? course(c.slug, 2) : c));
    const exam = buildExam(list, Math.random, 11);
    expect(exam).toHaveLength(EXAM_QUESTION_COUNT);
    expect(exam.filter((q) => themeOfQuestionId(q.id) === SLUGS[0]).length).toBe(2);
  });

  it('handles empty input and unknown theme slugs', () => {
    expect(buildExam([], Math.random, 1)).toEqual([]);
    const unknown = [course('theme-inconnu', 50), ...courses(50)];
    expect(buildExam(unknown, Math.random, 1)).toHaveLength(EXAM_QUESTION_COUNT);
  });

  it('does not mutate its input', () => {
    const input = courses(30);
    const snapshot = JSON.stringify(input);
    buildExam(input, Math.random, 2);
    expect(JSON.stringify(input)).toBe(snapshot);
  });
});

describe('gradeExam', () => {
  const exam = buildExam(courses(), Math.random, 1);
  const right = (q: Question) => {
    switch (q.type) {
      case 'mcq':
      case 'blank':
        return q.answerIndex;
      case 'multi':
        return [...q.answerIndexes];
      case 'truefalse':
        return q.answer;
      default:
        return null;
    }
  };

  it('scores 40/40 and passes with all right answers', () => {
    const g = gradeExam(exam.map((question) => ({ question, answer: right(question) })));
    expect(g).toMatchObject({ score: 40, total: 40, passed: true, wrongIds: [], faultsByTheme: {} });
  });

  it('passes at exactly 35 and fails at 34', () => {
    const at = (wrong: number) =>
      gradeExam(exam.map((question, i) => ({ question, answer: i < wrong ? null : right(question) })));
    expect(at(5)).toMatchObject({ score: 35, passed: true });
    expect(at(6)).toMatchObject({ score: 34, passed: false });
  });

  it('counts unanswered (timeout) as a fault and groups faults by theme', () => {
    const g = gradeExam(exam.map((question) => ({ question, answer: null })));
    expect(g.score).toBe(0);
    expect(g.wrongIds).toHaveLength(40);
    expect(Object.values(g.faultsByTheme).reduce((a, b) => a + b, 0)).toBe(40);
    expect(g.askedByTheme[SLUGS[0]!]).toBe(EXAM_THEME_WEIGHTS[SLUGS[0]!]);
  });

  it('a multi question is right only for the exact set', () => {
    const multi = exam.find((q) => q.type === 'multi')!;
    const grade = (answer: number[]) => gradeExam([{ question: multi, answer }]).score;
    expect(grade([0, 2])).toBe(1);
    expect(grade([2, 0])).toBe(1);
    expect(grade([0])).toBe(0);
    expect(grade([0, 1, 2])).toBe(0);
    expect(grade([])).toBe(0);
  });
});

describe('exam history', () => {
  const rec = (at: number): ExamRecord => ({
    at,
    score: 30,
    total: 40,
    passed: false,
    secondsPerQuestion: 30,
    faultsByTheme: { conducteur: 2 },
  });

  it('builds a record from a grade', () => {
    const q = course('conducteur', 3).lessons[0]!.questions[0]!;
    const g = gradeExam([{ question: q, answer: null }]);
    expect(examRecord(g, 99, 20)).toEqual({
      at: 99,
      score: 0,
      total: 1,
      passed: false,
      secondsPerQuestion: 20,
      faultsByTheme: { conducteur: 1 },
    });
  });

  it('appends and keeps only the last 30 records without mutating', () => {
    const base = Array.from({ length: EXAM_HISTORY_MAX }, (_, i) => rec(i));
    const next = pushExamRecord(base, rec(1000));
    expect(next).toHaveLength(EXAM_HISTORY_MAX);
    expect(next[next.length - 1]!.at).toBe(1000);
    expect(next[0]!.at).toBe(1);
    expect(base).toHaveLength(EXAM_HISTORY_MAX);
    expect(base[0]!.at).toBe(0);
  });
});
