import { Actor, blink, drive, laneCoord, palette, par, pathFrom, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Counter, DashLamp, Pill, Show, Tween } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Voyant rouge en roulant sur voie rapide',
  desc: "Vue de dessus : voiture verte sur voie rapide à deux voies ; un voyant rouge s'allume, elle met son clignotant et rejoint l'aire d'arrêt à droite",
} as const;

const LANE = laneCoord('E');
const BAY_Y = 163;
const slowing = (t: number): number => 1.3 * t - 0.3 * t * t;
const leg1 = polyline([[-30, LANE], [100, LANE]]);
const leg2 = polyline([[100, LANE], [205, LANE]]);
const leg3 = pathFrom(205, LANE).curve(235, LANE, 250, BAY_Y, 290, BAY_Y).build();
const truck = polyline([[150, LANE], [420, LANE]]);

const STEPS = [
  par(
    seq(drive('car', leg1, 2300, 'linear'), drive('car', leg2, 3200, slowing), drive('car', leg3, 1700, 'easeOut')),
    drive('truck', truck, 7500, 'linear'),
    seq(wait(2800), blink('car', 'right', 4400)),
    seq(wait(7000), blink('car', 'hazard', 900)),
  ),
] as const;

/** A red warning lamp on a fast road: signal, slow down, stop in the lay-by with hazards on. */
export default function VoyantRougeVoieRapide({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={150} width={360} height={90} fill={palette.grass} />
      <rect x={246} y={150} width={104} height={26} rx={4} fill={palette.asphaltDark} />
      <rect x={246} y={150} width={104} height={2} fill="#fff" opacity={0.8} />
      <Tree x={40} y={196} />
      <Tree x={170} y={204} size={0.8} />
      <Road layout="straight" />
      <Actor id="truck" initial={startPose(truck)}>
        <Vehicle kind="truck" color="#ffffff" />
      </Actor>
      <Actor id="car" initial={startPose(leg1)}>
        <Vehicle kind="car" color="#58cc02" />
      </Actor>
      <rect x={8} y={8} width={136} height={54} rx={12} fill={palette.ink} />
      <Show tl={tl} from={2000}>
        <Tween tl={tl} from={2000} to={8000} opacity={(k) => (Math.floor(k * 17) % 2 === 0 ? 1 : 0.3)}>
          <DashLamp x={36} y={35} color={palette.red} />
        </Tween>
        <Pill x={156} y={20} align="start" lines={['Voyant rouge :', 'à vérifier immédiatement']} tone="red" />
      </Show>
      <Show tl={tl} from={-1000} to={6100}>
        <Counter tl={tl} x={98} y={35} from={2500} to={5500} v0={90} v1={50} suffix=" km/h" />
      </Show>
      <Show tl={tl} from={6100}>
        <Counter tl={tl} x={98} y={35} from={6200} to={7200} v0={50} v1={0} suffix=" km/h" />
      </Show>
    </SceneFrame>
  );
}
