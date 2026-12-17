import { Actor, drive, laneCoord, lamp, palette, par, pathFrom, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Counter, Pill, Rain, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Régulateur de vitesse sur chaussée mouillée',
  desc: "Vue de dessus : berline sous la pluie sur chaussée mouillée à 110 km/h, régulateur activé ; elle aborde une flaque et un véhicule ralentit devant elle",
} as const;

const LANE = laneCoord('E');
const car1 = polyline([[0, LANE], [105, LANE]]);
const car2 = pathFrom(105, LANE).curve(120, LANE, 124, LANE - 4, 132, LANE - 4).curve(140, LANE - 4, 144, LANE + 3, 152, LANE + 3).curve(160, LANE + 3, 164, LANE, 175, LANE).build();
const car3 = polyline([[175, LANE], [205, LANE]]);
const truck = polyline([[280, LANE], [296, LANE]]);

const STEPS = [
  par(
    seq(drive('car', car1, 2000, 'linear'), drive('car', car2, 1000, 'linear'), drive('car', car3, 3000, 'easeOut')),
    drive('truck', truck, 6000, 'easeOut'),
    lamp('truck', 'brake', 6000),
    seq(wait(3200), lamp('car', 'brake', 2800)),
  ),
] as const;

/** Cruise control on a wet road: aquaplaning risk, the driver switches it off and slows down. */
export default function RegulateurPluie({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#9fb7a0">
      <Tree x={60} y={200} />
      <Road layout="straight" />
      <rect y={90} width={360} height={60} fill="#cfe4f5" opacity={0.2} />
      <ellipse cx={134} cy={LANE} rx={30} ry={11} fill="#3f9be0" opacity={0.7} data-testid="puddle" />
      <rect width={360} height={240} fill="#5b7186" opacity={0.25} />
      <Actor id="truck" initial={startPose(truck)}>
        <Vehicle kind="truck" color="#ffffff" />
      </Actor>
      <Actor id="car" initial={startPose(car1)}>
        <Vehicle kind="car" color="#f4f4f4" />
        <Show tl={tl} from={2000} to={3300}>
          <path d="M-34 -7 q5 -5 10 0 t10 0 M-34 7 q5 -5 10 0 t10 0" fill="none" stroke="#ffffff" strokeWidth={1.8} strokeLinecap="round" />
        </Show>
      </Actor>
      <Rain tl={tl} />
      <Show tl={tl} from={-1000} to={3000}>
        <Pill x={8} y={20} align="start" lines={['Régulateur actif']} tone="ink" />
      </Show>
      <Show tl={tl} from={3000}>
        <Pill x={8} y={20} align="start" lines={['Régulateur désactivé']} tone="red" />
      </Show>
      <rect x={8} y={36} width={78} height={24} rx={12} fill={palette.ink} />
      <Counter tl={tl} x={47} y={48} from={3200} to={6000} v0={110} v1={60} suffix=" km/h" />
      <Show tl={tl} from={5000}>
        <Pill x={180} y={212} lines={['Régulateur : à éviter sur', 'chaussée mouillée ou glacée']} tone="red" />
      </Show>
    </SceneFrame>
  );
}
