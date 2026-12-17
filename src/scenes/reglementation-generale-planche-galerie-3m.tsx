import { Actor, drive, laneCoord, palette, Pedestrian, polyline, Road, SceneFrame, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Pill, Ruler, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Planche dépassant à l\u2019arrière',
  desc: "Vue de dessus : une voiture compacte porte une longue planche sur sa galerie qui dépasse de 3,5 m à l'arrière ; une règle graduée marque la limite de 3 m.",
} as const;

// Scale: the 4 m compact car is drawn at 1.5x (13.5 units per metre).
const S = 1.5;
const UM = 13.5;
const LANE = laneCoord('E');
const REAR = -18 * S; // rear bumper, in the car frame
const road = polyline([[-100, LANE], [236, LANE]]);

const STEPS = [drive('car', road, 4200, 'easeOut'), wait(1800)] as const;

/** A 3.5 m plank on the roof rack: over the 3 m limit, a gendarme stops the car. */
export default function PlancheGalerie3m({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={150} width={360} height={16} fill="#d9d9d9" />
      <Tree x={40} y={50} />
      <Tree x={150} y={54} size={0.8} />
      <Road layout="straight" />
      <Actor id="car" initial={startPose(road)}>
        <g transform={`scale(${S})`}>
          <Vehicle kind="car" color="#ffc800" />
        </g>
        <rect x={REAR - 3.5 * UM} y={-3} width={3.5 * UM + 42} height={6} rx={1.5} fill="#c58a45" stroke="#8a5a22" strokeWidth={1.2} />
        <rect x={REAR - 3.5 * UM} y={-3} width={3.5 * UM - 3 * UM} height={6} rx={1.5} fill="#ff4b4b" />
        <Show tl={tl} from={4200}>
          <Ruler x1={REAR - 3.5 * UM} x2={REAR} y={22} ticks={[REAR, REAR - UM, REAR - 2 * UM, REAR - 3 * UM, REAR - 3.5 * UM]} color="#2b2f36" />
          <rect x={REAR - 3.5 * UM} y={19} width={0.5 * UM} height={6} fill={palette.red} />
        </Show>
      </Actor>
      <Show tl={tl} from={4200}>
        <Pill x={168} y={186} lines={['3 m maximum']} tone="ink" />
        <Pill x={150} y={210} lines={['3,5 m : trop long']} tone="red" />
      </Show>
      <Actor id="gendarme" initial={{ x: 300, y: 160, angle: -90 }}>
        <Pedestrian kind="adult" color="#2b4a8f" />
        <Show tl={tl} from={2400}>
          <line x1={0} y1={-5} x2={0} y2={-17} stroke="#2b4a8f" strokeWidth={3.4} strokeLinecap="round" />
          <circle cx={0} cy={-18.5} r={3} fill="#fff" stroke="#2b4a8f" strokeWidth={1} />
        </Show>
      </Actor>
    </SceneFrame>
  );
}
