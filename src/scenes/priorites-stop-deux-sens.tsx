import {
  Actor, at, Building, drive, lamp, NumberArrow, pathFrom, polyline, Road, SceneFrame, set, Sign, startPose, StopLine, StopText, Tree,
  useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, COLOR_A, COLOR_B, LANE_E, LANE_N, LANE_W, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'STOP face à une route à double sens',
  desc: "Vue de dessus : votre voiture bleue est arrêtée à la ligne d'un STOP ; une voiture rouge arrive de l'ouest et une voiture verte de l'est sur la route transversale.",
} as const;

const STOP_LINE_Y = 158;
const vApp = polyline([[LANE_N, 222], [LANE_N, 181]]);
/** Right turn onto the eastbound lane once both lanes of the cross road are free. */
const vGo = pathFrom(LANE_N, 181).line(LANE_N, 155).arc(LANE_N + 20, 155, 20, 180, 270).line(262, LANE_E).build();
const aPass = polyline([[30, LANE_E], [345, LANE_E]]);
const bPass = polyline([[340, LANE_W], [30, LANE_W]]);

const STEPS = [
  at(0, drive('v', vApp, 3000, 'easeOut')),
  at(0, lamp('v', 'brake', 3000)),
  at(0, drive('a', aPass, 5500, 'linear')),
  at(2200, set('step', 1)),
  at(2900, set('stopped', true)),
  at(3400, drive('b', bPass, 4000, 'linear')),
  at(4100, set('step', 2)),
  at(4600, set('yield', true)),
  at(5700, set('step', 3)),
  at(5700, drive('v', vGo, 2400, 'easeIn')),
  at(8300, set('end', true)),
] as const;

/** STOP sign on a side road: stop at the line, then give way to both directions of the cross road. */
export default function PrioritesStopDeuxSens({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const stopped = useValue(tl, 'stopped', false);
  const giveWay = useValue(tl, 'yield', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={8} y={8} width={70} height={34} />
      <Building x={300} y={8} width={52} height={34} color="#d8c9b8" />
      <Building x={272} y={188} width={78} height={42} color="#cfd6dc" />
      <Tree x={124} y={30} size={0.9} />
      <Tree x={236} y={68} size={0.8} />
      <Tree x={40} y={196} size={0.9} />
      <Road layout="t" />
      <StopLine x={LANE_N} y={STOP_LINE_Y} angle={-90} />
      <StopText x={LANE_N} y={218} angle={-90} />
      <Sign x={226} y={176} shape="octagon" glyph="stop" size={26} />
      <Actor id="b" initial={startPose(bPass)}>
        <Vehicle kind="car" color={COLOR_B} />
      </Actor>
      <Actor id="a" initial={startPose(aPass)}>
        <Vehicle kind="car" color={COLOR_A} />
      </Actor>
      <Actor id="v" initial={startPose(vApp)}>
        <MeCar />
      </Actor>
      <NumberArrow x={110} y={160} n={1} to={[148, 142]} visible={step >= 1} />
      <NumberArrow x={262} y={72} n={2} to={[238, 94]} visible={step >= 2} />
      <NumberArrow x={150} y={206} n={3} to={[176, 190]} visible={step >= 3} />
      <Caption x={100} y={50} lines={['Arrêt marqué']} visible={stopped} />
      <Caption x={226} y={10} lines={['Je cède aux deux', 'sens de la route']} visible={giveWay} />
    </SceneFrame>
  );
}
