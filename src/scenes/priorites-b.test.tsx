import { cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: true }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

/** Scenes 17-32 of docs/scenes/priorites-intersections.json (second half). */
const REFS = [
  'priorites-tram-arret',
  'priorites-depassement-virage',
  'priorites-depassement-velo-agglo',
  'priorites-depassement-droite',
  'priorites-velo-ligne-continue',
  'priorites-depassement-carrefour',
  'priorites-croisement-montagne',
  'priorites-pieton-tourne-droite',
  'priorites-piste-cyclable-droite',
  'priorites-zone-rencontre',
  'priorites-poids-lourds-50m',
  'priorites-stationnement-virage',
  'priorites-stationnement-passage-pieton',
  'priorites-gauche-face',
  'priorites-pn-depassement',
  'priorites-distance-90',
] as const;

const modules = import.meta.glob<{ default: ComponentType<SceneProps>; meta: { title: string; desc: string } }>('./priorites-*.tsx', {
  eager: true,
});

const load = (ref: string) => {
  const mod = modules[`./${ref}.tsx`];
  if (!mod) throw new Error(`missing scene ${ref}`);
  return mod;
};

beforeEach(() => {
  reduced.value = true;
});
afterEach(cleanup);

describe('priorites-b scenes', () => {
  it('covers the 16 expected scenes', () => {
    expect(REFS).toHaveLength(16);
    for (const ref of REFS) expect(modules[`./${ref}.tsx`], ref).toBeDefined();
  });

  describe.each(REFS)('%s', (ref) => {
    it('renders a 360x240 svg with a non-empty title and desc', () => {
      const Scene = load(ref).default;
      const { container } = render(<Scene playing={false} />);
      const svg = container.querySelector('svg');
      expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
      expect(svg?.querySelector('title')?.textContent?.trim().length).toBeGreaterThan(5);
      expect(svg?.querySelector('desc')?.textContent?.trim().length).toBeGreaterThan(20);
      expect(svg?.querySelector('title')?.textContent).toBe(load(ref).meta.title);
    });

    it('calls onEnd at once under reduced motion', () => {
      const Scene = load(ref).default;
      const onEnd = vi.fn();
      render(<Scene playing onEnd={onEnd} />);
      expect(onEnd).toHaveBeenCalledTimes(1);
    });

    it('renders with motion allowed (still frame at rest)', () => {
      reduced.value = false;
      const Scene = load(ref).default;
      const { container } = render(<Scene playing={false} />);
      expect(container.querySelector('svg')?.getAttribute('data-reduced-motion')).toBe('false');
    });
  });
});
