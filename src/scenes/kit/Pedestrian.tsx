import type { ReactNode } from 'react';
import type { Pose } from './path';
import { palette, shade } from './theme';

export type PedestrianKind = 'adult' | 'child' | 'cane' | 'wheelchair';

export interface PedestrianProps {
  /** adult, child, `cane` (white cane: blind or visually impaired), `wheelchair` (reduced mobility). */
  readonly kind?: PedestrianKind;
  /** Clothing colour. */
  readonly color?: string;
  readonly pose?: Pose;
}

const DEFAULT_COLOR: Record<PedestrianKind, string> = {
  adult: palette.blue,
  child: palette.gold,
  cane: palette.purple,
  wheelchair: palette.green,
};

/** Top-down pedestrian facing east (+x), centred on its origin; Actor rotates it along its path. */
export function Pedestrian({ kind = 'adult', color, pose }: PedestrianProps): ReactNode {
  const body = color ?? DEFAULT_COLOR[kind];
  const scale = kind === 'child' ? 1.05 : 1.5;
  const node = (
    <g data-testid={`pedestrian-${kind}`}>
      {kind === 'wheelchair' && (
        <g transform="scale(1.3)">
          <rect x={-6} y={-7.5} width={11} height={3} rx={1.5} fill={palette.ink} />
          <rect x={-6} y={4.5} width={11} height={3} rx={1.5} fill={palette.ink} />
          <rect x={-4} y={-5} width={9} height={10} rx={2} fill={palette.gray} />
        </g>
      )}
      {kind === 'cane' && (
        <g transform="scale(1.3)">
          <line x1={3} y1={4} x2={15} y2={9} stroke={palette.white} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={8} y1={6} x2={9.8} y2={6.8} stroke={palette.red} strokeWidth={1.8} />
          <line x1={12} y1={7.8} x2={13.8} y2={8.6} stroke={palette.red} strokeWidth={1.8} />
        </g>
      )}
      <g transform={`scale(${scale})`}>
        <ellipse cx={0} cy={0} rx={3.4} ry={6} fill={body} stroke={shade(body, 0.25)} strokeWidth={0.9} />
        <circle cx={1.2} cy={0} r={3.2} fill="#7a4b2a" stroke="#5a3519" strokeWidth={0.8} />
        {kind === 'cane' && <circle cx={4} cy={1.5} r={1.1} fill={palette.white} />}
      </g>
    </g>
  );
  if (!pose) return node;
  return <g transform={`translate(${pose.x} ${pose.y}) rotate(${pose.angle})`}>{node}</g>;
}
