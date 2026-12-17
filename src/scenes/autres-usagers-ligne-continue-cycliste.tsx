import {
  Actor, blink, drive, laneCoord, par, poseAt, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline,
  useValue, Vehicle, wait,
} from './kit';
import { Caption, overtakePath, Ruler } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Chevaucher la ligne continue pour dépasser un cycliste',
  desc: 'Vue de dessus : une voiture chevauche la ligne continue axiale pour dépasser un cycliste, voie opposée dégagée.',
} as const;

const LANE = laneCoord('E');
const PASS_Y = 119; // left wheels on the solid line
const BIKE_Y = 146;
const GAP = 14.5; // 1.50 m
const TOTAL_MS = 7000;
const MEET_MS = 4300;
const BIKE_SPEED = 22;

const car = overtakePath({ from: 8, lane: LANE, pass: PASS_Y, out: 60, back: 250, end: 330 });
const meetX = poseAt(car, (car.length * MEET_MS) / TOTAL_MS).x + 8;
const bike = polyline([[meetX - (BIKE_SPEED * MEET_MS) / 1000, BIKE_Y], [meetX + (BIKE_SPEED * (TOTAL_MS - MEET_MS)) / 1000, BIKE_Y]]);

const STEPS = [
  par(
    drive('car', car, TOTAL_MS, 'linear'),
    drive('bike', bike, TOTAL_MS, 'linear'),
    seq(wait(1000), blink('car', 'left', 2200)),
    seq(wait(3000), set('step', 1), wait(2600), set('step', 2)),
  ),
  wait(500),
] as const;

/** Solid centre line: straddling it is allowed to pass a cyclist, if the lane is clear and 1.50 m is kept. */
export default function AutresUsagersLigneContinueCycliste({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={50} size={1.1} />
      <Tree x={310} y={44} size={0.9} />
      <Tree x={330} y={210} size={1} />
      <Road layout="straight" centerLine="solid" />
      <Actor id="bike" initial={startPose(bike)}>
        <Vehicle kind="bike" color="#ce82ff" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#8b929c" />
        <Ruler x1={8} y1={9.5} x2={8} y2={9.5 + GAP} visible={step === 1} />
        <Caption x={-46} y={11} lines={['1,50 m']} visible={step === 1} />
      </Actor>
      <Caption x={70} y={94} lines={['Voie opposée libre']} visible={step >= 1} tone="ok" />
      <Caption x={180} y={186} lines={['Chevauchement autorisé, voie libre,', 'écart de 1,50 m respecté']} visible={step >= 1} tone="ok" />
    </SceneFrame>
  );
}
