import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { FONT_FAMILY, palette, shade, type Pose } from './kit';

/**
 * Local drawing pieces shared by the "accidents-secours" scenes (lying victims, flames, call badge,
 * captions...). Composed from plain SVG because the kit has no first-aid primitives.
 */

const FADE_S = 0.25;
const SKIN = '#7a4b2a';

/** Fades its children in or out (instant under reduced motion). */
export function Fade({ visible, children }: { readonly visible: boolean; readonly children: ReactNode }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : FADE_S }}>
      {children}
    </motion.g>
  );
}

/** Repeating scale pulse while `active` and the scene is playing (chest compressions, flicker...). */
export function Pulse({
  active,
  children,
  to = 0.82,
  period = 0.55,
}: {
  readonly active: boolean;
  readonly children: ReactNode;
  readonly to?: number;
  readonly period?: number;
}): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const on = active && !reduced;
  return (
    <motion.g
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      animate={on ? { scale: [1, to, 1] } : { scale: 1 }}
      transition={on ? { duration: period, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
    >
      {children}
    </motion.g>
  );
}

export type CaptionTone = 'info' | 'danger' | 'ok' | 'warn';
const TONES: Record<CaptionTone, { stroke: string; fill: string }> = {
  info: { stroke: palette.gray, fill: palette.text },
  danger: { stroke: palette.red, fill: palette.redDark },
  ok: { stroke: palette.green, fill: '#2f7a00' },
  warn: { stroke: palette.gold, fill: '#8a6a00' },
};
const CHAR_W = 5.9;
const LINE_H = 14;

export interface CaptionProps {
  /** Centre of the pill. */
  readonly x: number;
  readonly y: number;
  readonly lines: readonly string[];
  readonly visible?: boolean;
  readonly tone?: CaptionTone;
  /** Coloured dot before the text (legend key). */
  readonly dot?: string;
  /** `left`: x is the left edge of the pill instead of its centre. */
  readonly anchor?: 'center' | 'left';
}

/** Legend pill, 11 px text, kept inside the frame. */
export function Caption({ x, y, lines, visible = true, tone = 'info', dot, anchor = 'center' }: CaptionProps): ReactNode {
  const longest = Math.max(...lines.map((l) => l.length));
  const w = longest * CHAR_W + 16 + (dot ? 12 : 0);
  const h = 8 + lines.length * LINE_H;
  const left = Math.min(Math.max(anchor === 'left' ? x : x - w / 2, 4), 356 - w);
  const top = y - h / 2;
  const c = TONES[tone];
  const textX = left + 8 + (dot ? 12 : 0);
  return (
    <Fade visible={visible}>
      <g data-testid="caption" data-visible={visible}>
        <rect x={left + 1} y={top + 2} width={w} height={h} rx={9} fill="#000" opacity={0.12} />
        <rect x={left} y={top} width={w} height={h} rx={9} fill={palette.white} stroke={c.stroke} strokeWidth={2} />
        {dot && <circle cx={left + 12} cy={y} r={4.5} fill={dot} stroke={palette.white} strokeWidth={1} />}
        {lines.map((line, i) => (
          <text
            key={line}
            x={textX}
            y={top + 4 + LINE_H * i + LINE_H / 2}
            dominantBaseline="central"
            fontSize={11}
            fontWeight={800}
            fill={c.fill}
            fontFamily={FONT_FAMILY}
          >
            {line}
          </text>
        ))}
      </g>
    </Fade>
  );
}

/** Person lying on the back, seen from above, head towards +x (use inside an Actor or a <g transform>). */
export function Lying({ color = palette.blue, pants = '#5b6b8c', scale = 0.85 }: { readonly color?: string; readonly pants?: string; readonly scale?: number }): ReactNode {
  return (
    <g transform={`scale(${scale})`} data-testid="victim">
      <rect x={-17} y={-5.2} width={14} height={4.4} rx={2.2} fill={pants} stroke={shade(pants, 0.25)} strokeWidth={0.8} />
      <rect x={-17} y={0.8} width={14} height={4.4} rx={2.2} fill={pants} stroke={shade(pants, 0.25)} strokeWidth={0.8} />
      <rect x={-6} y={-12.5} width={4} height={6.5} rx={2} fill={color} stroke={shade(color, 0.25)} strokeWidth={0.8} />
      <rect x={-6} y={6} width={4} height={6.5} rx={2} fill={color} stroke={shade(color, 0.25)} strokeWidth={0.8} />
      <rect x={-5} y={-8} width={15} height={16} rx={6} fill={color} stroke={shade(color, 0.25)} strokeWidth={0.9} />
      <circle cx={14.5} cy={0} r={4.6} fill={SKIN} stroke="#5a3519" strokeWidth={0.8} />
    </g>
  );
}

/** Static pose helper: an Actor that never moves still needs an `initial` pose. */
export const pose = (x: number, y: number, angle = 0): Pose => ({ x, y, angle });

/** Beige hard shoulder strip (accotement) along a straight road. */
export function Shoulder({ y, height = 24, x = 0, width = 360 }: { readonly y: number; readonly height?: number; readonly x?: number; readonly width?: number }): ReactNode {
  return <rect x={x} y={y} width={width} height={height} fill="#d8cfae" data-testid="shoulder" />;
}

/** Flames (and a flicker while `visible`). */
export function Flames({ x, y, visible, scale = 1 }: { readonly x: number; readonly y: number; readonly visible: boolean; readonly scale?: number }): ReactNode {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y}) scale(${scale})`} data-testid="flames">
        <Pulse active={visible} to={0.8} period={0.4}>
          <path d="M-9 4 C-10 -4 -4 -6 -4 -14 C0 -9 2 -8 2 -16 C8 -8 10 -2 8 5 C4 9 -5 9 -9 4 Z" fill={palette.orange} />
          <path d="M-4 5 C-5 -1 -1 -3 0 -9 C4 -4 5 0 3 5 C1 8 -3 8 -4 5 Z" fill={palette.gold} />
        </Pulse>
      </g>
    </Fade>
  );
}

/** Smoke cloud that grows with `level` (0 = none, 3 = large). */
export function Smoke({ x, y, level }: { readonly x: number; readonly y: number; readonly level: number }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const s = level <= 0 ? 0 : 0.45 + level * 0.3;
  return (
    <motion.g
      data-testid="smoke"
      initial={false}
      animate={{ opacity: level <= 0 ? 0 : 0.85, scale: s }}
      transition={{ duration: reduced ? 0 : 0.6 }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    >
      <g transform={`translate(${x} ${y})`}>
        <circle cx={0} cy={0} r={11} fill="#8f949c" />
        <circle cx={-10} cy={-9} r={9} fill="#a3a8af" />
        <circle cx={8} cy={-12} r={10} fill="#7e848c" />
        <circle cx={-2} cy={-20} r={9} fill="#b6bac0" />
        <circle cx={14} cy={-24} r={7} fill="#a3a8af" />
      </g>
    </motion.g>
  );
}

/** Phone call pill: handset glyph, waves, and a label such as "15 / 18 / 112". */
export function CallBadge({ x, y, label, visible }: { readonly x: number; readonly y: number; readonly label?: string; readonly visible: boolean }): ReactNode {
  const w = label ? label.length * CHAR_W + 34 : 26;
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y})`} data-testid="call-badge" data-visible={visible}>
        <rect x={-w / 2} y={-11} width={w} height={22} rx={11} fill={palette.green} stroke={palette.white} strokeWidth={2} />
        <g transform={`translate(${label ? -w / 2 + 14 : 0} 0)`}>
          <path d="M-4.2 -4.6 L-1.4 -5.2 L0.4 -1.6 L-1 -0.4 C0 1.6 1.4 3 3.4 4 L4.6 2.6 L8.2 4.4 L7.6 7.2 C4 8 -5 -1 -4.2 -4.6 Z" fill={palette.white} transform="translate(-2 -1.5) scale(0.95)" />
        </g>
        {label && (
          <text x={-w / 2 + 25} y={0.5} dominantBaseline="central" fontSize={11} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
            {label}
          </text>
        )}
      </g>
    </Fade>
  );
}

/** Warning triangle (red border, white centre) laid on the road, tip towards `angle`. */
export function WarningTriangle({ x, y, angle = 0, visible }: { readonly x: number; readonly y: number; readonly angle?: number; readonly visible: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="warning-triangle">
        <polygon points="-8,-8 -8,8 9,0" fill={palette.red} stroke={palette.white} strokeWidth={1} strokeLinejoin="round" />
        <polygon points="-4.6,-4.6 -4.6,4.6 4,0" fill={palette.white} />
        <circle cx={-1.2} cy={0} r={1.5} fill={palette.red} />
      </g>
    </Fade>
  );
}

/** Flash of impact. */
export function Flash({ x, y, visible, size = 1 }: { readonly x: number; readonly y: number; readonly visible: boolean; readonly size?: number }): ReactNode {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8;
    const r = i % 2 === 0 ? 15 : 7;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(' ');
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y}) scale(${size})`} data-testid="flash">
        <polygon points={pts} fill={palette.gold} stroke={palette.orange} strokeWidth={1.5} strokeLinejoin="round" />
      </g>
    </Fade>
  );
}

/** Stylised sitting/standing driver icon seen through the roof (head and shoulders). */
export function DriverIcon({ x, y, angle = 0, slumped = false, vest = false }: { readonly x: number; readonly y: number; readonly angle?: number; readonly slumped?: boolean; readonly vest?: boolean }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="driver-icon">
      <ellipse cx={0} cy={0} rx={2.8} ry={5.4} fill={vest ? palette.gold : palette.blue} stroke={shade(vest ? palette.gold : palette.blue, 0.3)} strokeWidth={0.8} />
      <circle cx={slumped ? 1.8 : 1.2} cy={slumped ? 2.6 : 0} r={2.9} fill={SKIN} stroke="#5a3519" strokeWidth={0.7} />
    </g>
  );
}

/** Small hand (skin disc with a sleeve) for first-aid gestures. */
export function Hand({ x, y, angle = 0 }: { readonly x: number; readonly y: number; readonly angle?: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x={-7} y={-2} width={7} height={4} rx={2} fill={palette.white} stroke={palette.gray} strokeWidth={0.8} />
      <ellipse cx={2} cy={0} rx={3.6} ry={3} fill={SKIN} stroke="#5a3519" strokeWidth={0.8} />
    </g>
  );
}

/** Red cross-out (forbidden) mark, centred on (x, y). */
export function CrossOut({ x, y, visible, size = 8 }: { readonly x: number; readonly y: number; readonly visible: boolean; readonly size?: number }): ReactNode {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y})`} data-testid="cross-out">
        <circle r={size + 3} fill={palette.white} opacity={0.4} />
        <circle r={size + 3} fill="none" stroke={palette.red} strokeWidth={2.4} />
        <line x1={-size * 0.7} y1={-size * 0.7} x2={size * 0.7} y2={size * 0.7} stroke={palette.red} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </Fade>
  );
}

/** Door panel hinged at (x, y): extends along +x (dir 1) or -x (dir -1); shown closed, then open at `angleOpen` degrees. */
export function Door({ x, y, open, length = 14, angleOpen = -65, dir = 1 }: { readonly x: number; readonly y: number; readonly open: boolean; readonly length?: number; readonly angleOpen?: number; readonly dir?: 1 | -1 }): ReactNode {
  const panel = <rect x={dir === 1 ? 0 : -length} y={-1.3} width={length} height={2.6} rx={1.3} fill={palette.white} stroke={palette.gray} strokeWidth={0.8} />;
  return (
    <g transform={`translate(${x} ${y})`} data-testid="door" data-open={open}>
      <Fade visible={!open}>{panel}</Fade>
      <Fade visible={open}>
        <g transform={`rotate(${angleOpen})`}>{panel}</g>
      </Fade>
    </g>
  );
}

/** Blood patch that grows with `level` (0 = none, 3 = large). */
export function Blood({ x, y, level }: { readonly x: number; readonly y: number; readonly level: number }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g
      data-testid="blood"
      initial={false}
      animate={{ opacity: level <= 0 ? 0 : 0.9, scale: level <= 0 ? 0.2 : 0.35 + level * 0.3 }}
      transition={{ duration: reduced ? 0 : 0.7 }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    >
      <g transform={`translate(${x} ${y})`}>
        <ellipse cx={0} cy={0} rx={9} ry={6.5} fill="#d6232f" />
        <ellipse cx={-6} cy={3} rx={4} ry={3} fill="#e8414b" />
        <circle cx={7} cy={-5} r={2.6} fill="#d6232f" />
      </g>
    </motion.g>
  );
}

/** Pair of overlapped hands, arms stretched along +x, pulsing while `active` (compressions). */
export function Compressions({ x, y, angle = 0, active }: { readonly x: number; readonly y: number; readonly angle?: number; readonly active: boolean }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="compressions">
      <Pulse active={active} to={0.8} period={0.3}>
        <rect x={-16} y={-3} width={16} height={6} rx={3} fill={palette.blue} stroke={shade(palette.blue, 0.25)} strokeWidth={0.8} />
        <ellipse cx={1} cy={0} rx={5} ry={4.4} fill={SKIN} stroke="#5a3519" strokeWidth={0.8} />
        <ellipse cx={2.5} cy={0} rx={3.6} ry={3.2} fill="#8c5a36" stroke="#5a3519" strokeWidth={0.6} />
      </Pulse>
    </g>
  );
}

/** Circular counter badge (numbers like 12, 30). */
export function CountBadge({ x, y, value, visible }: { readonly x: number; readonly y: number; readonly value: number; readonly visible: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y})`} data-testid="count-badge">
        <circle r={15} fill={palette.white} stroke={palette.green} strokeWidth={3} />
        <text textAnchor="middle" dominantBaseline="central" y={0.5} fontSize={14} fontWeight={800} fill={palette.text} fontFamily={FONT_FAMILY}>
          {value}
        </text>
      </g>
    </Fade>
  );
}

/** Rocks (wobbles) its children by `deg` degrees when `active` (a victim trying to get up). */
export function Wobble({ active, deg = -14, children }: { readonly active: boolean; readonly deg?: number; readonly children: ReactNode }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g
      style={{ transformBox: 'fill-box', transformOrigin: '30% 50%' }}
      animate={{ rotate: active && !reduced ? [0, deg, 0, deg * 0.8, 0] : 0 }}
      transition={{ duration: active && !reduced ? 1 : 0 }}
    >
      {children}
    </motion.g>
  );
}

/** Water: concentric ripples on a point plus a dashed jet coming from a bottle at `from`. */
export function WaterPour({ x, y, from, active }: { readonly x: number; readonly y: number; readonly from: readonly [number, number]; readonly active: boolean }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const flow = active && !reduced;
  return (
    <Fade visible={active}>
      <g data-testid="water-pour">
        <motion.line
          x1={from[0]}
          y1={from[1]}
          x2={x}
          y2={y}
          stroke="#7cd3fb"
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray="5 4"
          animate={{ strokeDashoffset: flow ? [0, -18] : 0 }}
          transition={flow ? { duration: 0.5, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        />
        <Pulse active={active} to={1.25} period={0.7}>
          <circle cx={x} cy={y} r={9} fill="#bfe9fd" opacity={0.55} />
          <circle cx={x} cy={y} r={5.5} fill="#7cd3fb" opacity={0.7} />
        </Pulse>
      </g>
    </Fade>
  );
}

/** Zoom on the action: world coordinates stay as drawn (360x240), `pt` maps a world point to the screen. */
export function makeZoom(cx: number, cy: number, k: number): { readonly transform: string; readonly pt: (x: number, y: number) => readonly [number, number] } {
  return {
    transform: `translate(180 120) scale(${k}) translate(${-cx} ${-cy})`,
    pt: (x, y) => [180 + (x - cx) * k, 120 + (y - cy) * k],
  };
}
