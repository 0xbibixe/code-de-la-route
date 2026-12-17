import {
  Actor, BikeBox, Building, Crosswalk, drive, lamp, laneCoord, par, Road, SceneFrame, seq, set, startPose, StopLine,
  TrafficLight, Tree, useTimeline, useValue, Vehicle, wait, polyline, type LightState,
} from './kit';
import { Caption, Tag } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Le sas vélo au feu rouge',
  desc: 'Vue de dessus : feu rouge, deux lignes d’arrêt ; deux cyclistes dans la zone avancée, une voiture arrêtée à la ligne arrière.',
} as const;

const LANE = laneCoord('E');
const REAR_X = 76;
const FRONT_X = 112;

const car = polyline([[-40, LANE], [REAR_X - 22, LANE]]);
const carGo = polyline([[REAR_X - 22, LANE], [235, LANE]]);
const bike1 = polyline([[100, 128], [300, 128]]);
const bike2 = polyline([[100, 142], [300, 142]]);

const STEPS = [
  set('light', 'red'),
  par(
    seq(drive('car', car, 2600, 'easeOut'), set('step', 1), wait(1800), set('step', 2)),
    seq(wait(800), lamp('car', 'brake', 4300)),
    seq(
      wait(5200),
      set('light', 'green'),
      par(drive('bike1', bike1, 1600, 'easeIn'), drive('bike2', bike2, 1600, 'easeIn'), seq(wait(700), set('step', 3), drive('car', carGo, 1800, 'easeIn'))),
    ),
  ),
  wait(300),
] as const;

/** Advanced stop zone: cars stop at the rear line, cycles at the advanced line, and cycles leave first. */
export default function AutresUsagersSasVelo({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  const light = useValue<LightState>(tl, 'light', 'red');
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={20} y={10} width={110} height={46} />
      <Building x={230} y={12} width={100} height={42} color="#d8c9b8" />
      <Tree x={170} y={34} size={0.8} />
      <Road layout="cross" />
      <Crosswalk x={133} y={LANE - 15} angle={0} />
      <BikeBox x={(REAR_X + FRONT_X) / 2} y={LANE} angle={0} width={26} depth={FRONT_X - REAR_X} />
      <StopLine x={REAR_X} y={LANE} angle={0} />
      <StopLine x={FRONT_X} y={LANE} angle={0} />
      <TrafficLight x={128} y={166} state={light} />
      <Actor id="bike1" initial={startPose(bike1)}>
        <Vehicle kind="bike" color="#ce82ff" />
      </Actor>
      <Actor id="bike2" initial={startPose(bike2)}>
        <Vehicle kind="bike" color="#ff9600" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Tag x={62} y={186} lines={['Ligne arrière']} to={[REAR_X, 150]} visible={step >= 1} />
      <Tag x={125} y={62} lines={['Ligne avancée']} to={[FRONT_X + 2, LANE - 12]} visible={step >= 1} />
      <Caption x={180} y={212} lines={['Le sas est réservé aux cycles']} visible={step >= 2} tone="ok" />
    </SceneFrame>
  );
}
