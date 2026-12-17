/**
 * Local building blocks for the "reglementation-generale" and "mecanique-equipements" scenes
 * (props the kit does not offer: rulers, labels, beams, caravan, crate, pictograms...).
 * Everything is driven by the timeline clock, so reduced motion shows the final frame.
 */
import { useMotionValueEvent } from 'framer-motion';
import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { FONT_FAMILY, palette, shade, type TimelineHandle } from './kit';

const clamp01 = (v: number): number => Math.min(Math.max(v, 0), 1);

/** Calls `apply(node, t)` on the wrapper group at every clock tick (and once at mount). */
function Clocked({ tl, apply, children }: { tl: TimelineHandle; apply: (node: SVGGElement, t: number) => void; children: ReactNode }): ReactNode {
  const ref = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    if (ref.current) apply(ref.current, tl.clock.get());
  }, [tl, apply]);
  useMotionValueEvent(tl.clock, 'change', (t) => {
    if (ref.current) apply(ref.current, t);
  });
  return <g ref={ref}>{children}</g>;
}

/** Visible between `from` and `to` (ms), with a short fade. */
export function Show({ tl, from, to = Infinity, children }: { tl: TimelineHandle; from: number; to?: number; children: ReactNode }): ReactNode {
  const apply = (node: SVGGElement, t: number): void => {
    const FADE = 220;
    const v = Math.min(clamp01((t - from) / FADE), 1 - clamp01((t - to) / FADE));
    node.setAttribute('opacity', v.toFixed(3));
  };
  return (
    <Clocked tl={tl} apply={apply}>
      {children}
    </Clocked>
  );
}

/** Transform / opacity as a function of progress k (0..1) between `from` and `to` (ms). */
export function Tween({
  tl, from, to, transform, opacity, children,
}: {
  tl: TimelineHandle;
  from: number;
  to: number;
  transform?: (k: number) => string;
  opacity?: (k: number) => number;
  children: ReactNode;
}): ReactNode {
  const apply = (node: SVGGElement, t: number): void => {
    const k = to > from ? clamp01((t - from) / (to - from)) : t >= from ? 1 : 0;
    if (transform) node.setAttribute('transform', transform(k));
    if (opacity) node.setAttribute('opacity', opacity(k).toFixed(3));
  };
  return (
    <Clocked tl={tl} apply={apply}>
      {children}
    </Clocked>
  );
}

/** Text whose number follows the clock: linear from `v0` to `v1` between `from` and `to`. */
export function Counter({
  tl, x, y, from, to, v0, v1, suffix = '', color = palette.white, size = 12,
}: {
  tl: TimelineHandle; x: number; y: number; from: number; to: number; v0: number; v1: number; suffix?: string; color?: string; size?: number;
}): ReactNode {
  const ref = useRef<SVGTextElement>(null);
  const write = (t: number): void => {
    const k = to > from ? clamp01((t - from) / (to - from)) : t >= from ? 1 : 0;
    if (ref.current) ref.current.textContent = `${Math.round(v0 + (v1 - v0) * k)}${suffix}`;
  };
  useLayoutEffect(() => write(tl.clock.get()));
  useMotionValueEvent(tl.clock, 'change', write);
  return (
    <text ref={ref} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fill={color} fontFamily={FONT_FAMILY}>
      {v0}
      {suffix}
    </text>
  );
}

/** Horizontal bar growing from x1 towards x2 (either direction) between `from` and `to` (ms). */
export function GrowBar({
  tl, x1, x2, y, h = 5, from, to, color = palette.blue,
}: { tl: TimelineHandle; x1: number; x2: number; y: number; h?: number; from: number; to: number; color?: string }): ReactNode {
  const ref = useRef<SVGRectElement>(null);
  const write = (t: number): void => {
    const k = to > from ? clamp01((t - from) / (to - from)) : t >= from ? 1 : 0;
    const end = x1 + (x2 - x1) * k;
    ref.current?.setAttribute('x', Math.min(x1, end).toFixed(2));
    ref.current?.setAttribute('width', Math.abs(end - x1).toFixed(2));
  };
  useLayoutEffect(() => write(tl.clock.get()));
  useMotionValueEvent(tl.clock, 'change', write);
  return <rect ref={ref} x={x1} y={y - h / 2} width={0} height={h} rx={h / 2} fill={color} />;
}

/** Fixed ruler with ticks every `step` and labelled marks. */
export function Ruler({
  x1, x2, y, ticks = [], labels = [], color = palette.white,
}: { x1: number; x2: number; y: number; ticks?: readonly number[]; labels?: readonly { x: number; text: string }[]; color?: string }): ReactNode {
  return (
    <g data-testid="ruler">
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth={2} strokeLinecap="round" />
      {ticks.map((tx) => (
        <line key={tx} x1={tx} y1={y - 4} x2={tx} y2={y + 4} stroke={color} strokeWidth={1.6} />
      ))}
      {labels.map((l) => (
        <text key={l.text} x={l.x} y={y + 14} textAnchor="middle" fontSize={11} fontWeight={800} fill={color} fontFamily={FONT_FAMILY}>
          {l.text}
        </text>
      ))}
    </g>
  );
}

export type Tone = 'ink' | 'green' | 'red' | 'orange' | 'blue' | 'white' | 'gold';
const TONES: Record<Tone, { bg: string; fg: string }> = {
  ink: { bg: palette.ink, fg: palette.white },
  green: { bg: palette.greenDark, fg: palette.white },
  red: { bg: palette.redDark, fg: palette.white },
  orange: { bg: '#e08400', fg: palette.white },
  blue: { bg: palette.blueDark, fg: palette.white },
  white: { bg: palette.white, fg: palette.text },
  gold: { bg: palette.gold, fg: palette.ink },
};

/** Small rounded caption centred on (x, y) (or starting at x). `lines` stack vertically. */
export function Pill({ x: anchorX, y, lines, tone = 'ink', size = 11, align = 'center' }: { x: number; y: number; lines: readonly string[]; tone?: Tone; size?: number; align?: 'center' | 'start' }): ReactNode {
  const { bg, fg } = TONES[tone];
  const longest = Math.max(...lines.map((l) => l.length));
  const w = Math.round(longest * size * 0.56 + 14);
  const lh = size + 3;
  const h = lines.length * lh + 5;
  const x = align === 'start' ? anchorX + w / 2 : anchorX;
  return (
    <g data-testid="pill">
      <rect x={x - w / 2} y={y - h / 2 + 1.5} width={w} height={h} rx={h > 24 ? 8 : h / 2} fill="#000" opacity={0.14} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h > 24 ? 8 : h / 2} fill={bg} stroke={tone === 'white' ? palette.grayLight : 'none'} strokeWidth={1.5} />
      {lines.map((line, i) => (
        <text key={line} x={x} y={y - h / 2 + 2.5 + lh * (i + 0.5)} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fill={fg} fontFamily={FONT_FAMILY}>
          {line}
        </text>
      ))}
    </g>
  );
}

/** Green tick or red cross badge. */
export function Mark({ x, y, ok }: { x: number; y: number; ok: boolean }): ReactNode {
  const c = ok ? palette.green : palette.red;
  return (
    <g data-testid={ok ? 'mark-ok' : 'mark-ko'}>
      <circle cx={x} cy={y} r={8.5} fill={c} stroke={palette.white} strokeWidth={1.6} />
      {ok ? (
        <path d={`M${x - 4} ${y} L${x - 1} ${y + 3.2} L${x + 4.5} ${y - 3.5}`} fill="none" stroke={palette.white} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d={`M${x - 3.6} ${y - 3.6} L${x + 3.6} ${y + 3.6} M${x + 3.6} ${y - 3.6} L${x - 3.6} ${y + 3.6}`} stroke={palette.white} strokeWidth={2.4} strokeLinecap="round" />
      )}
    </g>
  );
}

/** Red warning triangle lying on the road (presignalisation), centred on (x, y), apex pointing west. */
export function WarnTriangle({ x, y, size = 1 }: { x: number; y: number; size?: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) rotate(-90) scale(${size})`} data-testid="warning-triangle">
      <polygon points="0,-9 9,7 -9,7" fill={palette.red} stroke={palette.redDark} strokeWidth={1.4} strokeLinejoin="round" />
      <polygon points="0,-4.2 4.6,4 -4.6,4" fill={palette.white} />
    </g>
  );
}

/** Wooden crate seen from above. */
export function Crate({ size = 11 }: { size?: number }): ReactNode {
  return (
    <g data-testid="crate">
      <rect x={-size / 2} y={-size / 2} width={size} height={size} rx={1.5} fill="#b9823e" stroke="#7a521f" strokeWidth={1.3} />
      <path d={`M${-size / 2} ${-size / 2} L${size / 2} ${size / 2} M${size / 2} ${-size / 2} L${-size / 2} ${size / 2}`} stroke="#7a521f" strokeWidth={1.2} />
    </g>
  );
}

/** Caravan facing east, centred on its origin; the drawbar goes east towards the towing car. */
export function Caravan({ length = 56, width = 19 }: { length?: number; width?: number }): ReactNode {
  return (
    <g data-testid="caravan">
      <line x1={length / 2 - 2} y1={0} x2={length / 2 + 12} y2={0} stroke={palette.ink} strokeWidth={2.4} strokeLinecap="round" />
      <rect x={-length / 2} y={-width / 2} width={length} height={width} rx={6} fill="#f4f1ea" stroke="#b9b2a4" strokeWidth={1.5} />
      <rect x={-length / 2 + 6} y={-width / 2 + 3} width={length - 14} height={width - 6} rx={3} fill="#e5e0d4" />
      <line x1={-length / 2 + 14} y1={-width / 2 + 3} x2={-length / 2 + 14} y2={width / 2 - 3} stroke="#c7c0b0" strokeWidth={1.2} />
      <circle cx={-length / 2 + 1.6} cy={-width / 2 + 4.6} r={1.6} fill={palette.red} />
      <circle cx={-length / 2 + 1.6} cy={width / 2 - 4.6} r={1.6} fill={palette.red} />
    </g>
  );
}

/** Covered trailer facing east, centred on its origin; the drawbar goes east towards the towing car. */
export function Trailer({ length = 40, width = 20, color = '#6b8f71' }: { length?: number; width?: number; color?: string }): ReactNode {
  return (
    <g data-testid="trailer">
      <line x1={length / 2 - 2} y1={0} x2={length / 2 + 12} y2={0} stroke={palette.ink} strokeWidth={2.4} strokeLinecap="round" />
      <rect x={-length / 2} y={-width / 2} width={length} height={width} rx={3} fill={color} stroke={shade(color, 0.3)} strokeWidth={1.5} />
      <line x1={-length / 2 + 3} y1={0} x2={length / 2 - 3} y2={0} stroke={shade(color, 0.22)} strokeWidth={1.6} />
      <line x1={-length / 6} y1={-width / 2} x2={-length / 6} y2={width / 2} stroke={shade(color, 0.22)} strokeWidth={1.6} />
      <line x1={length / 6} y1={-width / 2} x2={length / 6} y2={width / 2} stroke={shade(color, 0.22)} strokeWidth={1.6} />
      <circle cx={-length / 2 + 1.6} cy={-width / 2 + 4} r={1.6} fill={palette.red} />
      <circle cx={-length / 2 + 1.6} cy={width / 2 - 4} r={1.6} fill={palette.red} />
    </g>
  );
}

/** Headlight cone starting at the origin and opening towards +x. */
export function Beam({ length, spread, color = '#fff2a8', opacity = 0.55 }: { length: number; spread: number; color?: string; opacity?: number }): ReactNode {
  const id = `${useId()}-beam`;
  return (
    <g data-testid="beam">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity={0.04} />
        </linearGradient>
      </defs>
      <polygon points={`0,-3 ${length},${-spread} ${length},${spread} 0,3`} fill={`url(#${id})`} />
    </g>
  );
}

/** Soft round glow (fog lamp, glare). */
export function Glow({ x, y, r, color = palette.red, opacity = 0.5 }: { x: number; y: number; r: number; color?: string; opacity?: number }): ReactNode {
  const id = `${useId()}-glow`;
  return (
    <g data-testid="glow">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </g>
  );
}

/** Falling rain streaks over the whole scene, drifting with the clock. */
export function Rain({ tl }: { tl: TimelineHandle }): ReactNode {
  const apply = (node: SVGGElement, t: number): void => {
    node.setAttribute('transform', `translate(${((t * 0.03) % 14).toFixed(1)} ${((t * 0.09) % 28).toFixed(1)})`);
  };
  const drops: ReactNode[] = [];
  for (let gx = -28; gx < 380; gx += 22) {
    for (let gy = -56; gy < 250; gy += 28) {
      const jitter = ((gx * 7 + gy * 13) % 9) - 4;
      drops.push(<line key={`${gx}-${gy}`} x1={gx + jitter} y1={gy} x2={gx + jitter + 4} y2={gy + 11} />);
    }
  }
  return (
    <g data-testid="rain" stroke="#dff3ff" strokeWidth={1.4} strokeLinecap="round" opacity={0.65}>
      <Clocked tl={tl} apply={apply}>
        {drops}
      </Clocked>
    </g>
  );
}

/** Dashboard indicator: round lamp on a dark plate. */
export function DashLamp({ x, y, color, glyph = '!' }: { x: number; y: number; color: string; glyph?: string }): ReactNode {
  return (
    <g data-testid="dash-lamp">
      <circle cx={x} cy={y} r={13} fill={color} opacity={0.35} />
      <circle cx={x} cy={y} r={9} fill={color} stroke={palette.white} strokeWidth={1.4} />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
        {glyph}
      </text>
    </g>
  );
}

/** Steering wheel with two hands (hands on the wheel), 18 wide. */
export function WheelHands({ x, y }: { x: number; y: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="hands-on-wheel">
      <circle r={8} fill="none" stroke={palette.ink} strokeWidth={2.6} />
      <line x1={-8} y1={0} x2={8} y2={0} stroke={palette.ink} strokeWidth={2} />
      <line x1={0} y1={0} x2={0} y2={8} stroke={palette.ink} strokeWidth={2} />
      <circle cx={-7.6} cy={-1.8} r={2.6} fill="#e8b48a" stroke="#a9744a" strokeWidth={0.8} />
      <circle cx={7.6} cy={-1.8} r={2.6} fill="#e8b48a" stroke="#a9744a" strokeWidth={0.8} />
    </g>
  );
}

/** Yellow high-visibility vest pictogram. */
export function VestIcon({ x, y }: { x: number; y: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="vest-icon">
      <circle r={12} fill={palette.white} stroke={palette.gold} strokeWidth={2} />
      <path d="M-6 -6 L-2.5 -7 L0 -4.5 L2.5 -7 L6 -6 L5 6.5 H-5 Z" fill="#f2e600" stroke="#b7a800" strokeWidth={1} strokeLinejoin="round" />
      <line x1={-5} y1={1.5} x2={5} y2={1.5} stroke={palette.white} strokeWidth={1.6} />
    </g>
  );
}

/** Tyre burst: spiky star plus sparks, centred on (x, y). */
export function Burst({ x, y }: { x: number; y: number }): ReactNode {
  const pts = Array.from({ length: 12 }, (_, i) => {
    const a = (Math.PI / 6) * i;
    const r = i % 2 === 0 ? 11 : 5.5;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return (
    <g data-testid="burst">
      <polygon points={pts} fill={palette.gold} stroke={palette.orange} strokeWidth={1.4} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={3} fill={palette.red} />
    </g>
  );
}

/** Translucent outline around a rectangle (highlighted vehicles, zones). */
export function Highlight({ x, y, w, h, color }: { x: number; y: number; w: number; h: number; color: string }): ReactNode {
  return (
    <g data-testid="highlight">
      <rect x={x} y={y} width={w} height={h} rx={7} fill={color} opacity={0.28} />
      <rect x={x} y={y} width={w} height={h} rx={7} fill="none" stroke={color} strokeWidth={2.4} strokeDasharray="6 3" />
    </g>
  );
}

/** Bathroom-style scale showing a (greyed, struck out) weight. */
export function Scale({ x, y, text, struck = true }: { x: number; y: number; text: string; struck?: boolean }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="scale">
      <rect x={-28} y={-14} width={56} height={28} rx={7} fill="#d9d9d9" stroke="#afafaf" strokeWidth={1.6} />
      <rect x={-23} y={-9} width={46} height={9} rx={2} fill="#eef4f0" />
      <text x={0} y={-4.5} textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={800} fill="#8a8a8a" fontFamily={FONT_FAMILY}>
        {text}
      </text>
      {struck && <line x1={-20} y1={0} x2={20} y2={-9} stroke={palette.red} strokeWidth={2.2} strokeLinecap="round" />}
      <circle cx={0} cy={7} r={2.2} fill="#9a9a9a" />
    </g>
  );
}
