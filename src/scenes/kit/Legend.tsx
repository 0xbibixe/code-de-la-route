import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { FONT_FAMILY, palette, shade } from './theme';

const FADE_S = 0.25;

function useFade(visible: boolean): { animate: { opacity: number }; transition: { duration: number } } {
  const reduced = useReducedMotion() ?? false;
  return { animate: { opacity: visible ? 1 : 0 }, transition: { duration: reduced ? 0 : FADE_S } };
}

export interface NumberArrowProps {
  readonly x: number;
  readonly y: number;
  /** Order of passage shown in the badge (1, 2, 3...). */
  readonly n: number;
  /** Fade in/out (drive it with `useValue(tl, 'step', 0) >= n`). Default true. */
  readonly visible?: boolean;
  /** Optional arrow tip: the badge points at this spot. */
  readonly to?: readonly [number, number];
  readonly color?: string;
}

/** Numbered legend badge, optionally with an arrow to the vehicle or pedestrian it designates. */
export function NumberArrow({ x, y, n, visible = true, to, color = palette.green }: NumberArrowProps): ReactNode {
  const fade = useFade(visible);
  const R = 9.5;
  let arrow: ReactNode = null;
  if (to) {
    const dx = to[0] - x;
    const dy = to[1] - y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const sx = x + ux * R;
    const sy = y + uy * R;
    const hx = to[0] - ux * 6;
    const hy = to[1] - uy * 6;
    arrow = (
      <g>
        <line x1={sx} y1={sy} x2={hx} y2={hy} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
        <polygon points={`${to[0]},${to[1]} ${hx - uy * 4.5},${hy + ux * 4.5} ${hx + uy * 4.5},${hy - ux * 4.5}`} fill={color} stroke={color} strokeWidth={1} strokeLinejoin="round" />
      </g>
    );
  }
  return (
    <motion.g initial={false} animate={fade.animate} transition={fade.transition} data-testid="number-arrow" data-n={n} data-visible={visible}>
      {arrow}
      <circle cx={x} cy={y + 1.5} r={R} fill={shade(color, 0.25)} />
      <circle cx={x} cy={y} r={R} fill={color} stroke={palette.white} strokeWidth={1.6} />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
        {n}
      </text>
    </motion.g>
  );
}

export interface BubbleProps {
  readonly x: number;
  readonly y: number;
  readonly lines: readonly string[];
  readonly visible?: boolean;
  /** Tail direction: where the bubble points from its box. */
  readonly tail?: 'down' | 'up' | 'none';
  readonly width?: number;
}

const BUBBLE_FONT = 11.5;
const BUBBLE_LINE_H = 14;
const BUBBLE_PAD_X = 10;
const BUBBLE_MAX_W = 200;
const CHAR_W = 6.4; // average glyph width at BUBBLE_FONT, weight 700
const TAIL_HALF = 6;
const TAIL_LEN = 8;
const RADIUS = 10;

/** Bubble outline with its tail in one closed path (no seam), tail tip at (x, tipY). */
function bubblePath(x: number, left: number, right: number, top: number, bottom: number, tail: 'down' | 'up' | 'none', tipY: number): string {
  const r = RADIUS;
  const topEdge = tail === 'up' ? `H${x - TAIL_HALF}L${x} ${tipY}L${x + TAIL_HALF} ${top}H${right - r}` : `H${right - r}`;
  const bottomEdge = tail === 'down' ? `H${x + TAIL_HALF}L${x} ${tipY}L${x - TAIL_HALF} ${bottom}H${left + r}` : `H${left + r}`;
  return `M${left + r} ${top}${topEdge}Q${right} ${top} ${right} ${top + r}V${bottom - r}Q${right} ${bottom} ${right - r} ${bottom}${bottomEdge}Q${left} ${bottom} ${left} ${bottom - r}V${top + r}Q${left} ${top} ${left + r} ${top}Z`;
}

/**
 * Speech/indication bubble (e.g. "Priorite a droite"), text 11.5 px. (x, y) is the tail tip, or the top centre when tail
 * is none. The box widens past `width` when a line would not fit.
 */
export function Bubble({ x, y, lines, visible = true, tail = 'down', width = 116 }: BubbleProps): ReactNode {
  const fade = useFade(visible);
  const longest = Math.max(0, ...lines.map((l) => l.length));
  const w = Math.min(BUBBLE_MAX_W, Math.max(width, Math.ceil(longest * CHAR_W + 2 * BUBBLE_PAD_X)));
  const h = 10 + lines.length * BUBBLE_LINE_H;
  const top = tail === 'down' ? y - TAIL_LEN - h : tail === 'up' ? y + TAIL_LEN : y;
  const left = x - w / 2;
  const path = bubblePath(x, left, left + w, top, top + h, tail, y);
  return (
    <motion.g initial={false} animate={fade.animate} transition={fade.transition} data-testid="bubble" data-visible={visible}>
      <rect x={left + 1} y={top + 2.5} width={w} height={h} rx={RADIUS} fill="#000" opacity={0.12} />
      <path d={path} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} strokeLinejoin="round" />
      {lines.map((line, i) => (
        <text key={line} x={x} y={top + 5 + BUBBLE_LINE_H * i + BUBBLE_LINE_H / 2} textAnchor="middle" dominantBaseline="central" fontSize={BUBBLE_FONT} fontWeight={700} fill={palette.text} fontFamily={FONT_FAMILY}>
          {line}
        </text>
      ))}
    </motion.g>
  );
}
