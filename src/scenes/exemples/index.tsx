/**
 * Local building blocks of the "exemples" scenes (illustrations of generic exam situations).
 * Folder is not matched by the `scenes/*.tsx` glob, so it is not exposed as a scene.
 */
import { useId, type ReactNode } from 'react';
import { FONT_FAMILY, palette } from '../kit';

export { Show, Tween, Glow, Mark } from '../mech-parts';
export { Caption, Beam, Spray, Guardrail, Lanes, Me, OTHER, Forbidden, Fade, Dimension, SpeedBadge, WarningTriangle, HazardHalo, Tag } from '../route-parts';
export { Dim, RealSign, Sidewalk } from '../priorites-b-parts';

export const NIGHT = '#0b1a3a';
export const FONT_MIN = 11.5;

/** Darkens the scene underneath (draw it before the lit actors). */
export function Night({ opacity = 0.52 }: { opacity?: number }): ReactNode {
  return <rect width={360} height={240} fill={NIGHT} opacity={opacity} pointerEvents="none" data-testid="night" />;
}

/** Fog bank: transparent on the left, almost opaque on the right (from x0 to x1). */
export function FogBank({ x0, x1, opacity = 0.86 }: { x0: number; x1: number; opacity?: number }): ReactNode {
  const id = `${useId()}-fog`;
  return (
    <g data-testid="fog" pointerEvents="none">
      <defs>
        <linearGradient id={id} x1={x0} x2={x1} y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#eef1f3" stopOpacity={0} />
          <stop offset="1" stopColor="#eef1f3" stopOpacity={opacity} />
        </linearGradient>
      </defs>
      <rect width={360} height={240} fill={`url(#${id})`} />
    </g>
  );
}

/** A horizontal two-way road strip with edge lines and a centre line, from y to y + h. */
export function Strip({ y, h, centre = 'dashed', x0 = 0, x1 = 360 }: { y: number; h: number; centre?: 'dashed' | 'none'; x0?: number; x1?: number }): ReactNode {
  return (
    <g data-testid="strip">
      <rect x={x0} y={y} width={x1 - x0} height={h} fill={palette.asphalt} />
      <line x1={x0} y1={y + 1.5} x2={x1} y2={y + 1.5} stroke={palette.white} strokeWidth={1.8} />
      <line x1={x0} y1={y + h - 1.5} x2={x1} y2={y + h - 1.5} stroke={palette.white} strokeWidth={1.8} />
      {centre === 'dashed' && <line x1={x0} y1={y + h / 2} x2={x1} y2={y + h / 2} stroke={palette.white} strokeWidth={1.8} strokeDasharray="10 9" />}
    </g>
  );
}

/** Rain streaks limited to a horizontal band of the scene. */
export function RainBand({ y, h }: { y: number; h: number }): ReactNode {
  const id = `${useId()}-rain`;
  const streaks = Array.from({ length: 34 }, (_, i) => ({ x: (i * 47 + 13) % 360, y: y + ((i * 31 + 7) % Math.max(h - 12, 1)) }));
  return (
    <g data-testid="rain-band" pointerEvents="none">
      <clipPath id={id}>
        <rect x={0} y={y} width={360} height={h} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={0} y={y} width={360} height={h} fill="#4d6275" opacity={0.22} />
        <g stroke={palette.white} strokeWidth={1.2} strokeLinecap="round" opacity={0.65}>
          {streaks.map((s) => (
            <line key={`${s.x}-${s.y}`} x1={s.x} y1={s.y} x2={s.x - 4} y2={s.y + 11} />
          ))}
        </g>
      </g>
    </g>
  );
}

/** Vertical gap ruler in local coordinates: from y = 0 up to y = -gap, with a label pill on its right. */
export function GapRuler({ gap, label }: { gap: number; label: string }): ReactNode {
  const w = label.length * 7 + 14;
  const bars = (
    <>
      <line x1={0} y1={0} x2={0} y2={-gap} />
      <line x1={-4} y1={0} x2={4} y2={0} />
      <line x1={-4} y1={-gap} x2={4} y2={-gap} />
    </>
  );
  return (
    <g data-testid="gap-ruler" strokeLinecap="round">
      <g stroke={palette.white} strokeWidth={4}>{bars}</g>
      <g stroke={palette.ink} strokeWidth={1.6}>{bars}</g>
      <rect x={10} y={-gap / 2 - 9} width={w} height={18} rx={9} fill={palette.white} stroke={palette.ink} strokeWidth={1.5} />
      <text x={10 + w / 2} y={-gap / 2} textAnchor="middle" dominantBaseline="central" fontSize={FONT_MIN} fontWeight={800} fill={palette.ink} fontFamily={FONT_FAMILY}>
        {label}
      </text>
    </g>
  );
}
