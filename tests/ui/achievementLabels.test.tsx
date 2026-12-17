import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { ACHIEVEMENTS, achievementTitle } from '../../src/ui/lib/labels';
import { ResultScreen } from '../../src/ui/player/ResultScreen';
import { pressResultCta } from '../../src/ui/player/testHelpers';

afterEach(cleanup);

describe('achievement labels (single source)', () => {
  it('achievementTitle reads the shared ACHIEVEMENTS map, with the id as last resort', () => {
    expect(achievementTitle('first-lesson')).toBe(ACHIEVEMENTS['first-lesson']!.title);
    expect(achievementTitle('track-route')).toBe('Parcours Route & signalisation');
    expect(achievementTitle('mystery')).toBe('mystery');
  });

  it('the result screen shows human titles, never a raw track id', () => {
    render(
      <MemoryRouter>
        <ResultScreen
          practice={false}
          xp={20}
          correct={8}
          total={8}
          hearts={5}
          streak={1}
          newAchievements={['first-lesson', 'track-usagers']}
          backTo="/"
          onRetry={() => {}}
          reducedMotion
        />
      </MemoryRouter>,
    );
    // One screen per achievement, after the lesson, recap and XP screens.
    for (let i = 0; i < 3; i += 1) pressResultCta();
    expect(screen.getByText(ACHIEVEMENTS['first-lesson']!.title)).toBeInTheDocument();
    pressResultCta();
    expect(screen.getByText('Parcours Les autres usagers')).toBeInTheDocument();
    expect(screen.queryByText(/track-usagers|agents-mcp/)).not.toBeInTheDocument();
  });
});
