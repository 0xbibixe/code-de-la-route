import { act, cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ComponentType } from 'react';
import course from '../content/courses/equipements-securite.json';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

type SceneModule = { default: ComponentType<SceneProps> };
const modules = import.meta.glob<SceneModule>('./equipements-securite-*.tsx', { eager: true });
const scenes = Object.entries(modules)
  .map(([path, mod]) => ({ ref: path.replace('./', '').replace('.tsx', ''), mod }))
  .filter(({ ref }) => !ref.endsWith('-parts'));

/** Every `media: {kind:'scene'}` of the course, with its alt text. */
function sceneMedia(node: unknown, found: Map<string, string> = new Map()): Map<string, string> {
  if (Array.isArray(node)) node.forEach((n) => sceneMedia(n, found));
  else if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    if (o.kind === 'scene' && typeof o.ref === 'string' && typeof o.alt === 'string') found.set(o.ref, o.alt);
    Object.values(o).forEach((v) => sceneMedia(v, found));
  }
  return found;
}
// The course also reuses scenes of other themes (shared illustrations): only this theme's own scenes are checked here.
const ownRefs = new Set(scenes.map((s) => s.ref));
const courseScenes = new Map([...sceneMedia(course)].filter(([ref]) => ownRefs.has(ref)));

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('equipements-securite scenes', () => {
  it('delivers the 10 scenes of the specification, one per question media', () => {
    expect(scenes).toHaveLength(10);
    expect(courseScenes.size).toBe(10);
    for (const ref of courseScenes.keys()) expect(scenes.map((s) => s.ref)).toContain(ref);
  });

  describe.each(scenes)('$ref', ({ ref, mod }) => {
    const Scene = mod.default;

    it('renders a 360x240 svg with a title and the question alt as description', () => {
      const { container } = render(<Scene playing={false} />);
      const svg = container.querySelector('svg');
      expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
      expect(svg?.querySelector('title')?.textContent?.trim()).toBeTruthy();
      const desc = svg?.querySelector('desc')?.textContent?.trim();
      expect(desc).toBeTruthy();
      expect(desc).toBe(courseScenes.get(ref));
    });

    it('plays to the end (4-8 s) and calls onEnd once', () => {
      const onEnd = vi.fn();
      render(<Scene playing onEnd={onEnd} />);
      act(() => {
        vi.advanceTimersByTime(3600);
      });
      expect(onEnd).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(4600);
      });
      expect(onEnd).toHaveBeenCalledTimes(1);
    });

    it('calls onEnd at once with reduced motion and shows the final frame', () => {
      reduced.value = true;
      const onEnd = vi.fn();
      const { container } = render(<Scene playing onEnd={onEnd} />);
      act(() => {
        vi.advanceTimersByTime(50);
      });
      expect(onEnd).toHaveBeenCalledTimes(1);
      expect(container.querySelector('svg')?.getAttribute('data-reduced-motion')).toBe('true');
    });
  });
});
