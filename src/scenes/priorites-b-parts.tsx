/**
 * Local building blocks shared by the "priorites-b" scenes (legend captions, dimension lines,
 * highlighted candidate car, forbidden-overtaking marker, official sign image). Composed from the kit.
 */
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { FONT_FAMILY, palette, Vehicle } from './kit';

/** Lane centre lines of the default horizontal road (right-hand traffic). */
export const EAST_LANE_Y = 135;
export const WEST_LANE_Y = 105;
export const CAPTION_FONT = 11.5;
const CAPTION_LINE = 15;

type Point = readonly [number, number];

function useFade(visible: boolean): { animate: { opacity: number }; transition: { duration: number } } {
  const reduced = useReducedMotion() ?? false;
  return { animate: { opacity: visible ? 1 : 0 }, transition: { duration: reduced ? 0 : 0.25 } };
}

const TONE: Record<'ink' | 'bad' | 'good', string> = { ink: '#4b4b4b', bad: palette.red, good: palette.greenDark };

export interface CaptionProps {
  /** Horizontal centre. */
  readonly x: number;
  /** Top edge of the pill. */
  readonly y: number;
  readonly lines: readonly string[];
  readonly width?: number;
  readonly visible?: boolean;
  readonly tone?: 'ink' | 'bad' | 'good';
}

/** Legend pill (text 11.5 px, never smaller). */
export function Caption({ x, y, lines, width = 220, visible = true, tone = 'ink' }: CaptionProps): ReactNode {
  const fade = useFade(visible);
  const h = 8 + lines.length * CAPTION_LINE;
  const color = TONE[tone];
  return (
    <motion.g initial={false} animate={fade.animate} transition={fade.transition} data-testid="caption" data-visible={visible}>
      <rect x={x - width / 2} y={y + 2} width={width} height={h} rx={9} fill="#000" opacity={0.12} />
      <rect x={x - width / 2} y={y} width={width} height={h} rx={9} fill={palette.white} stroke={tone === 'ink' ? palette.grayLight : color} strokeWidth={2} />
      {lines.map((line, i) => (
        <text
          key={line}
          x={x}
          y={y + 4 + CAPTION_LINE * i + CAPTION_LINE / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={CAPTION_FONT}
          fontWeight={800}
          fill={color}
          fontFamily={FONT_FAMILY}
        >
          {line}
        </text>
      ))}
    </motion.g>
  );
}

export interface DimProps {
  readonly from: Point;
  readonly to: Point;
  readonly label: string;
  readonly visible?: boolean;
  /** Where the label pill sits (default: middle of the line). A leader joins it to the line. */
  readonly labelAt?: Point;
  /** Draw a tick every N units along the line (gauge). */
  readonly tickEvery?: number;
}

/** Dimension / gauge line with end caps and a label pill. */
export function Dim({ from, to, label, visible = true, labelAt, tickEvery }: DimProps): ReactNode {
  const fade = useFade(visible);
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const mid: Point = [from[0] + dx / 2, from[1] + dy / 2];
  const at = labelAt ?? mid;
  const cap = (p: Point, half: number): ReactNode => (
    <line x1={p[0] - uy * half} y1={p[1] + ux * half} x2={p[0] + uy * half} y2={p[1] - ux * half} />
  );
  const ticks: ReactNode[] = [];
  if (tickEvery) {
    for (let d = tickEvery; d < len - 1; d += tickEvery) ticks.push(<g key={d}>{cap([from[0] + ux * d, from[1] + uy * d], 4)}</g>);
  }
  const pillW = label.length * 6.8 + 14;
  const bars = (
    <>
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />
      {cap(from, 6)}
      {cap(to, 6)}
      {ticks}
    </>
  );
  return (
    <motion.g initial={false} animate={fade.animate} transition={fade.transition} data-testid="dim" data-visible={visible} strokeLinecap="round">
      <g stroke={palette.white} strokeWidth={5}>{bars}</g>
      <g stroke={palette.ink} strokeWidth={2}>{bars}</g>
      {labelAt && <line x1={mid[0]} y1={mid[1]} x2={at[0]} y2={at[1]} stroke={palette.ink} strokeWidth={1.5} />}
      <rect x={at[0] - pillW / 2} y={at[1] - 9} width={pillW} height={18} rx={9} fill={palette.white} stroke={palette.ink} strokeWidth={1.5} />
      <text x={at[0]} y={at[1]} textAnchor="middle" dominantBaseline="central" fontSize={CAPTION_FONT} fontWeight={800} fill={palette.ink} fontFamily={FONT_FAMILY}>
        {label}
      </text>
    </motion.g>
  );
}

/** The candidate's blue car (V), highlighted in yellow. Use inside an <Actor>. */
export function MeCar(): ReactNode {
  return (
    <>
      <rect x={-23} y={-13} width={46} height={26} rx={11} fill={palette.gold} opacity={0.6} />
      <Vehicle kind="car" color={palette.blue} />
    </>
  );
}

export interface ForbiddenPassProps {
  readonly from: Point;
  readonly to: Point;
  /** How far the dashed arrow bulges toward the top of the scene. */
  readonly lift?: number;
  readonly visible?: boolean;
}

/** Red dashed overtaking arrow crossed out: "do not overtake here". */
export function ForbiddenPass({ from, to, lift = 30, visible = true }: ForbiddenPassProps): ReactNode {
  const fade = useFade(visible);
  const cx = (from[0] + to[0]) / 2;
  const cy = Math.min(from[1], to[1]) - lift;
  const tx = to[0] - cx;
  const ty = to[1] - cy;
  const tl = Math.hypot(tx, ty) || 1;
  const hx = to[0] - (tx / tl) * 7;
  const hy = to[1] - (ty / tl) * 7;
  const ax = cx / 2 + (from[0] + to[0]) / 4; // quadratic bezier midpoint x
  const ay = from[1] / 4 + cy / 2 + to[1] / 4; // midpoint y
  return (
    <motion.g initial={false} animate={fade.animate} transition={fade.transition} data-testid="forbidden-pass" data-visible={visible}>
      <path d={`M${from[0]} ${from[1]} Q${cx} ${cy} ${hx} ${hy}`} fill="none" stroke={palette.red} strokeWidth={3.5} strokeDasharray="7 5" strokeLinecap="round" />
      <polygon points={`${to[0]},${to[1]} ${hx - (ty / tl) * 5},${hy + (tx / tl) * 5} ${hx + (ty / tl) * 5},${hy - (tx / tl) * 5}`} fill={palette.red} />
      <circle cx={ax} cy={ay} r={10} fill={palette.white} stroke={palette.red} strokeWidth={2.4} />
      <path d={`M${ax - 4.5} ${ay - 4.5} L${ax + 4.5} ${ay + 4.5} M${ax + 4.5} ${ay - 4.5} L${ax - 4.5} ${ay + 4.5}`} stroke={palette.red} strokeWidth={2.8} strokeLinecap="round" />
    </motion.g>
  );
}

export const signUrl = (code: string): string => `${import.meta.env.BASE_URL}signs/${code}.svg`;

/** Official catalogue sign (public/signs/<code>.svg) on a short post. (x, y) is the sign centre. */
export function RealSign({ code, x, y, size = 28 }: { code: string; x: number; y: number; size?: number }): ReactNode {
  return (
    <g data-testid="real-sign" data-code={code}>
      <rect x={x - 1} y={y + size / 2 - 2} width={2} height={7} fill={palette.gray} />
      <image href={signUrl(code)} x={x - size / 2} y={y - size / 2} width={size} height={size} />
    </g>
  );
}

/** Sidewalk strip (horizontal) along a road. */
export function Sidewalk({ y, height = 16 }: { y: number; height?: number }): ReactNode {
  return (
    <g>
      <rect x={0} y={y} width={360} height={height} fill={palette.sidewalk} />
      <rect x={0} y={y + (y < 120 ? height - 2 : 0)} width={360} height={2} fill="#bdbdbd" />
    </g>
  );
}
