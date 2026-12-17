import type { ReactNode } from 'react';
import {
  Actor, at, Building, CENTER_X, CENTER_Y, drive, lamp, palette, polyline, Road, SceneFrame, set, startPose, StopLine, TrafficLight, Tree,
  useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, COLOR_A, COLOR_B, LANE_E, LANE_N, LANE_W, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Agent de la circulation face à un feu vert',
  desc: "Vue de dessus : votre voiture bleue approche d'un carrefour dont le feu est vert pour vous ; un agent de police au centre du carrefour, face à vous, fait un signe d'arrêt.",
} as const;

const vPath = polyline([[LANE_N, 224], [LANE_N, 186]]);
const aGo = polyline([[236, LANE_W], [60, LANE_W]]);
const bGo = polyline([[124, LANE_E], [300, LANE_E]]);

/** Police officer seen from above, facing south, one arm stretched toward the car with the palm raised. */
function Officer({ x, y }: { x: number; y: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="officer">
      <ellipse cx={0} cy={1} rx={8} ry={5.5} fill="#2f4f9d" stroke="#223a74" strokeWidth={1} />
      <line x1={0} y1={2} x2={0} y2={16} stroke="#2f4f9d" strokeWidth={4.4} strokeLinecap="round" />
      <rect x={-4.6} y={14.5} width={9.2} height={4.4} rx={2} fill={palette.white} stroke="#c8c8c8" strokeWidth={0.8} />
      <line x1={-5} y1={-1} x2={-9} y2={5} stroke="#2f4f9d" strokeWidth={3.6} strokeLinecap="round" />
      <circle cx={0} cy={1} r={4.2} fill="#f1c9a0" stroke="#b98a62" strokeWidth={0.8} />
      <circle cx={0} cy={0.5} r={4.6} fill="none" stroke={palette.white} strokeWidth={1.8} strokeDasharray="2.6 2" />
    </g>
  );
}

const STEPS = [
  at(0, drive('v', vPath, 3000, 'easeOut')),
  at(0, lamp('v', 'brake', 3000)),
  at(3200, set('note', true)),
  at(5000, drive('a', aGo, 1900, 'easeIn')),
  at(5000, drive('b', bGo, 1900, 'easeIn')),
  at(5000, set('release', true)),
  at(7400, set('end', true)),
] as const;

/** The officer's gesture overrides the green light: V stops, the cross traffic (red light) is let through. */
export default function PrioritesAgentFeuVert({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={10} width={84} height={44} />
      <Building x={282} y={10} width={70} height={42} color="#d8c9b8" />
      <Building x={282} y={190} width={70} height={42} color="#cfd6dc" />
      <Tree x={36} y={196} size={0.9} />
      <Tree x={118} y={26} size={0.8} />
      <Road layout="cross" />
      <StopLine x={LANE_N} y={164} angle={-90} />
      <TrafficLight x={226} y={172} state="green" />
      <TrafficLight x={226} y={70} state="red" />
      <TrafficLight x={134} y={170} state="red" />
      <Actor id="a" initial={startPose(aGo)}>
        <Vehicle kind="car" color={COLOR_A} signals={{ brake: true }} />
      </Actor>
      <Actor id="b" initial={startPose(bGo)}>
        <Vehicle kind="car" color={COLOR_B} signals={{ brake: true }} />
      </Actor>
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <g transform="translate(0 -2) scale(1.5)" style={{ transformOrigin: `${CENTER_X}px ${CENTER_Y}px` }}>
        <Officer x={CENTER_X} y={CENTER_Y - 6} />
      </g>
      <Caption x={74} y={192} lines={['L’agent prime', 'sur le feu']} visible={note} />
    </SceneFrame>
  );
}
