import { describe, expect, it } from 'vitest';
import { polyline } from './path';
import { actorOpacityAt, actorPoseAt, at, blink, compile, drive, fade, lamp, lampOnAt, par, seq, set, valueAt, wait } from './timeline';

const line = polyline([[0, 0], [100, 0]]);
const home = { x: -5, y: -5, angle: 7 };

describe('timeline', () => {
  it('chains steps in sequence and runs par steps together', () => {
    const tl = compile([drive('a', line, 1000), wait(500), par(drive('b', line, 300), drive('c', line, 800))]);
    expect(tl.total).toBe(2300);
    expect(tl.segments.filter((s) => s.kind === 'drive').map((s) => [s.start, s.end])).toEqual([[0, 1000], [1500, 1800], [1500, 2300]]);
  });

  it('places `at` steps absolutely without moving the cursor, and counts them in total', () => {
    const tl = compile([at(4000, lamp('a', 'brake', 500)), wait(100)]);
    expect(tl.total).toBe(4500);
    expect(tl.segments[0]).toMatchObject({ start: 4000, end: 4500 });
  });

  it('evaluates poses with easing, before-start and after-end', () => {
    const tl = compile([wait(100), drive('a', line, 1000, 'linear')]);
    expect(actorPoseAt(tl, 'a', 50, home)).toBe(home);
    expect(actorPoseAt(tl, 'a', 600, home).x).toBeCloseTo(50);
    expect(actorPoseAt(tl, 'a', 9999, home).x).toBe(100);
    const eased = compile([drive('a', line, 1000, 'easeIn')]);
    expect(actorPoseAt(eased, 'a', 500, home).x).toBeCloseTo(25);
  });

  it('blinks lamps at the signal rate and holds steady lamps', () => {
    const tl = compile([par(blink('a', 'left', 1400), lamp('a', 'brake', 1400))]);
    expect(lampOnAt(tl, 'a', 'left', 10)).toBe(true);
    expect(lampOnAt(tl, 'a', 'left', 400)).toBe(false);
    expect(lampOnAt(tl, 'a', 'left', 750)).toBe(true);
    expect(lampOnAt(tl, 'a', 'brake', 400)).toBe(true);
    expect(lampOnAt(tl, 'a', 'brake', 1500)).toBe(false);
  });

  it('hazard lights both sides', () => {
    const tl = compile([blink('a', 'hazard', 1000)]);
    expect(lampOnAt(tl, 'a', 'left', 10)).toBe(true);
    expect(lampOnAt(tl, 'a', 'right', 10)).toBe(true);
  });

  it('fades chained from the initial opacity', () => {
    const tl = compile([fade('a', 0, 100), fade('a', 1, 100)]);
    expect(actorOpacityAt(tl, 'a', 50)).toBeCloseTo(0.5);
    expect(actorOpacityAt(tl, 'a', 100)).toBe(0);
    expect(actorOpacityAt(tl, 'a', 200)).toBe(1);
  });

  it('reads discrete values with the latest set winning', () => {
    const tl = compile([set('light', 'red'), wait(100), seq(set('light', 'green'))]);
    expect(valueAt(tl, 'light', 0, 'off')).toBe('red');
    expect(valueAt(tl, 'light', 100, 'off')).toBe('green');
    expect(valueAt(tl, 'missing', 100, 'off')).toBe('off');
  });
});
