import { act, cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

const modules = import.meta.glob<{ default: ComponentType<SceneProps> }>('./reglementation-generale-*.tsx', { eager: true });
const scenes = Object.entries(modules).filter(([path]) => !path.includes('.test')).map(([path, m]) => [path.replace('./', '').replace('.tsx', ''), m.default] as const);

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('reglementation-generale scenes', () => {
  it('ships the 13 scenes of the spec', () => {
    expect(scenes).toHaveLength(13);
  });

  it.each(scenes)('%s renders a titled, described 360x240 svg', (_name, Scene) => {
    const { container } = render(<Scene playing={false} />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
    expect(svg?.querySelector('title')?.textContent?.trim().length).toBeGreaterThan(0);
    expect(svg?.querySelector('desc')?.textContent?.trim().length).toBeGreaterThan(0);
  });

  it.each(scenes)('%s calls onEnd when motion is reduced', (_name, Scene) => {
    reduced.value = true;
    const onEnd = vi.fn();
    render(<Scene playing onEnd={onEnd} />);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it.each(scenes)('%s ends within 8.5 s when played', (_name, Scene) => {
    const onEnd = vi.fn();
    render(<Scene playing onEnd={onEnd} />);
    act(() => {
      vi.advanceTimersByTime(8600);
    });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });
});
