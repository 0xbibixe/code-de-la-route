import {
  Actor, at, Building, drive, lamp, NumberArrow, polyline, Road, SceneFrame, set, startPose, Tree, useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, COLOR_A, DiamondSign, LANE_N, LANE_W, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Fin de route prioritaire puis carrefour sans panneau',
  desc: "Vue de dessus : votre voiture bleue vient de dépasser un panneau de fin de route prioritaire ; une voiture rouge arrive de la droite au carrefour sans panneau.",
} as const;

const vApp = polyline([[LANE_N, 222], [LANE_N, 172]]);
const vGo = polyline([[LANE_N, 172], [LANE_N, 30]]);
const aPass = polyline([[330, LANE_W], [44, LANE_W]]);

const STEPS = [
  at(0, drive('v', vApp, 3000, 'easeOut')),
  at(900, lamp('v', 'brake', 2100)),
  at(1000, set('ab7', true)),
  at(1200, drive('a', aPass, 5300, 'linear')),
  at(3000, set('step', 1)),
  at(3200, set('right', true)),
  at(4800, set('step', 2)),
  at(4800, drive('v', vGo, 2300, 'easeIn')),
  at(7700, set('end', true)),
] as const;

/** After the AB7 sign the road is no longer a priority road: unmarked crossroads, V gives way to A on its right. */
export default function PrioritesApresAb7({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const ab7 = useValue(tl, 'ab7', false);
  const right = useValue(tl, 'right', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={8} y={8} width={70} height={30} />
      <Building x={274} y={10} width={76} height={44} color="#d8c9b8" />
      <Tree x={36} y={178} size={0.9} />
      <Tree x={118} y={206} size={0.8} />
            <Road layout="cross" />
      <DiamondSign x={226} y={200} ended size={28} />
      <Actor id="a" initial={startPose(aPass)}>
        <Vehicle kind="car" color={COLOR_A} />
      </Actor>
      <Actor id="v" initial={startPose(vApp)}>
        <MeCar />
      </Actor>
      <NumberArrow x={262} y={72} n={1} to={[240, 94]} visible={step >= 1} />
      <NumberArrow x={158} y={204} n={2} to={[180, 188]} visible={step >= 2} />
      <Caption x={296} y={176} lines={['Fin de route', 'prioritaire', '(AB7)']} visible={ab7} />
      <Caption x={82} y={46} lines={['Priorité à droite :', 'je cède à la rouge']} visible={right} />
    </SceneFrame>
  );
}
