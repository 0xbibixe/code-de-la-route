import { describe, expect, it } from 'vitest';
import { mcq, truefalse } from '../../../tests/fixtures/playerCourse';
import { MAX_REQUEUES, advance, startQueue } from './sessionQueue';

describe('sessionQueue', () => {
  it('never asks a question again, even after a miss', () => {
    let s = startQueue([mcq, truefalse]);
    s = advance(s, false);
    expect(s.items.map((i) => i.question.id)).toEqual([mcq.id, truefalse.id]);
    s = advance(s, false);
    expect(s.items).toHaveLength(2);
    expect(s.index).toBe(2);
    expect(MAX_REQUEUES).toBe(0);
  });

  it('counts each question once in the score', () => {
    let s = startQueue([mcq, truefalse]);
    s = advance(s, false);
    s = advance(s, true);
    expect(s.correct).toBe(1);
    expect(s.total).toBe(2);
  });

  it('does not mutate the previous state', () => {
    const s0 = startQueue([mcq, truefalse]);
    const s1 = advance(s0, false);
    expect(s0.items).toHaveLength(2);
    expect(s1).not.toBe(s0);
  });
});
