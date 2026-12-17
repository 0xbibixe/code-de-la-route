import { Actor, blink, drive, fade, lamp, palette, par, Pedestrian, polyline, SceneFrame, seq, useTimeline, Vehicle, wait } from './kit';
import { Mark, Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Contrôles avant un long trajet',
  desc: "Vue de dessus : voiture familiale à l'arrêt devant un garage, un conducteur contrôle la pression d'un pneu, un autre vérifie les feux arrière ; coffre chargé",
} as const;

const S = 2.4;
const CX = 190;
const CY = 140;
const driverIn = polyline([[236, 196], [CX + 28, CY + 34]]);
const driverFront = polyline([[CX + 28, CY + 34], [CX + 60, CY]]);
const driverDoor = polyline([[CX + 60, CY], [CX + 20, CY - 36]]);
const passengerDoor = polyline([[CX - 62, CY], [CX - 10, CY + 40]]);

const STEPS = [
  par(
    seq(drive('driver', driverIn, 1200, 'easeInOut'), wait(2800), drive('driver', driverFront, 1100, 'easeInOut'), wait(900), drive('driver', driverDoor, 1300, 'easeInOut'), fade('driver', 0, 200)),
    seq(wait(2000), blink('car', 'hazard', 1000), lamp('car', 'brake', 1200)),
    seq(wait(6200), drive('passenger', passengerDoor, 1500, 'easeInOut'), fade('passenger', 0, 200)),
  ),
] as const;

/** Before a long trip: tyre pressure, lights and wiper blades. */
export default function DepartLongTrajet({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#aab0b8">
      <rect x={290} y={90} width={70} height={110} fill="#d8c9b8" />
      <rect x={296} y={104} width={64} height={82} fill="#6c747f" />
      <g stroke="#fff" strokeWidth={2} opacity={0.7}>
        <line x1={100} y1={92} x2={100} y2={190} /><line x1={280} y1={92} x2={280} y2={190} />
      </g>
      <Actor id="car" initial={{ x: CX, y: CY, angle: 0 }}>
        <g transform={`scale(${S})`}>
          <Vehicle kind="car" color="#8f98a3" />
        </g>
      </Actor>
      <g data-testid="wipers">
        <Show tl={tl} from={-1000} to={5000}>
          <line x1={CX + 22} y1={CY - 24} x2={CX + 22} y2={CY + 24} stroke="#9a9a9a" strokeWidth={3} strokeLinecap="round" strokeDasharray="5 3" />
        </Show>
        <Show tl={tl} from={5000}>
          <line x1={CX + 22} y1={CY - 24} x2={CX + 22} y2={CY + 24} stroke={palette.ink} strokeWidth={3.4} strokeLinecap="round" />
        </Show>
      </g>
      <Show tl={tl} from={1400}>
        <g transform={`translate(${CX + 26} ${CY + 38})`}>
          <circle r={7} fill="#fff" stroke={palette.ink} strokeWidth={1.4} />
          <path d="M0 0 L3.4 -3.4" stroke={palette.green} strokeWidth={1.8} strokeLinecap="round" />
        </g>
      </Show>
      <Actor id="driver" initial={{ x: 236, y: 196, angle: 180 }}>
        <Pedestrian kind="adult" color={palette.orange} />
      </Actor>
      <Actor id="passenger" initial={{ x: CX - 62, y: CY, angle: 0 }}>
        <Pedestrian kind="adult" color={palette.purple} />
      </Actor>
      <Show tl={tl} from={2200}>
        <Mark x={20} y={20} ok />
        <Pill x={34} y={20} align="start" lines={['Pression des pneus']} tone="green" />
      </Show>
      <Show tl={tl} from={4000}>
        <Mark x={20} y={46} ok />
        <Pill x={34} y={46} align="start" lines={['Feux']} tone="green" />
      </Show>
      <Show tl={tl} from={6200}>
        <Mark x={20} y={72} ok />
        <Pill x={34} y={72} align="start" lines={['Balais d\u2019essuie-glace']} tone="green" />
      </Show>
    </SceneFrame>
  );
}
