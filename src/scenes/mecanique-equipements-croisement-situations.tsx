import { Actor, drive, laneCoord, par, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle } from './kit';
import { Beam, Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feux de route ou feux de croisement ?',
  desc: 'Vue de dessus, de nuit : voiture bleue à droite sur route de campagne à deux sens, feux de route allumés, elle croise une voiture rouge arrivant en sens inverse et en rattrape une troisième qui la précède',
} as const;

const RIGHT = laneCoord('E');
const LEFT = laneCoord('W');
const blue = polyline([[8, RIGHT], [190, RIGHT]]);
const blueFollow = polyline([[190, RIGHT], [262, RIGHT]]);
const red = polyline([[430, LEFT], [-20, LEFT]]);
const green = polyline([[190, RIGHT], [316, RIGHT]]);

const STEPS = [
  par(
    seq(drive('blue', blue, 4000, 'linear'), drive('blue', blueFollow, 3000, 'easeOut')),
    drive('red', red, 7000, 'linear'),
    drive('green', green, 7000, 'linear'),
  ),
] as const;

/** Night, unlit country road: high beams alone, dipped beams when crossing or following closely. */
export default function CroisementSituations({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#2f5d3c">
      <Tree x={50} y={46} />
      <Tree x={300} y={190} size={0.9} />
      <Road layout="straight" />
      <rect width={360} height={240} fill="#06122a" opacity={0.7} />
      <Actor id="red" initial={startPose(red)}>
        <Vehicle kind="car" color="#ff4b4b" />
        <g transform="translate(18 0)">
          <Beam length={64} spread={16} />
        </g>
      </Actor>
      <Actor id="green" initial={startPose(green)}>
        <Vehicle kind="car" color="#58cc02" />
      </Actor>
      <Actor id="blue" initial={startPose(blue)}>
        <Vehicle kind="car" color="#1cb0f6" />
        <Show tl={tl} from={-1000} to={2000}>
          <g transform="translate(18 0)">
            <Beam length={190} spread={30} opacity={0.6} />
          </g>
        </Show>
        <Show tl={tl} from={2000}>
          <g transform="translate(18 0)">
            <Beam length={52} spread={15} opacity={0.6} />
          </g>
        </Show>
      </Actor>
      <Show tl={tl} from={2000}>
        <Pill x={8} y={20} align="start" lines={['Croisement d\u2019un véhicule']} tone="blue" />
      </Show>
      <Show tl={tl} from={5000}>
        <Pill x={8} y={44} align="start" lines={['Suivi à faible distance']} tone="gold" />
      </Show>
      <Show tl={tl} from={6000}>
        <Pill x={8} y={68} align="start" lines={['Croisement : on évite d\u2019éblouir']} tone="white" />
      </Show>
    </SceneFrame>
  );
}
