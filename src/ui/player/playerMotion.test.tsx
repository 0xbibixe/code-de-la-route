import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { demoCourse, demoLesson, mcq, shortSession } from '../../../tests/fixtures/playerCourse';
import { createInitialState } from '../../engine/types';
import { useLearner } from '../../store/useLearner';
import type { Question } from '../../content/schema';
import { LessonPlayer } from './LessonPlayer';
import { answerRight, answerWrong, clickContinue } from './testHelpers';

const setup = (questions: Question[] = shortSession) =>
  render(
    <MemoryRouter>
      <LessonPlayer course={demoCourse} lesson={demoLesson} questions={questions} />
    </MemoryRouter>,
  );
const check = () => fireEvent.click(screen.getByRole('button', { name: 'Vérifier' }));
const next = clickContinue;
const reduce = (reducedMotion: boolean) =>
  useLearner.setState((s) => ({ settings: { ...s.settings, sound: false, reducedMotion } }));
const verdictRow = () => screen.getByTestId('feedback-live').firstElementChild!;
const feedbackMood = () => screen.getByTestId('feedback-live').querySelector('[data-mood]')?.getAttribute('data-mood');

beforeEach(() => {
  useLearner.setState(createInitialState());
  reduce(false);
  useLearner.getState().startSession();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('lesson player motion', () => {
  it('correct answer: happy la mascotte and the gentle entrance', () => {
    setup();
    answerRight(mcq);
    check();
    expect(feedbackMood()).toBe('happy');
    expect(verdictRow()).toHaveClass('pa-anim-feedback-in');
    expect(screen.getByTestId('hearts-icon')).not.toHaveAttribute('data-loss');
  });

  it('wrong answer: encouraging la mascotte, no shake on the text, soft shake on the lost heart', () => {
    setup();
    answerWrong(mcq);
    check();
    expect(feedbackMood()).toBe('sad');
    expect(verdictRow()).toHaveClass('pa-anim-feedback-in');
    expect(verdictRow().className).not.toMatch(/shake|wrong/);
    expect(screen.getByTestId('hearts-icon')).toHaveClass('pa-anim-shake');
  });

  it('progress bar fills with the motion-spec transition class and a shine after each answer', () => {
    setup();
    const fill = screen.getByRole('progressbar', { name: /progression de la leçon/i }).firstElementChild!;
    expect(fill).toHaveClass('pa-progress-fill');
    expect(fill.querySelector('.pa-anim-shine')).toBeNull();
    answerRight(mcq);
    check();
    expect(fill.querySelector('.pa-anim-shine')).not.toBeNull();
  });

  it('reduced motion: no entrance class, no heart shake, no shine, static mascot', () => {
    reduce(true);
    setup();
    answerWrong(mcq);
    check();
    expect(verdictRow().className).not.toMatch(/pa-anim/);
    expect(screen.getByTestId('hearts-icon')).not.toHaveClass('pa-anim-shake');
    expect(document.querySelector('.pa-anim-shine')).toBeNull();
    expect(screen.getByTestId('feedback-live').querySelector('img')!.className).not.toMatch(/pa-anim/);
  });

  it('lesson complete: celebrating la mascotte, XP pulse after the count-up, streak flame pops', async () => {
    setup([mcq]);
    answerRight(mcq);
    check();
    await act(async () => next());
    await screen.findByRole('heading', { name: 'Leçon terminée !' });
    expect(document.querySelector('[data-mood="celebrate"]')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    fireEvent.click(screen.getByRole('button', { name: 'Récupérer mes XP' }));
    await waitFor(() => expect(screen.getByTestId('result-xp')).toHaveClass('pa-anim-pulse'), { timeout: 2000 });
    fireEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    fireEvent.click(screen.getByRole('button', { name: 'Allumer ma série' }));
    expect(screen.getByTestId('streak-flame')).toHaveAttribute('data-rise', 'true');
  });

  it('practice session: no celebration particles', async () => {
    useLearner.setState({ hearts: { count: 1, since: Date.now() } });
    setup([mcq]);
    answerWrong(mcq);
    check();
    fireEvent.click(screen.getByRole('button', { name: /mode entraînement/i }));
    await act(async () => next());
    await screen.findByText('Entraînement terminé');
    expect(screen.queryByTestId('confetti')).toBeNull();
    expect(document.querySelector('[data-mood="celebrate"]')).toBeNull();
  });
});
