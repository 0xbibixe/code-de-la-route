import { act, cleanup, render } from '@testing-library/react';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AideStationnement, { meta as aideMeta } from './conducteur-aide-stationnement';
import Avertisseur, { meta as avertMeta } from './conducteur-avertisseur-agglo';
import Brouillard, { meta as brouMeta } from './conducteur-brouillard-pluie';
import Camions, { meta as camMeta } from './conducteur-camions-50m';
import Ethylotest, { meta as ethMeta } from './conducteur-controle-ethylotest';
import Salivaire, { meta as saliMeta } from './conducteur-controle-salivaire';
import CyclisteDepassement, { meta as cycMeta } from './conducteur-cycliste-depassement';
import CyclisteHorsAgglo, { meta as cycHorsMeta } from './conducteur-cycliste-hors-agglo';
import Tablette, { meta as tabMeta } from './conducteur-ecran-tablette';
import Enfant, { meta as enfMeta } from './conducteur-enfant-sans-retenue';
import Fatigue, { meta as fatMeta } from './conducteur-fatigue-aire';
import FeuxCroisement, { meta as feuxMeta } from './conducteur-feux-croisement-route';
import Soiree, { meta as soireeMeta } from './conducteur-soiree-cles';
import Telephone, { meta as telMeta } from './conducteur-telephone-main';
import type { SceneProps } from './types';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

interface Entry {
  readonly ref: string;
  readonly Scene: ComponentType<SceneProps>;
  readonly meta: { readonly title: string; readonly desc: string };
}

const SCENES: readonly Entry[] = [
  { ref: 'conducteur-controle-ethylotest', Scene: Ethylotest, meta: ethMeta },
  { ref: 'conducteur-soiree-cles', Scene: Soiree, meta: soireeMeta },
  { ref: 'conducteur-fatigue-aire', Scene: Fatigue, meta: fatMeta },
  { ref: 'conducteur-telephone-main', Scene: Telephone, meta: telMeta },
  { ref: 'conducteur-ecran-tablette', Scene: Tablette, meta: tabMeta },
  { ref: 'conducteur-aide-stationnement', Scene: AideStationnement, meta: aideMeta },
  { ref: 'conducteur-camions-50m', Scene: Camions, meta: camMeta },
  { ref: 'conducteur-feux-croisement-route', Scene: FeuxCroisement, meta: feuxMeta },
  { ref: 'conducteur-brouillard-pluie', Scene: Brouillard, meta: brouMeta },
  { ref: 'conducteur-enfant-sans-retenue', Scene: Enfant, meta: enfMeta },
  { ref: 'conducteur-avertisseur-agglo', Scene: Avertisseur, meta: avertMeta },
  { ref: 'conducteur-cycliste-depassement', Scene: CyclisteDepassement, meta: cycMeta },
  { ref: 'conducteur-cycliste-hors-agglo', Scene: CyclisteHorsAgglo, meta: cycHorsMeta },
  { ref: 'conducteur-controle-salivaire', Scene: Salivaire, meta: saliMeta },
];

const MIN_MS = 4000;
const MAX_MS = 8000;

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe.each(SCENES)('scene $ref', ({ Scene, meta }) => {
  it('renders a 360x240 svg with non-empty title and desc', () => {
    const { container } = render(<Scene playing={false} />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 360 240');
    expect(svg?.querySelector('title')?.textContent).toBe(meta.title);
    expect(svg?.querySelector('desc')?.textContent).toBe(meta.desc);
    expect(meta.title.trim()).not.toBe('');
    expect(meta.desc.trim().length).toBeGreaterThan(20);
  });

  it('calls onEnd once, after 4 to 8 seconds', () => {
    const onEnd = vi.fn();
    render(<Scene playing onEnd={onEnd} />);
    act(() => {
      vi.advanceTimersByTime(MIN_MS - 100);
    });
    expect(onEnd).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(MAX_MS - MIN_MS + 300);
    });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('jumps to the final frame and calls onEnd when reduced motion is on', () => {
    reduced.value = true;
    const onEnd = vi.fn();
    const { container } = render(<Scene playing onEnd={onEnd} />);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(container.querySelector('svg')?.getAttribute('data-reduced-motion')).toBe('true');
  });
});

describe('conducteur scenes set', () => {
  it('has one distinct title per scene', () => {
    expect(new Set(SCENES.map((s) => s.meta.title)).size).toBe(SCENES.length);
  });
});
