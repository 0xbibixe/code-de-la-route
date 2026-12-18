import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { SplitSchema, type Split } from '../../../content/schema';
import { gradeAnswer } from '../../../engine/grade';
import { correctAnswerText } from '../ExerciseFrame';
import { givenAnswerText } from '../examFormat';
import { SplitExercise, splitOptionState } from './SplitExercise';

afterEach(cleanup);

const q: Split = {
  id: 't.0.1',
  type: 'split',
  prompt: 'Brûler un stop peut entraîner :',
  parts: [
    { text: 'un retrait de points', answer: true },
    { text: 'une immobilisation immédiate du véhicule', answer: false },
  ],
  explanation: 'Explication.',
  source: { url: 'https://www.legifrance.gouv.fr/', date: '2020-01-01', ref: 'Code de la route R415-6', verified: '2026-12-18' },
};

describe('split question', () => {
  it('schema accepts 2-3 distinct statements only', () => {
    expect(SplitSchema.safeParse(q).success).toBe(true);
    expect(SplitSchema.safeParse({ ...q, parts: [q.parts[0]] }).success).toBe(false);
    expect(SplitSchema.safeParse({ ...q, parts: [q.parts[0], q.parts[0]] }).success).toBe(false);
  });

  it('grades right only when every statement is right', () => {
    expect(gradeAnswer(q, [true, false])).toBe(true);
    expect(gradeAnswer(q, [true, true])).toBe(false);
    expect(gradeAnswer(q, [true])).toBe(false);
    expect(gradeAnswer(q, [1, 0])).toBe(false);
    expect(gradeAnswer(q, true)).toBe(false);
  });

  it('describes the solution and the given answer', () => {
    expect(correctAnswerText(q)).toBe('un retrait de points : Oui ; une immobilisation immédiate du véhicule : Non');
    expect(givenAnswerText(q, [false, false])).toContain('un retrait de points : Non');
  });

  it('reports null until each statement has an answer, then the list', () => {
    const onAnswer = vi.fn();
    render(<SplitExercise question={q} onAnswer={onAnswer} disabled={false} />);
    const first = screen.getByRole('radiogroup', { name: 'un retrait de points' });
    const second = screen.getByRole('radiogroup', { name: 'une immobilisation immédiate du véhicule' });
    fireEvent.click(within(first).getByRole('radio', { name: /Oui/ }));
    expect(onAnswer).toHaveBeenLastCalledWith(null);
    fireEvent.click(within(second).getByRole('radio', { name: /Non/ }));
    expect(onAnswer).toHaveBeenLastCalledWith([true, false]);
  });

  it('maps keys 1-4 to A/B/C/D', () => {
    const onAnswer = vi.fn();
    render(<SplitExercise question={q} onAnswer={onAnswer} disabled={false} />);
    fireEvent.keyDown(window, { key: '2' });
    fireEvent.keyDown(window, { key: '3' });
    expect(onAnswer).toHaveBeenLastCalledWith([false, true]);
  });

  it('marks graded states once disabled', () => {
    expect(splitOptionState(true, false, true, true)).toBe('correct');
    expect(splitOptionState(false, false, true, true)).toBe('wrong');
    expect(splitOptionState(true, true, true, false)).toBe('selected');
  });
});
