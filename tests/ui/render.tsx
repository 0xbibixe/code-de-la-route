import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import type { Course } from '../../src/content/schema';
import { createInitialState, type LearnerState } from '../../src/engine/types';
import { useLearner } from '../../src/store';
import { AppRoutes } from '../../src/App';
import { CoursesProvider } from '../../src/ui/hooks/useCourses';
import { PREF_KEYS } from '../../src/ui/lib/prefs';

afterEach(cleanup);

beforeAll(() => {
  // jsdom does not implement scrolling; AppLayout resets scroll on navigation.
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(PREF_KEYS.onboarded, '1');
  useLearner.setState(createInitialState());
});

export function seedLearner(patch: Partial<LearnerState>): void {
  useLearner.setState({ ...createInitialState(), ...patch });
}

export function renderApp(path: string, courses: Course[] = []) {
  return render(
    <CoursesProvider loader={() => courses}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </CoursesProvider>,
  );
}
