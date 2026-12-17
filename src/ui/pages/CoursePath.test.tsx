import { describe, expect, it } from 'vitest';
import { cleanup, screen, within } from '@testing-library/react';
import { renderApp, seedLearner } from '../../../tests/ui/render';
import { fixtureCourse, FIXTURE_SLUG } from '../../../tests/fixtures/course';
import { useLearner } from '../../store';
import { lessonPath } from '../player/routes';
import { forgetSeen } from '../motion/hooks';

const nodes = () => screen.getAllByTestId('lesson-node');
const states = () => nodes().map((n) => n.getAttribute('data-state'));

describe('CoursePath', () => {
  it('CoursePath renders one node per lesson and locks lesson N+1 until N done', () => {
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(nodes()).toHaveLength(3);
    expect(states()).toEqual(['available', 'locked', 'locked']);
    expect(within(nodes()[0]!).getByRole('link')).toHaveAttribute(
      'href',
      `/lecon/${FIXTURE_SLUG}/${FIXTURE_SLUG}.0`,
    );
    expect(within(nodes()[1]!).queryByRole('link')).toBeNull();
    expect(within(nodes()[1]!).getByText(/verrouillée/i)).toBeInTheDocument();
  });

  it('done and perfect lessons unlock the next one', () => {
    seedLearner({
      lessonDone: {
        [`${FIXTURE_SLUG}.0`]: { score: 1, at: 1 },
        [`${FIXTURE_SLUG}.1`]: { score: 0.6, at: 2 },
      },
    });
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(states()).toEqual(['gold', 'done', 'available']);
  });

  it('an unfinished theme shows the mock exam teaser, not the gold badge', () => {
    seedLearner({
      lessonDone: {
        [`${FIXTURE_SLUG}.0`]: { score: 1, at: 1 },
        [`${FIXTURE_SLUG}.1`]: { score: 1, at: 1 },
      },
    });
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(screen.getByRole('heading', { name: 'Examen blanc' })).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /thème terminé/i })).toBeNull();
    expect(useLearner.getState().coursePassed[FIXTURE_SLUG]).toBeUndefined();
  });

  it('a finished theme shows the gold badge', () => {
    seedLearner({ coursePassed: { [FIXTURE_SLUG]: 100 } });
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(screen.getByRole('img', { name: /thème terminé/i })).toBeInTheDocument();
  });

  it('lesson links use the player route helper', () => {
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(within(nodes()[0]!).getByRole('link')).toHaveAttribute('href', lessonPath(FIXTURE_SLUG, `${FIXTURE_SLUG}.0`));
  });

  it('a theme without content shows catalogue data and a preparation state', () => {
    renderApp('/cours/conducteur', [fixtureCourse]);
    expect(screen.getByRole('heading', { level: 1, name: 'Le conducteur' })).toBeInTheDocument();
    expect(screen.getByText(/contenu en cours de préparation/i)).toBeInTheDocument();
    expect(screen.queryAllByTestId('lesson-node')).toHaveLength(0);
  });

  it('unknown slug shows a not-found message', () => {
    renderApp('/cours/nope', []);
    expect(screen.getByText(/thème introuvable/i)).toBeInTheDocument();
  });

  it('pops a node unlocked since the last visit, never on first load', () => {
    forgetSeen();
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(nodes().filter((n) => n.hasAttribute('data-unlocking'))).toHaveLength(0);
    cleanup();
    seedLearner({ lessonDone: { [`${FIXTURE_SLUG}.0`]: { score: 0.8, at: 1 } } });
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(nodes().map((n) => n.hasAttribute('data-unlocking'))).toEqual([false, true, false]);
    // The node stays a working link with its state spelled out.
    expect(within(nodes()[1]!).getByRole('link')).toHaveAttribute('href', `/lecon/${FIXTURE_SLUG}/${FIXTURE_SLUG}.1`);
  });

  it('shows the track emblem in the course header and a proud mascot once passed', () => {
    seedLearner({ coursePassed: { [FIXTURE_SLUG]: 100 } });
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(screen.getByRole('img', { name: /parcours règles & réglementation : (terminé|en cours)/i })).toBeInTheDocument();
    expect(document.querySelector('.quiz [data-mood]')).toHaveAttribute('data-mood', 'proud');
  });
});
