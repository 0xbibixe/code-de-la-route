import { Actor, drive, par, polyline, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Fade, Forbidden, Guardrail, Lanes, laneY, Me, Tag } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Camion sur une route à trois voies',
  desc:
    "Vue de dessus : route à trois voies dans le même sens, un camion en voie centrale, une voiture en voie de gauche.",
} as const;

const TOP = 60;
const LANE_H = 30;
const truckPath = polyline([[10, laneY(TOP, 1)], [268, laneY(TOP, 1)]]);
const vanPath = polyline([[70, laneY(TOP, 2)], [328, laneY(TOP, 2)]]);
const carPath = polyline([[-40, laneY(TOP, 0)], [285, laneY(TOP, 0)]]);

const STEPS = [
  par(
    drive('truck', truckPath, 6000, 'linear'),
    drive('van', vanPath, 6000, 'linear'),
    drive('car', carPath, 6000, 'linear'),
    seq(wait(2200), set('step', 1)),
  ),
] as const;

/** Heavy goods vehicle over 3.5 t: the two right-hand lanes only. */
export default function LaRoutePl3Voies({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  const show = step >= 1;
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Guardrail y={50} />
      <Lanes top={TOP} count={3} />
      <Fade visible={show}>
        <rect x={0} y={TOP + 2} width={360} height={LANE_H - 3} fill={palette.red} opacity={0.3} />
        <rect x={0} y={TOP + LANE_H} width={360} height={2 * LANE_H - 2} fill={palette.green} opacity={0.22} />
      </Fade>
      <Actor id="van" initial={startPose(vanPath)}>
        <Vehicle kind="van" color="#dfe5ea" />
      </Actor>
      <Actor id="truck" initial={startPose(truckPath)}>
        <Me kind="truck" color="#f4f4f4" />
      </Actor>
      <Actor id="car" initial={startPose(carPath)}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Forbidden x={330} y={laneY(TOP, 0)} visible={show} />
      <Tag x={180} y={170} text="PL > 3,5 t : 2 voies de droite" color={palette.greenDark} visible={show} />
    </SceneFrame>
  );
}
