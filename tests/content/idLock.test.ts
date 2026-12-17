import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Question } from '../../src/content/schema';
import { buildIdLock, diffIdLock, ID_LOCK_FILE, questionFingerprint, readContentCourses } from '../../scripts/idLock';

/**
 * Question ids are positional ("slug.lesson.n") and the learner's Leitner boxes are keyed by them.
 * Editing a question in place (new prompt or type) silently hands its review history to a different
 * question. This lock pins each id to a short hash of its prompt and type: such an edit fails here
 * until the lock is consciously regenerated with `npm run lock:ids`.
 */
describe('question id lock', () => {
  const tf = (prompt: string): Question => ({ id: 'c.0.1', type: 'truefalse', prompt, answer: true, explanation: 'x' });

  it('fingerprints the prompt and the type, not the explanation', () => {
    const a = tf('Claude lit les PDF.');
    expect(questionFingerprint(a)).toMatch(/^[0-9a-f]{12}$/);
    expect(questionFingerprint({ ...a, explanation: 'autre' })).toBe(questionFingerprint(a));
    expect(questionFingerprint(tf('Claude lit les images.'))).not.toBe(questionFingerprint(a));
    const mcq: Question = { id: 'c.0.1', type: 'mcq', prompt: a.prompt, choices: ['a', 'b'], answerIndex: 0, explanation: 'x' };
    expect(questionFingerprint(mcq)).not.toBe(questionFingerprint(a));
  });

  it('diffIdLock names changed, added and removed ids', () => {
    expect(diffIdLock({ a: '1', b: '2', c: '3' }, { a: '1', b: '9', d: '4' })).toEqual([
      'b : sens modifié (prompt ou type)',
      'c : id retiré du contenu',
      'd : nouvel id absent du verrou',
    ]);
  });

  it('src/content/idLock.json matches the content (run `npm run lock:ids` after a deliberate change)', () => {
    const lock = JSON.parse(readFileSync(join(process.cwd(), ID_LOCK_FILE), 'utf8')) as Record<string, string>;
    const current = buildIdLock(readContentCourses());
    expect(diffIdLock(lock, current)).toEqual([]);
  });
});
