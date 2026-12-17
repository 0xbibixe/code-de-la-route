import { Actor, blink, drive, laneCoord, palette, par, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait, Zebra } from './kit';
import { Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Moto dans la zone mal couverte par les rétroviseurs',
  desc: 'Vue de dessus : berline grise sur route à deux voies, une moto arrive derrière sur la voie de gauche et se glisse dans la zone mal couverte par les rétroviseurs',
} as const;

const RIGHT = laneCoord('E');
const LEFT = laneCoord('W');
const CAR_X = 190;
const motoA = polyline([[CAR_X - 130, LEFT], [CAR_X - 120, LEFT]]);
const motoB = polyline([[CAR_X - 120, LEFT], [CAR_X - 26, LEFT]]);
const motoC = polyline([[CAR_X - 26, LEFT], [CAR_X + 62, LEFT]]);

const STEPS = [
  par(
    seq(drive('moto', motoA, 2000, 'linear'), drive('moto', motoB, 2000, 'easeIn'), wait(1000), drive('moto', motoC, 1800, 'easeOut')),
    seq(wait(4000), blink('car', 'left', 3000)),
  ),
  wait(500),
] as const;

const CONE = '#1cb0f6';

/** Mirror coverage cones and the blind zone next to the rear door: a motorbike slips into it. */
export default function RetroviseurAngleMort({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={196} />
      <Tree x={310} y={40} size={0.9} />
      <Road layout="straight" />
      <Actor id="car" initial={{ x: CAR_X, y: RIGHT, angle: 0 }}>
        <g data-testid="mirror-cones" fill={CONE} opacity={0.3}>
          <polygon points="-14,0 -150,-20 -150,20" />
          <polygon points="-4,-11 -150,-22 -150,-56" />
          <polygon points="-4,11 -150,22 -150,56" />
        </g>
        <g transform="translate(-30 -28)">
          <Zebra x={0} y={0} width={44} height={22} />
        </g>
        <Vehicle kind="car" color="#9aa1ab" />
      </Actor>
      <Actor id="moto" initial={startPose(motoA)}>
        <g transform="scale(1.8)">
          <Vehicle kind="moto" color="#ffc800" />
        </g>
      </Actor>
      <Show tl={tl} from={2800} to={4000}>
        <Pill x={CAR_X - 30} y={60} lines={['Zone non couverte']} tone="red" />
      </Show>
      <Show tl={tl} from={4200}>
        <g transform={`translate(${CAR_X + 8} 66)`} data-testid="head-check">
          <circle r={10} fill="#fff" stroke={palette.ink} strokeWidth={1.6} />
          <circle cx={-2} cy={0} r={5} fill="#7a4b2a" />
          <path d="M-12 -2 l-6 4 l6 4 z" fill={palette.ink} />
        </g>
        <Pill x={128} y={40} align="start" lines={['Contrôle de l\u2019angle mort']} tone="blue" />
      </Show>
      <Show tl={tl} from={5600}>
        <Pill x={180} y={210} lines={['Système de vision indirecte :', 'pas d\u2019angle mort notable']} tone="green" />
      </Show>
    </SceneFrame>
  );
}
