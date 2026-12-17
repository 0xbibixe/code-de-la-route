/** Local building blocks shared by the "conducteur" scenes (composed from the scene kit, kit untouched). */
import { motion, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { useCallback, useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Vehicle, actorOpacityAt, actorPoseAt, FONT_FAMILY, palette, shade, type Pose, type TimelineHandle } from '../kit';

const FADE_S = 0.25;
const MIN_FONT = 11.5;

/** Fades its children in and out (instant under reduced motion). */
export function Fade({ visible, children }: { visible: boolean; children: ReactNode }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.g initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: reduced ? 0 : FADE_S }} data-visible={visible}>
      {children}
    </motion.g>
  );
}

export interface PinnedProps {
  readonly tl: TimelineHandle;
  /** Actor to follow (position and opacity only: no rotation, so text stays upright). */
  readonly id: string;
  readonly initial: Pose;
  readonly dx?: number;
  readonly dy?: number;
  readonly children: ReactNode;
}

/** Follows an Actor without rotating: badges and bubbles above moving people or cars. */
export function Pinned({ tl, id, initial, dx = 0, dy = 0, children }: PinnedProps): ReactNode {
  const ref = useRef<SVGGElement>(null);
  const apply = useCallback(
    (t: number): void => {
      const node = ref.current;
      if (!node) return;
      const p = actorPoseAt(tl.timeline, id, t, initial);
      node.setAttribute('transform', `translate(${(p.x + dx).toFixed(2)} ${(p.y + dy).toFixed(2)})`);
      node.setAttribute('opacity', String(actorOpacityAt(tl.timeline, id, t, 1)));
    },
    [tl, id, initial, dx, dy],
  );
  useLayoutEffect(() => {
    apply(tl.clock.get());
  }, [apply, tl]);
  useMotionValueEvent(tl.clock, 'change', apply);
  return <g ref={ref}>{children}</g>;
}

export type Tone = 'info' | 'bad' | 'good';
const TONE_STROKE: Record<Tone, string> = { info: palette.gray, bad: palette.red, good: palette.green };
const TONE_TEXT: Record<Tone, string> = { info: palette.text, bad: palette.redDark, good: palette.greenDark };

export interface CaptionProps {
  /** Top centre of the box. */
  readonly x: number;
  readonly y: number;
  readonly lines: readonly string[];
  readonly visible?: boolean;
  readonly tone?: Tone;
  readonly fontSize?: number;
}

/** Legend box (min 11.5 px text, kept inside the 360 px frame). */
export function Caption({ x, y, lines, visible = true, tone = 'info', fontSize = MIN_FONT }: CaptionProps): ReactNode {
  const longest = Math.max(...lines.map((l) => l.length));
  const w = Math.min(348, Math.ceil(longest * fontSize * 0.56 + 18));
  const lh = fontSize + 3;
  const h = lines.length * lh + 8;
  const cx = Math.min(Math.max(x, w / 2 + 6), 360 - w / 2 - 6);
  return (
    <Fade visible={visible}>
      <g data-testid="caption">
        <rect x={cx - w / 2} y={y + 2} width={w} height={h} rx={9} fill="#000" opacity={0.12} />
        <rect x={cx - w / 2} y={y} width={w} height={h} rx={9} fill={palette.white} stroke={TONE_STROKE[tone]} strokeWidth={2} />
        {lines.map((line, i) => (
          <text key={line} x={cx} y={y + 4 + lh * i + lh / 2 + 1} textAnchor="middle" dominantBaseline="central" fontSize={fontSize} fontWeight={800} fill={TONE_TEXT[tone]} fontFamily={FONT_FAMILY}>
            {line}
          </text>
        ))}
      </g>
    </Fade>
  );
}

/** Round letter badge ("C", "P"). */
export function Badge({ x, y, letter, color = palette.blue, r = 8 }: { x: number; y: number; letter: string; color?: string; r?: number }): ReactNode {
  return (
    <g>
      <circle cx={x} cy={y + 1} r={r} fill={shade(color, 0.25)} />
      <circle cx={x} cy={y} r={r} fill={color} stroke={palette.white} strokeWidth={1.5} />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={11.5} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
        {letter}
      </text>
    </g>
  );
}

/** Headlight beam in vehicle coordinates (facing +x). `length` is schematic, not to scale. */
export function Cone({ length, spread, visible = true, front = 18 }: { length: number; spread: number; visible?: boolean; front?: number }): ReactNode {
  const id = useId();
  return (
    <Fade visible={visible}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={front} y1={0} x2={front + length} y2={0}>
          <stop offset="0" stopColor="#fff6b0" stopOpacity={0.85} />
          <stop offset="1" stopColor="#fff6b0" stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={`${front},-7 ${front + length},${-spread} ${front + length},${spread} ${front},7`} fill={`url(#${id})`} data-testid="beam" data-length={length} />
    </Fade>
  );
}

/** Falling rain streaks over the whole frame. */
export function Rain({ visible = true }: { visible?: boolean }): ReactNode {
  const streaks: ReactNode[] = [];
  for (let i = 0; i < 46; i += 1) {
    const x = (i * 53) % 372;
    const y = (i * 97) % 250;
    streaks.push(<line key={i} x1={x} y1={y - 12} x2={x - 5} y2={y + 4} stroke="#d7ecff" strokeWidth={1.2} strokeLinecap="round" opacity={0.75} />);
  }
  return (
    <Fade visible={visible}>
      <g data-testid="rain">{streaks}</g>
    </Fade>
  );
}

/** "Zzz" sleeping marks. */
export function Zzz({ x, y, visible = true }: { x: number; y: number; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g fontFamily={FONT_FAMILY} fontWeight={800} fill={palette.blueDark} stroke={palette.white} strokeWidth={0.6} paintOrder="stroke">
        <text x={x} y={y} fontSize={12}>Z</text>
        <text x={x + 9} y={y - 10} fontSize={14}>z</text>
        <text x={x + 19} y={y - 22} fontSize={16}>Z</text>
      </g>
    </Fade>
  );
}

/** Phone glyph (upright, ~9x15), optionally struck through in red. */
export function PhoneIcon({ x, y, banned = false, scale = 1 }: { x: number; y: number; banned?: boolean; scale?: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-5} y={-8} width={10} height={16} rx={2.5} fill={palette.ink} />
      <rect x={-3.4} y={-5.8} width={6.8} height={9.6} rx={1} fill="#8fd3ff" />
      {banned && (
        <g stroke={palette.red} strokeWidth={2.4} strokeLinecap="round" fill="none">
          <circle cx={0} cy={0} r={11} />
          <line x1={-7.8} y1={-7.8} x2={7.8} y2={7.8} />
        </g>
      )}
    </g>
  );
}

/** Concentric sound/ breath waves opening towards +x, in local coordinates. */
export function Waves({ x, y, angle = 0, color = palette.red, visible = true }: { x: number; y: number; angle?: number; color?: string; visible?: boolean }): ReactNode {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y}) rotate(${angle})`} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round">
        <path d="M6,-6 A9,9 0 0 1 6,6" />
        <path d="M12,-11 A15,15 0 0 1 12,11" opacity={0.7} />
        <path d="M18,-16 A21,21 0 0 1 18,16" opacity={0.45} />
      </g>
    </Fade>
  );
}

/** Reddish danger triangle with "!" . */
export function Alert({ x, y, visible = true, color = palette.red }: { x: number; y: number; visible?: boolean; color?: string }): ReactNode {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} ${y})`}>
        <polygon points="0,-11 11,9 -11,9" fill={color} stroke={palette.white} strokeWidth={2} strokeLinejoin="round" />
        <rect x={-1.3} y={-4} width={2.6} height={7} rx={1} fill={palette.white} />
        <circle cx={0} cy={6} r={1.4} fill={palette.white} />
      </g>
    </Fade>
  );
}

/** Dark-night tint to draw over road and grass, under vehicles. */
export function NightTint({ opacity = 0.5 }: { opacity?: number }): ReactNode {
  return <rect width={360} height={240} fill="#0d1b3e" opacity={opacity} data-testid="night" />;
}

export interface SpeechProps {
  /** Tail tip. The box sits above (tail 'down') or below (tail 'up') it. */
  readonly x: number;
  readonly y: number;
  readonly lines: readonly string[];
  readonly visible?: boolean;
  readonly tail?: 'down' | 'up';
  readonly tone?: Tone;
  /** Keep the box inside the 360 px frame (turn off inside a Pinned group). Default true. */
  readonly clamp?: boolean;
}

/** Speech bubble with readable (11.5 px) text, kept inside the frame. */
export function Speech({ x, y, lines, visible = true, tail = 'down', tone = 'info', clamp = true }: SpeechProps): ReactNode {
  const longest = Math.max(...lines.map((l) => l.length));
  const w = Math.ceil(longest * MIN_FONT * 0.56 + 16);
  const lh = MIN_FONT + 2.5;
  const h = lines.length * lh + 8;
  const top = tail === 'down' ? y - 7 - h : y + 7;
  const cx = clamp ? Math.min(Math.max(x, w / 2 + 4), 356 - w / 2) : x;
  const tipTop = tail === 'down' ? top + h - 1 : top + 1;
  const stroke = TONE_STROKE[tone];
  return (
    <Fade visible={visible}>
      <g data-testid="speech">
        <rect x={cx - w / 2} y={top + 2} width={w} height={h} rx={9} fill="#000" opacity={0.12} />
        <rect x={cx - w / 2} y={top} width={w} height={h} rx={9} fill={palette.white} stroke={stroke} strokeWidth={2} />
        <polygon points={`${x - 5},${tipTop} ${x + 5},${tipTop} ${x},${y}`} fill={palette.white} stroke={stroke} strokeWidth={2} strokeLinejoin="round" />
        <rect x={x - 5.5} y={tail === 'down' ? top + h - 3 : top - 0.5} width={11} height={3.5} fill={palette.white} />
        {lines.map((line, i) => (
          <text key={line} x={cx} y={top + 4 + lh * i + lh / 2 + 1} textAnchor="middle" dominantBaseline="central" fontSize={MIN_FONT} fontWeight={700} fill={TONE_TEXT[tone]} fontFamily={FONT_FAMILY}>
            {line}
          </text>
        ))}
      </g>
    </Fade>
  );
}

/** Gendarmerie van (white, blue stripe, blue beacon lamps driven by `blink(id, 'beacon', ms)`). */
export function PoliceVan(): ReactNode {
  return (
    <>
      <Vehicle kind="van" color="#f2f6fb" signals={{ beacon: false }} />
      <rect x={-15} y={-2.2} width={30} height={4.4} fill={palette.blue} />
    </>
  );
}
