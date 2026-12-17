import {
  Actor, at, blink, CENTER_X, CENTER_Y, drive, lamp, NumberArrow, pathFrom, Road, SceneFrame, set, Sign, startPose, Tree, useTimeline, useValue,
  Vehicle, YieldLine,
} from './kit';
import { Caption, COLOR_B, LANE_E, LANE_N, MeCar, onCircle } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Entrée dans un giratoire',
  desc: "Vue de dessus d'un giratoire à une voie : votre voiture bleue approche de l'entrée sud ; une voiture verte circule sur l'anneau et arrive de votre gauche.",
} as const;

const RING_R = 46;
const [entryX, entryY] = onCircle(CENTER_X, CENTER_Y, RING_R, 55);
const [exitEastX, exitEastY] = onCircle(CENTER_X, CENTER_Y, RING_R, 40);
const [exitNX, exitNY] = onCircle(CENTER_X, CENTER_Y, RING_R, -30);

/** Green car: enters from the west, runs round the ring (anticlockwise) past the south entry and leaves by the north. */
const bPath = pathFrom(20, LANE_E)
  .line(106, LANE_E)
  .curve(126, LANE_E, 135.2, 134.3, 140.2, 143)
  .arc(CENTER_X, CENTER_Y, RING_R, 150, -30)
  .curve(exitNX - 7, exitNY - 12, LANE_N, exitNY - 22, LANE_N, 58)
  .line(LANE_N, 30)
  .build();
const vApp = pathFrom(LANE_N, 232).line(LANE_N, 212).build();
/** Blue car: enters behind the green one and leaves by the east arm. */
const vGo = pathFrom(LANE_N, 212)
  .line(LANE_N, 188)
  .curve(LANE_N, 172, entryX - 8, entryY + 6, entryX, entryY)
  .arc(CENTER_X, CENTER_Y, RING_R, 55, 40)
  .curve(exitEastX + 9, exitEastY - 11, exitEastX + 18, LANE_E, 252, LANE_E)
  .line(318, LANE_E)
  .build();

const STEPS = [
  at(0, drive('b', bPath, 5800, 'linear')),
  at(0, drive('v', vApp, 2500, 'easeOut')),
  at(0, lamp('v', 'brake', 2500)),
  at(2900, set('step', 1)),
  at(3000, set('ring', true)),
  at(4000, set('step', 2)),
  at(4000, set('enter', true)),
  at(4000, drive('v', vGo, 2900, 'easeInOut')),
  at(5400, blink('v', 'right', 1500)),
  at(7300, set('end', true)),
] as const;

/** Roundabout entry: the car already on the ring passes first, V gives way then enters. */
export default function PrioritesGiratoireEntree({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const ring = useValue(tl, 'ring', false);
  const enter = useValue(tl, 'enter', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={52} />
      <Tree x={100} y={34} size={0.8} />
      <Tree x={318} y={70} />
      <Tree x={300} y={208} size={0.9} />
      <Road layout="roundabout" ringRadius={RING_R} />
      <YieldLine x={LANE_N} y={187} angle={-90} />
      <Sign x={226} y={202} shape="triangle" inverted size={26} />
      <Actor id="b" initial={startPose(bPath)}>
        <Vehicle kind="car" color={COLOR_B} />
      </Actor>
      <Actor id="v" initial={startPose(vApp)}>
        <MeCar />
      </Actor>
      <NumberArrow x={96} y={100} n={1} to={[132, 120]} visible={step >= 1} />
      <NumberArrow x={134} y={212} n={2} to={[LANE_N - 24, 208]} visible={step >= 2} />
      <Caption x={66} y={8} lines={['Sur l’anneau :', 'il passe en', 'premier']} visible={ring} />
      <Caption x={296} y={8} lines={['Je cède, puis', 'je m’engage']} visible={enter} />
    </SceneFrame>
  );
}
