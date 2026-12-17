import { Actor, drive, laneCoord, palette, polyline, Road, SceneFrame, startPose, Tree, useTimeline, Vehicle } from './kit';
import { GrowBar, Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Chaînes sur route déneigée',
  desc: "Vue de dessus : une voiture avec chaînes roule sur une route enneigée puis sur une route sèche, où elles sont interdites.",
} as const;

const S = 1.6;
const LANE = laneCoord('E');
const EDGE = 180; // snow stops here
const SPEED = 350 / 5300;
const run = polyline([[-50, LANE], [300, LANE]]);
const STEPS = [drive('car', run, 5300, 'linear')] as const;
const frontWheelX = 10.8 * S;
const startMs = (EDGE - frontWheelX + 50) / SPEED;

function Chains({ x }: { x: number }) {
  return (
    <g data-testid="chains" stroke="#e0e0e0" strokeWidth={0.9}>
      {[-1, 1].map((side) => (
        <g key={side}>
          <rect x={x - 3.4} y={side * 8.2 - 2} width={6.8} height={4} rx={1} fill="none" stroke="#ff9600" strokeWidth={1.1} />
          <path d={`M${x - 2} ${side * 8.2 - 2} l2 4 M${x} ${side * 8.2 - 2} l2 4`} stroke="#ff9600" strokeWidth={0.8} />
        </g>
      ))}
    </g>
  );
}

function Sparks({ x }: { x: number }) {
  return (
    <g data-testid="sparks" stroke={palette.gold} strokeWidth={1.4} strokeLinecap="round">
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${x - 4} ${side * 11})`}>
          <path d="M0 0 l-5 -2 M0 0 l-6 2 M0 0 l-4 5" transform={side > 0 ? '' : 'scale(1 -1)'} />
        </g>
      ))}
    </g>
  );
}

/** Snow chains are only allowed on snowy roads: first half snow (OK), second half dry (forbidden). */
export default function ChainesRouteSechee({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#f2f8fc">
      <rect x={EDGE} width={360 - EDGE} height={240} fill={palette.grass} />
      <Tree x={250} y={40} />
      <Tree x={320} y={200} size={0.9} />
      <g fill="#dfeaf2">
        <circle cx={30} cy={40} r={12} /><circle cx={70} cy={30} r={9} /><circle cx={110} cy={46} r={11} />
        <circle cx={40} cy={190} r={13} /><circle cx={100} cy={200} r={10} /><circle cx={150} cy={184} r={9} />
      </g>
      <Road layout="straight" />
      <rect x={0} y={92} width={EDGE} height={56} fill="#f7fbff" opacity={0.92} />
      <GrowBar tl={tl} x1={EDGE} x2={332} y={LANE - 9} h={1.8} from={startMs} to={5300} color="#30343b" />
      <GrowBar tl={tl} x1={EDGE} x2={332} y={LANE + 9} h={1.8} from={startMs} to={5300} color="#30343b" />
      <Actor id="car" initial={startPose(run)}>
        <g transform={`scale(${S})`}>
          <Vehicle kind="car" color="#1cb0f6" />
          <Chains x={10.8} />
        </g>
        <Show tl={tl} from={startMs}>
          <g transform={`scale(${S})`}>
            <Sparks x={10.8} />
          </g>
        </Show>
      </Actor>
      <Show tl={tl} from={0} to={startMs + 150}>
        <circle cx={34} cy={62} r={13} fill={palette.green} opacity={0.35} />
        <circle cx={34} cy={62} r={9} fill={palette.green} stroke="#fff" strokeWidth={1.6} data-testid="green-lamp" />
        <Pill x={52} y={62} align="start" lines={['Chaînes autorisées']} tone="green" />
      </Show>
      <Show tl={tl} from={startMs + 300}>
        <Pill x={270} y={192} lines={['Route non enneigée :', 'chaînes interdites']} tone="red" />
      </Show>
    </SceneFrame>
  );
}
