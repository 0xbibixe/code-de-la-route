import { cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import course from '../content/courses/autres-usagers.json';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

type SceneModule = { default: ComponentType<SceneProps>; meta?: { title: string; desc: string } };
const modules = import.meta.glob<SceneModule>('./autres-usagers-*.tsx', { eager: true });

const REFS = [
  'autres-usagers-pieton-intention',
  'autres-usagers-depasser-pieton',
  'autres-usagers-velo-nuit',
  'autres-usagers-double-sens-cyclable',
  'autres-usagers-ligne-continue-cycliste',
  'autres-usagers-sas-velo',
  'autres-usagers-portiere-cycliste',
  'autres-usagers-edpm-hors-agglo',
  'autres-usagers-inter-files',
  'autres-usagers-bus-arret',
  'autres-usagers-camion-angle-mort',
  'autres-usagers-vehicule-prioritaire',
  'autres-usagers-cavalier',
  'autres-usagers-engin-large-route-etroite',
  'autres-usagers-enfant-ballon',
  'autres-usagers-virage-droite-multi',
] as const;

/** Every `media.alt` of the course, by scene ref. */
function altByRef(node: unknown, acc: Map<string, string> = new Map()): Map<string, string> {
  if (Array.isArray(node)) node.forEach((n) => altByRef(n, acc));
  else if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    if (o.kind === 'scene' && typeof o.ref === 'string' && typeof o.alt === 'string') acc.set(o.ref, o.alt);
    Object.values(o).forEach((v) => altByRef(v, acc));
  }
  return acc;
}
const alts = altByRef(course);

beforeEach(() => {
  reduced.value = false;
});
afterEach(cleanup);

describe.each(REFS)('scene %s', (ref) => {
  const mod = modules[`./${ref}.tsx`];

  it('exists and is referenced by a question', () => {
    expect(mod?.default).toBeTypeOf('function');
    expect(alts.has(ref)).toBe(true);
  });

  it('draws a 360x240 svg with a non-empty title and desc matching the question alt', () => {
    const Scene = mod!.default;
    const { container } = render(<Scene playing={false} />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
    expect(svg?.querySelector('title')?.textContent?.trim()).toBeTruthy();
    const desc = svg?.querySelector('desc')?.textContent?.trim();
    expect(desc).toBeTruthy();
    expect(desc).toBe(alts.get(ref));
  });

  it('shows its final frame and calls onEnd under reduced motion', () => {
    reduced.value = true;
    const Scene = mod!.default;
    const onEnd = vi.fn();
    const { container } = render(<Scene playing onEnd={onEnd} />);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(container.querySelector('svg')?.getAttribute('data-reduced-motion')).toBe('true');
  });
});
