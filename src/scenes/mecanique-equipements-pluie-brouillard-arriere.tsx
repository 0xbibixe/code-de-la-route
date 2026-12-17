import { Actor, drive, laneCoord, palette, par, polyline, Road, SceneFrame, startPose, Tree, useTimeline, Vehicle, } from './kit';
import { Glow, Pill, Rain, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu arrière de brouillard sous la pluie',
  desc: 'Vue de dessus : deux voitures se suivent sous une forte pluie sur route départementale ; celle de devant a son feu arrière de brouillard allumé et la suivante est éblouie',
} as const;

const LANE = laneCoord('E');
const black = polyline([[150, LANE], [300, LANE]]);
const white = polyline([[60, LANE], [210, LANE]]);
const STEPS = [par(drive('black', black, 7000, 'linear'), drive('white', white, 7000, 'linear'))] as const;

/** Heavy rain: the rear fog lamp dazzles the follower, then goes off (it is only for fog or snow). */
export default function PluieBrouillardArriere({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#9fb7a0">
      <Tree x={50} y={50} />
      <Tree x={300} y={196} size={0.9} />
      <Road layout="straight" />
      <rect y={90} width={360} height={60} fill="#cfe4f5" opacity={0.18} />
      <rect width={360} height={240} fill="#5b7186" opacity={0.28} />
      <Actor id="black" initial={startPose(black)}>
        <Vehicle kind="car" color="#2b2f36" signals={{ brake: true }} />
        <Show tl={tl} from={-1000} to={3000}>
          <Glow x={-20} y={0} r={34} color="#ff2b2b" opacity={0.85} />
          <circle cx={-19} cy={0} r={4.2} fill="#ff6b6b" />
        </Show>
      </Actor>
      <Actor id="white" initial={startPose(white)}>
        <Vehicle kind="car" color="#f4f4f4" />
        <Show tl={tl} from={-1000} to={3000}>
          <Glow x={18} y={0} r={26} color="#ffffff" opacity={0.85} />
          <g transform="translate(-4 -24)">
            <circle r={9} fill={palette.gold} stroke="#fff" strokeWidth={1.6} />
            <text textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={800} fill={palette.ink}>!</text>
          </g>
        </Show>
      </Actor>
      <Rain tl={tl} />
      <Show tl={tl} from={4800}>
        <Pill x={180} y={44} lines={['Pluie : feu arrière de', 'brouillard interdit,', 'il éblouit']} tone="red" />
      </Show>
    </SceneFrame>
  );
}
