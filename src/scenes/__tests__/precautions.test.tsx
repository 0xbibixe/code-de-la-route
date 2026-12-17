import { act, cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SceneProps } from '../types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

type SceneModule = { default: ComponentType<SceneProps>; meta?: { title: string; desc: string } };
const modules = import.meta.glob<SceneModule>('../precautions-quittant-vehicule-*.tsx', { eager: true });
const courses = import.meta.glob<unknown>('../../content/courses/*.json', { eager: true, import: 'default' });

/** Every `alt` of a scene media, keyed by ref, across the course files. */
function sceneAlts(): Map<string, string> {
  const alts = new Map<string, string>();
  const walk = (node: unknown): void => {
    if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const media = (node as { media?: { kind?: string; ref?: string; alt?: string } }).media;
      if (media?.kind === 'scene' && media.ref && media.alt) alts.set(media.ref, media.alt);
      Object.values(node).forEach(walk);
    }
  };
  Object.values(courses).forEach(walk);
  return alts;
}

const refOf = (path: string): string => path.replace(/^.*\//, '').replace('.tsx', '');
const entries = Object.entries(modules).map(([path, mod]) => [refOf(path), mod] as const);
const alts = sceneAlts();

const EXPECTED = [
  'precautions-quittant-vehicule-arret-ou-stationnement', 'precautions-quittant-vehicule-enfant-soleil',
  'precautions-quittant-vehicule-panne-bau', 'precautions-quittant-vehicule-panne-virage',
  'precautions-quittant-vehicule-passage-pieton-5m', 'precautions-quittant-vehicule-portiere-cycliste',
  'precautions-quittant-vehicule-trottoir-livraison', 'precautions-quittant-vehicule-virage-visibilite',
];

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('précautions en quittant le véhicule scenes', () => {
  it('provides every scene referenced by a question', () => {
    expect(entries.map(([ref]) => ref).sort()).toEqual(EXPECTED);
    for (const ref of EXPECTED) expect(alts.has(ref)).toBe(true);
  });

  describe.each(entries)('%s', (ref, mod) => {
    const Scene = mod.default;

    it('has a non-empty title and a description equal to the question alt', () => {
      const { container } = render(<Scene playing={false} />);
      const svg = container.querySelector('svg');
      expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
      expect(svg?.querySelector('title')?.textContent?.trim()).toBeTruthy();
      const desc = svg?.querySelector('desc')?.textContent?.trim();
      expect(desc).toBeTruthy();
      expect(desc).toBe(alts.get(ref));
    });

    it('calls onEnd immediately with the final frame under reduced motion', () => {
      reduced.value = true;
      const onEnd = vi.fn();
      const { container } = render(<Scene playing onEnd={onEnd} />);
      expect(onEnd).toHaveBeenCalledTimes(1);
      expect(container.querySelector('svg')?.getAttribute('data-reduced-motion')).toBe('true');
    });

    it('plays for between 4 and 8 seconds, then ends once', () => {
      const onEnd = vi.fn();
      render(<Scene playing onEnd={onEnd} />);
      act(() => {
        vi.advanceTimersByTime(3900);
      });
      expect(onEnd).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(4300);
      });
      expect(onEnd).toHaveBeenCalledTimes(1);
    });
  });
});
