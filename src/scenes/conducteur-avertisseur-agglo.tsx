import {
  Actor, at, drive, laneCoord, par, Pedestrian, polyline, Road, RoadArrow, SceneFrame, set, startPose, Sign,
  Tree, useTimeline, useValue, Vehicle, wait, palette,
} from './kit';
import { Alert, Caption, Waves } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Usage de l'avertisseur en agglomération",
  desc:
    "Vue de dessus : dans une rue en agglomération, une voiture noire recule d'une place de parking vers un piéton qui ne l'a pas vue ; " +
    "le conducteur d'une voiture rouge arrêtée derrière klaxonne.",
} as const;

const REAR_X = 130;
const black = polyline([[REAR_X, 172], [REAR_X, 148]]);
const walker = polyline([[REAR_X, 70], [REAR_X, 116]]);
const BAYS = [55, 85, 115, 145, 175, 205];

const STEPS = [
  par(
    drive('black', black, 4000, 'linear'),
    drive('walker', walker, 4000, 'linear'),
    at(3000, set('danger', true)),
    at(4000, set('horn', true)),
    at(5000, set('cap', true)),
    wait(7000),
  ),
] as const;

/** Reversing car, unaware pedestrian: the horn is allowed because the danger is immediate. */
export default function ConducteurAvertisseurAgglo({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const danger = useValue(tl, 'danger', false);
  const horn = useValue(tl, 'horn', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={250} y={30} size={1.1} />
      <Tree x={40} y={26} size={0.9} />
      <rect x={0} y={56} width={360} height={34} fill={palette.sidewalk} />
      <Road layout="straight" />
      <RoadArrow x={300} y={laneCoord('W')} angle={0} />
      <RoadArrow x={300} y={laneCoord('E')} angle={0} />
      <rect x={0} y={150} width={360} height={42} fill={palette.asphaltDark} />
      <rect x={0} y={192} width={360} height={48} fill={palette.sidewalk} />
      {BAYS.map((x) => (
        <line key={x} x1={x} y1={152} x2={x} y2={190} stroke={palette.white} strokeWidth={1.5} opacity={0.85} />
      ))}
      <Vehicle kind="car" color="#9aa0a8" pose={{ x: 100, y: 171, angle: 90 }} />
      <Vehicle kind="car" color={palette.gold} pose={{ x: 160, y: 171, angle: 90 }} />
      <Vehicle kind="car" color={palette.red} pose={{ x: 88, y: laneCoord('W'), angle: 0 }} />
      <Actor id="black" initial={{ x: REAR_X, y: 172, angle: -90 }}>
        <g transform="rotate(180)">
          <Vehicle kind="car" color="#2b2f36" />
        </g>
      </Actor>
      <Actor id="walker" initial={startPose(walker)}>
        <Pedestrian kind="adult" color="#8a6fd1" />
      </Actor>
      <Alert x={REAR_X + 20} y={124} visible={danger} />
      <Waves x={108} y={laneCoord('W')} angle={0} color={palette.red} visible={horn} />
      <Sign x={326} y={78} shape="disc" label="50" size={24} />
      <Caption x={180} y={198} lines={['En agglomération : avertisseur', 'uniquement en cas de danger immédiat']} tone="good" visible={cap} />
    </SceneFrame>
  );
}
