import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import FeuPietonTourne from '../feu-pieton-tourne';
import PrioriteDroiteCroisement from '../priorite-droite-croisement';
import RondPointCedez from '../rond-point-cedez';
import { Gallery } from './Gallery';
import { Actor, Road, SceneFrame, drive, polyline, startPose, useTimeline, wait, Vehicle } from './index';

const reduced = vi.hoisted(() => ({ value: false }));
vi.mock('framer-motion', async (importActual) => ({
  ...(await importActual<typeof import('framer-motion')>()),
  useReducedMotion: () => reduced.value,
}));

const path = polyline([[10, 20], [110, 20]]);
const STEPS = [drive('car', path, 1000, 'linear'), wait(200)];

function Mini({ playing, onEnd }: { playing: boolean; onEnd?: () => void }) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title="Mini" desc="Une voiture avance." timeline={tl}>
      <Road layout="t" />
      <Actor id="car" initial={startPose(path)}>
        <Vehicle kind="car" />
      </Actor>
    </SceneFrame>
  );
}

const carTransform = (): string => screen.getByTestId('vehicle-car').parentElement?.getAttribute('transform') ?? '';

beforeEach(() => {
  reduced.value = false;
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('scene kit rendering', () => {
  it('exposes title and desc to screen readers', () => {
    render(<Mini playing={false} />);
    const svg = screen.getByRole('img', { name: /Mini/ });
    expect(svg.getAttribute('viewBox')).toBe('0 0 360 240');
    expect(svg.querySelector('title')?.textContent).toBe('Mini');
    expect(svg.querySelector('desc')?.textContent).toBe('Une voiture avance.');
  });

  it('moves the actor along its path and calls onEnd once', () => {
    const onEnd = vi.fn();
    render(<Mini playing onEnd={onEnd} />);
    expect(carTransform()).toContain('translate(10.00 20.00)');
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(carTransform()).toMatch(/translate\((5\d|6\d)\.\d+ 20\.00\) rotate\(0\.00\)/);
    expect(onEnd).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(carTransform()).toContain('translate(110.00 20.00)');
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('pauses when playing goes false and replays from 0 after the end', () => {
    const onEnd = vi.fn();
    const { rerender } = render(<Mini playing onEnd={onEnd} />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(onEnd).toHaveBeenCalledTimes(1);
    rerender(<Mini playing={false} onEnd={onEnd} />);
    rerender(<Mini playing onEnd={onEnd} />);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(carTransform()).toMatch(/translate\((1\d|2\d)\.\d+ 20\.00\)/);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(onEnd).toHaveBeenCalledTimes(2);
  });

  it('shows the final frame at once and ends immediately when motion is reduced', () => {
    reduced.value = true;
    const onEnd = vi.fn();
    render(<Mini playing onEnd={onEnd} />);
    expect(carTransform()).toContain('translate(110.00 20.00)');
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('img').getAttribute('data-reduced-motion')).toBe('true');
  });
});

describe('validation scenes', () => {
  const scenes = [
    ['priorite-droite-croisement', PrioriteDroiteCroisement],
    ['rond-point-cedez', RondPointCedez],
    ['feu-pieton-tourne', FeuPietonTourne],
  ] as const;

  it.each(scenes)('%s renders with title and desc and ends within 4-8 s', (_name, Scene) => {
    const onEnd = vi.fn();
    const { container } = render(<Scene playing onEnd={onEnd} />);
    expect(container.querySelector('svg title')?.textContent?.length).toBeGreaterThan(5);
    expect(container.querySelector('svg desc')?.textContent?.length).toBeGreaterThan(40);
    act(() => {
      vi.advanceTimersByTime(3900);
    });
    expect(onEnd).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(4200);
    });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it.each(scenes)('%s reduced motion shows all legends in the final frame', (_name, Scene) => {
    reduced.value = true;
    const { container } = render(<Scene playing={false} />);
    const badges = [...container.querySelectorAll('[data-testid="number-arrow"]')];
    expect(badges.length).toBeGreaterThanOrEqual(2);
    expect(badges.every((b) => b.getAttribute('data-visible') === 'true')).toBe(true);
  });
});

describe('Gallery', () => {
  it('renders every primitive', () => {
    const { container } = render(<Gallery />);
    expect(screen.getByTestId('scene-kit-gallery')).toBeTruthy();
    for (const id of ['road', 'crosswalk', 'sign', 'tree', 'building', 'zebra', 'bike-box', 'traffic-light']) {
      expect(container.querySelector(`[data-testid="${id}"]`), id).not.toBeNull();
    }
    expect(container.querySelectorAll('[data-testid^="vehicle-"]').length).toBeGreaterThanOrEqual(10);
    expect(container.querySelectorAll('[data-testid^="pedestrian-"]').length).toBeGreaterThanOrEqual(4);
  });
});
