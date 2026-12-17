import {
  Actor, blink, Building, drive, lamp, NumberArrow, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose,
  Tree, useTimeline, useValue, Vehicle, wait, palette,
} from './kit';
import { Caption, Sidewalk } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Bus quittant son arrêt',
  desc: 'Vue de dessus, en ville : un bus s’apprête à quitter son arrêt, une voiture arrive derrière lui sur la même voie et ralentit.',
} as const;

const BUS_X = 210;
const STOP_X = 128;

const carIn = polyline([[-30, 135], [STOP_X, 135]]);
const carOut = polyline([[STOP_X, 135], [205, 135]]);
const bus = pathFrom(BUS_X, 137).curve(BUS_X + 15, 137, BUS_X + 25, 135, BUS_X + 40, 135).line(318, 135).build();

const STEPS = [
  par(
    drive('car', carIn, 3000, 'easeOut'),
    seq(wait(1500), lamp('car', 'brake', 4300)),
    blink('bus', 'left', 3300),
    seq(wait(3000), set('step', 1)),
    seq(wait(3300), set('step', 2), drive('bus', bus, 2400, 'easeIn')),
    seq(wait(5900), set('step', 3), drive('car', carOut, 1300, 'easeIn')),
  ),
  wait(500),
] as const;

/** A bus signals and leaves its stop in town: the driver behind slows down, stops if needed, and lets it go. */
export default function AutresUsagersBusArret({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={20} y={10} width={120} height={46} />
      <Building x={230} y={12} width={100} height={42} color="#d8c9b8" />
      <Tree x={180} y={34} size={0.8} />
      <Sidewalk x={0} y={150} w={360} h={26} />
      <Road layout="straight" />
      <g data-testid="bus-shelter">
        <rect x={BUS_X - 28} y={156} width={56} height={14} rx={3} fill="#9fd7f5" stroke="#6bb7e0" strokeWidth={1.5} opacity={0.9} />
        <rect x={BUS_X - 22} y={162} width={44} height={3} rx={1.5} fill={palette.text} opacity={0.5} />
      </g>
      <Actor id="bus" initial={{ x: BUS_X, y: 137, angle: 0 }}>
        <Vehicle kind="bus" color="#ff9600" />
        <NumberArrow x={14} y={-30} n={1} to={[8, -13]} visible={step >= 2} />
      </Actor>
      <Actor id="car" initial={startPose(carIn)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <NumberArrow x={168} y={96} n={2} to={[196, 123]} visible={step >= 3} />
      <Caption x={180} y={188} lines={['Laisser le bus repartir', '(en agglomération)']} visible={step >= 1} tone="ok" />
    </SceneFrame>
  );
}
