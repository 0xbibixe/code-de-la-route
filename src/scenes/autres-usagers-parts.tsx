/**
 * Local building blocks shared by the "autres usagers" scenes (captions, rulers, red crosses,
 * night overlay, headlight beams, horse, hatched zones...). Composed only from the scene kit.
 */
import { motion, useReducedMotion } from 'framer-motion';
import { useId, type ReactNode } from 'react';
import { at, FONT_FAMILY, palette, pathFrom, SCENE_HEIGHT, SCENE_WIDTH, set, shade, type Path, type Step } from './kit';

const FONT_SIZE = 11.5;
const LINE_HEIGHT = 14;
const CHAR_WIDTH = 6.4;
const FADE_S = 0.25;

/** Fades its children in and out (instant under reduced motion). */
export function Show({ visible, children }: { visible: boolean; children: ReactNode }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : FADE_S }} data-visible={visible}>
      {children}
    </motion.g>
  );
}

export type CaptionTone = 'info' | 'ok' | 'bad';
const TONE: Record<CaptionTone, string> = { info: palette.gray, ok: palette.green, bad: palette.red };

export interface CaptionProps {
  /** Centre x. */
  readonly x: number;
  /** Top y. */
  readonly y: number;
  readonly lines: readonly string[];
  readonly visible?: boolean;
  readonly tone?: CaptionTone;
}

/** Legend pill, 11.5 px text, sized to its longest line. */
export function Caption({ x, y, lines, visible = true, tone = 'info' }: CaptionProps): ReactNode {
  const longest = Math.max(...lines.map((l) => l.length));
  const width = Math.min(SCENE_WIDTH - 8, Math.round(longest * CHAR_WIDTH + 18));
  const height = 8 + LINE_HEIGHT * lines.length;
  return (
    <Show visible={visible}>
      <g data-testid="caption">
        <rect x={x - width / 2} y={y + 2} width={width} height={height} rx={9} fill="#000" opacity={0.12} />
        <rect x={x - width / 2} y={y} width={width} height={height} rx={9} fill={palette.white} stroke={TONE[tone]} strokeWidth={2} />
        {lines.map((line, i) => (
          <text key={line} x={x} y={y + 4 + LINE_HEIGHT * i + LINE_HEIGHT / 2 + 1} textAnchor="middle" dominantBaseline="central" fontSize={FONT_SIZE} fontWeight={700} fill={palette.text} fontFamily={FONT_FAMILY}>
            {line}
          </text>
        ))}
      </g>
    </Show>
  );
}

export interface RulerProps {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
  readonly visible?: boolean;
  readonly color?: string;
}

/** Measuring rule: a line with a tick at each end. */
export function Ruler({ x1, y1, x2, y2, visible = true, color = palette.gold }: RulerProps): ReactNode {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = (-(y2 - y1) / len) * 4;
  const ny = ((x2 - x1) / len) * 4;
  return (
    <Show visible={visible}>
      <g stroke={palette.ink} strokeWidth={4.2} strokeLinecap="round" opacity={0.35} data-testid="ruler">
        <line x1={x1} y1={y1} x2={x2} y2={y2} />
      </g>
      <g stroke={color} strokeWidth={2.2} strokeLinecap="round" data-testid="ruler">
        <line x1={x1} y1={y1} x2={x2} y2={y2} />
        <line x1={x1 - nx} y1={y1 - ny} x2={x1 + nx} y2={y1 + ny} />
        <line x1={x2 - nx} y1={y2 - ny} x2={x2 + nx} y2={y2 + ny} />
      </g>
    </Show>
  );
}

/** Red "forbidden" cross, centred on (x, y). */
export function RedCross({ x, y, size = 11, visible = true }: { x: number; y: number; size?: number; visible?: boolean }): ReactNode {
  const h = size / 2;
  return (
    <Show visible={visible}>
      <g data-testid="red-cross" strokeLinecap="round">
        <circle cx={x} cy={y} r={size} fill={palette.white} opacity={0.85} />
        <g stroke={palette.red} strokeWidth={4}>
          <line x1={x - h} y1={y - h} x2={x + h} y2={y + h} />
          <line x1={x - h} y1={y + h} x2={x + h} y2={y - h} />
        </g>
      </g>
    </Show>
  );
}

/** Translucent hazard patch (red by default). */
export function Danger({ x, y, w, h, visible = true, color = palette.red, round = 6, opacity = 0.42 }: { x: number; y: number; w: number; h: number; visible?: boolean; color?: string; round?: number; opacity?: number }): ReactNode {
  return (
    <Show visible={visible}>
      <rect data-testid="danger" x={x} y={y} width={w} height={h} rx={round} fill={color} opacity={opacity} stroke={color} strokeWidth={1.5} strokeDasharray="5 3" />
    </Show>
  );
}

/** Diagonal hatching inside a rectangle (blind spot areas). */
export function Hatch({ x, y, w, h, color = palette.orange, visible = true }: { x: number; y: number; w: number; h: number; color?: string; visible?: boolean }): ReactNode {
  const id = `${useId()}-hatch`;
  return (
    <Show visible={visible}>
      <defs>
        <pattern id={id} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={7} stroke={color} strokeWidth={3} />
        </pattern>
      </defs>
      <rect data-testid="hatch" x={x} y={y} width={w} height={h} rx={4} fill={`url(#${id})`} opacity={0.75} stroke={color} strokeWidth={1.5} />
    </Show>
  );
}

/** Darkens the whole scene (draw it after the road, before vehicles and lights). */
export function Night(): ReactNode {
  return <rect data-testid="night" width={SCENE_WIDTH} height={SCENE_HEIGHT} fill="#0b1633" opacity={0.6} />;
}

/** Headlight cone starting at the origin, pointing east. Place it at a vehicle's nose. */
export function Beam({ length = 70, spread = 17, color = '#fff6c2' }: { length?: number; spread?: number; color?: string }): ReactNode {
  const id = `${useId()}-beam`;
  return (
    <g data-testid="beam">
      <defs>
        <linearGradient id={id} x1={0} y1={0} x2={1} y2={0}>
          <stop offset="0" stopColor={color} stopOpacity={0.75} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={`0,-4 ${length},${-spread} ${length},${spread} 0,4`} fill={`url(#${id})`} />
    </g>
  );
}

/** Sidewalk strip with a curb line. */
export function Sidewalk({ x, y, w, h }: { x: number; y: number; w: number; h: number }): ReactNode {
  return <rect data-testid="sidewalk" x={x} y={y} width={w} height={h} fill={palette.sidewalk} stroke="#c4c4c4" strokeWidth={1.5} />;
}

/** Yellow warning cone, pointing east from the origin (rotate it with `angle`). */
export function AlertCone({ x, y, angle = 0, length = 40, visible = true }: { x: number; y: number; angle?: number; length?: number; visible?: boolean }): ReactNode {
  return (
    <Show visible={visible}>
      <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="alert-cone">
        <polygon points={`0,-3 ${length},-${length * 0.42} ${length},${length * 0.42} 0,3`} fill={palette.gold} opacity={0.5} stroke={palette.goldDark} strokeWidth={1.4} strokeDasharray="4 3" />
      </g>
    </Show>
  );
}

/** Horse and rider seen from above, facing east, centred on its origin. */
export function Horse({ color = '#8a5a2b' }: { color?: string }): ReactNode {
  return (
    <g data-testid="horse" transform="scale(1.3)">
      <path d="M-13 0 q-5 3 -8 8" fill="none" stroke={shade(color, 0.35)} strokeWidth={2.2} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={13} ry={5.6} fill={color} stroke={shade(color, 0.3)} strokeWidth={1} />
      <rect x={8} y={-2.6} width={12} height={5.2} rx={2.4} fill={color} stroke={shade(color, 0.3)} strokeWidth={1} />
      <ellipse cx={-1} cy={0} rx={3} ry={5.2} fill={palette.blue} stroke={shade(palette.blue, 0.3)} strokeWidth={0.9} />
      <circle cx={-0.5} cy={0} r={3} fill={palette.gold} stroke={shade(palette.gold, 0.3)} strokeWidth={0.8} />
    </g>
  );
}

export interface OvertakeShape {
  readonly from: number;
  /** Lane centre y (own lane) and y while passing. */
  readonly lane: number;
  readonly pass: number;
  /** x where the car starts leaving its lane / starts coming back. */
  readonly out: number;
  readonly back: number;
  readonly end: number;
}

/** Path of a car that leaves its lane, drives past an obstacle and comes back. */
export function overtakePath({ from, lane, pass, out, back, end }: OvertakeShape): Path {
  const k = 22;
  return pathFrom(from, lane)
    .line(out, lane)
    .curve(out + k, lane, out + k, pass, out + 2 * k, pass)
    .line(back, pass)
    .curve(back + k, pass, back + k, lane, back + 2 * k, lane)
    .line(end, lane)
    .build();
}

/** Alternating 0/1 values on `key` every `period` ms: drives blinking beacons and sound waves. */
export function ticks(key: string, totalMs: number, period: number): Step[] {
  return Array.from({ length: Math.ceil(totalMs / period) }, (_, i) => at(i * period, set(key, i % 2)));
}

/** Rear/front lights of a night cyclist, drawn in the cyclist's frame (facing east). */
export function CyclistLights(): ReactNode {
  return (
    <g data-testid="cyclist-lights">
      <Beam length={34} spread={9} />
      <circle cx={11} cy={0} r={3.4} fill="#fff" opacity={0.5} />
      <circle cx={11} cy={0} r={1.7} fill="#ffffff" />
      <circle cx={-11} cy={0} r={3.2} fill={palette.red} opacity={0.45} />
      <circle cx={-11} cy={0} r={1.6} fill={palette.red} />
    </g>
  );
}

/** Caption with a thin connector to the thing it names. */
export function Tag({ x, y, lines, to, visible = true, tone = 'info' }: CaptionProps & { to: readonly [number, number] }): ReactNode {
  const height = 8 + LINE_HEIGHT * lines.length;
  const fromY = to[1] > y ? y + height : y;
  return (
    <>
      <Show visible={visible}>
        <line x1={x} y1={fromY} x2={to[0]} y2={to[1]} stroke={palette.text} strokeWidth={1.6} strokeLinecap="round" />
        <circle cx={to[0]} cy={to[1]} r={2.6} fill={palette.text} />
      </Show>
      <Caption x={x} y={y} lines={lines} visible={visible} tone={tone} />
    </>
  );
}
