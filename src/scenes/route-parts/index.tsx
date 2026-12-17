/**
 * Local building blocks shared by the "la route" and "précautions en quittant le véhicule" scenes.
 * They compose the scene kit (never modify it): highlight ring, lane bands, captions, rain, beams...
 * Folder is not matched by the `scenes/*.tsx` glob, so it is not exposed as a scene.
 */
import { motion, useReducedMotion } from 'framer-motion';
import { useId, type ReactNode } from 'react';
import { FONT_FAMILY, palette, pathFrom, shade, Vehicle, VEHICLE_SPECS, type VehicleKind, type VehicleSignals } from '../kit';

export const LANE = 30;
export const HIGHLIGHT = palette.gold;
export const OTHER = '#9aa3ad';
export const FONT = 11.5;

const CHAR_W = 6.7;

/** Y of the centre of lane `i` (0 = topmost) of a band starting at `top`. */
export const laneY = (top: number, i: number): number => top + LANE * (i + 0.5);

/** Fade a group in or out, instantly under reduced motion. */
export function Fade({ visible, children }: { visible: boolean; children: ReactNode }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25 }}>
      {children}
    </motion.g>
  );
}

/** The candidate's vehicle: a gold halo under the vehicle. */
export function Me({ kind = 'car', color = palette.blue, signals }: { kind?: VehicleKind; color?: string; signals?: VehicleSignals }): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS[kind];
  return (
    <g data-testid="highlight">
      <rect x={-L / 2 - 5} y={-W / 2 - 5} width={L + 10} height={W + 10} rx={10} fill={HIGHLIGHT} opacity={0.4} stroke={HIGHLIGHT} strokeWidth={1.6} />
      <Vehicle kind={kind} color={color} signals={signals} />
    </g>
  );
}

/** White caption (text >= 11 px at scene scale). (x, y) is the top centre. */
export function Caption({ x, y, lines, visible = true }: { x: number; y: number; lines: readonly string[]; visible?: boolean }): ReactNode {
  const w = Math.max(...lines.map((l) => l.length)) * CHAR_W + 18;
  const h = 8 + lines.length * 14;
  return (
    <Fade visible={visible}>
      <g data-testid="caption">
        <rect x={x - w / 2} y={y + 2} width={w} height={h} rx={9} fill="#000" opacity={0.12} />
        <rect x={x - w / 2} y={y} width={w} height={h} rx={9} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
        {lines.map((line, i) => (
          <text key={line} x={x} y={y + 6 + 14 * i + 7} textAnchor="middle" dominantBaseline="central" fontSize={FONT} fontWeight={700} fill={palette.text} fontFamily={FONT_FAMILY}>
            {line}
          </text>
        ))}
      </g>
    </Fade>
  );
}

/** Coloured pill (red = what not to do, green = what to do). (x, y) is the top centre. */
export function Tag({ x, y, text, color = palette.red, visible = true }: { x: number; y: number; text: string; color?: string; visible?: boolean }): ReactNode {
  const w = text.length * CHAR_W + 20;
  return (
    <Fade visible={visible}>
      <g data-testid="tag">
        <rect x={x - w / 2} y={y + 2} width={w} height={20} rx={10} fill={shade(color, 0.25)} />
        <rect x={x - w / 2} y={y} width={w} height={20} rx={10} fill={color} stroke={palette.white} strokeWidth={1.6} />
        <text x={x} y={y + 10.5} textAnchor="middle" dominantBaseline="central" fontSize={FONT} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
          {text}
        </text>
      </g>
    </Fade>
  );
}

/** Round red alert with an exclamation mark. */
export function Alert({ x, y, visible = true }: { x: number; y: number; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g data-testid="alert">
        <circle cx={x} cy={y + 1.5} r={10} fill={palette.redDark} />
        <circle cx={x} cy={y} r={10} fill={palette.red} stroke={palette.white} strokeWidth={1.8} />
        <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
          !
        </text>
      </g>
    </Fade>
  );
}

/** Red "forbidden" ring with a slash. */
export function Forbidden({ x, y, r = 11, visible = true }: { x: number; y: number; r?: number; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g data-testid="forbidden" stroke={palette.red} strokeWidth={3} fill="none">
        <circle cx={x} cy={y} r={r} fill="#ffffff66" />
        <line x1={x - r * 0.7} y1={y + r * 0.7} x2={x + r * 0.7} y2={y - r * 0.7} />
      </g>
    </Fade>
  );
}

/** Speedometer badge ("110"). */
export function SpeedBadge({ x, y, value, visible = true }: { x: number; y: number; value: number | string; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g data-testid="speed-badge">
        <rect x={x - 33} y={y - 13} width={66} height={26} rx={9} fill={palette.ink} stroke={palette.white} strokeWidth={1.6} />
        <text x={x - 14} y={y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize={15} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
          {value}
        </text>
        <text x={x + 14} y={y + 1.5} textAnchor="middle" dominantBaseline="central" fontSize={11.5} fontWeight={700} fill={palette.grayLight} fontFamily={FONT_FAMILY}>
          km/h
        </text>
      </g>
    </Fade>
  );
}

/** Blue information panel, e.g. an exit announcement. (x, y) is the centre. */
export function Panel({ x, y, lines, width, visible = true }: { x: number; y: number; lines: readonly string[]; width?: number; visible?: boolean }): ReactNode {
  const w = width ?? Math.max(...lines.map((l) => l.length)) * CHAR_W + 14;
  const h = 8 + lines.length * 14;
  return (
    <Fade visible={visible}>
      <g data-testid="panel">
        <rect x={x - 1} y={y + h / 2} width={2} height={14} fill={palette.gray} />
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={4} fill={palette.blue} stroke={palette.white} strokeWidth={1.8} />
        {lines.map((line, i) => (
          <text key={line} x={x} y={y - h / 2 + 4 + 14 * i + 7} textAnchor="middle" dominantBaseline="central" fontSize={FONT} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
            {line}
          </text>
        ))}
      </g>
    </Fade>
  );
}

/** One-way band of lanes (traffic east), with dashed separators and solid edges. */
export function Lanes({ top, count, x0 = 0, x1 = 360, bau = 0 }: { top: number; count: number; x0?: number; x1?: number; bau?: number }): ReactNode {
  const bottom = top + count * LANE;
  return (
    <g data-testid="lanes">
      <rect x={x0} y={top} width={x1 - x0} height={count * LANE} fill={palette.asphalt} />
      {bau > 0 && <rect x={x0} y={bottom} width={x1 - x0} height={bau} fill="#6b727c" />}
      {Array.from({ length: count - 1 }, (_, k) => (
        <line key={k} x1={x0} y1={top + LANE * (k + 1)} x2={x1} y2={top + LANE * (k + 1)} stroke={palette.white} strokeWidth={1.8} strokeDasharray="10 9" />
      ))}
      <line x1={x0} y1={top + 1} x2={x1} y2={top + 1} stroke={palette.white} strokeWidth={1.8} />
      <line x1={x0} y1={bottom - 1} x2={x1} y2={bottom - 1} stroke={palette.white} strokeWidth={1.8} />
      {bau > 0 && <line x1={x0} y1={bottom + bau - 1} x2={x1} y2={bottom + bau - 1} stroke={palette.white} strokeWidth={1.8} opacity={0.7} />}
    </g>
  );
}

/** Crash barrier strip (side view from above). */
export function Guardrail({ y, x0 = 0, x1 = 360 }: { y: number; x0?: number; x1?: number }): ReactNode {
  return (
    <g data-testid="guardrail">
      <rect x={x0} y={y} width={x1 - x0} height={5} fill="#c7ced6" stroke="#9aa3ad" strokeWidth={1} />
      <line x1={x0} y1={y + 2.5} x2={x1} y2={y + 2.5} stroke="#9aa3ad" strokeWidth={1} strokeDasharray="3 12" />
    </g>
  );
}

/** Headlight beam in front of a vehicle (inside an <Actor>, vehicle facing +x). */
export function Beam({ length, spread, color = '#fff2a8', opacity = 0.65, front = 18 }: { length: number; spread: number; color?: string; opacity?: number; front?: number }): ReactNode {
  const id = useId();
  return (
    <g data-testid="beam" pointerEvents="none">
      <defs>
        <linearGradient id={`${id}-b`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={`${front},-7 ${front + length},${-spread} ${front + length},${spread} ${front},7`} fill={`url(#${id}-b)`} />
    </g>
  );
}

/** Orange beacon pair lit by `blink(actor, 'beacon', ms)` (inside an <Actor>). */
export function OrangeBeacon({ x = 8 }: { x?: number }): ReactNode {
  return (
    <g data-lamp="beacon" style={{ opacity: 0 }} data-testid="orange-beacon">
      {[-5, 5].map((y) => (
        <g key={y}>
          <circle cx={x} cy={y} r={7} fill={palette.orange} opacity={0.35} />
          <circle cx={x} cy={y} r={2.8} fill={palette.orange} />
        </g>
      ))}
    </g>
  );
}

/** Orange halo around a vehicle (hazard lights). */
export function HazardHalo({ kind = 'car', visible }: { kind?: VehicleKind; visible: boolean }): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS[kind];
  return (
    <Fade visible={visible}>
      <ellipse rx={L / 2 + 12} ry={W / 2 + 11} fill={palette.orange} opacity={0.28} data-testid="hazard-halo" />
    </Fade>
  );
}

/** Rain streaks over the whole scene. */
export function Rain(): ReactNode {
  const streaks = Array.from({ length: 70 }, (_, i) => ({ x: (i * 53 + 17) % 360, y: (i * 89 + 31) % 240 }));
  return (
    <g data-testid="rain" pointerEvents="none">
      <rect width={360} height={240} fill="#4d6275" opacity={0.2} />
      <g stroke="#ffffff" strokeWidth={1.2} strokeLinecap="round" opacity={0.6}>
        {streaks.map((s) => (
          <line key={`${s.x}-${s.y}`} x1={s.x} y1={s.y} x2={s.x - 4} y2={s.y + 11} />
        ))}
      </g>
    </g>
  );
}

/** Water spray behind a vehicle (inside an <Actor>, vehicle facing +x). */
export function Spray({ kind = 'car' }: { kind?: VehicleKind }): ReactNode {
  const { length: L } = VEHICLE_SPECS[kind];
  return (
    <g data-testid="spray" fill="#ffffff" pointerEvents="none">
      <ellipse cx={-L / 2 - 10} cy={-3} rx={11} ry={5} opacity={0.4} />
      <ellipse cx={-L / 2 - 22} cy={3} rx={13} ry={6} opacity={0.28} />
      <ellipse cx={-L / 2 - 36} cy={-1} rx={14} ry={7} opacity={0.18} />
    </g>
  );
}

/** Red warning triangle lying on the road. */
export function WarningTriangle({ x, y, angle = 0, visible = true }: { x: number; y: number; angle?: number; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="warning-triangle">
        <polygon points="-6,-7 -6,7 8,0" fill={palette.red} stroke={palette.red} strokeWidth={2} strokeLinejoin="round" />
        <polygon points="-3,-3.6 -3,3.6 3.6,0" fill={palette.white} />
      </g>
    </Fade>
  );
}

/** Driver's head seen from above, inside a vehicle (vehicle facing +x; left seat = negative y). */
export function DriverHead({ x = 3, y = -4 }: { x?: number; y?: number }): ReactNode {
  return <circle cx={x} cy={y} r={3.4} fill="#7a4b2a" stroke="#5a3519" strokeWidth={0.8} data-testid="driver-head" />;
}

/** Sun with rays. */
export function Sun({ x, y, scale = 1 }: { x: number; y: number; scale?: number }): ReactNode {
  const rays = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  return (
    <motion.g initial={false} animate={{ scale }} transition={{ duration: 0.3 }} style={{ originX: `${x}px`, originY: `${y}px` }} data-testid="sun">
      {rays.map((a) => (
        <line key={a} x1={x + Math.cos(a) * 17} y1={y + Math.sin(a) * 17} x2={x + Math.cos(a) * 25} y2={y + Math.sin(a) * 25} stroke={palette.gold} strokeWidth={3.4} strokeLinecap="round" />
      ))}
      <circle cx={x} cy={y} r={14} fill={palette.gold} stroke={palette.goldDark} strokeWidth={2} />
    </motion.g>
  );
}

/** A parcel box. */
export function Parcel(): ReactNode {
  return (
    <g data-testid="parcel">
      <rect x={-5} y={-5} width={10} height={10} rx={1.5} fill="#e0a85a" stroke="#a9742f" strokeWidth={1} />
      <line x1={-5} y1={0} x2={5} y2={0} stroke="#a9742f" strokeWidth={1.2} />
    </g>
  );
}

/** Closed hedge made of round blobs along a list of points. */
export function Hedge({ points, r = 7 }: { points: readonly (readonly [number, number])[]; r?: number }): ReactNode {
  return (
    <g data-testid="hedge">
      {points.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x + 1.5} cy={y + 2} r={r} fill="#2c7d3a" opacity={0.5} />
          <circle cx={x} cy={y} r={r} fill="#3fa34d" stroke="#2c7d3a" strokeWidth={1.2} />
          <circle cx={x - 2} cy={y - 2} r={r * 0.5} fill="#5ccf6a" />
        </g>
      ))}
    </g>
  );
}

/** Horizontal dimension line with its label centred above/below. */
export function Dimension({ x1, x2, y, label, visible = true, above = true }: { x1: number; x2: number; y: number; label: string; visible?: boolean; above?: boolean }): ReactNode {
  const mid = (x1 + x2) / 2;
  return (
    <Fade visible={visible}>
      <g data-testid="dimension" stroke={palette.ink} strokeWidth={1.6}>
        <line x1={x1} y1={y} x2={x2} y2={y} />
        <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} />
        <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} />
        <text x={mid} y={above ? y - 9 : y + 11} textAnchor="middle" dominantBaseline="central" fontSize={FONT} fontWeight={800} fill={palette.ink} stroke="none" fontFamily={FONT_FAMILY}>
          {label}
        </text>
      </g>
    </Fade>
  );
}

/** Two-lane road coming from the west and bending right (clockwise) to run south. Centre of the arc: (130, 140). */
export const BEND_CX = 130;
export const BEND_CY = 140;
export const BEND_R = 70;
export const bendCenterLine = pathFrom(-20, 70).line(130, 70).arc(BEND_CX, BEND_CY, BEND_R, -90, 0).line(200, 260).build();

/** Right-hand lane of the bend (inside of the curve) as a pose helper: point at `deg` on the arc, radius 55. */
export const onBendLane = (deg: number, r = 55): readonly [number, number] => [
  BEND_CX + r * Math.cos((deg * Math.PI) / 180),
  BEND_CY + r * Math.sin((deg * Math.PI) / 180),
];

/** Asphalt, edge lines and dashed centre line of the bend. */
export function Bend(): ReactNode {
  return (
    <g data-testid="bend">
      <path d={bendCenterLine.d} fill="none" stroke={palette.white} strokeWidth={60} />
      <path d={bendCenterLine.d} fill="none" stroke={palette.asphalt} strokeWidth={57} />
      <path d={bendCenterLine.d} fill="none" stroke={palette.white} strokeWidth={2} strokeDasharray="10 9" />
    </g>
  );
}
