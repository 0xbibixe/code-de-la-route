/**
 * Local helpers shared by the "dispositions legales" scenes (rain, night, labels, people, cabin view).
 * They only compose SVG and framer-motion; the kit itself is untouched.
 */
import { motion, useReducedMotion, type TargetAndTransition } from 'framer-motion';
import type { ReactNode } from 'react';
import { FONT_FAMILY, palette, SCENE_HEIGHT, SCENE_WIDTH, shade } from '../kit';

const FADE_S = 0.25;

function useFade(visible: boolean): { animate: { opacity: number }; transition: { duration: number } } {
  const reduced = useReducedMotion() ?? false;
  return { animate: { opacity: visible ? 1 : 0 }, transition: { duration: reduced ? 0 : FADE_S } };
}

/** True when ambient (looping) animation may run: scene playing and motion not reduced. */
export function useAmbient(playing: boolean): boolean {
  const reduced = useReducedMotion() ?? false;
  return playing && !reduced;
}

export interface TagProps {
  /** Centre of the label. */
  readonly x: number;
  readonly y: number;
  readonly lines: readonly string[];
  readonly visible?: boolean;
  readonly fill?: string;
  readonly textColor?: string;
  readonly stroke?: string;
  readonly fontSize?: number;
  readonly minWidth?: number;
}

/** Rounded label (counter, weight, caption...). Fades with `visible`. */
export function Tag({
  x,
  y,
  lines,
  visible = true,
  fill = palette.white,
  textColor = palette.text,
  stroke = palette.grayLight,
  fontSize = 11,
  minWidth = 0,
}: TagProps): ReactNode {
  const fade = useFade(visible);
  const lh = fontSize + 3;
  const longest = Math.max(...lines.map((l) => l.length));
  const w = Math.max(minWidth, longest * fontSize * 0.58 + 16);
  const h = lines.length * lh + 8;
  return (
    <motion.g initial={false} animate={fade.animate} transition={fade.transition} data-testid="tag" data-visible={visible}>
      <rect x={x - w / 2} y={y - h / 2 + 2} width={w} height={h} rx={8} fill="#000" opacity={0.14} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth={1.8} />
      {lines.map((line, i) => (
        <text
          key={line}
          x={x}
          y={y - h / 2 + 4 + lh * i + lh / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={fontSize}
          fontWeight={800}
          fill={textColor}
          fontFamily={FONT_FAMILY}
        >
          {line}
        </text>
      ))}
    </motion.g>
  );
}

/** Bottom (or top) legend stating the situation, as written in the brief. */
export function Caption({ text, y = 222, visible = true }: { text: string; y?: number; visible?: boolean }): ReactNode {
  return <Tag x={SCENE_WIDTH / 2} y={y} lines={[text]} fontSize={12} visible={visible} />;
}

export interface PersonProps {
  readonly color?: string;
  readonly hair?: string;
  readonly skin?: string;
  /** Police / gendarme cap colour. */
  readonly cap?: string;
  readonly scale?: number;
  /** Head turns left and right ("no"). */
  readonly swing?: boolean;
}

/** Top-down person facing east (+x): shoulders and head (with a nose so a head turn is visible). */
export function Person({ color = palette.blue, hair = '#5a3519', skin = '#f2c9a0', cap, scale = 1.4, swing = false }: PersonProps): ReactNode {
  return (
    <g transform={`scale(${scale})`} data-testid="person">
      <ellipse rx={3.4} ry={6.2} fill={color} stroke={shade(color, 0.28)} strokeWidth={0.9} />
      <motion.g
        initial={{ rotate: 0 }}
        animate={swing ? { rotate: [0, -42, 42, -42, 42, 0] } : { rotate: 0 }}
        transition={swing ? { duration: 1.3, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
      >
        <circle r={3.2} fill={hair} />
        <path d="M2.4 -1.2 L4.6 0 L2.4 1.2 Z" fill={skin} />
        {cap && (
          <g>
            <circle r={3.5} fill={cap} stroke={shade(cap, 0.3)} strokeWidth={0.6} />
            <rect x={2.6} y={-2} width={2.4} height={4} rx={1} fill={shade(cap, 0.4)} />
          </g>
        )}
      </motion.g>
    </g>
  );
}

/** Officer with an arm stretched forward (toward +x), hand at about (13 * size / 1.5, 2 * size / 1.5). */
export function Officer({ color = '#2b4a8a', cap = '#1c2f5a', size = 1.5 }: { color?: string; cap?: string; size?: number }): ReactNode {
  return (
    <g transform={`scale(${size / 1.5})`} data-testid="officer">
      <line x1={1} y1={3} x2={12} y2={2} stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={13} cy={2} r={1.9} fill="#f2c9a0" />
      <Person color={color} cap={cap} scale={1.5} />
    </g>
  );
}

/** Flashing blue/red glow over an emergency vehicle centred on (x, y). */
export function BeaconGlow({ x, y, active }: { x: number; y: number; active: boolean }): ReactNode {
  const pulse = (delay: number): TargetAndTransition =>
    active ? { opacity: [0.4, 0, 0.4], transition: { duration: 0.7, repeat: Infinity, ease: 'linear', delay } } : { opacity: 0.45, transition: { duration: 0 } };
  return (
    <g data-testid="beacon-glow" pointerEvents="none">
      <motion.circle cx={x} cy={y - 5} r={20} fill="#1cb0f6" initial={{ opacity: 0.45 }} animate={pulse(0)} />
      <motion.circle cx={x} cy={y + 5} r={20} fill="#ff4b4b" initial={{ opacity: 0 }} animate={pulse(0.35)} />
    </g>
  );
}

const DROPS = Array.from({ length: 64 }, (_, i) => ({
  x: (i * 37 + (i % 5) * 11 + i * 3) % SCENE_WIDTH,
  y: (i * 53) % SCENE_HEIGHT,
  dur: 0.7 + (i % 4) * 0.12,
  delay: (i % 7) * 0.11,
}));

/** Falling rain over the whole scene (static drops when `active` is false). */
export function Rain({ active }: { active: boolean }): ReactNode {
  return (
    <g data-testid="rain" pointerEvents="none">
      <rect width={SCENE_WIDTH} height={SCENE_HEIGHT} fill="#4a5a6c" opacity={0.2} />
      {DROPS.map((d, i) => (
        <motion.line
          key={i}
          x1={d.x}
          y1={-10}
          x2={d.x - 3}
          y2={-1}
          stroke="#e6f3ff"
          strokeWidth={1.4}
          strokeLinecap="round"
          opacity={0.75}
          initial={{ y: d.y }}
          animate={active ? { y: [-12, SCENE_HEIGHT + 12] } : { y: d.y }}
          transition={active ? { duration: d.dur, repeat: Infinity, ease: 'linear', delay: d.delay } : { duration: 0 }}
        />
      ))}
    </g>
  );
}

/** Darkens everything drawn before it (road, scenery); draw vehicles, lights and labels after. */
export function NightOverlay(): ReactNode {
  return <rect width={SCENE_WIDTH} height={SCENE_HEIGHT} fill="#0b1230" opacity={0.52} data-testid="night" />;
}

/** Sidewalk strips along a one-lane-per-direction road (road spans y 90..150). */
export function Sidewalks(): ReactNode {
  return (
    <g data-testid="sidewalks">
      <rect x={0} y={68} width={SCENE_WIDTH} height={22} fill={palette.sidewalk} />
      <rect x={0} y={150} width={SCENE_WIDTH} height={22} fill={palette.sidewalk} />
    </g>
  );
}

/** Wide asphalt with dashed lines that slide west while `active` (car seen in a cabin cut-away). */
export function ScrollRoad({ active }: { active: boolean }): ReactNode {
  const lineY = [22, 218];
  return (
    <g data-testid="scroll-road">
      <rect width={SCENE_WIDTH} height={SCENE_HEIGHT} fill={palette.asphalt} />
      {lineY.map((y) => (
        <motion.line
          key={y}
          x1={0}
          y1={y}
          x2={SCENE_WIDTH}
          y2={y}
          stroke={palette.white}
          strokeWidth={3}
          strokeDasharray="22 18"
          initial={{ strokeDashoffset: 0 }}
          animate={active ? { strokeDashoffset: [0, 40] } : { strokeDashoffset: 0 }}
          transition={active ? { duration: 0.55, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        />
      ))}
    </g>
  );
}

/** Car body seen from above with a see-through roof: x 80..280, y 66..174, heading east. */
export function CabinShell({ color = '#cfd6dc' }: { color?: string }): ReactNode {
  return (
    <g data-testid="cabin-shell">
      {[
        [112, 58],
        [112, 170],
        [222, 58],
        [222, 170],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={30} height={9} rx={3} fill={palette.ink} />
      ))}
      <rect x={80} y={66} width={200} height={108} rx={30} fill={color} stroke={shade(color, 0.3)} strokeWidth={2.5} />
      <rect x={116} y={72} width={130} height={96} rx={14} fill={palette.white} opacity={0.45} stroke={palette.white} strokeWidth={1.5} />
      <path d="M246 74 Q262 120 246 166" fill="none" stroke={shade(color, 0.3)} strokeWidth={2.5} />
      <circle cx={275} cy={82} r={3.4} fill={palette.gold} />
      <circle cx={275} cy={158} r={3.4} fill={palette.gold} />
      <circle cx={85} cy={82} r={3} fill={palette.red} />
      <circle cx={85} cy={158} r={3} fill={palette.red} />
      <circle cx={232} cy={96} r={7} fill="none" stroke={palette.ink} strokeWidth={2.4} />
    </g>
  );
}

/** Seat cushion, centred on (x, y). */
export function Seat({ x, y }: { x: number; y: number }): ReactNode {
  return <rect x={x - 13} y={y - 12} width={26} height={24} rx={7} fill="#8c93a0" stroke="#6f7783" strokeWidth={1.4} />;
}

/** Seat-belt strap across an occupant seated at (x, y); `ry` is the occupant's half-shoulder width. */
export function Belt({ x, y, ry, fastened, active }: { x: number; y: number; ry: number; fastened: boolean; active: boolean }): ReactNode {
  const props = { x1: x + 3, y1: y - ry, x2: x - 5, y2: y + ry * 0.9, strokeLinecap: 'round' as const };
  if (fastened) return <line {...props} stroke={palette.green} strokeWidth={4} data-belt="on" />;
  return (
    <motion.line
      {...props}
      stroke={palette.red}
      strokeWidth={4}
      strokeDasharray="5 4"
      data-belt="off"
      initial={{ opacity: 1 }}
      animate={active ? { opacity: [1, 0.15, 1] } : { opacity: 1 }}
      transition={active ? { duration: 0.9, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
    />
  );
}
