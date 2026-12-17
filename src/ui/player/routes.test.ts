import { describe, expect, it } from 'vitest';
import { coursePath, HOME, lessonPath, LESSON_ROUTE } from './routes';

describe('routes', () => {
  it('builds the plan paths', () => {
    expect(HOME).toBe('/');
    expect(coursePath('claude-101')).toBe('/cours/claude-101');
    expect(lessonPath('claude-101', 'claude-101.2')).toBe('/lecon/claude-101/claude-101.2');
    expect(LESSON_ROUTE).toBe('/lecon/:slug/:lessonId');
  });
});
