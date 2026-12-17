import { describe, expect, it } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import { renderApp, seedLearner } from '../../../tests/ui/render';
import { fixtureCourse, FIXTURE_SLUG } from '../../../tests/fixtures/course';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const componentsCss = readFileSync(resolve(process.cwd(), 'src/styles/components.css'), 'utf8');

const cards = () => screen.getAllByRole('article');

describe('Catalogue', () => {
  it('Catalogue groups courses by track with counts', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const expected: Array<[RegExp, number]> = [
      [/^Fondamentaux/, 3],
      [/^Claude Code/, 2],
      [/^API & développeurs/, 4],
      [/^Agents & MCP/, 7],
      [/^Cloud \(Bedrock, Vertex\)/, 2],
      [/^AI Fluency/, 10],
      [/^Entreprise & équipes/, 2],
    ];
    for (const [name, count] of expected) {
      const region = screen.getByRole('region', { name });
      expect(within(region).getAllByRole('article')).toHaveLength(count);
      expect(within(region).getByText(`${count} cours`)).toBeInTheDocument();
    }
    expect(cards()).toHaveLength(30);
  });

  it('shows each track emblem with its state in words (locked, in progress, gold)', () => {
    seedLearner({
      lessonDone: { [`${FIXTURE_SLUG}.0`]: { score: 1, at: 1 } },
      achievements: ['track-api'],
    });
    renderApp('/catalogue', [fixtureCourse]);
    const emblem = (name: RegExp) => within(screen.getByRole('region', { name })).getByRole('img', { name: /^parcours/i });
    expect(emblem(/^Fondamentaux/)).toHaveAccessibleName(/verrouillé/);
    expect(emblem(/^Fondamentaux/)).toHaveAttribute('data-state', 'locked');
    expect(emblem(/^Claude Code/)).toHaveAttribute('data-state', 'unlocked');
    expect(emblem(/^API/)).toHaveAttribute('data-state', 'gold');
  });

  it("Catalogue filters by level and by 'avec quiz'", () => {
    renderApp('/catalogue', [fixtureCourse]);
    fireEvent.click(screen.getByRole('button', { name: 'Avancé' }));
    expect(cards()).toHaveLength(3);
    fireEvent.click(screen.getByRole('button', { name: 'Tous niveaux' }));
    fireEvent.click(screen.getByRole('checkbox', { name: /avec quiz officiel/i }));
    expect(cards()).toHaveLength(25);
    fireEvent.click(screen.getByRole('button', { name: 'Débutant' }));
    cards().forEach((c) => expect(within(c).getByText('Quiz officiel')).toBeInTheDocument());
  });

  it('text search narrows the list and shows an empty state', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const search = screen.getByRole('searchbox', { name: /rechercher un cours/i });
    fireEvent.change(search, { target: { value: 'amazon' } });
    expect(cards()).toHaveLength(1);
    // Accent-insensitive, and track names are searchable too.
    fireEvent.change(search, { target: { value: 'developpeurs' } });
    expect(cards().length).toBeGreaterThanOrEqual(4);
    fireEvent.change(search, { target: { value: 'zzzz' } });
    expect(screen.queryAllByRole('article')).toHaveLength(0);
    expect(screen.getByText(/aucun cours ne correspond à «\s*zzzz\s*».*orthographe/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /réinitialiser les filtres/i }));
    expect(cards()).toHaveLength(30);
  });

  it('track filter shows only that track and combines with search', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const track = screen.getByRole('combobox', { name: 'Parcours' });
    fireEvent.change(track, { target: { value: 'cloud' } });
    expect(cards()).toHaveLength(2);
    expect(screen.getAllByRole('region')).toHaveLength(1);
    expect(screen.getByRole('region', { name: /^Cloud/ })).toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox', { name: /rechercher un cours/i }), { target: { value: 'amazon' } });
    expect(cards()).toHaveLength(1);
    fireEvent.change(track, { target: { value: 'claude-code' } });
    expect(screen.getByText(/aucun cours ne correspond à «\s*amazon\s*».*autre parcours/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /réinitialiser les filtres/i }));
    expect(track).toHaveValue('tous');
    expect(cards()).toHaveLength(30);
  });

  it('course cards show duration, lesson count and coming-soon state', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const card = screen.getByRole('article', { name: 'Claude 101' });
    expect(within(card).getByText('2 h 30')).toBeInTheDocument();
    expect(within(card).getByText('13 leçons')).toBeInTheDocument();
    expect(within(card).getByText(/bientôt disponible/i)).toBeInTheDocument();
    const ready = screen.getByRole('article', { name: 'Claude Code 101' });
    expect(within(ready).getByText('0 sur 3 leçons')).toBeInTheDocument();
  });

  it('long title wraps (no horizontal scroll at 320px)', () => {
    renderApp('/catalogue', [fixtureCourse]);
    const long = screen.getByRole('heading', { name: /les cinq décisions qui façonnent/i });
    expect(long).toHaveClass('course-card__title');
    // jsdom has no layout engine: assert the wrapping contract in the stylesheet
    // (the Playwright pass checks scrollWidth at 320px on the real page).
    const rule = /\.course-card__title\s*\{([^}]*)\}/.exec(componentsCss)?.[1] ?? '';
    expect(rule).toMatch(/overflow-wrap:\s*anywhere/);
    expect(rule).not.toMatch(/white-space:\s*nowrap/);
    expect(rule).not.toMatch(/text-overflow/);
  });
});
