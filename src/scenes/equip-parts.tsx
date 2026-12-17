/**
 * Local building blocks for the "environnement" and "equipements-securite" scenes: captions, labels,
 * cabin cutaways (occupants, belts, child seats), officer, warning triangle, gauge...
 * Built only on the scene kit (never modifies it).
 */
import { motion, useReducedMotion } from 'framer-motion';
import { useId, type ReactNode } from 'react';
import { Actor, FONT_FAMILY, palette, polyline, shade, type Path } from './kit';

export const GLASS = '#d4effc';
export const SKIN = '#f1c27d';
const HAIR = '#4a3426';
const FADE_S = 0.25;

/* ------------------------------------------------------------------ generic overlays */

/** Fades its children in or out (instant under reduced motion). */
export function Fade({ visible = true, children }: { visible?: boolean; children: ReactNode }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : FADE_S }} data-visible={visible}>
      {children}
    </motion.g>
  );
}

const CHAR_W = 6.7;

/** Caption bar (12 px bold text, up to 2 lines) centred on the scene, bottom by default. */
export function Caption({ lines, visible = true, y }: { lines: readonly string[]; visible?: boolean; y?: number }): ReactNode {
  const w = Math.min(348, Math.max(...lines.map((l) => l.length)) * CHAR_W + 24);
  const h = lines.length * 15 + 10;
  const top = y ?? 234 - h;
  return (
    <Fade visible={visible}>
      <g data-testid="caption">
        <rect x={180 - w / 2} y={top + 2} width={w} height={h} rx={10} fill="#000" opacity={0.12} />
        <rect x={180 - w / 2} y={top} width={w} height={h} rx={10} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
        {lines.map((line, i) => (
          <text key={line} x={180} y={top + 5 + 7.5 + 15 * i} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill={palette.text} fontFamily={FONT_FAMILY}>
            {line}
          </text>
        ))}
      </g>
    </Fade>
  );
}

export interface LabelProps {
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly visible?: boolean;
  readonly fill?: string;
  readonly color?: string;
  readonly size?: number;
  readonly pad?: number;
}

/** Small pill label centred on (x, y). Text is at least 11 px. */
export function Label({ x, y, text, visible = true, fill = palette.white, color = palette.text, size = 12, pad = 14 }: LabelProps): ReactNode {
  const w = text.length * (size * 0.56) + pad;
  const h = size + 7;
  return (
    <Fade visible={visible}>
      <g data-testid="label">
        <rect x={x - w / 2} y={y - h / 2 + 1.5} width={w} height={h} rx={h / 2} fill="#000" opacity={0.12} />
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={palette.grayLight} strokeWidth={1.5} />
        <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fill={color} fontFamily={FONT_FAMILY}>
          {text}
        </text>
      </g>
    </Fade>
  );
}

/** Round speech bubble with a pointer toward (px, py). */
export function Speech({ x, y, lines, to, visible = true }: { x: number; y: number; lines: readonly string[]; to: readonly [number, number]; visible?: boolean }): ReactNode {
  const w = Math.max(...lines.map((l) => l.length)) * 6.5 + 20;
  const h = lines.length * 14 + 10;
  const ang = Math.atan2(to[1] - (y + h / 2), to[0] - x);
  const bx = x + Math.cos(ang) * 6;
  const by = y + h / 2 + Math.sin(ang) * 6;
  return (
    <Fade visible={visible}>
      <g data-testid="speech">
        <polygon points={`${bx - 5},${by - 3} ${bx + 5},${by + 3} ${to[0]},${to[1]}`} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} strokeLinejoin="round" />
        <rect x={x - w / 2} y={y} width={w} height={h} rx={9} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
        <polygon points={`${bx - 4},${by - 2} ${bx + 4},${by + 2} ${bx},${by + 5}`} fill={palette.white} />
        {lines.map((line, i) => (
          <text key={line} x={x} y={y + 5 + 7 + 14 * i} textAnchor="middle" dominantBaseline="central" fontSize={11.5} fontWeight={700} fill={palette.text} fontFamily={FONT_FAMILY}>
            {line}
          </text>
        ))}
      </g>
    </Fade>
  );
}

/** Red prohibition symbol (circle and slash). */
export function Ban({ x, y, r = 14, visible = true }: { x: number; y: number; r?: number; visible?: boolean }): ReactNode {
  const d = r * 0.7;
  return (
    <Fade visible={visible}>
      <g data-testid="ban">
        <circle cx={x} cy={y} r={r} fill="none" stroke={palette.red} strokeWidth={4} />
        <line x1={x - d} y1={y - d} x2={x + d} y2={y + d} stroke={palette.red} strokeWidth={4} strokeLinecap="round" />
      </g>
    </Fade>
  );
}

/** Thick cross mark. */
export function Cross({ x, y, size = 8, color = palette.red, visible = true }: { x: number; y: number; size?: number; color?: string; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g stroke={color} strokeWidth={4} strokeLinecap="round" data-testid="cross">
        <line x1={x - size} y1={y - size} x2={x + size} y2={y + size} />
        <line x1={x - size} y1={y + size} x2={x + size} y2={y - size} />
      </g>
    </Fade>
  );
}

/** Green tick mark. */
export function Tick({ x, y, size = 8, visible = true }: { x: number; y: number; size?: number; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g data-testid="tick">
        <circle cx={x} cy={y} r={size + 4} fill={palette.green} stroke={palette.white} strokeWidth={1.6} />
        <path d={`M${x - size * 0.6} ${y} L${x - size * 0.1} ${y + size * 0.5} L${x + size * 0.6} ${y - size * 0.45}`} fill="none" stroke={palette.white} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Fade>
  );
}

/** Dimension line with end ticks and a centred label (e.g. "30 m"). */
export function Dimension({ from, to, text, visible = true }: { from: readonly [number, number]; to: readonly [number, number]; text: string; visible?: boolean }): ReactNode {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const vertical = Math.abs(to[1] - from[1]) > Math.abs(to[0] - from[0]);
  const tick = (p: readonly [number, number]): ReactNode =>
    vertical ? <line x1={p[0] - 5} y1={p[1]} x2={p[0] + 5} y2={p[1]} /> : <line x1={p[0]} y1={p[1] - 5} x2={p[0]} y2={p[1] + 5} />;
  return (
    <Fade visible={visible}>
      <g stroke={palette.ink} strokeWidth={1.8} strokeLinecap="round" data-testid="dimension">
        <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} strokeDasharray="5 3" />
        {tick(from)}
        {tick(to)}
      </g>
      <Label x={mx} y={my} text={text} />
    </Fade>
  );
}

/** Halo flashed by a `blink(id, 'beacon', ms)` step; off in the final still frame. */
export function Flasher({ id, children }: { id: string; children: ReactNode }): ReactNode {
  return (
    <Actor id={id} initial={{ x: 0, y: 0, angle: 0 }}>
      <g data-lamp="beacon" style={{ opacity: 0 }}>
        {children}
      </g>
    </Actor>
  );
}

/** Four hazard glows around a vehicle of the given size (to place inside its Actor). */
export function HazardGlow({ id, length, width }: { id: string; length: number; width: number }): ReactNode {
  return (
    <Flasher id={id}>
      {[
        [-length / 2, -width / 2],
        [-length / 2, width / 2],
        [length / 2, -width / 2],
        [length / 2, width / 2],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill={palette.orange} opacity={0.55} />
      ))}
    </Flasher>
  );
}

/** Straight vertical path used to scroll the lane marks under a car travelling up. */
export const scrollPath = (x: number, distance: number): Path =>
  polyline([
    [x, 0],
    [x, distance],
  ]);

/** Dashed line that slides downward along `scrollPath(x, d)` (drive step on the same id). */
export function ScrollDashes({ id, x, color = palette.white }: { id: string; x: number; color?: string }): ReactNode {
  return (
    <Actor id={id} initial={{ x, y: 0, angle: 90 }}>
      <line x1={-220} y1={0} x2={320} y2={0} stroke={color} strokeWidth={3} strokeDasharray="20 16" />
    </Actor>
  );
}

/* ------------------------------------------------------------------ people */

export function Occupant({ x, y, s = 1, shirt = palette.blue, hair = HAIR, angle = 0 }: { x: number; y: number; s?: number; shirt?: string; hair?: string; angle?: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`} data-testid="occupant">
      <ellipse cx={-10.5} cy={0.5} rx={2.6} ry={5.5} fill={shirt} stroke={shade(shirt, 0.25)} strokeWidth={0.8} />
      <ellipse cx={10.5} cy={0.5} rx={2.6} ry={5.5} fill={shirt} stroke={shade(shirt, 0.25)} strokeWidth={0.8} />
      <ellipse cx={0} cy={3} rx={10.5} ry={6.2} fill={shirt} stroke={shade(shirt, 0.25)} strokeWidth={1} />
      <circle cx={0} cy={-1} r={6.4} fill={hair} stroke={shade(hair, 0.3)} strokeWidth={0.8} />
      <ellipse cx={0} cy={-4.4} rx={3.4} ry={2.2} fill={SKIN} />
    </g>
  );
}

/** Seat belt across an occupant: shoulder on `side`, buckle at the opposite hip. */
export function Belt({ x, y, s = 1, side, visible = true, color = palette.green, loose = false }: { x: number; y: number; s?: number; side: 'left' | 'right'; visible?: boolean; color?: string; loose?: boolean }): ReactNode {
  const k = side === 'left' ? -1 : 1;
  return (
    <Fade visible={visible}>
      <g data-testid="belt" data-color={color}>
        <line x1={x + k * 10 * s} y1={y - 2 * s} x2={x - k * 8 * s} y2={y + 10 * s} stroke={shade(color, 0.3)} strokeWidth={4.4 * Math.max(s, 0.8)} strokeLinecap="round" strokeDasharray={loose ? '5 4' : undefined} />
        <line x1={x + k * 10 * s} y1={y - 2 * s} x2={x - k * 8 * s} y2={y + 10 * s} stroke={color} strokeWidth={2.8 * Math.max(s, 0.8)} strokeLinecap="round" strokeDasharray={loose ? '5 4' : undefined} />
        {!loose && <rect x={x - k * 8 * s - 2.5} y={y + 10 * s - 2.5} width={5} height={5} rx={1} fill={palette.white} stroke={palette.ink} strokeWidth={0.8} />}
      </g>
    </Fade>
  );
}

export function Seat({ x, y, w = 32, h = 30 }: { x: number; y: number; w?: number; h?: number }): ReactNode {
  return (
    <g data-testid="seat">
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={7} fill="#6c7a89" stroke="#55616d" strokeWidth={1.4} />
      <rect x={x - w / 2 + 3} y={y + h / 2 - 8} width={w - 6} height={6} rx={3} fill="#8593a2" />
    </g>
  );
}

/** Forward-facing child seat with harness, child on it. */
export function ChildSeat({ x, y, s = 1, shirt = palette.gold, visible = true }: { x: number; y: number; s?: number; shirt?: string; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g data-testid="child-seat">
        <rect x={x - 15} y={y - 16} width={30} height={34} rx={9} fill="#2f4668" stroke="#223350" strokeWidth={1.4} />
        <rect x={x - 11} y={y - 12} width={22} height={26} rx={6} fill="#4a6590" />
        <Occupant x={x} y={y - 2} s={s} shirt={shirt} />
        <g stroke={palette.white} strokeWidth={1.8} strokeLinecap="round">
          <line x1={x - 7 * s} y1={y - 4 * s} x2={x} y2={y + 9} />
          <line x1={x + 7 * s} y1={y - 4 * s} x2={x} y2={y + 9} />
        </g>
        <rect x={x - 2.5} y={y + 8} width={5} height={4} rx={1} fill={palette.red} />
      </g>
    </Fade>
  );
}

/** Booster cushion with the child on it (adult belt over the child). */
export function Booster({ x, y, s = 1, shirt = palette.purple, visible = true }: { x: number; y: number; s?: number; shirt?: string; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g data-testid="booster">
        <rect x={x - 14} y={y - 8} width={28} height={24} rx={6} fill="#d9b88f" stroke="#a98458" strokeWidth={1.4} />
        <rect x={x - 14} y={y + 8} width={28} height={8} rx={4} fill="#c19f73" />
        <Occupant x={x} y={y - 2} s={s} shirt={shirt} />
        <Belt x={x} y={y - 2} s={s} side="right" />
      </g>
    </Fade>
  );
}

/** Baby carrier installed rear-facing, with an arrow showing it looks toward the back of the car. */
export function BabySeat({ x, y, visible = true }: { x: number; y: number; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g data-testid="baby-seat">
        <rect x={x - 14} y={y - 18} width={28} height={38} rx={11} fill="#ff8a5b" stroke="#d9683a" strokeWidth={1.6} />
        <rect x={x - 10} y={y - 8} width={20} height={26} rx={8} fill="#ffe1d3" />
        <rect x={x - 14} y={y - 18} width={28} height={9} rx={4.5} fill="#d9683a" />
        <ellipse cx={x} cy={y + 4} rx={7} ry={9} fill="#fff6a8" stroke="#e0c84c" strokeWidth={0.8} />
        <circle cx={x} cy={y + 11} r={4.6} fill={SKIN} stroke="#c99a56" strokeWidth={0.8} />
        <path d={`M${x - 3} ${y + 10} h1.5 M${x + 1.5} ${y + 10} h1.5`} stroke={HAIR} strokeWidth={1} strokeLinecap="round" />
        <g stroke={palette.blue} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <line x1={x - 22} y1={y - 10} x2={x - 22} y2={y + 14} />
          <polyline points={`${x - 27},${y + 9} ${x - 22},${y + 16} ${x - 17},${y + 9}`} />
        </g>
      </g>
    </Fade>
  );
}

/** Airbag pictogram: seated person, airbag cloud crossed in green, "OFF". */
export function AirbagIcon({ x, y, visible = true }: { x: number; y: number; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y})`} data-testid="airbag-icon">
        <rect x={-36} y={-24} width={72} height={48} rx={9} fill={palette.ink} stroke={palette.white} strokeWidth={1.6} />
        <circle cx={-18} cy={-10} r={4.4} fill={palette.white} />
        <path d="M-22 -4 h7 l3 9 h-7 z M-24 8 l12 0" fill={palette.white} stroke={palette.white} strokeWidth={1.4} strokeLinejoin="round" />
        <circle cx={6} cy={-6} r={11} fill={palette.white} />
        <g stroke={palette.green} strokeWidth={3.6} strokeLinecap="round">
          <line x1={-1} y1={-13} x2={13} y2={1} />
          <line x1={-1} y1={1} x2={13} y2={-13} />
        </g>
        <text x={0} y={14} textAnchor="middle" dominantBaseline="central" fontSize={11.5} fontWeight={800} fill={palette.green} fontFamily={FONT_FAMILY}>
          Airbag OFF
        </text>
      </g>
    </Fade>
  );
}

/* ------------------------------------------------------------------ cabin cutaways */

/** Seat positions of the saloon cutaway (heading up). */
export const SEAT = { left: 134, center: 180, right: 226, front: 98, rear: 142 } as const;

/** Lane backdrop for cabin scenes: two-lane road, car in the right lane, verge on the right. */
export function CabinRoad({ dashes = true }: { dashes?: boolean }): ReactNode {
  return (
    <g data-testid="cabin-road">
      <rect x={0} y={0} width={360} height={240} fill={palette.asphalt} />
      <rect x={284} y={0} width={76} height={240} fill={palette.grassDark} />
      <rect x={278} y={0} width={6} height={240} fill={palette.sidewalk} />
      <line x1={272} y1={0} x2={272} y2={240} stroke={palette.white} strokeWidth={2.5} />
      {dashes && <line x1={72} y1={0} x2={72} y2={240} stroke={palette.white} strokeWidth={3} strokeDasharray="20 16" />}
    </g>
  );
}

/** Saloon car, roof removed, heading up. Add seats and occupants as children. */
export function CabinCar({ color = '#7fb2e5', children }: { color?: string; children?: ReactNode }): ReactNode {
  const edge = shade(color, 0.3);
  return (
    <g data-testid="cabin-car">
      {[
        [101, 30],
        [101, 138],
        [250, 30],
        [250, 138],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={9} height={24} rx={3} fill={palette.ink} />
      ))}
      <ellipse cx={104} cy={66} rx={5} ry={3} fill={color} stroke={edge} strokeWidth={1.2} />
      <ellipse cx={256} cy={66} rx={5} ry={3} fill={color} stroke={edge} strokeWidth={1.2} />
      <rect x={110} y={5} width={144} height={196} rx={36} fill="#000" opacity={0.14} />
      <rect x={108} y={2} width={144} height={196} rx={36} fill={color} stroke={edge} strokeWidth={2} />
      <rect x={118} y={9} width={124} height={38} rx={18} fill={palette.white} opacity={0.16} />
      <circle cx={128} cy={9} r={4} fill={palette.gold} />
      <circle cx={232} cy={9} r={4} fill={palette.gold} />
      <polygon points="122,49 238,49 244,62 116,62" fill={GLASS} stroke={edge} strokeWidth={1} />
      <rect x={116} y={62} width={128} height={104} rx={4} fill="#ece4d6" stroke={edge} strokeWidth={1.4} />
      <rect x={116} y={62} width={128} height={11} rx={3} fill="#3d4551" />
      <circle cx={SEAT.left} cy={80} r={8} fill="none" stroke={palette.ink} strokeWidth={2.4} />
      <polygon points="122,166 238,166 232,178 128,178" fill={GLASS} stroke={edge} strokeWidth={1} />
      <rect x={124} y={178} width={112} height={17} rx={6} fill={palette.white} opacity={0.14} />
      <circle cx={124} cy={193} r={3.2} fill={palette.red} />
      <circle cx={236} cy={193} r={3.2} fill={palette.red} />
      {children}
    </g>
  );
}

/** The five seats of the saloon (rear-left and others can be left out with `skip`). */
export function SaloonSeats({ skip = [] }: { skip?: readonly ('fl' | 'fr' | 'rl' | 'rc' | 'rr')[] }): ReactNode {
  const seats: readonly (readonly ['fl' | 'fr' | 'rl' | 'rc' | 'rr', number, number])[] = [
    ['fl', SEAT.left, SEAT.front],
    ['fr', SEAT.right, SEAT.front],
    ['rl', SEAT.left, SEAT.rear],
    ['rc', SEAT.center, SEAT.rear],
    ['rr', SEAT.right, SEAT.rear],
  ];
  return (
    <>
      {seats.filter(([id]) => !skip.includes(id)).map(([id, x, y]) => (
        <Seat key={id} x={x} y={y} />
      ))}
    </>
  );
}

/** Panel van cab (2 seats) and an empty cargo area, heading up. */
export function CabinVan({ color = palette.white, children }: { color?: string; children?: ReactNode }): ReactNode {
  const edge = shade(color, 0.3);
  const clipId = `${useId()}-cargo`;
  return (
    <g data-testid="cabin-van">
      {[
        [101, 26],
        [101, 150],
        [250, 26],
        [250, 150],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={9} height={24} rx={3} fill={palette.ink} />
      ))}
      <rect x={110} y={5} width={144} height={196} rx={16} fill="#000" opacity={0.14} />
      <rect x={108} y={2} width={144} height={196} rx={16} fill={color} stroke={edge} strokeWidth={2} />
      <circle cx={126} cy={9} r={4} fill={palette.gold} />
      <circle cx={234} cy={9} r={4} fill={palette.gold} />
      <polygon points="118,36 242,36 246,50 114,50" fill={GLASS} stroke={edge} strokeWidth={1} />
      <rect x={114} y={50} width={132} height={64} rx={4} fill="#ece4d6" stroke={edge} strokeWidth={1.4} />
      <rect x={114} y={50} width={132} height={11} rx={3} fill="#3d4551" />
      <circle cx={150} cy={69} r={8} fill="none" stroke={palette.ink} strokeWidth={2.4} />
      <rect x={114} y={114} width={132} height={5} fill="#3d4551" />
      <rect x={114} y={119} width={132} height={74} rx={3} fill="#bfc4ca" stroke={edge} strokeWidth={1.4} />
      <clipPath id={clipId}>
        <rect x={114} y={119} width={132} height={74} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={100 + i * 20} y1={193} x2={140 + i * 20} y2={119} stroke="#a2a8af" strokeWidth={4} opacity={0.6} />
        ))}
      </g>
      <rect x={114} y={119} width={132} height={74} rx={3} fill="none" stroke={edge} strokeWidth={1.4} />
      {children}
    </g>
  );
}

/* ------------------------------------------------------------------ props for roadside scenes */

/** Police officer seen from above, `angle` = facing direction, arm raised when `raised`. */
export function Officer({ x, y, angle = 180, raised = false }: { x: number; y: number; angle?: number; raised?: boolean }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(1.5)`} data-testid="officer">
      <ellipse cx={0} cy={0} rx={3.4} ry={6} fill="#2f4d8a" stroke="#1f3560" strokeWidth={0.9} />
      <circle cx={1.2} cy={0} r={3.2} fill="#1f3560" stroke="#142544" strokeWidth={0.8} />
      <circle cx={1.4} cy={0} r={1.2} fill={palette.white} />
      <motion.g initial={false} animate={{ opacity: raised ? 1 : 0 }} transition={{ duration: 0.2 }}>
        <line x1={0.5} y1={-4} x2={9} y2={-9} stroke="#2f4d8a" strokeWidth={2.6} strokeLinecap="round" />
        <circle cx={10} cy={-9.6} r={1.9} fill={SKIN} />
      </motion.g>
      <line x1={0.5} y1={4.6} x2={3} y2={7} stroke="#2f4d8a" strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/** Warning triangle seen from above, drawn around its centre. */
export function WarningTriangle({ x, y, size = 12 }: { x: number; y: number; size?: number }): ReactNode {
  const r = size;
  const pts = (k: number): string => `${x},${y - r * k} ${x + r * 0.9 * k},${y + r * 0.6 * k} ${x - r * 0.9 * k},${y + r * 0.6 * k}`;
  return (
    <g data-testid="warning-triangle">
      <polygon points={pts(1)} fill={palette.red} stroke={palette.red} strokeWidth={2} strokeLinejoin="round" />
      <polygon points={pts(0.58)} fill={palette.white} />
    </g>
  );
}

/** Traffic-camera box that flashes when `flash` (state driven by the scene). */
export function Radar({ x, y, flash }: { x: number; y: number; flash: boolean }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="radar">
      <rect x={-7} y={-7} width={14} height={14} rx={3} fill="#3d4148" stroke={palette.white} strokeWidth={1.4} />
      <circle cx={0} cy={0} r={3.4} fill={flash ? palette.white : '#59606a'} />
      <Fade visible={flash}>
        <circle cx={0} cy={0} r={13} fill={palette.white} opacity={0.55} />
        <circle cx={0} cy={0} r={8} fill={palette.white} />
      </Fade>
    </g>
  );
}

/** Horizontal gauge (consumption...), fill 0..100. */
export function Gauge({ x, y, width = 130, value, label }: { x: number; y: number; width?: number; value: number; label: string }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const hot = value > 60;
  const fill = hot ? palette.red : value > 40 ? palette.gold : palette.green;
  return (
    <g data-testid="gauge" data-value={value}>
      <rect x={x} y={y} width={width} height={34} rx={9} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
      <text x={x + width / 2} y={y + 9} textAnchor="middle" dominantBaseline="central" fontSize={11.5} fontWeight={800} fill={palette.text} fontFamily={FONT_FAMILY}>
        {label}
      </text>
      <rect x={x + 8} y={y + 18} width={width - 16} height={8} rx={4} fill={palette.grayLight} />
      <motion.rect x={x + 8} y={y + 18} height={8} rx={4} initial={false} animate={{ width: ((width - 16) * value) / 100, fill }} transition={{ duration: reduced ? 0 : 0.7 }} />
    </g>
  );
}

/** Road-side letter badge (A, B, C...). */
export function LetterBadge({ x, y, letter, visible = true, color = palette.blue }: { x: number; y: number; letter: string; visible?: boolean; color?: string }): ReactNode {
  return (
    <Fade visible={visible}>
      <g data-testid="letter-badge">
        <circle cx={x} cy={y + 1.5} r={10} fill={shade(color, 0.25)} />
        <circle cx={x} cy={y} r={10} fill={color} stroke={palette.white} strokeWidth={1.6} />
        <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize={12.5} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
          {letter}
        </text>
      </g>
    </Fade>
  );
}

/** Retracted seat belt of an empty seat: green strip on the door side and a buckle. */
export function BeltStub({ x, y, side }: { x: number; y: number; side: 'left' | 'right' }): ReactNode {
  const k = side === 'left' ? -1 : 1;
  return (
    <g data-testid="belt-stub">
      <rect x={x + k * 17 - 2} y={y - 14} width={4} height={26} rx={2} fill={palette.green} stroke={shade(palette.green, 0.3)} strokeWidth={0.8} />
      <rect x={x - k * 4 - 2.5} y={y + 6} width={5} height={5} rx={1} fill={palette.white} stroke={palette.ink} strokeWidth={0.8} />
    </g>
  );
}

/** Round "E" approval mark. */
export function ApprovalMark({ x, y, r = 13 }: { x: number; y: number; r?: number }): ReactNode {
  return (
    <g data-testid="approval-mark">
      <circle cx={x} cy={y} r={r} fill={palette.white} stroke={palette.ink} strokeWidth={2.4} />
      <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize={r * 1.15} fontWeight={800} fill={palette.ink} fontFamily={FONT_FAMILY}>
        E
      </text>
    </g>
  );
}

/** Dual carriageway, W-E: westbound on top (2 lanes), median, eastbound below (2 lanes). */
export const DUAL = { fastY: 135, slowY: 161, medianTop: 110, medianBottom: 122, eastBottom: 174 } as const;

export function DualRoad(): ReactNode {
  return (
    <g data-testid="dual-road">
      <rect x={0} y={58} width={360} height={52} fill={palette.asphalt} />
      <rect x={0} y={110} width={360} height={12} fill="#9aa0a6" />
      <rect x={0} y={115} width={360} height={2} fill="#6f7780" />
      <rect x={0} y={122} width={360} height={52} fill={palette.asphalt} />
      {[59, 109, 123, 173].map((y) => (
        <line key={y} x1={0} y1={y} x2={360} y2={y} stroke={palette.white} strokeWidth={2} />
      ))}
      <line x1={0} y1={84} x2={360} y2={84} stroke={palette.white} strokeWidth={2} strokeDasharray="14 12" />
      <line x1={0} y1={148} x2={360} y2={148} stroke={palette.white} strokeWidth={2} strokeDasharray="14 12" />
    </g>
  );
}
