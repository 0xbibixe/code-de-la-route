import { Actor, drive, laneCoord, palette, pathFrom, Road, SceneFrame, startPose, Tree, useTimeline, Vehicle } from './kit';
import { Pill, Show, Tween } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Ouverture de portière',
  desc: "Vue de dessus : un passager ouvre brusquement sa portière côté piste cyclable ; un cycliste arrivant par l'arrière dévie de justesse.",
} as const;

const LANE = laneCoord('E');
const CAR_X = 200;
const BIKE_Y = 160;
const bike = pathFrom(-30, BIKE_Y)
  .line(120, BIKE_Y)
  .curve(150, BIKE_Y, 160, 168, 196, 168)
  .curve(232, 168, 240, BIKE_Y, 272, BIKE_Y)
  .line(335, BIKE_Y)
  .build();

const STEPS = [drive('bike', bike, 6000, 'linear')] as const;

/** A passenger opens the door onto the cycle lane: the cyclist swerves just in time. */
export default function PortiereCycliste({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={150} width={360} height={24} fill="#7fd36a" />
      <rect y={174} width={360} height={4} fill="#b9b9b9" />
      <rect y={178} width={360} height={62} fill="#d9d9d9" />
      <Tree x={60} y={210} size={0.9} />
      <Tree x={300} y={60} />
      <Road layout="straight" />
      <line x1={0} y1={151} x2={360} y2={151} stroke={palette.white} strokeWidth={2} strokeDasharray="8 6" />
      <g transform={`translate(${CAR_X} ${LANE})`}>
        <Vehicle kind="car" color="#ff9600" />
        <Tween tl={tl} from={2900} to={3300} transform={(k) => `translate(0 8.2) rotate(${-68 * k})`}>
          <rect x={-15} y={-1.2} width={15} height={3.4} rx={1.2} fill="#d97a00" stroke="#8a4f00" strokeWidth={0.8} />
        </Tween>
      </g>
      <Actor id="bike" initial={startPose(bike)}>
        <g transform="scale(1.5)">
          <Vehicle kind="bike" color="#ce82ff" />
        </g>
      </Actor>
      <Show tl={tl} from={3000}>
        <Pill x={CAR_X - 4} y={206} lines={['Regarder avant d\u2019ouvrir']} tone="ink" />
      </Show>
    </SceneFrame>
  );
}
