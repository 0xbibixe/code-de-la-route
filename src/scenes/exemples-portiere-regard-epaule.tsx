import { Actor, drive, par, polyline, SceneFrame, seq, set, startPose, palette, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Show, Sidewalk, Tween } from './exemples';
import { DriverHead } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Regard par-dessus l\'épaule avant la portière',
  desc:
    "Vue de dessus : le conducteur d'une voiture garée regarde derrière lui, laisse passer un cycliste qui roule le long des véhicules, puis seulement ensuite ouvre sa portière côté circulation.",
} as const;

const CAR = { x: 200, y: 152 };
const HINGE = { x: CAR.x + 6, y: CAR.y - 9 };
const bike = polyline([[-30, 127], [390, 127]]);

const STEPS = [
  par(
    drive('bike', bike, 4800, 'linear'),
    seq(wait(300), set('step', 1), wait(3600), set('step', 2), wait(1900)),
  ),
] as const;

/** Door zone: look back first, let the cyclist pass, then open. */
export default function ExemplesPortiereRegardEpaule({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={30} />
      <Tree x={310} y={34} size={1.1} />
      <Sidewalk y={166} height={22} />
      <rect x={0} y={58} width={360} height={108} fill={palette.asphalt} />
      <line x1={0} y1={60} x2={360} y2={60} stroke={palette.white} strokeWidth={1.8} />
      <line x1={0} y1={164} x2={360} y2={164} stroke={palette.white} strokeWidth={1.8} />
      <path d={`M${HINGE.x} ${HINGE.y} L${HINGE.x - 16} ${HINGE.y} A16 16 0 0 1 ${HINGE.x - 5.5} ${HINGE.y - 15} Z`} fill={palette.gold} opacity={0.4} stroke={palette.goldDark} strokeWidth={1.2} strokeDasharray="4 3" data-testid="door-zone" />
      {[110, 282].map((x, i) => (
        <g key={x} transform={`translate(${x} ${CAR.y})`}>
          <Vehicle kind="car" color={i ? '#e8d8a0' : palette.orange} />
        </g>
      ))}
      <g transform={`translate(${CAR.x} ${CAR.y})`}>
        <Vehicle kind="car" color="#9aa3ad" />
        <DriverHead />
      </g>
      <Show tl={tl} from={300} to={3700}>
        <polygon points={`${CAR.x + 3},${CAR.y - 4} ${CAR.x - 100},${CAR.y - 52} ${CAR.x - 100},${CAR.y - 18}`} fill={palette.gold} opacity={0.45} stroke={palette.goldDark} strokeWidth={1.4} data-testid="gaze" />
      </Show>
      <g transform={`translate(${HINGE.x} ${HINGE.y})`}>
        <Tween tl={tl} from={3900} to={5000} transform={(k) => `rotate(${(k * 68).toFixed(1)})`}>
          <rect x={-16} y={-1.8} width={16} height={3.6} rx={1.8} fill="#2e86c1" stroke={palette.white} strokeWidth={1} />
        </Tween>
      </g>
      <Actor id="bike" initial={startPose(bike)}>
        <Vehicle kind="bike" />
      </Actor>
      <Caption x={110} y={8} lines={['Je regarde derrière']} visible={step === 1} />
      <Caption x={110} y={8} lines={["J'ouvre ensuite"]} visible={step === 2} />
    </SceneFrame>
  );
}
