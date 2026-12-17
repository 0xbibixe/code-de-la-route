import { describe, expect, it } from 'vitest';
import { cleanup, fireEvent, screen, within } from '@testing-library/react';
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

  it("CoursePath shows 'Passer le quiz officiel' link with target=_blank rel=noopener to course.url", () => {
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    const link = screen.getByRole('link', { name: /passer le quiz officiel/i });
    expect(link).toHaveAttribute('href', fixtureCourse.url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
    expect(link.getAttribute('rel')).toContain('noreferrer');
  });

  it('marking course passed shows gold badge', () => {
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(screen.queryByRole('img', { name: /quiz officiel réussi/i })).toBeNull();
    expect(screen.getByText(/rien n.est envoyé à anthropic/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /j.ai réussi le quiz officiel/i }));
    const sheet = screen.getByRole('dialog', { name: /tu as bien réussi le quiz officiel/i });
    expect(useLearner.getState().coursePassed[FIXTURE_SLUG]).toBeUndefined();
    fireEvent.click(within(sheet).getByRole('button', { name: /oui, je l.ai réussi/i }));
    expect(useLearner.getState().coursePassed[FIXTURE_SLUG]).toBe(100);
    expect(screen.getByRole('img', { name: /quiz officiel réussi/i })).toBeInTheDocument();
    expect(useLearner.getState().achievements).toContain('first-course');
    // Honest copy: the app cannot know whether a badge was issued on the official site.
    expect(screen.queryByText(/badge .*t.attend/i)).toBeNull();
    expect(screen.getByText(/si ce cours délivre un badge/i)).toBeInTheDocument();
  });

  it('the passed confirmation can be cancelled, and un-marking needs no confirmation', () => {
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    const toggle = screen.getByRole('button', { name: /j.ai réussi le quiz officiel/i });
    fireEvent.click(toggle);
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: /pas encore/i }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(useLearner.getState().coursePassed[FIXTURE_SLUG]).toBeUndefined();
    fireEvent.click(toggle);
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: /oui/i }));
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(toggle);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(useLearner.getState().coursePassed[FIXTURE_SLUG]).toBeUndefined();
  });

  it('lesson links use the player route helper', () => {
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(within(nodes()[0]!).getByRole('link')).toHaveAttribute('href', lessonPath(FIXTURE_SLUG, `${FIXTURE_SLUG}.0`));
  });

  it('a course without content shows catalogue data and a coming-soon state', () => {
    renderApp('/cours/claude-101', [fixtureCourse]);
    expect(screen.getByRole('heading', { level: 1, name: 'Claude 101' })).toBeInTheDocument();
    expect(screen.getByText(/contenu bientôt disponible/i)).toBeInTheDocument();
    expect(screen.queryAllByTestId('lesson-node')).toHaveLength(0);
    expect(screen.getByRole('link', { name: /passer le quiz officiel/i })).toBeInTheDocument();
  });

  it('a course without official quiz has no quiz link', () => {
    renderApp('/cours/introduction-to-subagents', []);
    expect(screen.queryByRole('link', { name: /passer le quiz officiel/i })).toBeNull();
  });

  it('unknown slug shows a not-found message', () => {
    renderApp('/cours/nope', []);
    expect(screen.getByText(/cours introuvable/i)).toBeInTheDocument();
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

  it('shows the track emblem in the course header and a proud Étincelle once passed', () => {
    seedLearner({ coursePassed: { [FIXTURE_SLUG]: 100 } });
    renderApp(`/cours/${FIXTURE_SLUG}`, [fixtureCourse]);
    expect(screen.getByRole('img', { name: /parcours claude code : (terminé|en cours)/i })).toBeInTheDocument();
    expect(document.querySelector('.quiz [data-mood]')).toHaveAttribute('data-mood', 'proud');
  });
});
