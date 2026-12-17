import { Actor, Crosswalk, drive, Pedestrian, polyline, Road, SceneFrame, startPose, Tree, useTimeline, Vehicle, wait, palette } from './kit';
import { GrowBar, Highlight, Pill, Ruler, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Stationnement avant un passage piéton',
  desc: "Vue de dessus : trois voitures garées avant un passage piéton à 0 m, 3 m et 8 m ; seules les deux premières sont dans la zone de 5 m, où un enfant s'apprête à traverser.",
} as const;

// Scale: 12 units per metre; small city cars (2.7 m) drawn at 0.9, so 0 m / 3 m / 8 m do not overlap.
const M = 12;
const CROSS_X = 258;
const FRONT_X = CROSS_X - 9; // crossing edge (0 m)
const CAR_SCALE = 0.9;
const CAR_LEN = 36 * CAR_SCALE;
const PARK_Y = 160;
const carX = (frontMetres: number): number => FRONT_X - frontMetres * M - CAR_LEN / 2;
const kid = polyline([[CROSS_X, 190], [CROSS_X, 176]]);

const STEPS = [drive('kid', kid, 2200, 'easeInOut'), wait(2800)] as const;

function Parked({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} ${PARK_Y}) scale(${CAR_SCALE})`}>
      <Vehicle kind="car" color={color} />
    </g>
  );
}

/** Parking is very inconvenient up to 5 m before a crossing: two cars inside the zone, one outside. */
export default function PassagePieton5m({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const x1 = carX(0);
  const x2 = carX(3);
  const x3 = carX(8);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={150} width={360} height={22} fill={palette.asphaltDark} />
      <rect y={172} width={360} height={68} fill="#d9d9d9" />
      <rect y={170} width={360} height={3} fill="#fff" />
      <Road layout="straight" />
      <rect y={150} width={360} height={2} fill="#fff" opacity={0.8} />
      <Crosswalk x={CROSS_X} y={130} angle={0} span={84} depth={16} />
      <Tree x={40} y={208} size={0.9} />
      <Tree x={110} y={50} size={0.8} />
      <Show tl={tl} from={500}>
        <rect x={FRONT_X - 5 * M} y={152} width={5 * M} height={19} fill="#ffc800" opacity={0.55} />
      </Show>
      <Parked x={x1} color="#1cb0f6" />
      <Parked x={x2} color="#ce82ff" />
      <Parked x={x3} color="#58cc02" />
      <Show tl={tl} from={1800}>
        <Highlight x={x1 - 19} y={PARK_Y - 11} w={38} h={22} color="#ff4b4b" />
        <Highlight x={x2 - 19} y={PARK_Y - 11} w={38} h={22} color="#ff4b4b" />
        <Highlight x={x3 - 19} y={PARK_Y - 11} w={38} h={22} color="#58cc02" />
      </Show>
      <Ruler x1={FRONT_X - 5 * M} x2={FRONT_X} y={202} ticks={[FRONT_X - 5 * M, FRONT_X]} />
      <GrowBar tl={tl} x1={FRONT_X} x2={FRONT_X - 5 * M} y={202} h={3} from={500} to={1800} color="#ffc800" />
      <Show tl={tl} from={1800}>
        <Pill x={FRONT_X - 2.5 * M} y={222} lines={['5 m']} tone="gold" />
        <Pill x={x1} y={142} lines={['0 m']} tone="white" />
        <Pill x={x2 - 2} y={142} lines={['3 m']} tone="white" />
        <Pill x={x3} y={142} lines={['8 m']} tone="white" />
      </Show>
      <Actor id="kid" initial={startPose(kid)}>
        <g transform="scale(1.3)">
          <Pedestrian kind="child" />
          <rect x={-6} y={-3} width={4} height={6} rx={1} fill="#ff4b4b" />
        </g>
      </Actor>
    </SceneFrame>
  );
}
