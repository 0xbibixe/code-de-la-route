import { act, cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ComponentType } from 'react';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

interface SceneModule {
  default: ComponentType<SceneProps>;
  meta: { title: string; desc: string };
}

const IDS = [
  'priorites-croix-a-droite',
  'priorites-t-gauche',
  'priorites-sortie-chemin',
  'priorites-stop-deux-sens',
  'priorites-cedez-deux-sens',
  'priorites-apres-ab7',
  'priorites-giratoire-entree',
  'priorites-giratoire-2voies',
  'priorites-giratoire-pieton',
  'priorites-feu-rouge-ligne',
  'priorites-feu-jaune',
  'priorites-feu-jaune-clignotant',
  'priorites-feu-vert-pieton',
  'priorites-agent-feu-vert',
  'priorites-pompiers-ab6',
  'priorites-pn-barrieres',
  'priorites-pn-panne',
] as const;

const modules = import.meta.glob<SceneModule>(['./priorites-croix-a-droite.tsx', './priorites-t-gauche.tsx', './priorites-sortie-chemin.tsx', './priorites-stop-deux-sens.tsx', './priorites-cedez-deux-sens.tsx', './priorites-apres-ab7.tsx', './priorites-giratoire-entree.tsx', './priorites-giratoire-2voies.tsx', './priorites-giratoire-pieton.tsx', './priorites-feu-rouge-ligne.tsx', './priorites-feu-jaune.tsx', './priorites-feu-jaune-clignotant.tsx', './priorites-feu-vert-pieton.tsx', './priorites-agent-feu-vert.tsx', './priorites-pompiers-ab6.tsx', './priorites-pn-barrieres.tsx', './priorites-pn-panne.tsx'], { eager: true });
const load = (id: string): SceneModule => modules[`./${id}.tsx`] as SceneModule;

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe.each(IDS)('scene %s', (id) => {
  it('renders a 360x240 svg with a non-empty title and desc', () => {
    const { default: Scene, meta } = load(id);
    const { container } = render(<Scene playing={false} />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
    expect(svg?.querySelector('title')?.textContent?.trim()).toBeTruthy();
    expect(svg?.querySelector('desc')?.textContent?.trim().length).toBeGreaterThan(20);
    expect(svg?.querySelector('desc')?.textContent).toBe(meta.desc);
  });

  it('calls onEnd once in reduced motion and shows the final legends', () => {
    reduced.value = true;
    const { default: Scene } = load(id);
    const onEnd = vi.fn();
    const { container } = render(<Scene playing onEnd={onEnd} />);
    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(container.querySelector('[data-testid="me-car"]')).not.toBeNull();
  });

  it('calls onEnd after the animation has played', () => {
    const { default: Scene } = load(id);
    const onEnd = vi.fn();
    render(<Scene playing onEnd={onEnd} />);
    act(() => {
      vi.advanceTimersByTime(12000);
    });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });
});
