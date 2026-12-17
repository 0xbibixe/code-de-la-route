/**
 * Local helpers shared by the "priorités / intersections" scenes (first half). Composed only from the
 * scene kit: highlighted player car, readable caption, diamond signs, ring and Bezier point helpers.
 */
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { FONT_FAMILY, laneCoord, palette, polyline, Vehicle, VEHICLE_SPECS, type Path, type VehicleKind, type VehicleSignals } from './kit';

/** Lane centres: the y of E/W-bound traffic, the x of S/N-bound traffic (right-hand traffic). */
export const LANE_E = laneCoord('E');
export const LANE_W = laneCoord('W');
export const LANE_S = laneCoord('S');
export const LANE_N = laneCoord('N');

export const COLOR_ME = palette.blue;
export const COLOR_A = palette.red;
export const COLOR_B = palette.green;

/** The candidate's car (V): blue body inside a gold halo so it stays identifiable. */
export function MeCar({ kind = 'car', signals }: { kind?: VehicleKind; signals?: VehicleSignals }): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS[kind];
  return (
    <g data-testid="me-car">
      <rect x={-L / 2 - 4} y={-W / 2 - 4} width={L + 8} height={W + 8} rx={10} fill={palette.gold} opacity={0.35} />
      <rect x={-L / 2 - 4} y={-W / 2 - 4} width={L + 8} height={W + 8} rx={10} fill="none" stroke={palette.gold} strokeWidth={2.4} />
      <Vehicle kind={kind} color={COLOR_ME} {...(signals ? { signals } : {})} />
    </g>
  );
}

export interface CaptionProps {
  /** Horizontal centre. */
  readonly x: number;
  /** Top edge. */
  readonly y: number;
  readonly lines: readonly string[];
  readonly visible?: boolean;
  readonly width?: number;
}

const CAPTION_CHAR_W = 6.7;
const CAPTION_LINE_H = 15;

/** White caption box, text at 12 px (readable on a phone), fades in and out. */
export function Caption({ x, y, lines, visible = true, width }: CaptionProps): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const w = width ?? Math.ceil(Math.max(...lines.map((l) => l.length)) * CAPTION_CHAR_W + 20);
  const h = 10 + lines.length * CAPTION_LINE_H;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }} data-testid="caption" data-visible={visible}>
      <rect x={x - w / 2} y={y + 2} width={w} height={h} rx={9} fill="#000" opacity={0.12} />
      <rect x={x - w / 2} y={y} width={w} height={h} rx={9} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
      {lines.map((line, i) => (
        <text key={line} x={x} y={y + 5 + CAPTION_LINE_H * i + CAPTION_LINE_H / 2} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={700} fill={palette.text} fontFamily={FONT_FAMILY}>
          {line}
        </text>
      ))}
    </motion.g>
  );
}

/** Yellow diamond sign on a post: AB6 (priority road) or AB7 (end of priority road, with bars). */
export function DiamondSign({ x, y, ended = false, size = 24 }: { x: number; y: number; ended?: boolean; size?: number }): ReactNode {
  const k = size / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} data-testid={ended ? 'sign-ab7' : 'sign-ab6'}>
      <rect x={-1} y={9} width={2} height={8} fill={palette.gray} />
      <polygon points="0,-13 13,0 0,13 -13,0" fill={palette.ink} />
      <polygon points="0,-11.2 11.2,0 0,11.2 -11.2,0" fill={palette.white} />
      <polygon points="0,-8.6 8.6,0 0,8.6 -8.6,0" fill="#ffd100" />
      {ended && (
        <g stroke={palette.ink} strokeWidth={1.3}>
          <path d="M-6 3 L3 -6" />
          <path d="M-3 6 L6 -3" />
          <path d="M-8 0 L0 -8" />
        </g>
      )}
    </g>
  );
}

type XY = readonly [number, number];

/** Cubic Bezier sampled as a list of points (to chain into a polyline). */
export function bezierPoints(p0: XY, c1: XY, c2: XY, p1: XY, steps = 16): XY[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p1[0],
      u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p1[1],
    ] as XY;
  });
}

const rad = (deg: number): number => (deg * Math.PI) / 180;

/** Point on a circle around (cx, cy); angle in degrees, 0 = east, 90 = south. */
export function onCircle(cx: number, cy: number, r: number, deg: number): XY {
  return [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];
}

/** Points along a ring whose radius varies with the angle (to change lane smoothly). Angle goes from `from` to `to`. */
export function ringPoints(cx: number, cy: number, radiusAt: (deg: number) => number, from: number, to: number, stepDeg = 3): XY[] {
  const n = Math.max(1, Math.ceil(Math.abs(to - from) / stepDeg));
  return Array.from({ length: n + 1 }, (_, i) => {
    const deg = from + ((to - from) * i) / n;
    return onCircle(cx, cy, radiusAt(deg), deg);
  });
}

/** Smooth 0..1 ramp between two angles (works for decreasing angles too). */
export function smoothBetween(deg: number, a: number, b: number): number {
  const t = Math.min(Math.max((deg - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
}

export function pathOf(points: readonly XY[]): Path {
  return polyline(points);
}

/** Hatched wooden barrier arm (rail crossing), pivot at the origin, pointing along `angle`. */
export function BarrierArm({ x, y, angle, length }: { x: number; y: number; angle: number; length: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="barrier-arm">
      <line x1={0} y1={0} x2={length} y2={0} stroke={palette.white} strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={length} y2={0} stroke={palette.red} strokeWidth={5} strokeDasharray="7 7" />
      <circle r={4.5} fill={palette.ink} />
    </g>
  );
}

/** Ballast, sleepers and two rails running north-south at `x`. */
export function Railway({ x }: { x: number }): ReactNode {
  return (
    <g data-testid="railway">
      <rect x={x - 19} y={0} width={38} height={240} fill="#bdb5a8" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={i} x={x - 17} y={i * 10 + 3} width={34} height={3.2} fill="#8a6d4b" />
      ))}
      <line x1={x - 8} y1={0} x2={x - 8} y2={240} stroke="#6b7078" strokeWidth={2.6} />
      <line x1={x + 8} y1={0} x2={x + 8} y2={240} stroke="#6b7078" strokeWidth={2.6} />
    </g>
  );
}

/** Flashing-light unit: two red lamps lit alternately. */
export function RailLights({ x, y, phase }: { x: number; y: number; phase: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="rail-lights">
      <rect x={-17} y={-9} width={34} height={18} rx={5} fill={palette.ink} />
      {[0, 1].map((i) => (
        <g key={i}>
          <circle cx={i === 0 ? -8 : 8} cy={0} r={5.5} fill="#3d4148" />
          {phase === i && <circle cx={i === 0 ? -8 : 8} cy={0} r={7.5} fill={palette.red} opacity={0.35} />}
          {phase === i && <circle cx={i === 0 ? -8 : 8} cy={0} r={5} fill={palette.red} />}
        </g>
      ))}
    </g>
  );
}

/** Saint Andrew's cross: two crossed red and white boards on a post. */
export function SaintAndrewCross({ x, y }: { x: number; y: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="saint-andrew-cross">
      <rect x={-1} y={4} width={2} height={12} fill={palette.gray} />
      <g stroke={palette.red} strokeWidth={7} strokeLinecap="butt">
        <line x1={-11} y1={-11} x2={11} y2={11} />
        <line x1={-11} y1={11} x2={11} y2={-11} />
      </g>
      <g stroke={palette.white} strokeWidth={3.6}>
        <line x1={-10} y1={-10} x2={10} y2={10} />
        <line x1={-10} y1={10} x2={10} y2={-10} />
      </g>
    </g>
  );
}

