/**
 * Building blocks shared by the "signalisation" scenes (composed on top of the scene kit, which stays untouched):
 * streets with free geometry, legend tags, dimension marks, bike signals, level crossing, police officer...
 */
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { FONT_FAMILY, palette, SCENE_HEIGHT, SCENE_WIDTH } from './kit';

const MARK = 2;
const DASH = '10 9';

/* ------------------------------------------------------------------ streets */

export interface Axis {
  /** Coordinate of the axis: x for the vertical road, y for the horizontal one. */
  readonly at: number;
  /** Half width of the carriageway (default 30). */
  readonly hw?: number;
  readonly center?: 'dashed' | 'solid' | 'none';
  /** Extent along the axis (default: whole scene). */
  readonly from?: number;
  readonly to?: number;
}

type Span = readonly [number, number];

/** Remove the `cut` interval from [from, to]. */
function carve(from: number, to: number, cut: Span | null): Span[] {
  if (!cut || cut[1] <= from || cut[0] >= to) return [[from, to]];
  const out: Span[] = [];
  if (cut[0] > from) out.push([from, cut[0]]);
  if (cut[1] < to) out.push([cut[1], to]);
  return out;
}

function Edge({ vertical, at, spans, dashed = false }: { vertical: boolean; at: number; spans: readonly Span[]; dashed?: boolean }): ReactNode {
  return (
    <>
      {spans.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={vertical ? at : a}
          y1={vertical ? a : at}
          x2={vertical ? at : b}
          y2={vertical ? b : at}
          stroke={palette.white}
          strokeWidth={MARK}
          strokeDasharray={dashed ? DASH : undefined}
        />
      ))}
    </>
  );
}

const SIDEWALK = 5;

/** Vertical and/or horizontal road with sidewalks, edge lines and optional centre lines (no junction markings). */
export function Streets({ v, h }: { readonly v?: Axis; readonly h?: Axis }): ReactNode {
  const vw = v?.hw ?? 30;
  const hh = h?.hw ?? 30;
  const vFrom = v?.from ?? 0;
  const vTo = v?.to ?? SCENE_HEIGHT;
  const hFrom = h?.from ?? 0;
  const hTo = h?.to ?? SCENE_WIDTH;
  const hCut: Span | null = h ? [h.at - hh, h.at + hh] : null;
  const vCut: Span | null = v ? [v.at - vw, v.at + vw] : null;
  return (
    <g data-testid="streets">
      {v && <rect x={v.at - vw - SIDEWALK} y={vFrom} width={2 * (vw + SIDEWALK)} height={vTo - vFrom} fill={palette.sidewalk} />}
      {h && <rect x={hFrom} y={h.at - hh - SIDEWALK} width={hTo - hFrom} height={2 * (hh + SIDEWALK)} fill={palette.sidewalk} />}
      {v && <rect x={v.at - vw} y={vFrom} width={2 * vw} height={vTo - vFrom} fill={palette.asphalt} />}
      {h && <rect x={hFrom} y={h.at - hh} width={hTo - hFrom} height={2 * hh} fill={palette.asphalt} />}
      {v && (
        <>
          <Edge vertical at={v.at - vw + 1.5} spans={carve(vFrom, vTo, hCut)} />
          <Edge vertical at={v.at + vw - 1.5} spans={carve(vFrom, vTo, hCut)} />
          {v.center && v.center !== 'none' && <Edge vertical at={v.at} spans={carve(vFrom, vTo, hCut)} dashed={v.center === 'dashed'} />}
        </>
      )}
      {h && (
        <>
          <Edge vertical={false} at={h.at - hh + 1.5} spans={carve(hFrom, hTo, vCut)} />
          <Edge vertical={false} at={h.at + hh - 1.5} spans={carve(hFrom, hTo, vCut)} />
          {h.center && h.center !== 'none' && <Edge vertical={false} at={h.at} spans={carve(hFrom, hTo, vCut)} dashed={h.center === 'dashed'} />}
        </>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------- legends */

type Tone = 'white' | 'red' | 'green' | 'dark';

const TONES: Record<Tone, { bg: string; fg: string; border: string }> = {
  white: { bg: palette.white, fg: palette.text, border: palette.grayLight },
  red: { bg: palette.red, fg: palette.white, border: palette.redDark },
  green: { bg: palette.green, fg: palette.white, border: palette.greenDark },
  dark: { bg: palette.ink, fg: palette.white, border: palette.ink },
};

const CHAR_W = 6.7;
const LINE_H = 14.5;

/** Rounded legend label centred on (x, y). Text is 12 units (about 12 px at phone width). */
export function Tag({ x, y, lines, visible = true, tone = 'white' }: { x: number; y: number; lines: readonly string[]; visible?: boolean; tone?: Tone }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const t = TONES[tone];
  const w = Math.max(...lines.map((l) => l.length)) * CHAR_W + 16;
  const h = lines.length * LINE_H + 8;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }} data-testid="tag" data-visible={visible}>
      <rect x={x - w / 2} y={y - h / 2 + 2} width={w} height={h} rx={8} fill="#000" opacity={0.14} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill={t.bg} stroke={t.border} strokeWidth={2} />
      {lines.map((line, i) => (
        <text
          key={line}
          x={x}
          y={y - h / 2 + 4 + LINE_H * (i + 0.5)}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={12}
          fontWeight={700}
          fill={t.fg}
          fontFamily={FONT_FAMILY}
        >
          {line}
        </text>
      ))}
    </motion.g>
  );
}

/** Thin pointer from a tag to what it designates (dot on the target). */
export function Leader({ from, to, visible = true }: { from: readonly [number, number]; to: readonly [number, number]; visible?: boolean }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }} data-testid="leader">
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={palette.ink} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={to[0]} cy={to[1]} r={2.6} fill={palette.ink} stroke={palette.white} strokeWidth={1} />
    </motion.g>
  );
}

/** Vertical measure with arrow heads at both ends, drawn at x between y1 and y2. */
export function Measure({ x, y1, y2, visible = true }: { x: number; y1: number; y2: number; visible?: boolean }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const dir = y2 > y1 ? 1 : -1;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }} data-testid="measure">
      <line x1={x} y1={y1 + dir * 4} x2={x} y2={y2 - dir * 4} stroke={palette.ink} strokeWidth={1.8} />
      <polygon points={`${x},${y1} ${x - 3.5},${y1 + dir * 7} ${x + 3.5},${y1 + dir * 7}`} fill={palette.ink} />
      <polygon points={`${x},${y2} ${x - 3.5},${y2 - dir * 7} ${x + 3.5},${y2 - dir * 7}`} fill={palette.ink} />
    </motion.g>
  );
}

/** Two arrows going left and right of (x, y): "the driver looks both ways". */
export function GazeArrows({ x, y, visible }: { x: number; y: number; visible: boolean }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }} data-testid="gaze">
      <g transform={`translate(${x - 26} ${y})`} fill={palette.gold} stroke={palette.white} strokeWidth={1.4} strokeLinejoin="round">
        <path d="M-22 0 L-8 -9 V-4 H8 V4 H-8 V9 Z" />
      </g>
      <g transform={`translate(${x + 26} ${y})`} fill={palette.gold} stroke={palette.white} strokeWidth={1.4} strokeLinejoin="round">
        <path d="M22 0 L8 -9 V-4 H-8 V4 H8 V9 Z" />
      </g>
    </motion.g>
  );
}

/** Red cross badge: the manoeuvre shown is forbidden. */
export function ForbiddenMark({ x, y, visible }: { x: number; y: number; visible: boolean }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }} data-testid="forbidden">
      <circle cx={x} cy={y} r={11} fill={palette.red} stroke={palette.white} strokeWidth={2} />
      <path d={`M${x - 4.5} ${y - 4.5} L${x + 4.5} ${y + 4.5} M${x + 4.5} ${y - 4.5} L${x - 4.5} ${y + 4.5}`} stroke={palette.white} strokeWidth={3} strokeLinecap="round" />
    </motion.g>
  );
}

/* --------------------------------------------------------------------- signs */

/** Official panel from public/signs/<code>.svg on a short post. (x, y) = centre of the panel. */
export function SignPanel({ x, y, code, size = 26 }: { x: number; y: number; code: string; size?: number }): ReactNode {
  return (
    <g data-testid="sign-panel" data-code={code}>
      <rect x={x - 1} y={y + size / 2 - 2} width={2} height={7} fill={palette.gray} />
      <image href={`${import.meta.env.BASE_URL}signs/${code}.svg`} x={x - size / 2} y={y - size / 2} width={size} height={size} />
    </g>
  );
}

/* ------------------------------------------------------------- bike signals */

function BikeIcon({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={-3.4} cy={1.6} r={2} />
      <circle cx={3.4} cy={1.6} r={2} />
      <path d="M-3.4 1.6 L-0.8 -2 H2 L3.4 1.6 M-0.8 -2 L0.8 1.6 H-3.4" />
    </g>
  );
}

const OFF = '#3d4148';

/** R13c: three-lamp cycle signal (bike pictogram in each lamp). */
export function BikeLight({ x, y, state }: { x: number; y: number; state: 'red' | 'orange' | 'green' }): ReactNode {
  const lamps: readonly (readonly [string, number, 'red' | 'orange' | 'green'])[] = [
    [palette.red, -10, 'red'],
    [palette.orange, 0, 'orange'],
    [palette.green, 10, 'green'],
  ];
  return (
    <g transform={`translate(${x} ${y})`} data-testid="bike-light" data-state={state}>
      <rect x={-6.5} y={-17} width={13} height={34} rx={4} fill={palette.ink} />
      {lamps.map(([color, cy, name]) => (
        <g key={name}>
          {state === name && <circle cx={0} cy={cy} r={7.4} fill={color} opacity={0.3} />}
          <circle cx={0} cy={cy} r={4.2} fill={state === name ? color : OFF} />
          <BikeIcon x={0} y={cy} color={state === name ? palette.ink : '#59606a'} scale={0.55} />
        </g>
      ))}
    </g>
  );
}

/** R19: small flashing yellow signal with a bike and a right arrow. */
export function BikeArrowSignal({ x, y }: { x: number; y: number }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <g transform={`translate(${x} ${y})`} data-testid="r19-signal">
      <rect x={-10} y={-10} width={20} height={20} rx={4} fill={palette.ink} />
      <motion.g
        animate={reduced ? { opacity: 1 } : { opacity: [1, 0.2, 1] }}
        transition={reduced ? { duration: 0 } : { duration: 0.9, repeat: Infinity, ease: 'linear' }}
      >
        <circle r={8.4} fill={palette.gold} opacity={0.3} />
        <circle r={7} fill={palette.gold} />
        <BikeIcon x={-1.2} y={-1.4} color={palette.ink} scale={0.95} />
        <path d="M-3 4.4 H3.4 M1.4 2.4 L3.4 4.4 L1.4 6.4" fill="none" stroke={palette.ink} strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </g>
  );
}

/** Painted cycle lane (green strip, bike pictograms every `every` units, going up). */
export function BikeLane({ x, width = 18, y0, y1 }: { x: number; width?: number; y0: number; y1: number }): ReactNode {
  const marks: number[] = [];
  for (let y = y1 - 22; y > y0 + 8; y -= 64) marks.push(y);
  return (
    <g data-testid="bike-lane">
      <rect x={x} y={y0} width={width} height={y1 - y0} fill={palette.asphalt} />
      <rect x={x + 1} y={y0} width={width - 2} height={y1 - y0} fill={palette.green} opacity={0.7} />
      {marks.map((y) => (
        <g key={y} transform={`translate(${x + width / 2} ${y}) rotate(-90)`} opacity={0.95}>
          <BikeIcon x={0} y={0} color={palette.white} scale={1.25} />
        </g>
      ))}
    </g>
  );
}

/* ---------------------------------------------------------- level crossing */

/** Railway seen from above, crossing the whole scene horizontally at y. */
export function Rails({ y }: { y: number }): ReactNode {
  const ties: number[] = [];
  for (let x = 4; x < SCENE_WIDTH; x += 9) ties.push(x);
  return (
    <g data-testid="rails">
      <rect x={0} y={y - 13} width={SCENE_WIDTH} height={26} fill="#9a9086" />
      {ties.map((x) => (
        <rect key={x} x={x} y={y - 11} width={4} height={22} fill="#6e6258" />
      ))}
      <line x1={0} y1={y - 5} x2={SCENE_WIDTH} y2={y - 5} stroke="#d9dde2" strokeWidth={2.4} />
      <line x1={0} y1={y + 5} x2={SCENE_WIDTH} y2={y + 5} stroke="#d9dde2" strokeWidth={2.4} />
    </g>
  );
}

/** R24 signal: post with two red lamps flashing alternately. */
export function FlashingRedPair({ x, y }: { x: number; y: number }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const lamp = (cy: number, phase: number): ReactNode => (
    <motion.g
      animate={reduced ? { opacity: phase === 0 ? 1 : 0.35 } : { opacity: phase === 0 ? [1, 0.15, 1] : [0.15, 1, 0.15] }}
      transition={reduced ? { duration: 0 } : { duration: 1, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx={0} cy={cy} r={7} fill={palette.red} opacity={0.3} />
      <circle cx={0} cy={cy} r={4.3} fill={palette.red} />
    </motion.g>
  );
  return (
    <g transform={`translate(${x} ${y})`} data-testid="r24-light">
      <rect x={-7} y={-13} width={14} height={26} rx={5} fill={palette.ink} />
      <circle cx={0} cy={-6} r={4.3} fill={OFF} />
      <circle cx={0} cy={6} r={4.3} fill={OFF} />
      {lamp(-6, 0)}
      {lamp(6, 1)}
    </g>
  );
}

/** Half barrier: a striped arm hinged at (px, py). `down` swings it across the road (CSS transition, instant when reduced). */
export function HalfBarrier({ px, py, length, restAngle, down }: { px: number; py: number; length: number; restAngle: number; down: boolean }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const stripes = Math.round(length / 8);
  const tipAngle = restAngle + (down ? 90 : 0);
  return (
    <g transform={`translate(${px} ${py})`} data-testid="half-barrier" data-down={down}>
      <circle r={4.5} fill={palette.ink} />
      <g style={{ transform: `rotate(${tipAngle}deg)`, transformOrigin: '0px 0px', transition: reduced ? 'none' : 'transform 1.8s ease-in-out' }}>
        {Array.from({ length: stripes }, (_, i) => (
          <rect key={i} x={-2.2} y={4 + i * ((length - 4) / stripes)} width={4.4} height={(length - 4) / stripes} fill={i % 2 === 0 ? palette.red : palette.white} />
        ))}
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------- agent */

/** Police officer seen from above, arms stretched sideways. `turned` rotates him a quarter turn (CSS transition). */
export function Agent({ x, y, turned }: { x: number; y: number; turned: boolean }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <g transform={`translate(${x} ${y}) scale(1.35)`} data-testid="agent" data-turned={turned}>
      <g style={{ transform: `rotate(${turned ? 90 : 0}deg)`, transformOrigin: '0px 0px', transition: reduced ? 'none' : 'transform 0.7s ease-in-out' }}>
        <ellipse cx={0} cy={1.5} rx={30} ry={11} fill="#000" opacity={0.12} />
        <path d="M-9 0 H-27 M9 0 H27" stroke="#2f5fb3" strokeWidth={5.5} strokeLinecap="round" />
        <path d="M-17 0 H-21 M17 0 H21" stroke={palette.white} strokeWidth={5.8} />
        <circle cx={-28} cy={0} r={3.4} fill={palette.white} stroke="#c9ced6" strokeWidth={0.8} />
        <circle cx={28} cy={0} r={3.4} fill={palette.white} stroke="#c9ced6" strokeWidth={0.8} />
        <ellipse cx={0} cy={0} rx={11} ry={6.5} fill="#2f5fb3" stroke="#244a8c" strokeWidth={1.2} />
        <circle cx={0} cy={0} r={5.2} fill="#f2c9a0" />
        <circle cx={0} cy={0.3} r={4.4} fill="#2f5fb3" />
        <path d="M-4.4 0.3 A4.4 4.4 0 0 1 4.4 0.3" fill="none" stroke={palette.white} strokeWidth={1.2} />
        <rect x={-1.2} y={2.6} width={2.4} height={3.2} rx={1} fill="#244a8c" />
      </g>
    </g>
  );
}
