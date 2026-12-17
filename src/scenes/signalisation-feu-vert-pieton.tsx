import {
  Actor, blink, Building, Crosswalk, drive, lamp, laneCoord, par, pathFrom, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose,
  StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait, type LightState,
} from './kit';
import { Leader, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Virage à droite au vert, piéton qui traverse',
  desc: 'Une voiture jaune, clignotant droit allumé, attend au vert. Un piéton traverse la rue de droite. La voiture s’arrête avant le passage et attend qu’il ait fini.',
} as const;

const LANE_N = laneCoord('N'); // x of the northbound lane
const LANE_E = laneCoord('E'); // y of the eastbound lane
const R = 22;

/** Start at the stop line, creep into the turn, stop before the crosswalk. */
const creep = pathFrom(LANE_N, 194).line(LANE_N, LANE_E + R).arc(LANE_N + R, LANE_E + R, R, 180, 222).build();
/** Finish the turn once the pedestrian has cleared the lane. */
const finish = pathFrom(LANE_N + R + R * Math.cos((222 * Math.PI) / 180), LANE_E + R + R * Math.sin((222 * Math.PI) / 180))
  .arc(LANE_N + R, LANE_E + R, R, 222, 270)
  .line(330, LANE_E)
  .build();
const walk = polyline([[236, 112], [236, 162]]);

const STEPS = [
  set('car', 'green'),
  set('ped', 'green'),
  par(
    blink('car', 'right', 6600),
    seq(wait(1400), drive('car', creep, 1600, 'easeInOut'), wait(1400), set('step', 2), drive('car', finish, 2200, 'easeIn')),
    seq(wait(300), set('step', 1), drive('ped', walk, 4800, 'linear'), set('ped', 'red')),
    seq(wait(1400), lamp('car', 'brake', 3000)),
  ),
  wait(300),
] as const;

/** Green light, right turn: the engaged pedestrian goes first. */
export default function SignalisationFeuVertPieton({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const car = useValue<LightState>(tl, 'car', 'green');
  const ped = useValue<LightState>(tl, 'ped', 'green');
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={18} y={10} width={100} height={52} color="#d8c9b8" />
      <Building x={20} y={176} width={100} height={52} />
      <Building x={236} y={188} width={108} height={44} color="#cfd6dc" />
      <Tree x={226} y={20} size={0.9} />
      <Road layout="cross" />
      <Crosswalk x={236} y={120} angle={0} />
      <StopLine x={LANE_N} y={170} angle={-90} />
      <TrafficLight x={218} y={172} state={car} />
      <TrafficLight x={236} y={78} state={ped} kind="pedestrian" />
      <Actor id="ped" initial={startPose(walk)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Actor id="car" initial={startPose(creep)}>
        <Vehicle kind="car" color="#ffc800" />
      </Actor>
      <Leader from={[262, 184]} to={[225, 176]} />
      <Tag x={298} y={190} lines={['Feu vert', 'pour moi']} />
      <Leader from={[296, 96]} to={[244, 118]} visible={step >= 1} />
      <Tag x={308} y={80} lines={['Piéton engagé']} visible={step >= 1} />
    </SceneFrame>
  );
}
