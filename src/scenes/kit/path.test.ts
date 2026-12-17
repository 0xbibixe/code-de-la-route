import { describe, expect, it } from 'vitest';
import { pathFrom, poseAt, polyline } from './path';

describe('path', () => {
  it('measures a polyline and samples position and heading', () => {
    const p = polyline([[0, 0], [100, 0], [100, 50]]);
    expect(p.length).toBeCloseTo(150);
    expect(poseAt(p, 50)).toMatchObject({ x: 50, y: 0, angle: 0 });
    const turned = poseAt(p, 125);
    expect(turned.x).toBeCloseTo(100);
    expect(turned.y).toBeCloseTo(25);
    expect(turned.angle).toBeCloseTo(90);
  });

  it('clamps the distance to both ends', () => {
    const p = polyline([[0, 0], [10, 0]]);
    expect(poseAt(p, -5).x).toBe(0);
    expect(poseAt(p, 99).x).toBe(10);
  });

  it('builds arcs whose length matches the circle and heading follows the tangent', () => {
    const p = pathFrom(100, 0).arc(0, 0, 100, 0, 90).build();
    expect(p.length).toBeCloseTo((Math.PI * 100) / 2, 0);
    const mid = poseAt(p, p.length / 2);
    expect(mid.x).toBeCloseTo(70.7, 0);
    expect(Math.abs(mid.angle - 135)).toBeLessThan(3);
    expect(p.d).toContain('A100 100');
  });

  it('supports curves and does not mutate the builder', () => {
    const base = pathFrom(0, 0);
    const a = base.line(10, 0);
    const b = base.curve(0, 10, 10, 10, 10, 0);
    expect(a.build().points).toHaveLength(2);
    expect(b.build().points.length).toBeGreaterThan(10);
    expect(base.build().points).toHaveLength(1);
  });

  it('handles a zero-length path', () => {
    expect(poseAt(pathFrom(5, 6).build(), 3)).toEqual({ x: 5, y: 6, angle: 0 });
  });
});
