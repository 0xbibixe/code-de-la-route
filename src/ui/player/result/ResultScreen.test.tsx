import '@testing-library/jest-dom/vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { localDay } from '../../../engine';
import { localTz } from '../../../lib/tz';
import { writeDaily } from '../../lib/prefs';
import { createInitialState } from '../../../engine/types';
import { useLearner } from '../../../store/useLearner';
import { ResultScreen, type ResultScreenProps } from '../ResultScreen';
import { playBlip } from '../sound';
import { pressResultCta, skipToResultEnd } from '../testHelpers';
import { UNIT_CHEST_BONUS_XP } from './model';

vi.mock('../sound', () => ({ playBlip: vi.fn() }));

const props = (extra: Partial<ResultScreenProps> = {}): ResultScreenProps => ({
  practice: false,
  xp: 25,
  correct: 5,
  total: 5,
  hearts: 5,
  streak: 1,
  streakBefore: 1,
  newAchievements: [],
  backTo: '/cours/demo',
  onRetry: vi.fn(),
  reducedMotion: true,
  elapsedMs: 29_000,
  ...extra,
});

const show = (extra: Partial<ResultScreenProps> = {}) => {
  const p = props(extra);
  render(
    <MemoryRouter>
      <ResultScreen {...p} />
    </MemoryRouter>,
  );
  return p;
};
const heading = (name: string | RegExp) => screen.getByRole('heading', { name });

beforeEach(() => {
  useLearner.setState({ ...createInitialState(), settings: { dailyGoalXp: 100, sound: true, reducedMotion: true } });
  vi.mocked(playBlip).mockClear();
});
afterEach(cleanup);

describe('ResultScreen sequence', () => {
  it('plays every screen in order, each with its own focused heading and a bottom CTA', () => {
    useLearner.setState((s) => ({ settings: { ...s.settings, dailyGoalXp: 20 } }));
    show({ streakBefore: 0, newAchievements: ['first-lesson'], unitCompleted: true });
    const order = ['Leçon terminée !', 'Récapitulatif', 'XP récupérés', 'Allume ta série', 'Objectif du jour atteint !', 'Succès débloqué !', 'Unité terminée !'];
    order.forEach((title, i) => {
      const h = heading(title);
      expect(document.activeElement).toBe(h);
      if (title === 'Allume ta série') pressResultCta(); // light the flame first
      if (i < order.length - 1) pressResultCta();
    });
    expect(screen.getByRole('button', { name: 'Ouvrir le coffre' })).toBeInTheDocument();
  });

  it('skips streak, goal, achievement and chest screens when nothing applies', () => {
    show();
    pressResultCta();
    pressResultCta();
    expect(heading('XP récupérés')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: 'Continuer' });
    expect(link).toHaveAttribute('href', '/cours/demo');
  });

  it('last screen offers to play again', () => {
    const p = show();
    skipToResultEnd();
    fireEvent.click(screen.getByRole('button', { name: 'Refaire la leçon' }));
    expect(p.onRetry).toHaveBeenCalledTimes(1);
  });
});

describe('recap', () => {
  it('shows XP, accuracy, time and a score-based message', () => {
    show({ correct: 4, total: 5, xp: 19 });
    pressResultCta();
    expect(screen.getByText('XP gagnés').nextElementSibling).toHaveTextContent('19');
    expect(screen.getByText('Précision').nextElementSibling).toHaveTextContent('80 %');
    expect(screen.getByText('Temps').nextElementSibling).toHaveTextContent('0:29');
    expect(screen.getByText('Temps').nextElementSibling).toHaveTextContent('29 secondes');
    expect(screen.getByText(/Très bien joué/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Récupérer mes XP' })).toBeInTheDocument();
  });

  it('shows a dash when the duration is unknown', () => {
    show({ elapsedMs: undefined });
    pressResultCta();
    expect(screen.getByText('Temps').nextElementSibling).toHaveTextContent('–');
  });

  it('handles an empty lesson (0 questions) as 0 %', () => {
    show({ correct: 0, total: 0, xp: 0 });
    pressResultCta();
    expect(screen.getByText('Précision').nextElementSibling).toHaveTextContent('0 %');
  });
});

describe('collect XP', () => {
  it('adds the XP, fills the quest bar and announces it', () => {
    show({ xp: 25 });
    pressResultCta();
    pressResultCta();
    expect(screen.getByTestId('result-xp')).toHaveTextContent('+25');
    const bar = screen.getByRole('progressbar', { name: 'Objectif du jour' });
    expect(bar).toHaveAttribute('aria-valuenow', '25');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(screen.getByTestId('quest-fill')).toHaveStyle({ width: '25%' });
    expect(screen.getByTestId('result-live')).toHaveTextContent('+25 XP récupérés. Objectif du jour : 25 sur 100 XP.');
    expect(playBlip).toHaveBeenCalledWith('correct', true);
  });

  it('counts up with motion, then pulses', async () => {
    show({ xp: 25, reducedMotion: false });
    pressResultCta();
    pressResultCta();
    expect(screen.getByTestId('quest-fill')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByTestId('result-xp')).toHaveClass('pa-anim-pulse'), { timeout: 3000 });
    expect(screen.getByTestId('result-xp')).toHaveTextContent('+25');
  });

  it('stays silent when the sound setting is off', () => {
    useLearner.setState((s) => ({ settings: { ...s.settings, sound: false } }));
    show();
    pressResultCta();
    pressResultCta();
    expect(playBlip).toHaveBeenCalledWith('correct', false);
  });
});

describe('streak screen', () => {
  const pointer = (type: 'pointerDown' | 'pointerMove' | 'pointerUp', el: Element, y: number) =>
    fireEvent[type](el, { clientY: y, pointerId: 1 });

  beforeEach(() => {
    show({ streakBefore: 0, streak: 3 });
    pressResultCta();
    pressResultCta();
    pressResultCta();
  });

  it('starts unlit with the swipe hint and a keyboard-accessible button', () => {
    expect(heading('Allume ta série')).toBeInTheDocument();
    expect(screen.getByText('Fais glisser vers le haut pour allumer ta série !')).toBeInTheDocument();
    expect(screen.getByTestId('streak-stage')).not.toHaveAttribute('data-lit');
    expect(screen.getByRole('button', { name: 'Allumer ma série' })).toBeInTheDocument();
  });

  it('lights with the button and shows the day count and the week with checks', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Allumer ma série' }));
    expect(heading('3 jours !')).toBeInTheDocument();
    expect(screen.getByTestId('streak-stage')).toHaveAttribute('data-lit', 'true');
    expect(screen.getByTestId('result-live')).toHaveTextContent('Série allumée : 3 jours.');
    const week = screen.getByRole('list', { name: 'Ta semaine' });
    expect(within(week).getAllByRole('listitem')).toHaveLength(7);
    expect(within(week).getAllByText(/série validée/)).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Continuer' })).toBeInTheDocument();
  });

  it('lights when the flame is dragged up far enough', () => {
    const stage = screen.getByTestId('streak-stage');
    pointer('pointerDown', stage, 400);
    pointer('pointerMove', stage, 300);
    pointer('pointerUp', stage, 300);
    expect(stage).toHaveAttribute('data-lit', 'true');
  });

  it('does not light on a short or downward drag', () => {
    const stage = screen.getByTestId('streak-stage');
    pointer('pointerDown', stage, 400);
    pointer('pointerMove', stage, 380);
    pointer('pointerUp', stage, 380);
    pointer('pointerDown', stage, 400);
    pointer('pointerUp', stage, 480);
    pointer('pointerMove', stage, 100);
    expect(stage).not.toHaveAttribute('data-lit');
  });
});

describe('goal, achievements and chest', () => {
  it('goal screen announces the reached daily goal', () => {
    useLearner.setState((s) => ({ settings: { ...s.settings, dailyGoalXp: 20 } }));
    show();
    pressResultCta();
    pressResultCta();
    pressResultCta();
    expect(heading('Objectif du jour atteint !')).toBeInTheDocument();
    expect(screen.getByText(/20 XP gagnés aujourd’hui/)).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Objectif du jour' })).toHaveAttribute('aria-valuenow', '20');
  });

  it('no goal screen when it was already reached before the lesson', () => {
    useLearner.setState((s) => ({ xp: 500, settings: { ...s.settings, dailyGoalXp: 20 } }));
    // Baseline says 40 XP earned today before this lesson (goal 20).
    writeDaily({ day: localDay(Date.now(), localTz()), baseXp: 435 });
    show();
    pressResultCta();
    pressResultCta();
    expect(heading('XP récupérés')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Continuer' })).toBeInTheDocument();
    localStorage.clear();
  });

  it('one screen per achievement, with its title and sound', () => {
    show({ newAchievements: ['first-lesson', 'perfect-lesson'] });
    pressResultCta();
    pressResultCta();
    pressResultCta();
    expect(heading('Succès débloqué !')).toBeInTheDocument();
    expect(screen.getByText('Première leçon')).toBeInTheDocument();
    expect(screen.getByTestId('medal-seal')).toBeInTheDocument();
    expect(screen.getByTestId('result-live')).toHaveTextContent('Succès débloqué : Première leçon.');
    expect(playBlip).toHaveBeenCalledWith('done', true);
    pressResultCta();
    expect(screen.getByText('Sans faute')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Continuer' })).toBeInTheDocument();
  });

  it('chest opens once, credits the bonus XP exactly once and announces it', () => {
    show({ unitCompleted: true });
    pressResultCta();
    pressResultCta();
    pressResultCta();
    expect(heading('Unité terminée !')).toBeInTheDocument();
    expect(screen.getByTestId('chest')).not.toHaveAttribute('data-open');
    const before = useLearner.getState().xp;
    const open = screen.getByRole('button', { name: 'Ouvrir le coffre' });
    fireEvent.click(open);
    expect(heading('Bonus gagné !')).toBeInTheDocument();
    expect(screen.getByTestId('chest')).toHaveAttribute('data-open', 'true');
    expect(useLearner.getState().xp).toBe(before + UNIT_CHEST_BONUS_XP);
    expect(screen.getByTestId('result-live')).toHaveTextContent(`Coffre ouvert : ${UNIT_CHEST_BONUS_XP} XP bonus.`);
    expect(screen.getByRole('link', { name: 'Continuer' })).toBeInTheDocument();
  });

  it('never shows the chest in practice mode', () => {
    show({ practice: true, unitCompleted: true });
    expect(screen.queryByRole('button', { name: 'Ouvrir le coffre' })).toBeNull();
  });
});

describe('practice and failed lessons', () => {
  it('practice: a single screen, no XP, no confetti, retry label', () => {
    const p = show({ practice: true, xp: 0, correct: 4, total: 5, hearts: 3 });
    expect(heading('Entraînement terminé')).toBeInTheDocument();
    expect(screen.getByText(/Précision : 80 %/)).toBeInTheDocument();
    expect(screen.queryByTestId('confetti')).toBeNull();
    expect(screen.getByRole('link', { name: 'Continuer' })).toHaveAttribute('href', '/cours/demo');
    fireEvent.click(screen.getByRole('button', { name: 'Encore un entraînement' }));
    expect(p.onRetry).toHaveBeenCalled();
  });

  it('out of hearts with a low score: sober screen with retry and quit', () => {
    const p = show({ hearts: 0, correct: 1, total: 5 });
    expect(heading('Plus de cœurs')).toBeInTheDocument();
    expect(document.activeElement).toBe(heading('Plus de cœurs'));
    expect(document.querySelector('[data-mood="sad"]')).toBeInTheDocument();
    expect(screen.queryByTestId('confetti')).toBeNull();
    expect(screen.getByText(/1 bonne réponse sur 5/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Réessayer' }));
    expect(p.onRetry).toHaveBeenCalled();
    expect(screen.getByRole('link', { name: 'Quitter' })).toHaveAttribute('href', '/cours/demo');
  });

  it('out of hearts but a good score is still a success; failed can be forced either way', () => {
    show({ hearts: 0, correct: 5, total: 5 });
    expect(heading('Leçon terminée !')).toBeInTheDocument();
    cleanup();
    show({ failed: true, hearts: 3 });
    expect(heading('Plus de cœurs')).toBeInTheDocument();
    cleanup();
    show({ failed: false, hearts: 0, correct: 0, total: 5 });
    expect(heading('Leçon terminée !')).toBeInTheDocument();
  });
});

describe('motion', () => {
  it('celebration: confetti and animated title with motion; none when reduced', async () => {
    show({ reducedMotion: false });
    expect(screen.getByTestId('confetti')).toBeInTheDocument();
    expect(document.querySelector('[data-mood="celebrate"]')).toBeInTheDocument();
    cleanup();
    show({ reducedMotion: true });
    expect(screen.queryByTestId('confetti')).toBeNull();
    await act(async () => undefined);
  });
});
