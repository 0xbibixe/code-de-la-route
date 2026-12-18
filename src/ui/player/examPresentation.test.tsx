import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { demoCourse, demoLesson, mcq, multi, truefalse } from '../../../tests/fixtures/playerCourse';
import { SRC } from '../../../tests/fixtures/source';
import type { Question, Split } from '../../content/schema';
import { createInitialState } from '../../engine/types';
import { useLearner } from '../../store/useLearner';
import { LessonPlayer } from './LessonPlayer';
import { answerRecap } from './answerRecap';
import { ExerciseFrame } from './ExerciseFrame';
import { clickContinue } from './testHelpers';

const split: Split = {
  id: 'demo.0.20',
  type: 'split',
  prompt: 'Brûler un stop peut entraîner :',
  parts: [
    { text: 'un retrait de points', answer: true },
    { text: 'une immobilisation immédiate', answer: false },
  ],
  explanation: 'Explication du stop.',
  source: SRC,
  media: { kind: 'sign', ref: 'B5', alt: 'Panneau stop' },
};

const play = (q: Question) =>
  render(
    <MemoryRouter>
      <LessonPlayer course={demoCourse} lesson={demoLesson} questions={[q]} />
    </MemoryRouter>,
  );
const line = (name: string) => screen.getByRole('radiogroup', { name });
const pick = (group: string, label: RegExp) => fireEvent.click(within(line(group)).getByRole('radio', { name: label }));

beforeEach(() => {
  useLearner.setState({ ...createInitialState(), settings: { dailyGoalXp: 30, sound: false, reducedMotion: true } });
  useLearner.getState().startSession();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('exam-style hints', () => {
  it.each([
    [mcq, '(Une réponse possible)'],
    [truefalse, '(Une réponse possible)'],
    [multi, '(Plusieurs réponses possibles)'],
    [split, '(Réponds OUI ou NON à chaque affirmation)'],
  ] as const)('shows the hint under the prompt of %#', (q, hint) => {
    render(<ExerciseFrame question={q} disabled={false} onAnswer={() => undefined} autoFocus={false} />);
    expect(screen.getByTestId('question-hint')).toHaveTextContent(hint);
    expect(screen.getByTestId('question-hint').textContent).toBe(hint);
  });
});

describe('split question in a lesson', () => {
  it('has one radio group per statement with lettered OUI / NON, and Valider off until all are answered', () => {
    play(split);
    const valider = screen.getByRole('button', { name: 'Valider' });
    expect(valider).toBeDisabled();
    expect(within(line('un retrait de points')).getAllByRole('radio')).toHaveLength(2);
    expect(within(line('une immobilisation immédiate')).getAllByRole('radio')).toHaveLength(2);
    pick('un retrait de points', /Oui/);
    expect(valider).toBeDisabled();
    expect(within(line('un retrait de points')).getByRole('radio', { name: /Oui/ })).toHaveAttribute('aria-checked', 'true');
    pick('une immobilisation immédiate', /Non/);
    expect(valider).toBeEnabled();
  });

  it('shows "Bonne réponse !" and the letters recap when all lines are right', () => {
    play(split);
    pick('un retrait de points', /Oui/);
    pick('une immobilisation immédiate', /Non/);
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
    expect(screen.getByTestId('answer-recap')).toHaveTextContent('Tes réponses : A, D');
    expect(screen.getByText('Explication du stop.')).toBeInTheDocument();
    expect(screen.queryByTestId('wrong-lines')).toBeNull();
    clickContinue();
  });

  it('names the wrong line and its right value on a mistake', () => {
    play(split);
    pick('un retrait de points', /Non/);
    pick('une immobilisation immédiate', /Non/);
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    expect(screen.getByText('Mauvaise réponse')).toBeInTheDocument();
    expect(screen.getByTestId('answer-recap')).toHaveTextContent('Tes réponses : B, D');
    expect(screen.getByTestId('wrong-lines')).toHaveTextContent('Affirmation 1');
    expect(screen.getByTestId('wrong-lines')).toHaveTextContent('la bonne réponse est OUI');
  });

  it('opens the media full screen and closes it with Escape', () => {
    play(split);
    fireEvent.click(screen.getByRole('button', { name: 'Agrandir en plein écran' }));
    expect(screen.getByRole('dialog', { name: 'Média en plein écran' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('answerRecap', () => {
  it('uses exam letters for each type', () => {
    expect(answerRecap(mcq, 1)?.letters).toBe('B');
    expect(answerRecap(multi, [2, 0])?.letters).toBe('A, C');
    expect(answerRecap(truefalse, false)?.letters).toBe('B');
    expect(answerRecap(split, null)).toBeNull();
  });
});

describe('audio button', () => {
  it('is visibly disabled with an explanatory tooltip when speech synthesis is missing', () => {
    play(mcq);
    const b = screen.getByTestId('listen-button');
    expect(b).toHaveAttribute('aria-disabled', 'true');
    expect(b).toHaveAttribute('title', 'Lecture audio indisponible sur cet appareil');
  });

  it('reads the question, shows a stop state, and stops on click', async () => {
    const synth = { cancel: vi.fn(), speak: vi.fn(), getVoices: vi.fn(() => []), addEventListener: vi.fn(), removeEventListener: vi.fn() };
    vi.stubGlobal('speechSynthesis', synth);
    vi.stubGlobal('SpeechSynthesisUtterance', class { constructor(public text: string) {} });
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
    play(mcq);
    fireEvent.click(screen.getByRole('button', { name: 'Écouter la question' }));
    await vi.waitFor(() => expect(synth.speak).toHaveBeenCalled(), { timeout: 2000 });
    expect((synth.speak.mock.calls[0]![0] as { text: string }).text).toContain('Réponse A');
    const stop = screen.getByRole('button', { name: 'Arrêter la lecture' });
    expect(stop).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(stop);
    expect(screen.getByRole('button', { name: 'Écouter la question' })).toBeInTheDocument();
    Reflect.deleteProperty(window, 'speechSynthesis');
  });
});
