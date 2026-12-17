import type { ReactNode } from 'react';
import { palette } from './theme';

export type SignShape = 'disc' | 'triangle' | 'octagon' | 'square';
export type SignGlyph = 'none' | 'stop' | 'arrow-up' | 'arrow-left' | 'arrow-right' | 'no-entry' | 'person' | 'bike';

export interface SignProps {
  readonly x: number;
  readonly y: number;
  readonly shape: SignShape;
  readonly glyph?: SignGlyph;
  /** Point the triangle down (give way). */
  readonly inverted?: boolean;
  /** Overrides the glyph with a short text (e.g. "30"). */
  readonly label?: string;
  /** Size in scene units (default 22). */
  readonly size?: number;
}

const octagon = (r: number): string =>
  Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI / 4) * i + Math.PI / 8;
    return `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

function Glyph({ glyph, tint }: { glyph: SignGlyph; tint: string }): ReactNode {
  switch (glyph) {
    case 'arrow-up':
      return <path d="M0 -6 L5 0 H2 V6 H-2 V0 H-5 Z" fill={tint} />;
    case 'arrow-left':
      return <path d="M-6 0 L0 -5 V-2 H6 V2 H0 V5 Z" fill={tint} />;
    case 'arrow-right':
      return <path d="M6 0 L0 -5 V-2 H-6 V2 H0 V5 Z" fill={tint} />;
    case 'no-entry':
      return <rect x={-6} y={-1.8} width={12} height={3.6} fill={palette.white} />;
    case 'person':
      return (
        <g fill={tint}>
          <circle cx={0} cy={-4} r={1.8} />
          <path d="M-3 5 L-1 -1.5 H1 L3 5 H1.2 L0 2 L-1.2 5 Z" />
        </g>
      );
    case 'bike':
      return (
        <g fill="none" stroke={tint} strokeWidth={1.2}>
          <circle cx={-4} cy={2.5} r={2.6} />
          <circle cx={4} cy={2.5} r={2.6} />
          <path d="M-4 2.5 L-1 -2.5 H2.5 L4 2.5 M-1 -2.5 L1 2.5 H-4" />
        </g>
      );
    case 'stop':
    case 'none':
      return null;
  }
}

/**
 * Generic road sign (simple shapes). Official panels are SVG files in public/signs/; use this
 * for lightweight scene dressing. Drawn upright, with a short post.
 */
export function Sign({ x, y, shape, glyph = 'none', inverted = false, label, size = 22 }: SignProps): ReactNode {
  const k = size / 22;
  const text = glyph === 'stop' ? 'STOP' : label;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} data-testid="sign" data-shape={shape}>
      <rect x={-1} y={9} width={2} height={7} fill={palette.gray} />
      {shape === 'disc' && (
        <>
          <circle r={11} fill={palette.white} stroke={glyph === 'no-entry' ? palette.red : palette.red} strokeWidth={3} />
          {glyph === 'no-entry' && <circle r={8.2} fill={palette.red} />}
          <Glyph glyph={glyph} tint={palette.text} />
        </>
      )}
      {shape === 'triangle' && (
        <g transform={inverted ? 'rotate(180)' : undefined}>
          <polygon points="0,-11 11,9 -11,9" fill={palette.red} strokeLinejoin="round" stroke={palette.red} strokeWidth={2} />
          <polygon points="0,-6.5 6.8,6 -6.8,6" fill={palette.white} />
          {!inverted && <Glyph glyph={glyph} tint={palette.text} />}
        </g>
      )}
      {shape === 'octagon' && (
        <>
          <polygon points={octagon(12)} fill={palette.red} stroke={palette.white} strokeWidth={1.4} />
          <Glyph glyph={glyph} tint={palette.white} />
        </>
      )}
      {shape === 'square' && (
        <>
          <rect x={-10} y={-10} width={20} height={20} rx={3} fill={palette.blue} stroke={palette.white} strokeWidth={1.4} />
          <Glyph glyph={glyph} tint={palette.white} />
        </>
      )}
      {text && (
        <text textAnchor="middle" dominantBaseline="central" fontSize={glyph === 'stop' ? 6.4 : 9} fontWeight={800} fill={shape === 'octagon' || shape === 'square' ? palette.white : palette.text}>
          {text}
        </text>
      )}
    </g>
  );
}
