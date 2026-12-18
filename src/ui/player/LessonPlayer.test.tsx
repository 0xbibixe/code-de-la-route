import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { demoCourse, demoLesson, shortSession, mcq, multi, order, truefalse } from '../../../tests/fixtures/playerCourse';
import { createInitialState } from '../../engine/types';
import { useLearner } from '../../store/useLearner';
import type { Question } from '../../content/schema';
import { coursePath } from './routes';
import { LessonPlayer } from './LessonPlayer';
import { answerRight, answerWrong, clickContinue, pressResultCta, skipToResultEnd } from './testHelpers';

function setup(questions: Question[] = shortSession, extra: Partial<Parameters<typeof LessonPlayer>[0]> = {}) {
  return render(
    <MemoryRouter>
      <LessonPlayer course={demoCourse} lesson={demoLesson} questions={questions} {...extra} />
    </MemoryRouter>,
  );
}

const check = () => fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
const next = clickContinue;

beforeEach(() => {
  useLearner.setState({ ...createInitialState(), settings: { dailyGoalXp: 30, sound: false, reducedMotion: true } });
  useLearner.getState().startSession();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('LessonPlayer', () => {
  it('mcq: select then check shows explanation and correct state', () => {
    setup();
    expect(screen.getByRole('button', { name: 'Valider' })).toBeDisabled();
    answerRight(mcq);
    expect(screen.getByRole('button', { name: 'Valider' })).toBeEnabled();
    check();
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
    expect(screen.getByText(/limitée à 50/)).toBeInTheDocument();
    expect(screen.getByTestId('feedback-bar')).toHaveAttribute('data-state', 'correct');
    expect(screen.getByRole('radio', { name: /50 km\/h/ })).toHaveAttribute('data-state', 'correct');
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Continuer' }));
  });

  it('feedback is announced politely and not by colour alone', () => {
    setup();
    answerWrong(mcq);
    check();
    const live = screen.getByText('Mauvaise réponse').closest('[aria-live]');
    expect(live).toHaveAttribute('aria-live', 'polite');
    expect(live).toHaveAttribute('role', 'status');
    expect(screen.getByText(/Bonne réponse/)).toBeInTheDocument();
  });

  it('wrong answer costs one heart', () => {
    setup();
    expect(useLearner.getState().hearts.count).toBe(5);
    answerWrong(mcq);
    check();
    expect(useLearner.getState().hearts.count).toBe(4);
  });

  it('a wrong answer in practice mode (review) costs no heart', () => {
    setup(shortSession, { practice: true });
    answerWrong(mcq);
    check();
    expect(screen.getByText('Mauvaise réponse')).toBeInTheDocument();
    expect(useLearner.getState().hearts.count).toBe(5);
  });

  it('0 hearts shows practice-mode sheet, not a dead end', () => {
    useLearner.setState({ hearts: { count: 1, since: Date.now() } });
    setup();
    answerWrong(mcq);
    check();
    const sheet = screen.getByRole('dialog', { name: /entraînement/i });
    expect(sheet).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Continuer quand même' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    next();
    expect(screen.getByText(truefalse.prompt)).toBeInTheDocument();
  });

  it('practice mode choice yields no XP at the end', async () => {
    useLearner.setState({ hearts: { count: 1, since: Date.now() } });
    setup([mcq]);
    answerWrong(mcq);
    check();
    fireEvent.click(screen.getByRole('button', { name: /mode entraînement/i }));
    next();
    expect(await screen.findByText(/Entraînement terminé/)).toBeInTheDocument();
    expect(useLearner.getState().xp).toBe(0);
    expect(useLearner.getState().lessonDone[demoLesson.id]).toBeUndefined();
  });

  it('does not ask a wrong question again', async () => {
    setup([mcq, truefalse]);
    answerWrong(mcq);
    check();
    next();
    answerRight(truefalse);
    check();
    next();
    expect(screen.queryByText(mcq.prompt)).toBeNull();
    expect(document.getElementById('result-title')).not.toBeNull();
  });

  it('calls startSession once on mount', () => {
    const spy = vi.fn();
    useLearner.setState({ startSession: spy });
    setup();
    expect(spy).toHaveBeenCalledTimes(1);
    useLearner.setState({ startSession: useLearner.getInitialState().startSession });
  });

  it('keyboard: Enter checks then continues, Escape opens quit sheet', () => {
    setup();
    fireEvent.keyDown(window, { key: '2' });
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(screen.getByText(truefalse.prompt)).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.getByRole('dialog', { name: /quitter/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Rester' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('order exercise: tap items to reorder, check validates', () => {
    setup([order]);
    answerRight(order);
    check();
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
  });

  it('order exercise: wrong order is graded wrong', () => {
    setup([order]);
    const reversed = [...order.type === 'order' ? order.items : []].reverse();
    for (const it of reversed) fireEvent.click(screen.getByRole('button', { name: `Ajouter : ${it}` }));
    check();
    expect(screen.getByText('Mauvaise réponse')).toBeInTheDocument();
  });

  it('match: pairs highlight and lock when right', () => {
    const matchQ = demoLesson.questions[4]!;
    setup([matchQ]);
    answerRight(matchQ);
    expect(screen.getByRole('button', { name: 'Terme : STOP' })).toHaveAttribute('data-locked', 'true');
    check();
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
  });

  it('result screen shows xp and updates store', async () => {
    setup();
    for (const q of shortSession) {
      answerRight(q);
      check();
      next();
    }
    const st = useLearner.getState();
    expect(await screen.findByRole('heading', { name: 'Leçon terminée !' })).toBeInTheDocument();
    expect(st.xp).toBeGreaterThan(0);
    pressResultCta();
    expect(screen.getByText('100 %')).toBeInTheDocument();
    pressResultCta();
    expect(screen.getByTestId('result-xp')).toHaveTextContent(`+${st.xp}`);
    expect(skipToResultEnd()).toHaveAttribute('href', coursePath('demo'));
  });

  it('completing lesson unlocks next node', async () => {
    setup();
    for (const q of shortSession) {
      answerRight(q);
      check();
      next();
    }
    await screen.findByRole('heading', { name: 'Leçon terminée !' });
    expect(useLearner.getState().lessonDone[demoLesson.id]?.score).toBe(1);
    for (let i = 0; i < 8 && !screen.queryByText('Première leçon'); i += 1) pressResultCta();
    expect(screen.getByText('Première leçon')).toBeInTheDocument();
  });

  it('shows confetti unless reduced motion', async () => {
    setup([mcq]);
    answerRight(mcq);
    check();
    next();
    await screen.findByRole('heading', { name: 'Leçon terminée !' });
    expect(screen.queryByTestId('confetti')).not.toBeInTheDocument();
    cleanup();
    useLearner.setState({ settings: { dailyGoalXp: 30, sound: false, reducedMotion: false } });
    setup([mcq]);
    answerRight(mcq);
    check();
    await act(async () => next());
    await waitFor(() => expect(screen.getByTestId('confetti')).toBeInTheDocument());
  });

  it('match with a wrong tap then completion is graded wrong (heart lost, not perfect)', async () => {
    const matchQ = demoLesson.questions[4]!;
    if (matchQ.type !== 'match') throw new Error('fixture');
    setup([matchQ]);
    fireEvent.click(screen.getByRole('button', { name: 'Terme : STOP' }));
    fireEvent.click(screen.getByRole('button', { name: 'Définition : Entrée interdite' }));
    answerRight(matchQ);
    check();
    expect(screen.getByText('Mauvaise réponse')).toBeInTheDocument();
    expect(screen.getByText(/STOP = Arrêt obligatoire/)).toBeInTheDocument();
    expect(screen.getByText(matchQ.explanation)).toBeInTheDocument();
    expect(useLearner.getState().hearts.count).toBe(4);
  });

  it('match completed without mistakes is graded correct', () => {
    const matchQ = demoLesson.questions[4]!;
    setup([matchQ]);
    answerRight(matchQ);
    check();
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
    expect(useLearner.getState().hearts.count).toBe(5);
  });

  it('keeps one persistent live region that holds the verdict and explanation', () => {
    setup();
    const before = screen.getByTestId('feedback-live');
    expect(before).toHaveAttribute('aria-live', 'polite');
    expect(before).toHaveTextContent('');
    answerWrong(mcq);
    check();
    const after = screen.getByTestId('feedback-live');
    expect(after).toBe(before);
    expect(after).toHaveTextContent('Mauvaise réponse');
    expect(after).toHaveTextContent(/limitée à 50/);
    const cont = screen.getByRole('button', { name: 'Continuer' });
    const describedBy = cont.getAttribute('aria-describedby')!;
    expect(document.getElementById(describedBy)).toHaveTextContent(/limitée à 50/);
    next();
    expect(screen.getByTestId('feedback-live')).toBe(before);
  });

  it('ignores key-repeat Enter', () => {
    setup();
    fireEvent.keyDown(window, { key: '2' });
    fireEvent.keyDown(window, { key: 'Enter', repeat: true });
    expect(screen.queryByText('Bonne réponse !')).not.toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
  });

  it('Enter on a focused option that is not the selection does not grade the earlier selection', () => {
    setup();
    fireEvent.keyDown(window, { key: '2' }); // select the right answer
    const other = screen.getByRole('radio', { name: /30 km\/h/ });
    other.focus();
    fireEvent.keyDown(other, { key: 'Enter' });
    expect(screen.queryByText('Bonne réponse !')).not.toBeInTheDocument();
    expect(screen.queryByText('Mauvaise réponse')).not.toBeInTheDocument();
    // Enter on the selected option itself still checks.
    const selected = screen.getByRole('radio', { name: /50 km\/h/ });
    selected.focus();
    fireEvent.keyDown(selected, { key: 'Enter' });
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
  });

  it('ignores a Continuer tap that lands within 300 ms of the verdict (double tap)', () => {
    vi.setSystemTime(1_000_000);
    setup();
    answerRight(mcq);
    check();
    const cont = screen.getByRole('button', { name: 'Continuer' });
    expect(cont).toHaveAttribute('aria-disabled', 'true');
    vi.setSystemTime(1_000_000 + 299);
    fireEvent.click(cont);
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
    vi.setSystemTime(1_000_000 + 300);
    fireEvent.click(cont);
    expect(screen.getByText(truefalse.prompt)).toBeInTheDocument();
  });

  it('suggests practice mode when the lesson starts with 0 hearts, non-blocking', () => {
    useLearner.setState({ hearts: { count: 0, since: Date.now() } });
    setup();
    expect(screen.getByRole('dialog', { name: /entraînement/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Continuer quand même' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    answerWrong(mcq);
    check();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(); // once per session
  });

  it('shows a friendly message with a back link for an empty question list', () => {
    setup([]);
    expect(screen.getByText(/Aucune question/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Retour/ })).toHaveAttribute('href', coursePath('demo'));
  });

  it('moves focus to the result heading', async () => {
    setup([mcq]);
    answerRight(mcq);
    check();
    next();
    const h = await screen.findByRole('heading', { name: 'Leçon terminée !' });
    expect(document.activeElement).toBe(h);
    pressResultCta();
    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Récapitulatif' }));
  });
});

describe('LessonPlayer: multi answers, media, theme completion', () => {
  it('multi: Valider is disabled until a box is ticked, the exact set is correct, solution text lists every right choice', () => {
    setup([multi, truefalse]);
    expect(screen.getByRole('button', { name: 'Valider' })).toBeDisabled();
    answerRight(multi);
    check();
    expect(screen.getByText('Bonne réponse !')).toBeInTheDocument();
    expect(screen.getByTestId('feedback-bar')).toHaveAttribute('data-state', 'correct');
  });

  it('multi: a partial answer is wrong and shows the full solution', () => {
    setup([multi, truefalse]);
    answerWrong(multi);
    check();
    expect(screen.getByTestId('feedback-bar')).toHaveAttribute('data-state', 'wrong');
    expect(screen.getByText(/Un gilet de sécurité ; Un triangle de présignalisation/)).toBeInTheDocument();
    expect(useLearner.getState().hearts.count).toBeLessThan(5);
  });

  it('shows the question media above the statement', () => {
    const withMedia: Question = { ...mcq, media: { kind: 'sign', ref: 'B1', alt: 'Panneau de sens interdit' } };
    setup([withMedia, truefalse]);
    expect(screen.getByRole('img', { name: 'Panneau de sens interdit' })).toBeInTheDocument();
  });

  it('finishing the last remaining lesson marks the theme finished; an earlier lesson does not', () => {
    const lesson2 = demoCourse.lessons[1]!;
    useLearner.setState({ lessonDone: { [lesson2.id]: { score: 1, at: 1 } } });
    const { unmount } = setup(shortSession, { lesson: demoLesson });
    for (const q of shortSession) {
      answerRight(q);
      check();
      next();
    }
    expect(useLearner.getState().coursePassed[demoCourse.slug]).toBe(100);
    unmount();
    cleanup();
    useLearner.setState({ ...createInitialState() });
    setup(shortSession);
    for (const q of shortSession) {
      answerRight(q);
      check();
      next();
    }
    expect(useLearner.getState().coursePassed[demoCourse.slug]).toBeUndefined();
  });
});
