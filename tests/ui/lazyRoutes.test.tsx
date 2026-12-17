import { describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../../src/App';
import type { Course } from '../../src/content/schema';
import { createCourseStore } from '../../src/ui/hooks/courseStore';
import { CoursesProvider } from '../../src/ui/hooks/useCourses';
import { fixtureCourse, FIXTURE_SLUG } from '../fixtures/course';
import { seedLearner } from './render';

function deferredStore() {
  let resolve: (c: Course) => void = () => {};
  const load = vi.fn(() => new Promise<Course>((r) => (resolve = r)));
  const store = createCourseStore({ slugs: [FIXTURE_SLUG], load });
  return { store, load, resolve: (c: Course) => resolve(c) };
}

const renderWith = (store: ReturnType<typeof deferredStore>['store'], path: string) =>
  render(
    <CoursesProvider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </CoursesProvider>,
  );

describe('on-demand course loading', () => {
  it('lesson route shows a loading state, then the player once the chunk arrives', async () => {
    const d = deferredStore();
    renderWith(d.store, `/lecon/${FIXTURE_SLUG}/${FIXTURE_SLUG}.0`);
    expect(screen.getByText(/Chargement de la leçon/)).toBeInTheDocument();
    expect(d.load).toHaveBeenCalledWith(FIXTURE_SLUG);
    await act(async () => d.resolve(fixtureCourse));
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('locked deep link waits for content, then redirects to the course path', async () => {
    const d = deferredStore();
    renderWith(d.store, `/lecon/${FIXTURE_SLUG}/${FIXTURE_SLUG}.2`);
    await act(async () => d.resolve(fixtureCourse));
    expect(screen.getAllByTestId('lesson-node')).toHaveLength(3);
  });

  it('home renders from catalogue metadata and only loads the courses it shows', async () => {
    seedLearner({});
    const d = deferredStore();
    renderWith(d.store, '/');
    expect(screen.getByRole('progressbar', { name: /objectif du jour/i })).toBeInTheDocument();
    expect(screen.getByText(/Chargement des leçons/)).toBeInTheDocument();
    expect(d.load).toHaveBeenCalledTimes(1);
    await act(async () => d.resolve(fixtureCourse));
    expect(screen.getByRole('link', { name: /leçon 1 .*en cours/i })).toBeInTheDocument();
  });
});
