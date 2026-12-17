import { Actor, blink, drive, fade, lamp, par, pathFrom, Pedestrian, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { BEND_CX, BEND_CY, Bend, Caption, HazardHalo, Me, onBendLane, WarningTriangle } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Panne après un virage',
  desc:
    'Vue de dessus : une voiture en panne sur la chaussée juste après un virage, feux de détresse clignotants ; le conducteur place un triangle en amont dans le virage ; un véhicule approche.',
} as const;

const CAR_Y = 188;
const carPath = polyline([[185, CAR_Y - 1], [185, CAR_Y]]);
const walkPath = pathFrom(168, 186).line(166, 140).arc(BEND_CX, BEND_CY, 36, 0, -45).build();
const [TRI_X, TRI_Y] = onBendLane(-52, 50);
const greenPath = pathFrom(-40, 85).line(130, 85).arc(BEND_CX, BEND_CY, 55, -90, -80).build();

const STEPS = [
  par(
    blink('me', 'hazard', 6000),
    seq(wait(1000), fade('walker', 1, 150), drive('walker', walkPath, 2600, 'linear'), set('step', 1)),
    seq(wait(3000), par(drive('green', greenPath, 3000, 'easeOut'), lamp('green', 'brake', 3000))),
  ),
] as const;

/** Breakdown just after a bend: hazard lights, then the warning triangle upstream, inside the bend. */
export default function PanneVirage({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={190} />
      <Tree x={110} y={212} size={0.8} />
      <Tree x={300} y={150} size={0.9} />
      <Tree x={320} y={206} />
      <Bend />
      <Actor id="me" initial={startPose(carPath)}>
        <HazardHalo visible />
        <Me />
      </Actor>
      <WarningTriangle x={TRI_X} y={TRI_Y} angle={-52 + 90} visible={step >= 1} />
      <Actor id="walker" initial={startPose(walkPath)} initialOpacity={0}>
        <Pedestrian kind="adult" color="#7a4bd1" />
      </Actor>
      <Actor id="green" initial={startPose(greenPath)}>
        <Vehicle kind="car" color={palette.green} />
      </Actor>
      <Caption x={280} y={20} lines={['Détresse + triangle']} />
    </SceneFrame>
  );
}
