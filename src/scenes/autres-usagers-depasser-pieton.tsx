import {
  Actor, blink, drive, laneCoord, par, Pedestrian, poseAt, polyline, Road, SceneFrame, seq, set, startPose, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, overtakePath, Ruler } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Dépasser un piéton hors agglomération',
  desc:
    'Vue de dessus, route de campagne : une voiture dépasse un piéton qui marche près du bord gauche, ' +
    'avec un écart latéral matérialisé.',
} as const;

const LANE = laneCoord('E');
const PASS_Y = 106; // the car borrows the empty opposite lane
const PED_Y = 140; // pedestrian walking at the edge, facing the car
const GAP = 16; // 1.50 m at about 10 units per metre
const TOTAL_MS = 6400;
const MEET_MS = 4000;
const PED_SPEED = 14; // units per second

const car = overtakePath({ from: 8, lane: LANE, pass: PASS_Y, out: 70, back: 235, end: 335 });
const carX = poseAt(car, (car.length * MEET_MS) / TOTAL_MS).x;
const pedStart = carX + 8 + (PED_SPEED * MEET_MS) / 1000;
const ped = polyline([[pedStart, PED_Y], [pedStart - (PED_SPEED * TOTAL_MS) / 1000, PED_Y]]);

const STEPS = [
  par(
    drive('car', car, TOTAL_MS, 'linear'),
    drive('ped', ped, TOTAL_MS, 'linear'),
    seq(wait(600), blink('car', 'left', 2600)),
    seq(wait(3000), set('step', 1), wait(2400), set('step', 2)),
  ),
  wait(600),
] as const;

/** Overtaking a pedestrian outside built-up areas: at least 1.50 m of lateral gap. */
export default function AutresUsagersDepasserPieton({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={50} size={1.1} />
      <Tree x={330} y={206} size={1.1} />
      <Tree x={36} y={200} size={0.9} />
      <Road layout="straight" />
      <Actor id="ped" initial={startPose(ped)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#8b929c" />
        <Ruler x1={8} y1={9.5} x2={8} y2={9.5 + GAP} visible={step === 1} />
        <Caption x={-40} y={12} lines={['≥ 1,50 m']} visible={step === 1} />
      </Actor>
      <Caption x={180} y={188} lines={['Hors agglomération : 1,50 m minimum', '(1 m en agglomération)']} visible={step >= 1} tone="ok" />
    </SceneFrame>
  );
}
