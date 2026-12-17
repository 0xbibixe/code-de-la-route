import {
  Actor, blink, drive, lamp, laneCoord, par, poseAt, polyline, Road, SceneFrame, seq, set, Sign, startPose, Tree, useTimeline,
  useValue, Vehicle, wait,
} from './kit';
import { Caption, overtakePath, RedCross } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Trottinette hors agglomération',
  desc: 'Vue de dessus : route de campagne à 80 km/h sans piste ; une trottinette électrique roule sur la chaussée, une voiture arrive derrière.',
} as const;

const LANE = laneCoord('E');
const SCOOTER_Y = 143;
const TOTAL_MS = 7000;
const MEET_MS = 4800;
const SPEED = 16;

const car = overtakePath({ from: 8, lane: LANE, pass: 119, out: 110, back: 270, end: 335 });
const meetX = poseAt(car, (car.length * MEET_MS) / TOTAL_MS).x + 6;
const scooter = polyline([[meetX - (SPEED * MEET_MS) / 1000, SCOOTER_Y], [meetX + (SPEED * (TOTAL_MS - MEET_MS)) / 1000, SCOOTER_Y]]);

const STEPS = [
  par(
    drive('car', car, TOTAL_MS, 'linear'),
    drive('t', scooter, TOTAL_MS, 'linear'),
    seq(wait(2300), lamp('car', 'brake', 1500), blink('car', 'left', 2200)),
    seq(wait(3000), set('step', 1), wait(1800), set('step', 2)),
  ),
  wait(500),
] as const;

/** A rented e-scooter on a 80 km/h country road with no cycle track: not allowed outside built-up areas. */
export default function AutresUsagersEdpmHorsAgglo({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={60} y={50} size={1.1} />
      <Tree x={300} y={46} size={0.9} />
      <Tree x={330} y={160} size={1} />
      <Road layout="straight" />
      <Sign x={40} y={168} shape="disc" label="80" size={26} />
      <Actor id="t" initial={startPose(scooter)}>
        <Vehicle kind="scooter" color="#58cc02" />
        <RedCross x={0} y={20} visible={step >= 1} />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Caption x={180} y={188} lines={['Interdit hors agglomération', '(sauf piste cyclable ou voie verte)']} visible={step >= 2} tone="bad" />
    </SceneFrame>
  );
}
