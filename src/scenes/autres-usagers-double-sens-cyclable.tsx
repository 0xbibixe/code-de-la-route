import {
  Actor, Building, drive, par, polyline, SceneFrame, seq, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Sidewalk } from './autres-usagers-parts';
import { palette } from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Double sens cyclable',
  desc: 'Vue de dessus : rue à sens unique en zone 30, une voiture et un cycliste qui arrive en sens inverse sur la chaussée.',
} as const;

const CAR_Y = 127;
const BIKE_Y = 107;
const ROAD_TOP = 98;
const ROAD_H = 44;

const car = polyline([[20, CAR_Y], [320, CAR_Y]]);
const bike = polyline([[300, BIKE_Y], [40, BIKE_Y]]);

const STEPS = [
  par(drive('car', car, 6000, 'linear'), drive('bike', bike, 6000, 'linear'), seq(wait(3000), set('step', 1))),
  wait(600),
] as const;

/** One-way street in a 30 zone: cyclists may ride both ways, so the cyclist and the car meet. */
export default function AutresUsagersDoubleSensCyclable({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={24} y={10} width={120} height={44} />
      <Building x={190} y={14} width={140} height={40} color="#d8c9b8" />
      <Tree x={160} y={36} size={0.8} />
      <Sidewalk x={0} y={74} w={360} h={24} />
      <Sidewalk x={0} y={142} w={360} h={24} />
      <rect x={0} y={ROAD_TOP} width={360} height={ROAD_H} fill={palette.asphalt} />
      <line x1={0} y1={ROAD_TOP + 1.5} x2={360} y2={ROAD_TOP + 1.5} stroke={palette.white} strokeWidth={1.5} />
      <line x1={0} y1={ROAD_TOP + ROAD_H - 1.5} x2={360} y2={ROAD_TOP + ROAD_H - 1.5} stroke={palette.white} strokeWidth={1.5} />
      <Sign x={34} y={150} shape="disc" label="30" size={26} />
      <Sign x={72} y={150} shape="square" glyph="arrow-right" size={22} />
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="bike" initial={startPose(bike)}>
        <Vehicle kind="bike" color="#ce82ff" />
      </Actor>
      <Caption x={180} y={186} lines={['Zone 30 : les cyclistes peuvent', 'rouler dans les deux sens']} visible={step >= 1} tone="ok" />
    </SceneFrame>
  );
}
