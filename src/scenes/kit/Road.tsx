import type { ReactNode } from 'react';
import { CENTER_X, CENTER_Y, LANE_WIDTH, MARKING_WIDTH, palette, ROUNDABOUT_RING_WIDTH, SCENE_HEIGHT, SCENE_WIDTH } from './theme';

export type Arm = 'N' | 'E' | 'S' | 'W';
export type RoadLayout = 'straight' | 't' | 'cross' | 'roundabout';
export type CenterLine = 'dashed' | 'solid' | 'double' | 'none';

export interface RoadProps {
  /** straight = W-E; t = W-E + S (see `stem`); cross = 4 arms; roundabout = 4 arms + ring. */
  readonly layout?: RoadLayout;
  /** Explicit arms, overriding the layout preset. */
  readonly arms?: readonly Arm[];
  /** For layout 't': which side the side road leaves (default 'S'). */
  readonly stem?: 'N' | 'S';
  /** Lanes per direction (default 1). */
  readonly lanes?: number;
  readonly centerLine?: CenterLine;
  /** Roundabout ring centre-line radius (default 46). */
  readonly ringRadius?: number;
}

const PRESETS: Record<RoadLayout, readonly Arm[]> = {
  straight: ['W', 'E'],
  t: ['W', 'E', 'S'],
  cross: ['N', 'E', 'S', 'W'],
  roundabout: ['N', 'E', 'S', 'W'],
};

/** Half width of the carriageway for a number of lanes per direction. */
export const halfWidth = (lanes = 1): number => lanes * LANE_WIDTH;

/**
 * Cross coordinate of the centre of a lane for traffic travelling in `heading` (right-hand traffic).
 * E/W return a y; N/S return an x. `lane` 0 is the lane nearest the centre line.
 */
export function laneCoord(heading: Arm, lane = 0): number {
  const offset = LANE_WIDTH * (lane + 0.5);
  if (heading === 'E') return CENTER_Y + offset;
  if (heading === 'W') return CENTER_Y - offset;
  if (heading === 'S') return CENTER_X - offset;
  return CENTER_X + offset;
}

interface ArmRect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

function armRect(arm: Arm, hw: number): ArmRect {
  switch (arm) {
    case 'W':
      return { x: 0, y: CENTER_Y - hw, w: CENTER_X, h: 2 * hw };
    case 'E':
      return { x: CENTER_X, y: CENTER_Y - hw, w: SCENE_WIDTH - CENTER_X, h: 2 * hw };
    case 'N':
      return { x: CENTER_X - hw, y: 0, w: 2 * hw, h: CENTER_Y };
    case 'S':
      return { x: CENTER_X - hw, y: CENTER_Y, w: 2 * hw, h: SCENE_HEIGHT - CENTER_Y };
  }
}

interface LineSpec {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

/** A line parallel to an arm at lateral `offset` from the axis, from its outer end to `gap` from the centre. */
function armLine(arm: Arm, offset: number, gap: number): LineSpec {
  switch (arm) {
    case 'W':
      return { x1: 0, y1: CENTER_Y + offset, x2: CENTER_X - gap, y2: CENTER_Y + offset };
    case 'E':
      return { x1: CENTER_X + gap, y1: CENTER_Y + offset, x2: SCENE_WIDTH, y2: CENTER_Y + offset };
    case 'N':
      return { x1: CENTER_X + offset, y1: 0, x2: CENTER_X + offset, y2: CENTER_Y - gap };
    case 'S':
      return { x1: CENTER_X + offset, y1: CENTER_Y + gap, x2: CENTER_X + offset, y2: SCENE_HEIGHT };
  }
}

function Line({ spec, dashed = false, width = MARKING_WIDTH, color = palette.white }: { spec: LineSpec; dashed?: boolean; width?: number; color?: string }): ReactNode {
  return (
    <line
      x1={spec.x1}
      y1={spec.y1}
      x2={spec.x2}
      y2={spec.y2}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? '10 9' : undefined}
    />
  );
}

function armMarkings(arm: Arm, hw: number, lanes: number, gap: number, centerLine: CenterLine): ReactNode[] {
  const nodes: ReactNode[] = [];
  const edge = Math.max(hw - 1.5, 0);
  nodes.push(<Line key={`${arm}-e1`} spec={armLine(arm, -edge, gap)} />);
  nodes.push(<Line key={`${arm}-e2`} spec={armLine(arm, edge, gap)} />);
  for (let k = 1; k < lanes; k += 1) {
    nodes.push(<Line key={`${arm}-l${k}`} spec={armLine(arm, k * LANE_WIDTH, gap)} dashed width={1.5} />);
    nodes.push(<Line key={`${arm}-r${k}`} spec={armLine(arm, -k * LANE_WIDTH, gap)} dashed width={1.5} />);
  }
  if (centerLine === 'dashed' || centerLine === 'solid') {
    nodes.push(<Line key={`${arm}-c`} spec={armLine(arm, 0, gap)} dashed={centerLine === 'dashed'} />);
  } else if (centerLine === 'double') {
    nodes.push(<Line key={`${arm}-c1`} spec={armLine(arm, -1.8, gap)} />);
    nodes.push(<Line key={`${arm}-c2`} spec={armLine(arm, 1.8, gap)} />);
  }
  return nodes;
}

/**
 * Asphalt, edge lines, lane lines and centre line for a straight road, T, crossroads or
 * roundabout, centred on (180, 120) in the 360x240 scene. Draw it before vehicles.
 */
export function Road({ layout = 'straight', arms, stem = 'S', lanes = 1, centerLine = 'dashed', ringRadius = 46 }: RoadProps): ReactNode {
  const hw = halfWidth(lanes);
  const chosen: readonly Arm[] = arms ?? (layout === 't' ? ['W', 'E', stem] : PRESETS[layout]);
  const isRound = layout === 'roundabout';
  const isJunction = chosen.length > 2 && !(chosen.length === 2);
  const outer = ringRadius + ROUNDABOUT_RING_WIDTH / 2;
  const gap = isRound ? outer + 2 : isJunction ? hw : 0;
  return (
    <g data-testid="road" data-layout={layout}>
      {chosen.map((arm) => {
        const r = armRect(arm, hw);
        return <rect key={arm} x={r.x} y={r.y} width={r.w} height={r.h} fill={palette.asphalt} />;
      })}
      {isJunction && !isRound && <rect x={CENTER_X - hw} y={CENTER_Y - hw} width={2 * hw} height={2 * hw} fill={palette.asphalt} />}
      {chosen.map((arm) => armMarkings(arm, hw, lanes, gap, centerLine))}
      {isRound && (
        <g data-testid="roundabout-ring">
          <circle cx={CENTER_X} cy={CENTER_Y} r={ringRadius} fill="none" stroke={palette.asphalt} strokeWidth={ROUNDABOUT_RING_WIDTH} />
          <circle cx={CENTER_X} cy={CENTER_Y} r={outer - 1.5} fill="none" stroke={palette.white} strokeWidth={1.5} strokeDasharray="14 8" />
          <circle cx={CENTER_X} cy={CENTER_Y} r={ringRadius - ROUNDABOUT_RING_WIDTH / 2} fill={palette.grassDark} stroke={palette.sidewalk} strokeWidth={4} />
          <circle cx={CENTER_X} cy={CENTER_Y} r={11} fill={palette.green} />
          <circle cx={CENTER_X - 2} cy={CENTER_Y - 3} r={6} fill="#6edc1a" />
        </g>
      )}
    </g>
  );
}
