import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { QuestionSchema, type Course, type Question } from '../../content/schema';
import { CLIP_ITEMS, DEMO_QUESTIONS, SCENE_ITEMS } from './galleryData';

const root = process.cwd();
const slugs = readdirSync(resolve(root, 'src/content/courses'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => f.slice(0, -5));
const courses: Course[] = slugs.map((s) =>
  JSON.parse(readFileSync(resolve(root, `src/content/courses/${s}.json`), 'utf8')),
);
const questions: Question[] = courses.flatMap((c) => c.lessons.flatMap((l) => l.questions));
const byId = new Map(questions.map((q) => [q.id, q]));

describe('demo questions', () => {
  it('cover the six exercise types once each', () => {
    expect(DEMO_QUESTIONS.map((d) => d.question.type).sort()).toEqual(
      ['blank', 'match', 'mcq', 'multi', 'order', 'truefalse'],
    );
  });

  it('are valid and identical to their course question (no drift)', () => {
    for (const d of DEMO_QUESTIONS) {
      expect(QuestionSchema.safeParse(d.question).success, d.question.id).toBe(true);
      expect(d.question, d.question.id).toEqual(byId.get(d.question.id));
    }
  });
});

describe('scenes', () => {
  it('lists twelve distinct scenes that exist and are used by the question named', () => {
    expect(SCENE_ITEMS).toHaveLength(12);
    expect(new Set(SCENE_ITEMS.map((s) => s.ref)).size).toBe(12);
    for (const s of SCENE_ITEMS) {
      expect(existsSync(resolve(root, `src/scenes/${s.ref}.tsx`)), s.ref).toBe(true);
      const q = byId.get(s.questionId);
      expect(q?.media, s.ref).toMatchObject({ kind: 'scene', ref: s.ref });
      expect(q?.prompt).toBe(s.prompt);
    }
  });
});

describe('clips', () => {
  const files = readdirSync(resolve(root, 'public/clips'));
  const mp4 = files.filter((f) => f.endsWith('.mp4')).map((f) => f.slice(0, -4));

  it('lists every rendered clip, each with its poster', () => {
    expect(CLIP_ITEMS.map((c) => c.ref).sort()).toEqual([...mp4].sort());
    for (const c of CLIP_ITEMS) expect(files, c.ref).toContain(`${c.ref}.jpg`);
  });

  it('captions a clip with the statement of the question that uses it', () => {
    for (const c of CLIP_ITEMS) {
      if (c.questionId === null) continue;
      const q = byId.get(c.questionId);
      expect(q?.media, c.ref).toMatchObject({ kind: 'clip', ref: c.ref });
      expect(q?.prompt).toBe(c.caption);
    }
  });

  it('flags the clips no question uses, and only those', () => {
    const used = new Set(questions.flatMap((q) => (q.media?.kind === 'clip' ? [q.media.ref] : [])));
    const orphans = CLIP_ITEMS.filter((c) => c.questionId === null).map((c) => c.ref);
    expect(orphans.sort()).toEqual(mp4.filter((r) => !used.has(r)).sort());
  });
});
