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
  const R = 9;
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
        <polygon points={`${to[0]},${to[1]} ${hx - uy * 4},${hy + ux * 4} ${hx + uy * 4},${hy - ux * 4}`} fill={color} />
      </g>
    );
  }
  return (
    <motion.g initial={false} animate={fade.animate} transition={fade.transition} data-testid="number-arrow" data-n={n} data-visible={visible}>
      {arrow}
      <circle cx={x} cy={y + 1.5} r={R} fill={shade(color, 0.25)} />
      <circle cx={x} cy={y} r={R} fill={color} stroke={palette.white} strokeWidth={1.6} />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={11.5} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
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

/** Speech/indication bubble (e.g. "Priorité a droite"). (x, y) is the tail tip, or the top centre when tail is none. */
export function Bubble({ x, y, lines, visible = true, tail = 'down', width = 116 }: BubbleProps): ReactNode {
  const fade = useFade(visible);
  const h = 8 + lines.length * 13;
  const top = tail === 'down' ? y - 8 - h : tail === 'up' ? y + 8 : y;
  return (
    <motion.g initial={false} animate={fade.animate} transition={fade.transition} data-testid="bubble" data-visible={visible}>
      <rect x={x - width / 2} y={top + 2} width={width} height={h} rx={9} fill="#000" opacity={0.12} />
      <rect x={x - width / 2} y={top} width={width} height={h} rx={9} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
      {tail === 'down' && <polygon points={`${x - 5},${top + h - 1} ${x + 5},${top + h - 1} ${x},${y}`} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} strokeLinejoin="round" />}
      {tail === 'up' && <polygon points={`${x - 5},${top + 1} ${x + 5},${top + 1} ${x},${y}`} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} strokeLinejoin="round" />}
      {tail !== 'none' && <rect x={x - 5.5} y={tail === 'down' ? top + h - 3 : top - 0.5} width={11} height={3.5} fill={palette.white} />}
      {lines.map((line, i) => (
        <text key={line} x={x} y={top + 6 + 13 * i + 6.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={palette.text} fontFamily={FONT_FAMILY}>
          {line}
        </text>
      ))}
    </motion.g>
  );
}
