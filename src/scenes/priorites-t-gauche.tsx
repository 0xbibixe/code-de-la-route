import {
  Actor, at, Building, drive, lamp, NumberArrow, pathFrom, polyline, Road, SceneFrame, set, startPose, Tree, useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, COLOR_A, COLOR_B, LANE_E, LANE_N, LANE_W, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Intersection en T, tourne-à-gauche',
  desc: "Vue de dessus d'une intersection en T : votre voiture bleue arrive par la branche sud et tourne à gauche ; une voiture rouge arrive de l'ouest et une voiture verte de l'est, toutes deux tout droit sur la route est-ouest.",
} as const;

const vApp = polyline([[LANE_N, 222], [LANE_N, 172]]);
/** Left turn: from the south lane into the westbound lane. */
const vTurn = pathFrom(LANE_N, 172).line(LANE_N, 150).arc(150, 150, 45, 0, -90).line(104, LANE_W).build();
const aApp = polyline([[30, LANE_E], [128, LANE_E]]);
const aGo = polyline([[128, LANE_E], [330, LANE_E]]);
const bPass = polyline([[340, LANE_W], [40, LANE_W]]);

const STEPS = [
  at(0, drive('v', vApp, 3000, 'easeOut')),
  at(0, lamp('v', 'brake', 3000)),
  at(0, drive('a', aApp, 3000, 'easeOut')),
  at(0, lamp('a', 'brake', 3000)),
  at(1300, drive('b', bPass, 4300, 'linear')),
  at(3100, set('step', 1)),
  at(4300, set('step', 2)),
  at(4300, drive('v', vTurn, 2700, 'easeInOut')),
  at(5400, set('step', 3)),
  at(5400, drive('a', aGo, 1900, 'easeIn')),
  at(7300, set('note', true)),
  at(7900, set('end', true)),
] as const;

/** T junction without sign: V turns left giving way to B (on its right); A, who has V on its right, gives way to V. */
export default function PrioritesTGauche({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={8} y={8} width={70} height={34} />
      <Building x={300} y={8} width={52} height={34} color="#d8c9b8" />
      <Building x={272} y={186} width={78} height={44} color="#cfd6dc" />
      <Tree x={118} y={26} size={0.9} />
      <Tree x={240} y={70} size={0.8} />
      <Tree x={36} y={196} size={0.9} />
      <Road layout="t" />
      <Actor id="b" initial={startPose(bPass)}>
        <Vehicle kind="car" color={COLOR_B} />
      </Actor>
      <Actor id="a" initial={startPose(aApp)}>
        <Vehicle kind="car" color={COLOR_A} />
      </Actor>
      <Actor id="v" initial={startPose(vApp)}>
        <MeCar />
      </Actor>
      <NumberArrow x={262} y={72} n={1} to={[236, 94]} visible={step >= 1} />
      <NumberArrow x={238} y={196} n={2} to={[214, 180]} visible={step >= 2} />
      <NumberArrow x={90} y={186} n={3} to={[112, 156]} visible={step >= 3} />
      <Caption x={180} y={46} lines={['Je cède à la verte (à ma droite) ;', 'la rouge me cède le passage']} visible={note} />
    </SceneFrame>
  );
}
