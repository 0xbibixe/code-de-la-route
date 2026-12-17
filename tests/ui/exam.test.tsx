import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createInitialState } from '../../src/engine/types';
import { useLearner } from '../../src/store/useLearner';
import { ExamPlayer } from '../../src/ui/player/ExamPlayer';
import { ExamResult } from '../../src/ui/player/ExamResult';
import { ExamReview } from '../../src/ui/player/ExamReview';
import { newRun, readRun, writeRun, resolveRun } from '../../src/ui/player/examRun';
import { givenAnswerText } from '../../src/ui/player/examFormat';
import { answerRight, answerWrong } from '../../src/ui/player/testHelpers';
import { timerAnnouncement } from '../../src/ui/player/useQuestionTimer';
import type { ExamOutcome } from '../../src/ui/player/useExamSession';
import { blank, mcq, mcq2, truefalse } from '../fixtures/playerCourse';
import { PREF_KEYS } from '../../src/ui/lib/prefs';

const QUESTIONS = [mcq, truefalse, mcq2];
const validate = () => fireEvent.click(screen.getByRole('button', { name: 'Valider' }));

function renderPlayer(seconds: 0 | 20 | 30 | 45 = 0, answers: (number | boolean | null)[] = []) {
  const onFinish = vi.fn<(o: ExamOutcome) => void>();
  const run = { ...newRun(QUESTIONS, 1, seconds, 0), answers };
  render(
    <MemoryRouter>
      <ExamPlayer questions={QUESTIONS} run={run} onFinish={onFinish} />
    </MemoryRouter>,
  );
  return { onFinish, run };
}

beforeEach(() => {
  localStorage.clear();
  useLearner.setState({ ...createInitialState(), settings: { dailyGoalXp: 30, sound: false, reducedMotion: true } });
  useLearner.getState().startSession();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('ExamPlayer', () => {
  it('gives no correction, no hearts and no way back; moves on at once', () => {
    renderPlayer();
    expect(screen.queryByTestId('hearts-icon')).not.toBeInTheDocument();
    answerWrong(mcq);
    validate();
    expect(screen.queryByText(/Bonne réponse|Correct|Pas tout à fait/)).not.toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: /examen blanc/i })).toHaveAttribute('aria-valuenow', '1');
    expect(screen.getByText(/Le port de la ceinture/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /précédent|retour/i })).not.toBeInTheDocument();
    expect(useLearner.getState().hearts.count).toBe(5);
  });

  it('validate needs an answer, and saves progress after every answer', () => {
    renderPlayer();
    expect(screen.getByRole('button', { name: 'Valider' })).toBeDisabled();
    answerRight(mcq);
    validate();
    expect(readRun()?.answers).toEqual([1]);
  });

  it('grades at the end, records the exam and clears the saved run', () => {
    const { onFinish } = renderPlayer();
    writeRun(newRun(QUESTIONS, 1, 0, 0));
    answerRight(mcq);
    validate();
    answerWrong(truefalse);
    validate();
    answerRight(mcq2);
    validate();
    expect(onFinish).toHaveBeenCalledTimes(1);
    const outcome = onFinish.mock.calls[0]![0];
    expect(outcome.grade).toMatchObject({ score: 2, total: 3, wrongIds: [truefalse.id], passed: false });
    expect(useLearner.getState().exams).toHaveLength(1);
    expect(useLearner.getState().boxes[truefalse.id]).toBe(1);
    expect(localStorage.getItem(PREF_KEYS.examRun)).toBeNull();
  });

  it('resumes at the first unanswered question', () => {
    renderPlayer(0, [1]);
    expect(screen.getByRole('progressbar', { name: /examen blanc/i })).toHaveAttribute('aria-valuenow', '1');
    expect(screen.getByText(/Le port de la ceinture/)).toBeInTheDocument();
  });

  it('quit sheet offers to resume later or abandon', () => {
    renderPlayer();
    fireEvent.click(screen.getByRole('button', { name: /Quitter l’examen blanc/ }));
    const dialog = screen.getByRole('dialog', { name: /Quitter l’examen blanc/ });
    expect(within(dialog).getByRole('link', { name: /reprendre plus tard/i })).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Abandonner/ })).toBeInTheDocument();
  });
});

describe('exam timer', () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] }));

  it('shows the countdown and validates the ticked answer when time is up', () => {
    renderPlayer(20);
    expect(screen.getByTestId('exam-timer')).toHaveTextContent('20 s');
    answerRight(mcq);
    act(() => vi.advanceTimersByTime(20_400));
    expect(readRun()?.answers).toEqual([1]);
    expect(screen.getByText(/Le port de la ceinture/)).toBeInTheDocument();
    expect(screen.getByTestId('exam-timer')).toHaveTextContent('20 s');
  });

  it('counts an unanswered question as a fault when time is up', () => {
    renderPlayer(20);
    act(() => vi.advanceTimersByTime(20_400));
    expect(readRun()?.answers).toEqual([null]);
  });

  it('speaks only at 10 s and 5 s, never every second', () => {
    renderPlayer(20);
    const live = screen.getByTestId('exam-announce');
    const seen = new Set<string>();
    for (let i = 0; i < 18; i++) {
      act(() => vi.advanceTimersByTime(1000));
      seen.add(live.textContent ?? '');
    }
    expect([...seen].filter(Boolean).sort()).toEqual(['Plus que 10 secondes.', 'Plus que 5 secondes.']);
    expect(screen.getByTestId('exam-timer')).toHaveAttribute('aria-hidden', 'true');
  });

  it('has no timer at all when set to unlimited', () => {
    renderPlayer(0);
    expect(screen.queryByTestId('exam-timer')).not.toBeInTheDocument();
  });
});

describe('timerAnnouncement', () => {
  it('is silent outside the warning thresholds', () => {
    expect(timerAnnouncement(20_000, 30)).toBe('');
    expect(timerAnnouncement(10_000, 30)).toBe('Plus que 10 secondes.');
    expect(timerAnnouncement(5_000, 30)).toBe('Plus que 5 secondes.');
    expect(timerAnnouncement(5_000, 0)).toBe('');
    expect(timerAnnouncement(0, 30)).toBe('');
  });
});

describe('exam run storage', () => {
  it('drops a corrupt saved run', () => {
    localStorage.setItem(PREF_KEYS.examRun, '{"v":1,"ids":"x"}');
    expect(readRun()).toBeNull();
    expect(localStorage.getItem(PREF_KEYS.examRun)).toBeNull();
  });

  it('is obsolete when a question left the content', () => {
    const run = newRun(QUESTIONS, 1, 30, 0);
    expect(resolveRun(run, QUESTIONS)).toHaveLength(3);
    expect(resolveRun(run, [mcq, truefalse])).toBeNull();
  });
});

describe('result and review', () => {
  const entries = [
    { question: mcq, answer: 0 },
    { question: truefalse, answer: true },
    { question: blank, answer: null },
  ];
  const outcome: ExamOutcome = {
    grade: {
      score: 1,
      total: 3,
      passed: false,
      faultsByTheme: { demo: 2 },
      askedByTheme: { demo: 3 },
      wrongIds: [mcq.id, blank.id],
    },
    entries,
    xp: 12,
    newAchievements: ['first-exam'],
    secondsPerQuestion: 30,
  };

  it('result shows score, verdict, faults by theme and the format note', () => {
    render(
      <MemoryRouter>
        <ExamResult outcome={outcome} reducedMotion onReview={() => undefined} onRetry={() => undefined} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Échec' })).toBeInTheDocument();
    expect(screen.getByLabelText('Score : 1 sur 3')).toBeInTheDocument();
    expect(screen.getByText(/2 fautes sur 3/)).toBeInTheDocument();
    expect(screen.getByText('Premier examen blanc')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'demo' })).toHaveAttribute('href', '/cours/demo');
    expect(screen.getByText(/Format officiel : 40 questions, 35 bonnes réponses minimum/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Revoir mes erreurs' })).toBeInTheDocument();
  });

  it('a pass shows "Réussi" and no review button without faults', () => {
    const perfect = { ...outcome, grade: { ...outcome.grade, score: 3, passed: true, faultsByTheme: {}, wrongIds: [] } };
    render(
      <MemoryRouter>
        <ExamResult outcome={perfect} reducedMotion onReview={() => undefined} onRetry={() => undefined} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Réussi' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Revoir mes erreurs' })).not.toBeInTheDocument();
  });

  it('review lists each missed question with correction, explanation and dated source', () => {
    render(
      <MemoryRouter>
        <ExamReview entries={entries} onBack={() => undefined} />
      </MemoryRouter>,
    );
    const items = screen.getAllByTestId('exam-miss');
    expect(items).toHaveLength(2);
    expect(within(items[0]!).getByText(/Bonne réponse/)).toHaveTextContent('50 km/h');
    expect(within(items[0]!).getByText(/limitée à 50 km\/h/)).toBeInTheDocument();
    expect(within(items[0]!).getByRole('link', { name: /Code de la route R412-9/ })).toHaveAttribute('target', '_blank');
    expect(within(items[0]!).getByText(/01\/01\/2025/)).toBeInTheDocument();
    expect(within(items[1]!).getByText(/Pas de réponse/)).toBeInTheDocument();
    expect(within(items[1]!).getByRole('link', { name: 'Revoir la leçon' })).toHaveAttribute('href', '/lecon/demo/demo.0');
  });

  it('givenAnswerText reads every answer shape', () => {
    expect(givenAnswerText(mcq, 0)).toBe('30 km/h');
    expect(givenAnswerText(truefalse, false)).toBe('Faux');
    expect(givenAnswerText(mcq, null)).toMatch(/temps écoulé/);
  });
});
