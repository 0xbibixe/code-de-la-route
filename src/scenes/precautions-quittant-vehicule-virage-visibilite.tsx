import { Actor, drive, lamp, par, pathFrom, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { BEND_CX, BEND_CY, Bend, Caption, Forbidden, Hedge, onBendLane, Fade } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Voiture garée dans un virage',
  desc:
    'Vue de dessus : une route en virage sans visibilité ; une voiture est garée sur la chaussée dans la courbe, et un autre véhicule arrive en surgissant du virage.',
} as const;

const [RED_X, RED_Y] = onBendLane(-45);
const approach = polyline([[-40, 85], [105, 85]]);
const swerve = pathFrom(105, 85).curve(122, 85, 128, 57, 146, 56).arc(BEND_CX, BEND_CY, 85, -79, 0).build();
const mergeBack = pathFrom(215, 140).curve(215, 160, 185, 160, 185, 185).line(185, 208).build();
const HEDGE = [
  ...[70, 90, 110].map((x) => [x, 108] as const),
  ...[-100, -88, -76, -64, -52, -40, -28, -16, -4].map((deg) => [BEND_CX + 33 * Math.cos((deg * Math.PI) / 180), BEND_CY + 33 * Math.sin((deg * Math.PI) / 180)] as const),
];

const STEPS = [
  par(
    seq(
      drive('green', approach, 2000, 'linear'),
      set('seen', true),
      par(drive('green', swerve, 2000, 'easeOut'), lamp('green', 'brake', 2000)),
      drive('green', mergeBack, 2000, 'easeIn'),
    ),
    seq(wait(500), set('note', true)),
  ),
] as const;

/** A car parked in a bend hides behind the hedge: the driver sees it too late. */
export default function VirageVisibilite({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const seen = useValue<boolean>(tl, 'seen', false);
  const note = useValue<boolean>(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={190} />
      <Tree x={110} y={214} size={0.8} />
      <Tree x={300} y={150} size={0.9} />
      <Tree x={320} y={206} />
      <Bend />
      <g transform={`translate(${RED_X} ${RED_Y}) rotate(45)`}>
        <Vehicle kind="car" color={palette.red} />
      </g>
      <Actor id="green" initial={startPose(approach)}>
        <Vehicle kind="car" color={palette.green} />
      </Actor>
      <Hedge points={HEDGE} />
      <Fade visible={!seen}>
        <line x1={40} y1={86} x2={RED_X - 14} y2={RED_Y - 2} stroke={palette.gold} strokeWidth={2.4} strokeDasharray="5 4" />
        <Forbidden x={96} y={96} r={9} />
      </Fade>
      <Caption x={268} y={20} lines={['Visibilité insuffisante']} visible={note} />
    </SceneFrame>
  );
}
