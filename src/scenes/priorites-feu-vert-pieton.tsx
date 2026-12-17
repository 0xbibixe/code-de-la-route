import {
  Actor, at, blink, Building, Crosswalk, drive, lamp, pathFrom, Pedestrian, polyline, Road, SceneFrame, set, startPose, TrafficLight, Tree,
  useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, LANE_E, LANE_N, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu vert, tourne-à-droite et piéton engagé',
  desc: "Vue de dessus : votre voiture bleue, feu vert, tourne à droite ; un piéton est déjà engagé sur le passage piétons de la rue de droite.",
} as const;

const CROSS_X = 252;
const vPath = pathFrom(LANE_N, 224).line(LANE_N, 155).arc(LANE_N + 20, 155, 20, 180, 270).line(218, LANE_E).build();
const pWalk = polyline([[CROSS_X, 160], [CROSS_X, 86]]);

const STEPS = [
  at(0, drive('v', vPath, 2900, 'easeOut')),
  at(0, blink('v', 'right', 2900)),
  at(1500, lamp('v', 'brake', 1400)),
  at(0, drive('p', pWalk, 7400, 'linear')),
  at(2900, set('note', true)),
  at(7800, set('end', true)),
] as const;

/** Green light, right turn: V stops for the pedestrian on the crossing (and the queue beyond leaves no room). */
export default function PrioritesFeuVertPieton({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={10} width={84} height={44} />
      <Building x={272} y={10} width={80} height={42} color="#d8c9b8" />
      <Tree x={118} y={26} size={0.8} />
      <Tree x={332} y={196} size={0.9} />
      <Road layout="cross" />
      <Crosswalk x={CROSS_X} y={120} angle={0} />
      <TrafficLight x={226} y={176} state="green" />
      <TrafficLight x={CROSS_X} y={60} state="green" kind="pedestrian" />
      <TrafficLight x={CROSS_X} y={170} state="green" kind="pedestrian" />
      <g transform={`translate(296 ${LANE_E})`} data-testid="queue-van">
        <Vehicle kind="van" color="#ffc800" signals={{ brake: true }} />
      </g>
      <g transform={`translate(338 ${LANE_E})`} data-testid="queue-car">
        <Vehicle kind="car" color="#ff9600" signals={{ brake: true }} />
      </g>
      <Actor id="p" initial={startPose(pWalk)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <Caption x={74} y={150} lines={['Je cède au piéton', 'malgré le feu vert']} visible={note} />
    </SceneFrame>
  );
}
