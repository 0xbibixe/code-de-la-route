import { Actor, Building, drive, laneCoord, palette, par, polyline, Road, SceneFrame, seq, startPose, useTimeline, Vehicle, wait } from './kit';
import { Beam, Glow, Mark, Pill, Ruler, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Planche qui dépasse de 1,50 m à l\u2019arrière',
  desc: "Vue de dessus : voiture break avec une planche qui dépasse de 1,50 m à l'arrière, un panneau de signalisation est fixé à son extrémité ; une autre voiture la suit",
} as const;

const S = 1.5;
const UM = 13.5;
const LANE = laneCoord('E');
const REAR = -18 * S;
const END = REAR - 1.5 * UM;
const wagon = polyline([[100, LANE], [236, LANE]]);
const blue = polyline([[-40, LANE], [104, LANE]]);

const STEPS = [par(drive('wagon', wagon, 7000, 'linear'), seq(wait(2000), drive('blue', blue, 4600, 'easeOut')))] as const;

/** 1.50 m overhang: allowed (3 m max) but signalled from 1 m, reflective device at night. */
export default function PlancheArriere({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={10} width={130} height={56} />
      <Building x={200} y={12} width={140} height={52} color="#d8c9b8" />
      <rect y={72} width={360} height={18} fill="#d9d9d9" />
      <rect y={150} width={360} height={26} fill="#d9d9d9" />
      <Road layout="straight" />
      <Show tl={tl} from={4000}>
        <rect width={360} height={240} fill="#06122a" opacity={0.62} />
      </Show>
      <Actor id="blue" initial={startPose(blue)}>
        <Vehicle kind="car" color="#1cb0f6" />
        <Show tl={tl} from={4000}>
          <g transform="translate(18 0)">
            <Beam length={70} spread={18} opacity={0.6} />
          </g>
        </Show>
      </Actor>
      <Actor id="wagon" initial={startPose(wagon)}>
        <g transform={`scale(${S})`}>
          <Vehicle kind="car" color="#58cc02" />
        </g>
        <rect x={END} y={-3} width={-END + 14} height={6} rx={1.5} fill="#c58a45" stroke="#8a5a22" strokeWidth={1.2} />
        <Show tl={tl} from={4800}>
          <Glow x={END - 3} y={0} r={26} color="#fff3a0" opacity={0.9} />
        </Show>
        <rect x={END - 9} y={-5.5} width={9} height={11} fill="#fff" stroke={palette.red} strokeWidth={1.6} data-testid="warning-panel" />
        <path d={`M${END - 9} -5.5 l9 11 M${END - 9} 5.5 l9 -11`} stroke={palette.red} strokeWidth={1.6} />
        <Show tl={tl} from={1800}>
          <Mark x={END - 4} y={-24} ok />
        </Show>
        <Show tl={tl} from={1000}>
          <Ruler x1={END} x2={REAR} y={21} ticks={[REAR, REAR - UM, END, REAR - 3 * UM]} color="#2b2f36" />
          <line x1={REAR - 3 * UM} y1={15} x2={REAR - 3 * UM} y2={27} stroke={palette.red} strokeWidth={2.4} />
          <text x={REAR - 3 * UM} y={39} textAnchor="middle" fontSize={11} fontWeight={800} fill={palette.red}>3 m</text>
          <text x={REAR - UM} y={39} textAnchor="middle" fontSize={11} fontWeight={800} fill="#2b2f36">1 m</text>
          <text x={END - 4} y={51} textAnchor="middle" fontSize={11} fontWeight={800} fill="#2b2f36">1,50</text>
        </Show>
      </Actor>
      <Show tl={tl} from={1500}>
        <Pill x={180} y={198} lines={['Dépassement ≥ 1 m : signaler']} tone="ink" />
      </Show>
      <Show tl={tl} from={4800}>
        <Pill x={180} y={222} lines={['Maximum 3 m à l\u2019arrière']} tone="green" />
        <Mark x={296} y={198} ok />
      </Show>
    </SceneFrame>
  );
}
