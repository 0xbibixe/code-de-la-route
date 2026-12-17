import {
  Actor, Building, Crosswalk, drive, lamp, laneCoord, NumberArrow, par, Pedestrian, polyline, Road, SceneFrame, seq, set,
  Sign, startPose, Tree, useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Show, Sidewalk } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Piéton au bord d’un passage',
  desc:
    'Vue de dessus, en agglomération : une voiture roule à 30 km/h vers un passage pour piétons ; ' +
    'un piéton au bord du trottoir fait un pas vers la chaussée.',
} as const;

const CAR_Y = laneCoord('E'); // eastbound lane
const CROSS_X = 235;
const STOP_X = 185; // car centre: its nose stops 25 units before the zebra bars

const approach = polyline([[-40, CAR_Y], [50, CAR_Y]]);
const brake = polyline([[50, CAR_Y], [STOP_X, CAR_Y]]);
const stepOut = polyline([[CROSS_X, 78], [CROSS_X, 91]]);
const cross = polyline([[CROSS_X, 91], [CROSS_X, 166]]);

const STEPS = [
  par(
    seq(drive('car', approach, 1000, 'linear'), drive('car', brake, 3000, 'easeOut')),
    seq(wait(1000), lamp('car', 'brake', 3000)),
    seq(
      wait(1000),
      set('step', 1),
      drive('ped', stepOut, 500, 'easeOut'),
      wait(2500),
      set('step', 2),
      drive('ped', cross, 2400, 'linear'),
      set('step', 3),
    ),
  ),
  wait(1200),
] as const;

/** A pedestrian who clearly intends to cross: the driver gives way, even without a stop. */
export default function AutresUsagersPietonIntention({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={20} y={8} width={110} height={44} />
      <Building x={250} y={14} width={90} height={40} color="#d8c9b8" />
      <Tree x={160} y={36} size={0.9} />
      <Sidewalk x={0} y={64} w={360} h={26} />
      <Sidewalk x={0} y={150} w={360} h={26} />
      <Road layout="straight" />
      <Crosswalk x={CROSS_X} y={120} angle={0} />
      <Sign x={200} y={162} shape="square" glyph="person" size={24} />
      <Actor id="car" initial={startPose(approach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="ped" initial={startPose(stepOut)}>
        <Pedestrian kind="adult" />
        <Show visible={step >= 1 && step < 3}>
          <line x1={1} y1={-7} x2={8} y2={-13} stroke="#1899d6" strokeWidth={2.6} strokeLinecap="round" />
        </Show>
      </Actor>
      <NumberArrow x={292} y={142} n={1} to={[CROSS_X + 12, 162]} visible={step >= 3} />
      <NumberArrow x={150} y={178} n={2} to={[STOP_X - 6, CAR_Y + 12]} visible={step >= 3} />
      <Caption x={180} y={190} lines={['Intention manifeste de traverser :', 'je cède le passage']} visible={step >= 1} />
    </SceneFrame>
  );
}
