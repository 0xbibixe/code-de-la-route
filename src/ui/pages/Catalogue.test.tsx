import { describe, expect, it } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import { renderApp, seedLearner } from '../../../tests/ui/render';
import { fixtureCourse, FIXTURE_SLUG } from '../../../tests/fixtures/course';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const componentsCss = readFileSync(resolve(process.cwd(), 'src/styles/components.css'), 'utf8');

const cards = () => screen.getAllByRole('article');

describe('Catalogue', () => {
  it('groups themes by track with counts', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const expected: Array<[RegExp, number]> = [
      [/^Règles & réglementation/, 2],
      [/^Le conducteur/, 1],
      [/^Route & signalisation/, 3],
      [/^Les autres usagers/, 1],
      [/^Véhicule & environnement/, 4],
      [/^Accidents & secours/, 1],
    ];
    for (const [name, count] of expected) {
      const region = screen.getByRole('region', { name });
      expect(within(region).getAllByRole('article')).toHaveLength(count);
      expect(within(region).getByText(`${count} ${count > 1 ? 'thèmes' : 'thème'}`)).toBeInTheDocument();
    }
    expect(cards()).toHaveLength(12);
  });

  it('shows each track emblem with its state in words (locked, in progress, gold)', () => {
    seedLearner({
      lessonDone: { [`${FIXTURE_SLUG}.0`]: { score: 1, at: 1 } },
      achievements: ['track-secours'],
    });
    renderApp('/catalogue', [fixtureCourse]);
    const emblem = (name: RegExp) => within(screen.getByRole('region', { name })).getByRole('img', { name: /^parcours/i });
    expect(emblem(/^Le conducteur/)).toHaveAccessibleName(/verrouillé/);
    expect(emblem(/^Le conducteur/)).toHaveAttribute('data-state', 'locked');
    expect(emblem(/^Règles & réglementation/)).toHaveAttribute('data-state', 'unlocked');
    expect(emblem(/^Accidents & secours/)).toHaveAttribute('data-state', 'gold');
  });

  it('filters by level', () => {
    renderApp('/catalogue', [fixtureCourse]);
    fireEvent.click(screen.getByRole('button', { name: 'Intermédiaire' }));
    expect(cards()).toHaveLength(5);
    fireEvent.click(screen.getByRole('button', { name: 'Tous niveaux' }));
    expect(cards()).toHaveLength(12);
  });

  it('text search narrows the list and shows an empty state', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const search = screen.getByRole('searchbox', { name: /rechercher un thème/i });
    fireEvent.change(search, { target: { value: 'signalisation' } });
    expect(cards().length).toBeGreaterThanOrEqual(1);
    // Accent-insensitive, and track names are searchable too.
    fireEvent.change(search, { target: { value: 'vehicule' } });
    expect(cards().length).toBeGreaterThanOrEqual(4);
    fireEvent.change(search, { target: { value: 'zzzz' } });
    expect(screen.queryAllByRole('article')).toHaveLength(0);
    expect(screen.getByText(/aucun thème ne correspond à «\s*zzzz\s*».*orthographe/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /réinitialiser les filtres/i }));
    expect(cards()).toHaveLength(12);
  });

  it('track filter shows only that track and combines with search', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const track = screen.getByRole('combobox', { name: 'Parcours' });
    fireEvent.change(track, { target: { value: 'route' } });
    expect(cards()).toHaveLength(3);
    expect(screen.getAllByRole('region')).toHaveLength(1);
    fireEvent.change(screen.getByRole('searchbox', { name: /rechercher un thème/i }), { target: { value: 'priorites' } });
    expect(cards()).toHaveLength(1);
    fireEvent.change(track, { target: { value: 'secours' } });
    expect(screen.getByText(/aucun thème ne correspond à «\s*priorites\s*».*autre parcours/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /réinitialiser les filtres/i }));
    expect(track).toHaveValue('tous');
    expect(cards()).toHaveLength(12);
  });

  it('theme cards show the theme number, lessons progress and the preparation state', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const card = screen.getByRole('article', { name: 'Le conducteur' });
    expect(within(card).getByText('Thème 2')).toBeInTheDocument();
    expect(within(card).getByText(/contenu en cours de préparation/i)).toBeInTheDocument();
    const ready = screen.getByRole('article', { name: /^Dispositions légales/ });
    expect(within(ready).getByText('0 sur 3 leçons')).toBeInTheDocument();
  });

  it('long title wraps (no horizontal scroll at 320px)', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const long = screen.getByRole('heading', { name: /Éléments mécaniques|mécaniques et équipements/i });
    expect(long).toHaveClass('course-card__title');
    // jsdom has no layout engine: assert the wrapping contract in the stylesheet
    // (the Playwright pass checks scrollWidth at 320px on the real page).
    const rule = /\.course-card__title\s*\{([^}]*)\}/.exec(componentsCss)?.[1] ?? '';
    expect(rule).toMatch(/overflow-wrap:\s*anywhere/);
    expect(rule).not.toMatch(/white-space:\s*nowrap/);
    expect(rule).not.toMatch(/text-overflow/);
  });
});
