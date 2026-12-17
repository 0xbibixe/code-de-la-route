import type { ReactNode } from 'react';
import { TreeArt } from './elementArt';
import { palette, shade } from './theme';

export function Tree({ x, y, size = 1 }: { x: number; y: number; size?: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} data-testid="tree">
      <TreeArt />
    </g>
  );
}

export interface BuildingProps {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly color?: string;
}

/** Roof seen from above: flat shadow, roof, ridge line. */
export function Building({ x, y, width, height, color = palette.roof }: BuildingProps): ReactNode {
  return (
    <g data-testid="building">
      <rect x={x + 3} y={y + 3} width={width} height={height} rx={3} fill="#000" opacity={0.12} />
      <rect x={x} y={y} width={width} height={height} rx={3} fill={color} stroke={shade(color, 0.2)} strokeWidth={1.5} />
      <line x1={x + 4} y1={y + height / 2} x2={x + width - 4} y2={y + height / 2} stroke={shade(color, 0.18)} strokeWidth={2} />
    </g>
  );
}
