import {
  Actor, at, Building, drive, NumberArrow, pathFrom, polyline, Road, SceneFrame, set, startPose, Tree, useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, COLOR_A, COLOR_B, LANE_E, LANE_W, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: "Sortie d'un chemin de terre",
  desc: "Vue de dessus : votre voiture bleue est arrêtée au bout d'un chemin de terre qui débouche sur une route goudronnée ; une voiture rouge arrive de l'ouest et une voiture verte de l'est.",
} as const;

const TRACK_X = 180;
const DIRT = '#c8a36a';
const DIRT_DARK = '#a9844d';

/** Right turn from the track onto the eastbound lane, very slowly. */
const vGo = pathFrom(TRACK_X, 172).line(TRACK_X, 155).arc(TRACK_X + 20, 155, 20, 180, 270).line(262, LANE_E).build();
const aPass = polyline([[20, LANE_E], [340, LANE_E]]);
const bPass = polyline([[350, LANE_W], [24, LANE_W]]);

const STEPS = [
  at(0, drive('a', aPass, 6100, 'linear')),
  at(300, drive('b', bPass, 3900, 'linear')),
  at(1500, set('step', 1)),
  at(2800, set('step', 2)),
  at(4300, set('step', 3)),
  at(4300, drive('v', vGo, 3000, 'easeIn')),
  at(4300, set('note', true)),
  at(7600, set('end', true)),
] as const;

/** Leaving a dirt track: V gives way to every vehicle of the road, whatever the side. */
export default function PrioritesSortieChemin({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={10} width={92} height={46} />
      <Building x={260} y={10} width={90} height={42} color="#d8c9b8" />
      <Tree x={130} y={50} size={0.9} />
      <Tree x={232} y={36} />
            <Road layout="straight" />
      <g data-testid="dirt-track">
        <rect x={TRACK_X - 17} y={146} width={34} height={100} fill={DIRT} />
        <line x1={TRACK_X - 17} y1={150} x2={TRACK_X - 17} y2={240} stroke={DIRT_DARK} strokeWidth={2} strokeDasharray="6 5" />
        <line x1={TRACK_X + 17} y1={150} x2={TRACK_X + 17} y2={240} stroke={DIRT_DARK} strokeWidth={2} strokeDasharray="6 5" />
        <circle cx={TRACK_X - 6} cy={206} r={2.5} fill={DIRT_DARK} />
        <circle cx={TRACK_X + 7} cy={222} r={2} fill={DIRT_DARK} />
        <circle cx={TRACK_X + 3} cy={192} r={1.8} fill={DIRT_DARK} />
      </g>
      <Actor id="b" initial={startPose(bPass)}>
        <Vehicle kind="car" color={COLOR_B} />
      </Actor>
      <Actor id="a" initial={startPose(aPass)}>
        <Vehicle kind="car" color={COLOR_A} />
      </Actor>
      <Actor id="v" initial={startPose(vGo)}>
        <MeCar />
      </Actor>
      <NumberArrow x={236} y={72} n={1} to={[196, 98]} visible={step >= 1} />
      <NumberArrow x={134} y={176} n={2} to={[160, 150]} visible={step >= 2} />
      <NumberArrow x={226} y={204} n={3} to={[198, 172]} visible={step >= 3} />
      <Caption x={296} y={170} lines={['Je cède à tous', 'les véhicules', 'de la route']} visible={note} />
    </SceneFrame>
  );
}
