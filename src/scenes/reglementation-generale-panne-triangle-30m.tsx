import { Actor, blink, drive, Pedestrian, par, pathFrom, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { GrowBar, Pill, Ruler, Show, WarnTriangle } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Triangle posé à 30 m',
  desc: "Vue de dessus : une berline est immobilisée sur sa voie avec ses feux de détresse ; le conducteur en gilet pose un triangle rouge à 30 m derrière elle pendant qu'une voiture bleue arrive par l'arrière.",
} as const;

const LANE = 135;
const CAR_X = 236;
const REAR_X = CAR_X - 18;
const TRI_X = 96; // schematic: the ruler is compressed
const WALK_Y = 160;

const driver = polyline([[CAR_X + 4, WALK_Y], [TRI_X + 4, WALK_Y]]);
const triCarried = polyline([[CAR_X - 4, WALK_Y], [TRI_X, WALK_Y]]);
const triPlaced = polyline([[TRI_X, WALK_Y], [TRI_X, LANE + 4]]);
// Car B approaches, sees the triangle and swerves into the opposite lane to pass A.
const carB = pathFrom(-40, LANE).line(40, LANE).curve(100, LANE, 110, 105, 170, 105).line(250, 105).curve(280, 105, 290, LANE, 320, LANE).build();

const STEPS = [
  par(
    blink('a', 'hazard', 7000),
    seq(wait(300), drive('driver', driver, 3000, 'easeInOut')),
    seq(wait(300), drive('tri', triCarried, 3000, 'easeInOut'), drive('tri', triPlaced, 500, 'easeOut')),
    seq(wait(2800), drive('b', carB, 4200, 'linear')),
  ),
] as const;

/** Breakdown: hazard lights, then the warning triangle is placed 30 m or more behind the car. */
export default function PanneTriangle30m({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={150} width={360} height={14} fill="#d9d9d9" />
      <Tree x={40} y={40} />
      <Tree x={300} y={36} size={0.9} />
      <Road layout="straight" />
      <Actor id="a" initial={{ x: CAR_X, y: LANE, angle: 0 }}>
        <Vehicle kind="car" color="#9aa1ab" />
      </Actor>
      <Show tl={tl} from={0}>
        <Pill x={CAR_X} y={76} lines={['Feux de détresse']} tone="orange" />
      </Show>
      <Show tl={tl} from={3300}>
        <Ruler x1={TRI_X} x2={REAR_X} y={178} ticks={[TRI_X, REAR_X]} />
      </Show>
      <GrowBar tl={tl} x1={REAR_X} x2={TRI_X} y={178} h={3} from={300} to={3300} color="#ffffff" />
      <Show tl={tl} from={3500}>
        <Pill x={(TRI_X + REAR_X) / 2} y={210} lines={['Triangle à 30 m ou plus']} tone="red" />
        <Pill x={(TRI_X + REAR_X) / 2} y={192} lines={['30 m']} tone="white" />
      </Show>
      <Actor id="tri" initial={startPose(triCarried)}>
        <WarnTriangle x={0} y={0} />
      </Actor>
      <Actor id="driver" initial={startPose(driver)}>
        <Pedestrian kind="adult" color="#f2e600" />
      </Actor>
      <Actor id="b" initial={startPose(carB)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
    </SceneFrame>
  );
}
