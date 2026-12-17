import { describe, expect, it } from 'vitest';
import { gradeAnswer } from '../../src/engine/grade';
import { makeQuestion } from './fixtures';

describe('gradeAnswer', () => {
  it('mcq correct index true, wrong false', () => {
    const q = makeQuestion('q', 'mcq');
    expect(gradeAnswer(q, 1)).toBe(true);
    expect(gradeAnswer(q, 0)).toBe(false);
    expect(gradeAnswer(q, true)).toBe(false);
  });
  it('truefalse compares booleans', () => {
    const q = makeQuestion('q', 'truefalse');
    expect(gradeAnswer(q, true)).toBe(true);
    expect(gradeAnswer(q, false)).toBe(false);
    expect(gradeAnswer(q, 1)).toBe(false);
  });
  it('blank uses option index', () => {
    const q = makeQuestion('q', 'blank');
    expect(gradeAnswer(q, 0)).toBe(true);
    expect(gradeAnswer(q, 1)).toBe(false);
  });
  it('order exact sequence only', () => {
    const q = makeQuestion('q', 'order');
    expect(gradeAnswer(q, ['one', 'two', 'three'])).toBe(true);
    expect(gradeAnswer(q, ['two', 'one', 'three'])).toBe(false);
    expect(gradeAnswer(q, ['one', 'two'])).toBe(false);
    expect(gradeAnswer(q, 0)).toBe(false);
  });
  it('match requires all pairs', () => {
    const q = makeQuestion('q', 'match');
    expect(gradeAnswer(q, { l1: 'r1', l2: 'r2', l3: 'r3' })).toBe(true);
    expect(gradeAnswer(q, { l1: 'r1', l2: 'r2' })).toBe(false);
    expect(gradeAnswer(q, { l1: 'r1', l2: 'r3', l3: 'r2' })).toBe(false);
    expect(gradeAnswer(q, { l1: 'r1', l2: 'r2', l3: 'r3', l4: 'r4' })).toBe(false);
    expect(gradeAnswer(q, 'x' as never)).toBe(false);
    expect(gradeAnswer(q, ['a'])).toBe(false);
  });
});
