import { Actor, drive, fade, Pedestrian, polyline, SceneFrame, seq, useTimeline, wait } from './kit';
import { Mark, Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Enfant de 8 ans et places arrière',
  desc: "Vue en coupe d'une voiture : deux enfants de 6 et 7 ans sont attachés dans des rehausseurs à l'arrière ; un enfant de 8 ans s'installe à l'avant dans un rehausseur homologué.",
} as const;

// Cut-away car seen from above, facing north. Seats: front row y=82, rear row y=156.
const SEAT_L = 200;
const SEAT_M = 225;
const SEAT_R = 250;
const FRONT_Y = 82;
const REAR_Y = 158;
const kid = polyline([[322, 118], [288, 90], [SEAT_R, FRONT_Y]]);

const faceNorth = polyline([[SEAT_R, FRONT_Y], [SEAT_R, FRONT_Y - 0.5]]);

const STEPS = [seq(wait(900), fade('kid8', 1, 200), drive('kid8', kid, 2800, 'easeInOut'), drive('kid8', faceNorth, 1)), wait(1600)] as const;

function Seat({ x, y, booster = false }: { x: number; y: number; booster?: boolean }) {
  return (
    <g data-testid={booster ? 'booster-seat' : 'seat'}>
      <rect x={x - 12} y={y - 13} width={24} height={26} rx={5} fill={booster ? '#ffc800' : '#8f98a3'} stroke={booster ? '#d9a900' : '#6c747f'} strokeWidth={1.4} />
      <rect x={x - 12} y={y + 8} width={24} height={5} rx={2} fill={booster ? '#d9a900' : '#6c747f'} />
    </g>
  );
}

function Belt({ x, y }: { x: number; y: number }) {
  return (
    <g data-testid="seat-belt">
      <path d={`M${x - 7} ${y - 4} L${x + 8} ${y + 7}`} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
      <rect x={x + 5} y={y + 4} width={5} height={5} rx={1} fill="#2b2f36" />
    </g>
  );
}

/** Cut-away: two small children in booster seats at the rear, the 8-year-old gets in front (rear seats occupied by under-10s). */
export default function EnfantSiegeAvant({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#e7efe0">
      <rect x={174} y={14} width={102} height={212} rx={26} fill="#cfd6dc" stroke="#9aa1ab" strokeWidth={2.4} />
      <rect x={181} y={44} width={88} height={30} rx={10} fill="#d4effc" opacity={0.8} />
      <rect x={181} y={186} width={88} height={22} rx={8} fill="#d4effc" opacity={0.8} />
      <Seat x={SEAT_L} y={FRONT_Y} />
      <Seat x={SEAT_R} y={FRONT_Y} booster />
      <Seat x={SEAT_L} y={REAR_Y} booster />
      <Seat x={SEAT_M} y={REAR_Y} />
      <Seat x={SEAT_R} y={REAR_Y} booster />
      <circle cx={SEAT_L} cy={FRONT_Y - 22} r={8} fill="none" stroke="#2b2f36" strokeWidth={2.4} />
      <g transform={`translate(${SEAT_L} ${FRONT_Y}) rotate(-90)`}>
        <g transform="scale(1.1)">
          <Pedestrian kind="adult" color="#ff9600" />
        </g>
      </g>
      <g transform={`translate(${SEAT_L} ${REAR_Y}) rotate(-90)`}>
        <g transform="scale(1.45)">
          <Pedestrian kind="child" color="#58cc02" />
        </g>
      </g>
      <g transform={`translate(${SEAT_R} ${REAR_Y}) rotate(-90)`}>
        <g transform="scale(1.45)">
          <Pedestrian kind="child" color="#1cb0f6" />
        </g>
      </g>
      <Belt x={SEAT_L} y={REAR_Y} />
      <Belt x={SEAT_R} y={REAR_Y} />
      <Pill x={SEAT_L} y={REAR_Y + 24} lines={['6 ans']} tone="white" />
      <Pill x={SEAT_R} y={REAR_Y + 24} lines={['7 ans']} tone="white" />
      <Actor id="kid8" initial={{ x: 322, y: 118, angle: 180 }} initialOpacity={0}>
        <g transform="scale(1.45)">
          <Pedestrian kind="child" color="#ce82ff" />
        </g>
      </Actor>
      <Belt x={SEAT_R} y={FRONT_Y} />
      <Show tl={tl} from={900} to={1800}>
        <Pill x={322} y={96} lines={['8 ans']} tone="white" />
      </Show>
      <Show tl={tl} from={3900}>
        <Mark x={286} y={FRONT_Y - 22} ok />
      </Show>
      <Show tl={tl} from={2000}>
        <Pill x={8} y={34} align="start" lines={['Places arrière occupées', 'par des enfants de', 'moins de 10 ans,', 'chacun retenu par un', 'système homologué']} tone="green" />
      </Show>
    </SceneFrame>
  );
}
