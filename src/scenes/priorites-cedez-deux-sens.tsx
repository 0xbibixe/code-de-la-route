import {
  Actor, at, Building, drive, lamp, NumberArrow, pathFrom, polyline, Road, SceneFrame, set, Sign, startPose, Tree, useTimeline, useValue,
  Vehicle, YieldLine,
} from './kit';
import { Caption, COLOR_A, COLOR_B, LANE_E, LANE_N, LANE_W, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Cédez-le-passage face à une route à double sens',
  desc: "Vue de dessus : votre voiture bleue approche d'un cédez-le-passage ; une voiture rouge arrive de l'ouest et une voiture verte de l'est sur la route transversale.",
} as const;

const vApp = polyline([[LANE_N, 222], [LANE_N, 187]]);
/** Left turn into the westbound lane once both lanes are free. */
const vGo = pathFrom(LANE_N, 187).line(LANE_N, 150).arc(150, 150, 45, 0, -90).line(100, LANE_W).build();
const aPass = polyline([[30, LANE_E], [345, LANE_E]]);
const bPass = polyline([[350, LANE_W], [-10, LANE_W]]);

const STEPS = [
  at(0, drive('v', vApp, 3200, 'easeOut')),
  at(0, lamp('v', 'brake', 3200)),
  at(0, drive('a', aPass, 5400, 'linear')),
  at(2300, set('step', 1)),
  at(2600, set('yield', true)),
  at(2800, drive('b', bPass, 4200, 'linear')),
  at(4000, set('step', 2)),
  at(5600, set('go', true)),
  at(5800, set('step', 3)),
  at(5800, drive('v', vGo, 2400, 'easeInOut')),
  at(8300, set('end', true)),
] as const;

/** Give-way sign on a side road: V slows, lets both directions pass, then turns left when the road is free. */
export default function PrioritesCedezDeuxSens({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const giveWay = useValue(tl, 'yield', false);
  const go = useValue(tl, 'go', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={8} y={8} width={70} height={34} />
      <Building x={300} y={8} width={52} height={34} color="#d8c9b8" />
      <Building x={272} y={188} width={78} height={42} color="#cfd6dc" />
      <Tree x={124} y={30} size={0.9} />
      <Tree x={236} y={68} size={0.8} />
      <Tree x={40} y={196} size={0.9} />
      <Road layout="t" />
      <YieldLine x={LANE_N} y={160} angle={-90} />
      <Sign x={226} y={176} shape="triangle" inverted size={26} />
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
      <Caption x={92} y={50} lines={['Je cède aux deux', 'sens de circulation']} visible={giveWay} />
      <Caption x={250} y={4} lines={['Je m’engage', 'quand c’est libre']} visible={go} />
    </SceneFrame>
  );
}
