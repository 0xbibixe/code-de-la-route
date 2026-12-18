import { act, cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

type SceneModule = { default: ComponentType<SceneProps>; meta: { title: string; desc: string } };
const modules = import.meta.glob<SceneModule>('./exemples-*.tsx', { eager: true });

const REFS = [
  'exemples-stop-gros-plan',
  'exemples-parc-relais',
  'exemples-portiere-regard-epaule',
  'exemples-passage-pieton-nuit',
  'exemples-pluie-distance',
  'exemples-tunnel-entree',
  'exemples-autoroute-acceleration',
  'exemples-autoroute-panne-150m',
  'exemples-ambulance-chemin',
  'exemples-ecole-arret-bus',
  'exemples-feu-sas-cyclistes',
  'exemples-depassement-cycliste-ecart',
  'exemples-stationnement-voie-bus',
  'exemples-brouillard-feux',
  'exemples-verglas-freinage-doux',
  'exemples-tracteur-ligne-discontinue',
] as const;

const MIN_FONT = 11.5;

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('exemples scenes', () => {
  it('provides exactly the 16 expected scenes', () => {
    expect(Object.keys(modules).map((p) => p.replace(/^\.\//, '').replace('.tsx', '')).sort()).toEqual([...REFS].sort());
  });

  describe.each(REFS)('%s', (ref) => {
    const mod = modules[`./${ref}.tsx`]!;
    const Scene = mod.default;

    it('draws an accessible 360x240 svg whose desc is the scene meta', () => {
      const { container } = render(<Scene playing={false} />);
      const svg = container.querySelector('svg');
      expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
      expect(svg?.getAttribute('role')).toBe('img');
      expect(svg?.querySelector('title')?.textContent).toBe(mod.meta.title);
      expect(svg?.querySelector('desc')?.textContent).toBe(mod.meta.desc);
      expect(mod.meta.desc.length).toBeGreaterThan(40);
    });

    it('keeps every legend at 11.5 px or more', () => {
      const { container } = render(<Scene playing={false} />);
      const small = [...container.querySelectorAll('text')].filter((t) => !t.closest('[data-testid="sign"]') && Number(t.getAttribute('font-size')) < MIN_FONT);
      expect(small).toHaveLength(0);
    });

    it('shows its final frame and calls onEnd once under reduced motion', () => {
      reduced.value = true;
      const onEnd = vi.fn();
      const { container } = render(<Scene playing onEnd={onEnd} />);
      expect(onEnd).toHaveBeenCalledTimes(1);
      expect(container.querySelector('svg')?.getAttribute('data-reduced-motion')).toBe('true');
    });

    it('plays for between 4 and 8 seconds, ends once, without console error', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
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
      expect(error).not.toHaveBeenCalled();
    });
  });
});
