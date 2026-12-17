import type { ReactNode } from 'react';
import { TreeArt } from './elementArt';
import { BuildingArt, TrafficConeArt } from './sceneryArt';
import { palette } from './theme';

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

/** Roof seen from above (drawn in Figma): soft shadow, two slopes, tile lines, ridge, vent. Bounding box unchanged. */
export function Building({ x, y, width, height, color = palette.roof }: BuildingProps): ReactNode {
  return (
    <g data-testid="building">
      <BuildingArt x={x} y={y} width={width} height={height} color={color} />
    </g>
  );
}

/** Traffic cone seen from above (about 10 x 10), centred on (x, y). */
export function TrafficCone({ x, y, size = 1 }: { x: number; y: number; size?: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} data-testid="traffic-cone">
      <TrafficConeArt />
    </g>
  );
}
