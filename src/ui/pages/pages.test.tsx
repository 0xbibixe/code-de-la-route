import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { demoCourse } from '../../../tests/fixtures/playerCourse';
import type { Course } from '../../content/schema';
import { createInitialState } from '../../engine/types';
import { useLearner } from '../../store/useLearner';
import { CoursesProvider } from '../hooks/useCourses';
import { coursePath, lessonPath, LESSON_ROUTE } from '../player/routes';
import LessonPage from './LessonPage';
import Review from './Review';

let courses: Course[] = [];

beforeEach(() => {
  courses = [];
  useLearner.setState({ ...createInitialState() });
});
afterEach(cleanup);

const withCourses = (ui: ReactNode) => <CoursesProvider loader={() => courses}>{ui}</CoursesProvider>;

const renderLesson = (path: string) =>
  render(
    withCourses(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path={LESSON_ROUTE} element={<LessonPage />} />
        </Routes>
      </MemoryRouter>,
    ),
  );

describe('LessonPage', () => {
  it('shows a friendly state when there is no content yet', () => {
    // A catalogue course whose content file does not exist yet.
    renderLesson(lessonPath('conducteur', '0'));
    expect(screen.getByText(/pas encore de contenu/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Retour/ })).toBeInTheDocument();
  });

  it('shows not-found for an unknown lesson', () => {
    courses = [demoCourse];
    renderLesson(lessonPath('demo', '42'));
    expect(screen.getByText(/Leçon introuvable/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Retour/ })).toHaveAttribute('href', coursePath('demo'));
  });

  it('shows not-found for an unknown course', () => {
    courses = [demoCourse];
    renderLesson(lessonPath('nope', '0'));
    expect(screen.getByText(/Cours introuvable/)).toBeInTheDocument();
  });

  it('renders the player for a known lesson (index or full id)', () => {
    courses = [demoCourse];
    renderLesson(lessonPath('demo', 'demo.0'));
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});

describe('Review', () => {
  it('review with nothing due shows empty state', () => {
    courses = [demoCourse];
    render(withCourses(<MemoryRouter><Review /></MemoryRouter>));
    expect(screen.getByText(/Rien à réviser/)).toBeInTheDocument();
  });

  it('builds a practice session from due questions', () => {
    courses = [demoCourse];
    const longAgo = Date.now() - 90 * 86_400_000;
    useLearner.setState({
      boxes: { 'demo.0.1': 1, 'demo.0.2': 1 },
      lastSeen: { 'demo.0.1': longAgo, 'demo.0.2': longAgo },
    });
    render(withCourses(<MemoryRouter><Review /></MemoryRouter>));
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(screen.getByText(/Révision/)).toBeInTheDocument();
  });
});
