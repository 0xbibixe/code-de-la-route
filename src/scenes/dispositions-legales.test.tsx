import { act, cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import course from '../content/courses/dispositions-legales.json';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

const modules = import.meta.glob<{ default: ComponentType<SceneProps> }>('./dispositions-legales-*.tsx', { eager: true });
const scenes = Object.entries(modules)
  .filter(([path]) => !path.endsWith('.test.tsx'))
  .map(([path, mod]) => [path.replace('./', '').replace('.tsx', ''), mod.default] as const);

const MIN_MS = 4000;
const MAX_MS = 8000;

function sceneRefs(node: unknown, found: Map<string, string> = new Map()): Map<string, string> {
  if (Array.isArray(node)) node.forEach((n) => sceneRefs(n, found));
  else if (node && typeof node === 'object') {
    const rec = node as Record<string, unknown>;
    const media = rec.media as { kind?: string; ref?: string; alt?: string } | undefined;
    if (media?.kind === 'scene' && media.ref && media.alt) found.set(media.ref, media.alt);
    Object.values(rec).forEach((v) => sceneRefs(v, found));
  }
  return found;
}
const refs = sceneRefs(course);

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('dispositions-legales scenes', () => {
  it('delivers the 14 scene specs', () => {
    expect(scenes).toHaveLength(14);
  });

  it.each(scenes)('%s is referenced by a question and described by its alt text', (name, Scene) => {
    expect(refs.has(name)).toBe(true);
    const { container } = render(<Scene playing={false} />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
    expect(container.querySelector('svg title')?.textContent?.trim().length).toBeGreaterThan(5);
    expect(container.querySelector('svg desc')?.textContent).toBe(refs.get(name));
  });

  it.each(scenes)('%s ends between 4 and 8 s', (_name, Scene) => {
    const onEnd = vi.fn();
    render(<Scene playing onEnd={onEnd} />);
    act(() => {
      vi.advanceTimersByTime(MIN_MS - 100);
    });
    expect(onEnd).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(MAX_MS - MIN_MS + 400);
    });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it.each(scenes)('%s calls onEnd at once and shows its legends with reduced motion', (_name, Scene) => {
    reduced.value = true;
    const onEnd = vi.fn();
    const { container } = render(<Scene playing onEnd={onEnd} />);
    expect(onEnd).toHaveBeenCalledTimes(1);
    const tags = [...container.querySelectorAll('[data-testid="tag"],[data-testid="bubble"]')];
    expect(tags.length).toBeGreaterThan(0);
    expect(tags.every((t) => t.getAttribute('data-visible') === 'true')).toBe(true);
  });
});
