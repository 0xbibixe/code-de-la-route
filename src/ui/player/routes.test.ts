import { describe, expect, it } from 'vitest';
import { coursePath, HOME, lessonPath, LESSON_ROUTE } from './routes';

describe('routes', () => {
  it('builds the plan paths', () => {
    expect(HOME).toBe('/');
    expect(coursePath('conducteur')).toBe('/cours/conducteur');
    expect(lessonPath('conducteur', 'conducteur.2')).toBe('/lecon/conducteur/conducteur.2');
    expect(LESSON_ROUTE).toBe('/lecon/:slug/:lessonId');
  });
});
