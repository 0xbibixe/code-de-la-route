import { act, cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import courses from '../content/courses/accidents-secours.json';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

interface SceneModule {
  readonly default: ComponentType<SceneProps>;
  readonly meta: { readonly title: string; readonly desc: string };
}

const modules = import.meta.glob<SceneModule>(['./accidents-secours-*.tsx', '!./accidents-secours-parts.tsx', '!./*.test.tsx'], { eager: true });
const scenes = Object.entries(modules).map(([path, mod]) => [path.replace('./', '').replace('.tsx', ''), mod] as const);

/** Every `media: { kind: 'scene' }` of the course, found by walking the JSON. */
function sceneMedia(node: unknown, found: { ref: string; alt: string }[] = []): { ref: string; alt: string }[] {
  if (Array.isArray(node)) node.forEach((n) => sceneMedia(n, found));
  else if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    if (o.kind === 'scene' && typeof o.ref === 'string') found.push({ ref: o.ref, alt: String(o.alt ?? '') });
    Object.values(o).forEach((v) => sceneMedia(v, found));
  }
  return found;
}

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('accidents-secours scenes', () => {
  it('delivers one scene file per scene used by the course', () => {
    const refs = [...new Set(sceneMedia(courses).map((m) => m.ref))].sort();
    expect(refs.length).toBe(14);
    expect(scenes.map(([name]) => name).sort()).toEqual(refs);
  });

  it.each(scenes)('%s has a title and a desc equal to the question alt text', (name, mod) => {
    const media = sceneMedia(courses).find((m) => m.ref === name);
    expect(media).toBeDefined();
    const { container } = render(<mod.default playing={false} />);
    const title = container.querySelector('svg title')?.textContent ?? '';
    const desc = container.querySelector('svg desc')?.textContent ?? '';
    expect(title.length).toBeGreaterThan(5);
    expect(desc.length).toBeGreaterThan(40);
    expect(desc).toBe(media?.alt);
    expect(container.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 360 240');
  });

  it.each(scenes)('%s plays between 4 and 8 seconds and ends once', (_name, mod) => {
    const onEnd = vi.fn();
    render(<mod.default playing onEnd={onEnd} />);
    act(() => {
      vi.advanceTimersByTime(3900);
    });
    expect(onEnd).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(4200);
    });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it.each(scenes)('%s calls onEnd at once with reduced motion and shows its final legends', (_name, mod) => {
    reduced.value = true;
    const onEnd = vi.fn();
    const { container } = render(<mod.default playing onEnd={onEnd} />);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(container.querySelector('svg')?.getAttribute('data-reduced-motion')).toBe('true');
    expect(container.querySelectorAll('[data-testid="caption"][data-visible="true"]').length).toBeGreaterThan(0);
  });
});
