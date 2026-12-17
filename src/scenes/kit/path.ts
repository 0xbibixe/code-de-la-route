/**
 * Pure path geometry (no DOM, works in jsdom): build a path from lines, arcs and curves, then
 * sample position and heading at any distance. Angles are in degrees, 0 = east, 90 = south
 * (SVG y axis points down).
 */

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Pose extends Point {
  /** Heading in degrees (0 = east, 90 = south). */
  readonly angle: number;
}

export interface Path {
  readonly points: readonly Point[];
  /** Cumulative length at each point (cumulative[0] = 0). */
  readonly cumulative: readonly number[];
  readonly length: number;
  /** SVG path data, to draw guides or debug overlays. */
  readonly d: string;
}

export interface PathBuilder {
  line(x: number, y: number): PathBuilder;
  /** Circular arc around (cx, cy); a line joins the current point to the arc start if needed. */
  arc(cx: number, cy: number, r: number, fromDeg: number, toDeg: number): PathBuilder;
  /** Cubic Bezier. */
  curve(c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number): PathBuilder;
  build(): Path;
}

const ARC_STEP_DEG = 3;
const CURVE_STEPS = 28;
const ARC_CHUNK_DEG = 90;
const EPSILON = 1e-6;

const toRad = (deg: number): number => (deg * Math.PI) / 180;
const fmt = (n: number): string => String(Math.round(n * 100) / 100);

function last(points: readonly Point[]): Point {
  return points[points.length - 1] as Point;
}

function same(a: Point, b: Point): boolean {
  return Math.abs(a.x - b.x) < EPSILON && Math.abs(a.y - b.y) < EPSILON;
}

interface State {
  readonly points: readonly Point[];
  readonly d: string;
}

function lineTo(state: State, x: number, y: number): State {
  const target = { x, y };
  if (same(last(state.points), target)) return state;
  return { points: [...state.points, target], d: `${state.d} L${fmt(x)} ${fmt(y)}` };
}

function arcTo(state: State, cx: number, cy: number, r: number, fromDeg: number, toDeg: number): State {
  const at = (deg: number): Point => ({ x: cx + r * Math.cos(toRad(deg)), y: cy + r * Math.sin(toRad(deg)) });
  const start = at(fromDeg);
  let next = lineTo(state, start.x, start.y);
  const sweep = toDeg >= fromDeg ? 1 : 0;
  const total = Math.abs(toDeg - fromDeg);
  const sign = toDeg >= fromDeg ? 1 : -1;
  const samples = Math.max(1, Math.ceil(total / ARC_STEP_DEG));
  const pts: Point[] = [];
  for (let i = 1; i <= samples; i += 1) pts.push(at(fromDeg + (sign * total * i) / samples));
  const chunks = Math.max(1, Math.ceil(total / ARC_CHUNK_DEG));
  let d = next.d;
  for (let i = 1; i <= chunks; i += 1) {
    const p = at(fromDeg + (sign * total * i) / chunks);
    d += ` A${fmt(r)} ${fmt(r)} 0 0 ${sweep} ${fmt(p.x)} ${fmt(p.y)}`;
  }
  next = { points: [...next.points, ...pts], d };
  return next;
}

function curveTo(state: State, c: readonly number[]): State {
  const [c1x, c1y, c2x, c2y, x, y] = c as [number, number, number, number, number, number];
  const p0 = last(state.points);
  const pts: Point[] = [];
  for (let i = 1; i <= CURVE_STEPS; i += 1) {
    const t = i / CURVE_STEPS;
    const u = 1 - t;
    pts.push({
      x: u * u * u * p0.x + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x,
      y: u * u * u * p0.y + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * y,
    });
  }
  const d = `${state.d} C${fmt(c1x)} ${fmt(c1y)} ${fmt(c2x)} ${fmt(c2y)} ${fmt(x)} ${fmt(y)}`;
  return { points: [...state.points, ...pts], d };
}

function finish(state: State): Path {
  const cumulative: number[] = [0];
  for (let i = 1; i < state.points.length; i += 1) {
    const a = state.points[i - 1] as Point;
    const b = state.points[i] as Point;
    cumulative.push((cumulative[i - 1] as number) + Math.hypot(b.x - a.x, b.y - a.y));
  }
  return { points: state.points, cumulative, length: cumulative[cumulative.length - 1] as number, d: state.d };
}

function wrap(state: State): PathBuilder {
  return {
    line: (x, y) => wrap(lineTo(state, x, y)),
    arc: (cx, cy, r, from, to) => wrap(arcTo(state, cx, cy, r, from, to)),
    curve: (...c) => wrap(curveTo(state, c)),
    build: () => finish(state),
  };
}

/** Start a path at (x, y). Chain `.line`, `.arc`, `.curve`, then `.build()`. */
export function pathFrom(x: number, y: number): PathBuilder {
  return wrap({ points: [{ x, y }], d: `M${fmt(x)} ${fmt(y)}` });
}

/** Straight polyline through the given points. */
export function polyline(points: readonly (readonly [number, number])[]): Path {
  const [first, ...rest] = points;
  if (!first) throw new Error('polyline needs at least one point');
  return rest.reduce<PathBuilder>((b, [x, y]) => b.line(x, y), pathFrom(first[0], first[1])).build();
}

/** Position and heading after travelling `distance` along the path (clamped to its ends). */
export function poseAt(path: Path, distance: number): Pose {
  const { points, cumulative, length } = path;
  const first = points[0] as Point;
  if (points.length < 2 || length <= 0) return { x: first.x, y: first.y, angle: 0 };
  const dist = Math.min(Math.max(distance, 0), length);
  let lo = 1;
  let hi = points.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if ((cumulative[mid] as number) < dist) lo = mid + 1;
    else hi = mid;
  }
  const a = points[lo - 1] as Point;
  const b = points[lo] as Point;
  const span = (cumulative[lo] as number) - (cumulative[lo - 1] as number);
  const k = span > 0 ? (dist - (cumulative[lo - 1] as number)) / span : 0;
  return {
    x: a.x + (b.x - a.x) * k,
    y: a.y + (b.y - a.y) * k,
    angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI,
  };
}

/** Pose at the start of a path (to place an actor before it moves). */
export function startPose(path: Path): Pose {
  return poseAt(path, 0);
}
