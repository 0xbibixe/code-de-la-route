import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import type { Course } from '../../src/content/schema';
import { createInitialState } from '../../src/engine/types';
import { useLearner } from '../../src/store';
import { createCourseStore, type CourseSource } from '../../src/ui/hooks/courseStore';
import { CoursesProvider } from '../../src/ui/hooks/useCourses';
import CoursePath from '../../src/ui/pages/CoursePath';
import LessonPage from '../../src/ui/pages/LessonPage';
import { COURSE_ROUTE, coursePath, LESSON_ROUTE, lessonPath } from '../../src/ui/player/routes';
import { fixtureCourse, FIXTURE_SLUG } from '../fixtures/course';

/** First load fails like an offline chunk fetch, the next ones succeed. */
function flakySource(): { source: CourseSource; load: ReturnType<typeof vi.fn> } {
  let calls = 0;
  const load = vi.fn((): Promise<Course> => {
    calls += 1;
    return calls === 1
      ? Promise.reject(new TypeError('Failed to fetch dynamically imported module'))
      : Promise.resolve(fixtureCourse);
  });
  return { source: { slugs: [FIXTURE_SLUG], load }, load };
}

function renderAt(path: string, source: CourseSource) {
  return render(
    <CoursesProvider store={createCourseStore(source)}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path={LESSON_ROUTE} element={<LessonPage />} />
          <Route path={COURSE_ROUTE} element={<CoursePath />} />
        </Routes>
      </MemoryRouter>
    </CoursesProvider>,
  );
}

let errorSpy: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  useLearner.setState(createInitialState());
  errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  errorSpy.mockRestore();
});

describe('course chunk load retry', () => {
  it('lesson page offers "Réessayer" after a failed load and recovers', async () => {
    const { source, load } = flakySource();
    renderAt(lessonPath(FIXTURE_SLUG, '0'), source);
    const retry = await screen.findByRole('button', { name: 'Réessayer' });
    expect(screen.getByText(/Contenu indisponible/)).toBeInTheDocument();
    fireEvent.click(retry);
    expect(await screen.findByTestId('lesson-player')).toBeInTheDocument();
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('course path shows an error with "Réessayer" instead of "en cours de préparation"', async () => {
    const { source } = flakySource();
    renderAt(coursePath(FIXTURE_SLUG), source);
    const retry = await screen.findByRole('button', { name: 'Réessayer' });
    expect(screen.queryByText(/en cours de préparation/)).not.toBeInTheDocument();
    fireEvent.click(retry);
    expect(await screen.findAllByTestId('lesson-node')).toHaveLength(fixtureCourse.lessons.length);
  });
});
