import { describe, expect, it } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import { renderApp, seedLearner } from '../../../tests/ui/render';
import { fixtureCourse } from '../../../tests/fixtures/course';
import { useLearner } from '../../store';
import { PREF_KEYS } from '../lib/prefs';
import { TRACK_EMBLEM_URLS } from '../../assets/tracks';

describe('Settings', () => {
  it('changes daily goal, sound and reduced motion through the store', () => {
    renderApp('/reglages', []);
    fireEvent.click(screen.getByRole('radio', { name: /20 XP/ }));
    expect(useLearner.getState().settings.dailyGoalXp).toBe(20);
    fireEvent.click(screen.getByRole('switch', { name: /sons/i }));
    expect(useLearner.getState().settings.sound).toBe(false);
    fireEvent.click(screen.getByRole('switch', { name: /réduire les animations/i }));
    expect(useLearner.getState().settings.reducedMotion).toBe(true);
    expect(document.documentElement.dataset.motion).toBe('reduced');
  });

  it('theme choice sets data-theme on the document and is remembered', () => {
    renderApp('/reglages', []);
    fireEvent.click(screen.getByRole('radio', { name: 'Sombre' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(PREF_KEYS.theme)).toBe('sombre');
    fireEvent.click(screen.getByRole('radio', { name: 'Auto' }));
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('reset all asks for confirmation in a sheet', () => {
    seedLearner({ xp: 400 });
    renderApp('/reglages', []);
    fireEvent.click(screen.getByRole('button', { name: /tout réinitialiser/i }));
    const dialog = screen.getByRole('dialog', { name: /tout réinitialiser/i });
    fireEvent.click(within(dialog).getByRole('button', { name: /annuler/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(useLearner.getState().xp).toBe(400);

    fireEvent.click(screen.getByRole('button', { name: /tout réinitialiser/i }));
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: /tout effacer/i }));
    expect(useLearner.getState().xp).toBe(0);
    expect(localStorage.getItem(PREF_KEYS.onboarded)).toBeNull();
  });

  it('reset all also resets the theme, as the confirmation promises', () => {
    renderApp('/reglages', []);
    fireEvent.click(screen.getByRole('radio', { name: 'Sombre' }));
    fireEvent.click(screen.getByRole('button', { name: /tout réinitialiser/i }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/réglages \(objectif, sons, animations, thème\)/i)).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: /tout effacer/i }));
    expect(localStorage.getItem(PREF_KEYS.theme)).toBeNull();
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(screen.getByRole('radio', { name: 'Auto' })).toBeChecked();
  });
});

describe('Profile and achievements', () => {
  it('profile shows totals with streak from currentStreak', () => {
    seedLearner({
      xp: 250,
      // stale stored count: last activity long ago, so the displayed streak is 0
      streak: { count: 9, best: 12, lastDay: '2020-01-01', freezes: 0, graceUsedAt: null },
      coursePassed: { 'dispositions-legales': 100 },
    });
    renderApp('/profil', [fixtureCourse]);
    expect(screen.getByRole('heading', { level: 1, name: /ton profil/i })).toBeInTheDocument();
    expect(screen.getByTestId('stat-xp')).toHaveTextContent('250');
    expect(screen.getByTestId('stat-streak')).toHaveTextContent('0');
    expect(screen.getByTestId('stat-best')).toHaveTextContent('12');
    expect(screen.getByTestId('stat-passed')).toHaveTextContent('1');
  });

  it('achievements page lists all achievements with locked and unlocked states', () => {
    seedLearner({ achievements: ['first-lesson', 'streak-3'] });
    renderApp('/succes', []);
    const list = screen.getByRole('list', { name: /liste des succès/i });
    expect(within(list).getAllByRole('listitem')).toHaveLength(15);
    const first = within(list).getByRole('listitem', { name: /première leçon/i });
    expect(within(first).getByText('Débloqué')).toBeInTheDocument();
    const perfect = within(list).getByRole('listitem', { name: /sans faute/i });
    expect(within(perfect).getByText('Verrouillé')).toBeInTheDocument();
    // Medals: decorative artwork, gold track emblem for track achievements.
    expect(first.querySelector('img.medal')).toHaveAttribute('alt', '');
    const track = within(list).getByRole('listitem', { name: /parcours règles/i });
    expect(track.querySelector('img.medal')).toHaveAttribute('src', TRACK_EMBLEM_URLS.regles.gold);
  });

  it('a locked lesson deep link redirects to the course path', () => {
    renderApp('/lecon/dispositions-legales/dispositions-legales.2', [fixtureCourse]);
    expect(screen.queryByTestId('lesson-player')).toBeNull();
    expect(screen.getByRole('heading', { level: 1, name: 'Dispositions légales en matière de circulation routière' })).toBeInTheDocument();
    expect(screen.getAllByTestId('lesson-node')).toHaveLength(3);
  });

  it('an available lesson opens the player without the app chrome', () => {
    renderApp('/lecon/dispositions-legales/dispositions-legales.0', [fixtureCourse]);
    expect(screen.getByTestId('lesson-player')).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: /navigation principale/i })).toBeNull();
  });

  it('a lesson unlocked by the previous one is reachable by index too', () => {
    seedLearner({ lessonDone: { 'dispositions-legales.0': { score: 1, at: 1 } } });
    renderApp('/lecon/dispositions-legales/1', [fixtureCourse]);
    expect(screen.getByTestId('lesson-player')).toBeInTheDocument();
  });

  it('the review route renders the player review page', () => {
    renderApp('/revision', []);
    expect(screen.getByText(/rien à réviser/i)).toBeInTheDocument();
  });
});
