import { Actor, Building, drive, par, pathFrom, palette, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Fade, Flash, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Accrochage d'un véhicule stationné puis fuite",
  desc: "Vue de dessus : dans une rue, une voiture noire heurte le pare-chocs d'une voiture bleue en stationnement, ne ralentit pas et s'éloigne ; aucun piéton alentour.",
} as const;

const LANE_Y = 135;
const PARKED = { x: 240, y: 162 } as const;
/** Black car drifts right and hits the rear of the parked car (front at x = 222 when its centre is at 204). */
const approach = pathFrom(24, LANE_Y).line(150, LANE_Y).curve(172, LANE_Y, 184, 147, 204, 147).build();
/** Brakes a fraction of a second, then pulls back into its lane and accelerates away. */
const escape = pathFrom(204, 147).curve(210, 143, 224, LANE_Y, 248, LANE_Y).line(420, LANE_Y).build();

const STEPS = [
  set('hit', false),
  par(
    seq(drive('black', approach, 2000, 'easeIn'), set('hit', true), drive('black', escape, 4000, 'easeIn')),
    seq(wait(2000), set('shards', true), wait(700), set('hit', false), wait(800), set('note', true), wait(2500)),
  ),
] as const;

const SHARDS: readonly (readonly [number, number, number])[] = [[214, 156, 20], [219, 166, 70], [209, 168, 110], [226, 150, 160], [206, 160, 40]];

/** Hit-and-run: the black car clips a parked car, hesitates, then drives off. */
export default function AccidentsSecoursDelitFuite({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const hit = useValue(tl, 'hit', false);
  const shards = useValue(tl, 'shards', false);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#cfe9a5">
      <rect x={0} y={60} width={360} height={30} fill={palette.sidewalk} />
      <rect x={0} y={172} width={360} height={28} fill={palette.sidewalk} />
      <Building x={14} y={8} width={96} height={46} />
      <Building x={126} y={8} width={110} height={46} color="#d8c9b8" />
      <Building x={252} y={8} width={94} height={46} />
      <Tree x={60} y={186} size={0.7} />
      <Tree x={320} y={186} size={0.7} />
      <Road layout="straight" />
      <rect x={0} y={150} width={360} height={22} fill={palette.asphaltDark} />
      <Actor id="blue" initial={pose(PARKED.x, PARKED.y)}>
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <Actor id="black" initial={startPose(approach)}>
        <Vehicle kind="car" color="#2b2f36" />
      </Actor>
      <Fade visible={shards}>
        {SHARDS.map(([x, y, a]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={4} height={2.4} rx={0.8} fill="#2b2f36" transform={`rotate(${a} ${x} ${y})`} />
        ))}
      </Fade>
      <Flash x={222} y={152} visible={hit} size={1.1} />
      <Caption x={222} y={118} lines={['Choc']} tone="danger" visible={shards} />
      <Caption x={180} y={218} lines={["Le conducteur sait qu'il a causé", 'un accident et repart']} tone="danger" visible={note} />
    </SceneFrame>
  );
}
