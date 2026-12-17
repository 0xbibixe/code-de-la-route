import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COURSE_CATALOG } from '../../src/content/catalog';

const slugsWhere = (pred: (e: (typeof COURSE_CATALOG)[number]) => boolean): string[] =>
  COURSE_CATALOG.filter(pred).map((e) => e.slug).sort();

/** Courses without an official quiz: the course page only links to the Academy URL. */
const NO_QUIZ = [
  'ai-fluency-for-pk-12-train-the-trainer',
  'ai-fluency-for-scientists',
  'ai-native-sdlc-playbook',
  'introduction-to-agent-skills',
  'introduction-to-subagents',
];

/** Courses whose Academy page shows no completion badge (docs/content-qa notes). */
const NO_BADGE = [
  'ai-fluency-for-builders',
  'ai-fluency-for-creative-work',
  'ai-fluency-for-scientists',
  'ai-native-sdlc-playbook',
  'introduction-to-agent-skills',
  'introduction-to-subagents',
];

/** The 7 audience AI Fluency courses: each page shows a "Completion badge" (content-qa ver-m). */
const AUDIENCE_AI_FLUENCY = [
  'ai-fluency-for-educators',
  'ai-fluency-for-k-12-educators',
  'ai-fluency-for-pk-12-train-the-trainer',
  'teaching-ai-fluency',
  'ai-fluency-for-nonprofits',
  'ai-fluency-for-small-businesses',
  'ai-fluency-for-students',
];

describe('catalog', () => {
  it('catalog has 30 unique slugs and 478 official lessons', () => {
    expect(COURSE_CATALOG).toHaveLength(30);
    expect(new Set(COURSE_CATALOG.map((c) => c.slug)).size).toBe(30);
    expect(COURSE_CATALOG.reduce((s, c) => s + c.lessonCountOfficial, 0)).toBe(478);
  });

  it('url-only courses (no official quiz) are exactly the known set', () => {
    expect(slugsWhere((e) => !e.hasQuiz)).toEqual(NO_QUIZ);
  });

  it('courses without a completion badge are exactly the known set', () => {
    expect(slugsWhere((e) => !e.hasBadge)).toEqual(NO_BADGE);
  });

  it('the 7 audience AI Fluency courses have a completion badge', () => {
    for (const slug of AUDIENCE_AI_FLUENCY) {
      expect(COURSE_CATALOG.find((e) => e.slug === slug)?.hasBadge, slug).toBe(true);
    }
  });

  it('course JSON metadata agrees with the catalogue', () => {
    for (const e of COURSE_CATALOG) {
      const json = JSON.parse(
        readFileSync(resolve(process.cwd(), `src/content/courses/${e.slug}.json`), 'utf8'),
      ) as Record<string, unknown>;
      const meta = { hasQuiz: json.hasQuiz, hasBadge: json.hasBadge, track: json.track, level: json.level };
      expect(meta, e.slug).toEqual({ hasQuiz: e.hasQuiz, hasBadge: e.hasBadge, track: e.track, level: e.level });
    }
  });
});
