import {
  Actor, blink, drive, laneCoord, par, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue,
  Vehicle, wait, lamp,
} from './kit';
import { Beam, Caption, CyclistLights, Night, overtakePath } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Cycliste de nuit hors agglomération',
  desc:
    'Vue de dessus, route de campagne de nuit : un cycliste avec feux avant et arrière roule près du bord droit, ' +
    'une voiture le suit.',
} as const;

const LANE = laneCoord('E');
const BIKE_Y = 143;
const VEST = '#e4ff1a';

const car1 = polyline([[-30, LANE], [50, LANE]]);
const car2 = polyline([[50, LANE], [120, LANE]]);
const car3 = overtakePath({ from: 120, lane: LANE, pass: 117, out: 140, back: 262, end: 330 });
const bike = polyline([[110, BIKE_Y], [260, BIKE_Y]]);

const STEPS = [
  par(
    seq(drive('car', car1, 2000, 'linear'), drive('car', car2, 2000, 'linear'), drive('car', car3, 3200, 'linear')),
    seq(wait(2000), lamp('car', 'brake', 2000)),
    seq(wait(4000), blink('car', 'left', 1800)),
    drive('bike', bike, 7200, 'linear'),
    seq(wait(2000), set('step', 1)),
  ),
  wait(500),
] as const;

/** Night, outside built-up areas: the cyclist needs lights and a high-visibility vest. */
export default function AutresUsagersVeloNuit({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={46} size={1.1} />
      <Tree x={310} y={48} size={0.9} />
      <Tree x={200} y={204} size={1.1} />
      <Road layout="straight" />
      <Night />
      <Actor id="bike" initial={startPose(bike)}>
        <Beam length={46} spread={11} />
        <Vehicle kind="bike" color="#ce82ff" />
        <ellipse cx={-1} cy={0} rx={3.2} ry={5.4} fill={VEST} stroke="#9bb000" strokeWidth={0.8} />
        <CyclistLights />
      </Actor>
      <Actor id="car" initial={startPose(car1)}>
        <g transform="translate(18 0)">
          <Beam length={90} spread={24} />
        </g>
        <Vehicle kind="car" color="#8b929c" />
      </Actor>
      <Caption x={180} y={186} lines={['Gilet haute visibilité + feux']} visible={step >= 1} tone="ok" />
    </SceneFrame>
  );
}
