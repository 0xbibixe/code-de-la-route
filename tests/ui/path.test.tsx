import { describe, expect, it } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import { fixtureCourse, FIXTURE_SLUG } from '../fixtures/course';
import { localDay } from '../../src/engine';
import { useLearner } from '../../src/store';
import { chestState } from '../../src/ui/components/path/UnitTrail';
import { localTz } from '../../src/ui/hooks/learner';
import { writeDaily } from '../../src/ui/lib/prefs';
import { readRewards, REWARDS_KEY } from '../../src/ui/lib/rewards';
import { renderApp, seedLearner } from './render';

const today = () => localDay(Date.now(), localTz());
const allDone = {
  [`${FIXTURE_SLUG}.0`]: { score: 1, at: Date.now() },
  [`${FIXTURE_SLUG}.1`]: { score: 0.7, at: Date.now() },
  [`${FIXTURE_SLUG}.2`]: { score: 1, at: Date.now() },
};

describe('chestState', () => {
  it('is locked until every lesson is done, then ready, then opened', () => {
    expect(chestState(['done', 'available'], false)).toBe('locked');
    expect(chestState([], false)).toBe('locked');
    expect(chestState(['done', 'gold'], false)).toBe('ready');
    expect(chestState(['done', 'gold'], true)).toBe('opened');
  });
});

describe('Home journey', () => {
  it('lists every theme as a unit with a coloured banner and a guide link', () => {
    renderApp('/', [fixtureCourse]);
    const banners = screen.getAllByTestId('unit-banner');
    expect(banners).toHaveLength(12);
    expect(within(banners[0]!).getByRole('heading', { name: /dispositions légales/i })).toBeInTheDocument();
    expect(within(banners[0]!).getByRole('link', { name: /voir le thème/i })).toHaveAttribute('href', `/cours/${FIXTURE_SLUG}`);
    expect(document.querySelector('.unit')).toHaveAttribute('data-track', 'regles');
  });

  it('names each node with its number, title and state', () => {
    seedLearner({ lessonDone: { [`${FIXTURE_SLUG}.0`]: { score: 1, at: Date.now() } } });
    renderApp('/', [fixtureCourse]);
    expect(screen.getByRole('link', { name: /^Leçon 1 : Découvrir le permis\s*,\s*Terminée, sans faute$/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Leçon 2 : Installer et lancer\s*,\s*En cours$/ })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Leçon 3 : Les contrôles, verrouillée' })).toBeInTheDocument();
  });

  it('marks only the current lesson with the start bubble', () => {
    renderApp('/', [fixtureCourse]);
    expect(document.querySelectorAll('.node__bubble')).toHaveLength(1);
    expect(screen.getByRole('link', { name: /leçon 1 : .*en cours/i })).toBeInTheDocument();
  });

  it('ends with the mock exam node', () => {
    renderApp('/', [fixtureCourse]);
    expect(screen.getByRole('link', { name: /examen blanc.*40 questions/i })).toHaveAttribute('href', '/examen');
  });

  it('shows the last exam score on the exam node', () => {
    seedLearner({ exams: [{ at: 1, score: 33, total: 40, seconds: 0 } as never] });
    renderApp('/', [fixtureCourse]);
    expect(screen.getByRole('link', { name: /dernier score : 33\/40/i })).toBeInTheDocument();
  });

  it('shows the streak card with the week ticked', () => {
    seedLearner({ streak: { count: 1, best: 4, lastDay: today(), freezes: 0, graceUsedAt: null } });
    renderApp('/', [fixtureCourse]);
    expect(screen.getByRole('heading', { name: '1 jour de suite' })).toBeInTheDocument();
    expect(screen.getByText('Record : 4 jours.')).toBeInTheDocument();
    const days = within(screen.getByRole('list', { name: 'Cette semaine' })).getAllByRole('listitem');
    expect(days).toHaveLength(7);
    expect(days.filter((d) => d.classList.contains('is-done'))).toHaveLength(1);
    expect(screen.getByLabelText(/\(aujourd’hui\) : série tenue/)).toBeInTheDocument();
  });

  it('shows a countdown only when an exam date is set', () => {
    renderApp('/', [fixtureCourse]);
    expect(screen.queryByTestId('exam-countdown')).toBeNull();
  });

  it('counts down to the exam date, and says so on the day', () => {
    const inDays = (n: number) => {
      const d = new Date();
      d.setDate(d.getDate() + n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };
    seedLearner({ settings: { dailyGoalXp: 30, sound: true, reducedMotion: false, examDate: inDays(12) } as never });
    const first = renderApp('/', [fixtureCourse]);
    expect(screen.getByTestId('exam-countdown')).toHaveTextContent('J-12 avant ton examen');
    first.unmount();
    seedLearner({ settings: { dailyGoalXp: 30, sound: true, reducedMotion: false, examDate: inDays(0) } as never });
    renderApp('/', [fixtureCourse]);
    expect(screen.getByTestId('exam-countdown')).toHaveTextContent('aujourd’hui');
  });

  it('hides a countdown for a past or invalid exam date', () => {
    seedLearner({ settings: { dailyGoalXp: 30, sound: true, reducedMotion: false, examDate: '2020-01-01' } as never });
    renderApp('/', [fixtureCourse]);
    expect(screen.queryByTestId('exam-countdown')).toBeNull();
  });
});

describe('unit chest', () => {
  it('stays locked while lessons remain and cannot be opened', () => {
    seedLearner({ xp: 10 });
    renderApp('/', [fixtureCourse]);
    const chest = screen.getByRole('button', { name: /coffre de l’unité 1.*verrouillé/i });
    fireEvent.click(chest);
    expect(useLearner.getState().xp).toBe(10);
    expect(readRewards().chests).toEqual([]);
  });

  it('opens once when the unit is complete and grants bonus XP', () => {
    seedLearner({ xp: 100, lessonDone: allDone });
    renderApp('/', [fixtureCourse]);
    fireEvent.click(screen.getByRole('button', { name: /coffre de l’unité 1.*ouvre-le/i }));
    expect(useLearner.getState().xp).toBe(115);
    expect(readRewards().chests).toEqual([FIXTURE_SLUG]);
    expect(screen.getByRole('status')).toHaveTextContent('+15 XP');
    expect(screen.getByRole('button', { name: /coffre de l’unité 1.*ouvert/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /coffre de l’unité 1.*ouvert/i }));
    expect(useLearner.getState().xp).toBe(115);
  });

  it('is already open when it was claimed before', () => {
    localStorage.setItem(REWARDS_KEY, JSON.stringify({ chests: [FIXTURE_SLUG], daily: null, weekly: null }));
    seedLearner({ lessonDone: allDone });
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(screen.getByRole('button', { name: /coffre de l’unité 1.*ouvert/i })).toBeInTheDocument();
  });
});

describe('tab bar', () => {
  it('has five tabs, Quêtes included, and marks the current one', () => {
    renderApp('/quetes', [fixtureCourse]);
    const nav = screen.getByRole('navigation', { name: /navigation principale/i });
    const links = within(nav).getAllByRole('link').filter((l) => l.classList.contains('tabbar__link'));
    expect(links.map((l) => l.textContent)).toEqual(['Apprendre', 'Quêtes', 'Examen', 'Révision', 'Profil']);
    expect(within(nav).getByRole('link', { name: 'Quêtes' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: 'Examen' })).toHaveAttribute('href', '/examen');
  });
});

describe('Quests page', () => {
  it('shows the daily quest from today\'s XP, with the goal as target', () => {
    seedLearner({ xp: 20 });
    writeDaily({ day: today(), baseXp: 0 });
    renderApp('/quetes', [fixtureCourse]);
    expect(screen.getByRole('heading', { level: 1, name: 'Quêtes' })).toBeInTheDocument();
    const bar = screen.getByRole('progressbar', { name: 'Gagne 30 XP' });
    expect(bar).toHaveAttribute('aria-valuenow', '20');
    expect(bar).toHaveAttribute('aria-valuemax', '30');
    expect(screen.getByTestId('quest-daily')).toHaveAttribute('data-status', 'progress');
    expect(screen.queryByRole('button', { name: /réclamer/i })).toBeNull();
    expect(screen.getAllByText(/temps restant/i).length).toBe(2);
  });

  it('lets the learner claim the daily reward once, with XP and an animation cue', () => {
    seedLearner({ xp: 40 });
    writeDaily({ day: today(), baseXp: 0 });
    renderApp('/quetes', [fixtureCourse]);
    const claim = screen.getByRole('button', { name: /réclamer \+20 xp/i });
    fireEvent.click(claim);
    expect(useLearner.getState().xp).toBe(60);
    expect(screen.getByRole('status')).toHaveTextContent('+20 XP');
    expect(screen.getByTestId('quest-daily')).toHaveAttribute('data-status', 'claimed');
    expect(screen.queryByRole('button', { name: /réclamer/i })).toBeNull();
    expect(readRewards().daily).toBe(today());
  });

  it('counts perfect lessons for the weekly quest and pays it out once', () => {
    seedLearner({
      xp: 0,
      lessonDone: {
        a: { score: 1, at: Date.now() },
        b: { score: 1, at: Date.now() },
        c: { score: 1, at: Date.now() },
      },
    });
    renderApp('/quetes', [fixtureCourse]);
    const weekly = screen.getByTestId('quest-weekly');
    expect(within(weekly).getByRole('progressbar', { name: 'Fais 3 leçons parfaites' })).toHaveAttribute('aria-valuenow', '3');
    fireEvent.click(within(weekly).getByRole('button', { name: /réclamer \+40 xp/i }));
    expect(useLearner.getState().xp).toBe(40);
    expect(readRewards().weekly).not.toBeNull();
  });

  it('lists upcoming quests as inactive', () => {
    renderApp('/quetes', [fixtureCourse]);
    const soon = screen.getAllByTestId('quest-soon');
    expect(soon).toHaveLength(2);
    expect(within(soon[0]!).getByText('Disponible dans 2 jours')).toBeInTheDocument();
    expect(within(soon[0]!).queryByRole('button')).toBeNull();
  });
});
