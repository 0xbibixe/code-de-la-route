import { useId, type ReactNode } from 'react';
import { LANE_WIDTH, palette } from './theme';

interface PlacedProps {
  readonly x: number;
  readonly y: number;
  /** Direction of travel of the traffic concerned, in degrees (0 = east, 90 = south). */
  readonly angle?: number;
}

const place = ({ x, y, angle = 0 }: PlacedProps): string => `translate(${x} ${y}) rotate(${angle})`;

export interface LaneLineProps {
  readonly from: readonly [number, number];
  readonly to: readonly [number, number];
  readonly style?: 'solid' | 'dashed';
}

/** Free-form lane line (continuous or dashed). */
export function LaneLine({ from, to, style = 'solid' }: LaneLineProps): ReactNode {
  return (
    <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={palette.white} strokeWidth={2} strokeDasharray={style === 'dashed' ? '10 9' : undefined} />
  );
}

/** Stop line across one lane (traffic travels along `angle`). */
export function StopLine({ x, y, angle = 0, width = LANE_WIDTH - 4 }: PlacedProps & { width?: number }): ReactNode {
  return <rect transform={place({ x, y, angle })} x={-2} y={-width / 2} width={4} height={width} fill={palette.white} />;
}

/** Give-way line: a row of triangles pointing at the approaching traffic. */
export function YieldLine({ x, y, angle = 0, width = LANE_WIDTH - 4 }: PlacedProps & { width?: number }): ReactNode {
  const count = Math.max(2, Math.round(width / 9));
  const step = width / count;
  return (
    <g transform={place({ x, y, angle })}>
      {Array.from({ length: count }, (_, i) => {
        const cy = -width / 2 + step * (i + 0.5);
        return <polygon key={i} points={`3,${cy - step / 2 + 1} 3,${cy + step / 2 - 1} -4,${cy}`} fill={palette.white} />;
      })}
    </g>
  );
}

/** "STOP" painted on the road, readable for traffic travelling along `angle`. */
export function StopText({ x, y, angle = 0 }: PlacedProps): ReactNode {
  return (
    <text
      transform={`${place({ x, y, angle })} rotate(90)`}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={9}
      fontWeight={800}
      fill={palette.white}
      opacity={0.9}
    >
      STOP
    </text>
  );
}

export interface CrosswalkProps extends PlacedProps {
  /** Distance covered across the road (default: a two-lane road, 60). */
  readonly span?: number;
  /** Depth along the traffic direction (default 14). */
  readonly depth?: number;
}

/** Zebra crossing: bars parallel to the traffic, repeated across the carriageway. */
export function Crosswalk({ x, y, angle = 0, span = 2 * LANE_WIDTH, depth = 14 }: CrosswalkProps): ReactNode {
  const bar = 5;
  const gap = 4.5;
  const count = Math.floor((span + gap) / (bar + gap));
  const used = count * bar + (count - 1) * gap;
  return (
    <g transform={place({ x, y, angle })} data-testid="crosswalk">
      {Array.from({ length: count }, (_, i) => (
        <rect key={i} x={-depth / 2} y={-used / 2 + i * (bar + gap)} width={depth} height={bar} rx={1} fill={palette.white} />
      ))}
    </g>
  );
}

export interface ZebraProps extends PlacedProps {
  readonly width: number;
  readonly height: number;
}

/** Hatched zone (zebra area, painted island) - diagonal bars clipped to a rectangle. */
export function Zebra({ x, y, angle = 0, width, height }: ZebraProps): ReactNode {
  const clipId = `${useId()}-zebra`;
  const bars = Math.ceil((width + height) / 10);
  return (
    <g transform={place({ x, y, angle })} data-testid="zebra">
      <clipPath id={clipId}>
        <rect x={-width / 2} y={-height / 2} width={width} height={height} />
      </clipPath>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} fill="none" stroke={palette.white} strokeWidth={1.5} />
      <g clipPath={`url(#${clipId})`}>
        {Array.from({ length: bars }, (_, i) => {
          const o = -width / 2 - height + i * 10;
          return <line key={i} x1={o} y1={height / 2} x2={o + height} y2={-height / 2} stroke={palette.white} strokeWidth={3.5} />;
        })}
      </g>
    </g>
  );
}

/** Advanced bike box ("sas velo"): green rectangle with a bike pictogram. */
export function BikeBox({ x, y, angle = 0, width = LANE_WIDTH * 2 - 6, depth = 16 }: PlacedProps & { width?: number; depth?: number }): ReactNode {
  return (
    <g transform={place({ x, y, angle })} data-testid="bike-box">
      <rect x={-depth / 2} y={-width / 2} width={depth} height={width} rx={3} fill={palette.green} opacity={0.9} />
      <g transform="rotate(90)" fill="none" stroke={palette.white} strokeWidth={1.4}>
        <circle cx={-4.5} cy={2} r={2.6} />
        <circle cx={4.5} cy={2} r={2.6} />
        <path d="M-4.5 2 L-1 -2.5 L3 -2.5 L4.5 2 M-1 -2.5 L1 2 L-4.5 2" />
      </g>
    </g>
  );
}

export type ArrowKind = 'straight' | 'left' | 'right';

/** Direction arrow painted on the road. */
export function RoadArrow({ x, y, angle = 0, kind = 'straight' }: PlacedProps & { kind?: ArrowKind }): ReactNode {
  const t = kind === 'left' ? -1 : kind === 'right' ? 1 : 0;
  const shaft = t === 0 ? 'M-12 0 H4' : `M-12 0 H-3 Q3 0 3 ${t * 6} V${t * 9}`;
  const head = t === 0 ? '3,-5.5 13,0 3,5.5' : `-2.5,${t * 9} 8.5,${t * 9} 3,${t * 17}`;
  return (
    <g transform={place({ x, y, angle })} opacity={0.9} data-testid="road-arrow">
      <path d={shaft} fill="none" stroke={palette.white} strokeWidth={3.4} />
      <polygon points={head} fill={palette.white} />
    </g>
  );
}
