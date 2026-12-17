import {
  Actor, blink, Bubble, Crosswalk, drive, laneCoord, lamp, NumberArrow, par, pathFrom, Pedestrian, polyline,
  Road, SceneFrame, seq, set, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait,
  Building, CENTER_X, type LightState,
} from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu vert mais piétons sur le passage',
  desc:
    "Carrefour avec feux, vu de dessus. Une voiture bleue a le feu vert et veut tourner à droite. Un passage piéton traverse la rue " +
    "où elle va s'engager, et le feu piéton est vert aussi. Un adulte et un enfant traversent. La voiture s'arrête avant le passage, " +
    "laisse passer les piétons, puis tourne à droite quand la voie est libre.",
} as const;

const WEST_IN = laneCoord('E'); // y of the eastbound lane
const SOUTH_OUT = laneCoord('S'); // x of the southbound lane (where the car turns into)
const TURN_R = SOUTH_OUT - 135;
const CROSS_Y = 192;
const STOP_Y = 166;

/** Approach, right turn, then stop just before the crosswalk. */
const carApproach = pathFrom(-40, WEST_IN)
  .line(135, WEST_IN)
  .arc(135, WEST_IN + TURN_R, TURN_R, -90, 0)
  .line(SOUTH_OUT, STOP_Y)
  .build();
const carGo = polyline([[SOUTH_OUT, STOP_Y], [SOUTH_OUT, 220]]);

/** Pedestrians cross from east to west, in front of the stopped car. */
const adultWalk = polyline([[238, CROSS_Y - 3], [134, CROSS_Y - 3]]);
const childWalk = polyline([[256, CROSS_Y + 3], [136, CROSS_Y + 3]]);
const WALK_MS = 4000;

const STEPS = [
  set('car', 'green'),
  set('ped', 'green'),
  par(
    drive('car', carApproach, 2300, 'easeOut'),
    lamp('car', 'brake', 2300),
    blink('car', 'right', 5200),
    drive('adult', adultWalk, WALK_MS, 'linear'),
    seq(wait(500), drive('child', childWalk, WALK_MS - 100, 'linear')),
    seq(wait(2400), set('step', 1), wait(1000), set('ped', 'blinking'), wait(1400), set('ped', 'red')),
    seq(wait(3900), set('step', 2), drive('car', carGo, 1300, 'easeIn')),
  ),
  set('note', true),
  wait(1000),
] as const;

/** Green light, right turn, pedestrians crossing: the turning driver gives way. */
export default function FeuPietonTourne({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const note = useValue(tl, 'note', false);
  const car = useValue<LightState>(tl, 'car', 'green');
  const ped = useValue<LightState>(tl, 'ped', 'green');
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={10} width={108} height={52} />
      <Building x={16} y={14} width={86} height={46} color="#d8c9b8" />
      <Tree x={330} y={134} size={0.7} />
<Tree x={36} y={196} size={0.9} />
      <Road layout="cross" />
      <Crosswalk x={CENTER_X} y={CROSS_Y} angle={90} />
      <StopLine x={140} y={WEST_IN} angle={0} />
      <TrafficLight x={102} y={172} state={car} />
      <TrafficLight x={139} y={CROSS_Y - 26} state={ped} kind="pedestrian" />
      <TrafficLight x={221} y={CROSS_Y - 26} state={ped} kind="pedestrian" />
      <Actor id="car" initial={startPose(carApproach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="adult" initial={startPose(adultWalk)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Actor id="child" initial={startPose(childWalk)}>
        <Pedestrian kind="child" />
      </Actor>
      <NumberArrow x={242} y={224} n={1} to={[214, 200]} visible={step >= 1} />
      <NumberArrow x={120} y={214} n={2} to={[SOUTH_OUT - 12, STOP_Y + 10]} visible={step >= 2} />
      <Bubble x={298} y={158} tail="none" width={122} lines={['Feu vert : les piétons', 'qui traversent', 'passent d\u2019abord']} visible={note} />
    </SceneFrame>
  );
}
