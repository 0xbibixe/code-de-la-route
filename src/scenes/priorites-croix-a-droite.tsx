import {
  Actor, at, Building, drive, lamp, NumberArrow, polyline, Road, SceneFrame, set, startPose, Tree, useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, COLOR_A, COLOR_B, LANE_N, LANE_S, LANE_W, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Carrefour en croix sans signalisation',
  desc: "Vue de dessus d'un carrefour en croix sans signalisation, branche ouest vide : une voiture verte arrive du nord, une rouge de l'est et la bleue du sud.",
} as const;

const vApp = polyline([[LANE_N, 222], [LANE_N, 172]]);
const vGo = polyline([[LANE_N, 172], [LANE_N, 30]]);
const aApp = polyline([[330, LANE_W], [232, LANE_W]]);
const aGo = polyline([[232, LANE_W], [50, LANE_W]]);
const bApp = polyline([[LANE_S, 18], [LANE_S, 68]]);
const bGo = polyline([[LANE_S, 68], [LANE_S, 214]]);

const STEPS = [
  at(0, drive('v', vApp, 2000, 'easeOut')),
  at(0, lamp('v', 'brake', 2000)),
  at(0, drive('a', aApp, 2000, 'easeOut')),
  at(0, lamp('a', 'brake', 2000)),
  at(0, drive('b', bApp, 2000, 'easeOut')),
  at(0, lamp('b', 'brake', 2000)),
  at(2300, set('step', 1)),
  at(2300, drive('b', bGo, 1500, 'easeIn')),
  at(3800, set('step', 2)),
  at(3800, drive('a', aGo, 1600, 'easeIn')),
  at(5400, set('step', 3)),
  at(5400, drive('v', vGo, 1700, 'easeIn')),
  at(7100, set('note', true)),
  at(7800, set('end', true)),
] as const;

/** Crossroads without any sign: priority to the right. Order: green (north), red (east), blue (south). */
export default function PrioritesCroixADroite({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={10} width={84} height={44} />
      <Building x={272} y={10} width={80} height={42} color="#d8c9b8" />
      <Building x={278} y={186} width={74} height={44} color="#cfd6dc" />
      <Tree x={36} y={72} />
      <Tree x={118} y={26} size={0.8} />
      <Tree x={330} y={78} size={0.8} />
      <Road layout="cross" />
      <Actor id="b" initial={startPose(bApp)}>
        <Vehicle kind="car" color={COLOR_B} />
      </Actor>
      <Actor id="a" initial={startPose(aApp)}>
        <Vehicle kind="car" color={COLOR_A} />
      </Actor>
      <Actor id="v" initial={startPose(vApp)}>
        <MeCar />
      </Actor>
      <NumberArrow x={118} y={60} n={1} to={[146, 66]} visible={step >= 1} />
      <NumberArrow x={262} y={70} n={2} to={[242, 94]} visible={step >= 2} />
      <NumberArrow x={238} y={200} n={3} to={[214, 184]} visible={step >= 3} />
      <Caption x={72} y={166} lines={['Priorité à droite :', 'chacun cède à', 'sa droite']} visible={note} />
    </SceneFrame>
  );
}
