import {
  Actor, Building, drive, lamp, par, Pedestrian, polyline, palette, SceneFrame, seq, set, startPose, Tree, useTimeline,
  useValue, Vehicle, wait,
} from './kit';
import { AlertCone, Caption, Show, Sidewalk } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Ballon et enfant caché',
  desc: 'Vue de dessus, rue résidentielle : un ballon roule sur la chaussée devant une voiture, un enfant est caché derrière une voiture stationnée.',
} as const;

const ROAD_TOP = 80;
const ROAD_H = 80;
const LANE_Y = 120;
const NORTH_CARS = [28, 78, 158, 208, 262, 316] as const;
const SOUTH_CARS = [50, 120, 190, 262, 330] as const;
const PARKED_COLORS = ['#ff4b4b', '#ffc800', '#8b929c', '#ce82ff', '#58cc02', '#ff9600'] as const;
const STOP_X = 85;

const car = polyline([[-40, LANE_Y], [STOP_X, LANE_Y]]);
const ball = polyline([[118, 66], [118, 126]]);

const STEPS = [
  par(
    drive('car', car, 3000, 'easeOut'),
    seq(wait(1500), lamp('car', 'brake', 1500)),
    seq(wait(1000), drive('ball', ball, 1700, 'easeOut')),
    seq(wait(1500), set('step', 1)),
    seq(wait(3000), set('step', 2)),
  ),
  wait(1500),
] as const;

/** A ball rolls between parked cars: the driver brakes at once, a child is probably right behind it. */
export default function AutresUsagersEnfantBallon({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={14} y={6} width={96} height={38} />
      <Building x={240} y={8} width={100} height={36} color="#d8c9b8" />
      <Sidewalk x={0} y={52} w={360} h={28} />
      <Sidewalk x={0} y={160} w={360} h={26} />
      <rect x={0} y={ROAD_TOP} width={360} height={ROAD_H} fill={palette.asphalt} />
      <line x1={0} y1={ROAD_TOP + 1.5} x2={360} y2={ROAD_TOP + 1.5} stroke={palette.white} strokeWidth={1.5} />
      <line x1={0} y1={ROAD_TOP + ROAD_H - 1.5} x2={360} y2={ROAD_TOP + ROAD_H - 1.5} stroke={palette.white} strokeWidth={1.5} />
      {NORTH_CARS.map((x, i) => (
        <Vehicle key={`n${x}`} kind="car" color={PARKED_COLORS[i % PARKED_COLORS.length]} pose={{ x, y: 90, angle: 0 }} />
      ))}
      {SOUTH_CARS.map((x, i) => (
        <Vehicle key={`s${x}`} kind="car" color={PARKED_COLORS[(i + 3) % PARKED_COLORS.length]} pose={{ x, y: 150, angle: 0 }} />
      ))}
      <Tree x={190} y={30} size={0.8} />
      <AlertCone x={152} y={74} angle={90} length={46} visible={step >= 1} />
      <Show visible={step >= 1}>
        <g transform="translate(152 66) rotate(90) scale(1.4)"><Pedestrian kind="child" /></g>
      </Show>
      <Actor id="ball" initial={startPose(ball)}>
        <circle r={5.6} fill={palette.white} stroke={palette.text} strokeWidth={1.4} />
        <path d="M-5 -1.5 Q0 3 5 -1.5" fill="none" stroke={palette.blue} strokeWidth={1.8} />
        <circle cx={1} cy={-1.8} r={1.6} fill={palette.red} />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Caption x={180} y={192} lines={['Si un ballon passe,', 'un enfant suit : je m’arrête']} visible={step >= 2} tone="bad" />
    </SceneFrame>
  );
}
