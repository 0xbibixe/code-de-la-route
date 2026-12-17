import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, screen, within } from '@testing-library/react';
import { renderApp, seedLearner } from '../../../tests/ui/render';
import { fixtureCourse, FIXTURE_SLUG } from '../../../tests/fixtures/course';
import { useLearner } from '../../store';
import { localDay } from '../../engine';
import { createInitialState } from '../../engine/types';
import { localTz } from '../hooks/learner';
import { PREF_KEYS, writeDaily } from '../lib/prefs';
import { forgetSeen } from '../motion/hooks';

const today = () => localDay(Date.now(), localTz());
const yesterday = () => localDay(Date.now() - 86_400_000, localTz());
const liveStreak = (count: number, lastDay: string) => ({ ...createInitialState().streak, count, best: count, lastDay });

describe('Home', () => {
  it('Home shows daily goal ring and next lesson', () => {
    seedLearner({ lessonDone: { [`${FIXTURE_SLUG}.0`]: { score: 0.8, at: Date.now() } } });
    renderApp('/', [fixtureCourse]);

    const ring = screen.getByRole('progressbar', { name: /objectif du jour/i });
    expect(ring).toHaveAttribute('aria-valuemax', '30');

    const next = screen.getByRole('link', { name: /continuer/i });
    expect(next).toHaveAttribute('href', `/lecon/${FIXTURE_SLUG}/${FIXTURE_SLUG}.1`);
    expect(screen.getByText('Installer et lancer')).toBeInTheDocument();
  });

  it('shows the course readiness gauge for a started course', () => {
    seedLearner({ lessonDone: { [`${FIXTURE_SLUG}.0`]: { score: 1, at: Date.now() } } });
    renderApp('/', [fixtureCourse]);
    const gauge = screen.getByRole('meter', { name: /préparation à l.examen/i });
    expect(gauge).toHaveAttribute('aria-valuenow', '0');
  });

  it('shows a clean preparation state when no content exists yet', () => {
    renderApp('/', []);
    expect(screen.getByRole('heading', { name: /contenu en cours de préparation/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /voir les thèmes/i })).toHaveAttribute('href', '/catalogue');
  });

  it('first run asks for a daily goal with 3 choices and stores it', () => {
    localStorage.removeItem(PREF_KEYS.onboarded);
    renderApp('/', [fixtureCourse]);
    // Full screen: no HUD, no tab bar.
    expect(screen.queryByRole('navigation', { name: /navigation principale/i })).toBeNull();
    expect(screen.queryByLabelText(/cœurs/i)).toBeNull();
    const group = screen.getByRole('radiogroup', { name: /objectif quotidien/i });
    const choices = within(group).getAllByRole('radio');
    expect(choices).toHaveLength(3);
    fireEvent.click(choices[2]!);
    fireEvent.click(screen.getByRole('button', { name: /commencer/i }));
    expect(useLearner.getState().settings.dailyGoalXp).toBe(50);
    expect(localStorage.getItem(PREF_KEYS.onboarded)).toBe('1');
    expect(screen.getByRole('progressbar', { name: /objectif du jour/i })).toHaveAttribute('aria-valuemax', '50');
    expect(screen.getByRole('navigation', { name: /navigation principale/i })).toBeInTheDocument();
  });

  it('top bar shows streak, soft hearts and XP', () => {
    seedLearner({ xp: 120 });
    renderApp('/', [fixtureCourse]);
    expect(screen.getByLabelText(/série : 0 jour/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cœurs : 5 sur 5/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/120 XP/i)).toBeInTheDocument();
  });

  it('bursts the goal ring once per day when the daily goal is reached', () => {
    seedLearner({ xp: 40 });
    writeDaily({ day: today(), baseXp: 0 });
    renderApp('/', [fixtureCourse]);
    expect(screen.getByRole('progressbar', { name: /objectif du jour/i })).toHaveAttribute('data-burst', 'true');
    expect(localStorage.getItem(PREF_KEYS.goalBurst)).toBe(today());
    cleanup();
    renderApp('/', [fixtureCourse]);
    expect(screen.getByRole('progressbar', { name: /objectif du jour/i })).not.toHaveAttribute('data-burst');
  });

  it('shows a sleepy Étincelle and a reminder when the streak is at risk in the evening', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 16, 19, 0));
    try {
      seedLearner({ xp: 50, streak: liveStreak(4, yesterday()) });
      renderApp('/', [fixtureCourse]);
      expect(document.querySelector('.goal [data-mood]')).toHaveAttribute('data-mood', 'sleepy');
      expect(screen.getByText(/ta série de 4 jours/i)).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('pops the streak flame when the streak rose since it was last shown', () => {
    forgetSeen();
    seedLearner({ streak: liveStreak(2, yesterday()) });
    renderApp('/', [fixtureCourse]);
    expect(screen.getAllByTestId('streak-flame').every((f) => !f.hasAttribute('data-rise'))).toBe(true);
    cleanup();
    seedLearner({ streak: liveStreak(3, today()) });
    renderApp('/', [fixtureCourse]);
    const flames = screen.getAllByTestId('streak-flame');
    expect(flames.length).toBeGreaterThanOrEqual(2);
    flames.forEach((f) => expect(f).toHaveAttribute('data-rise', 'true'));
  });
});

afterEach(() => vi.useRealTimers());
