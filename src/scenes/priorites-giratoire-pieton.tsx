import {
  Actor, at, blink, CENTER_X, CENTER_Y, Crosswalk, drive, lamp, NumberArrow, par, pathFrom, Pedestrian, polyline, Road, SceneFrame, set, startPose,
  Tree, useTimeline, useValue,
} from './kit';
import { Caption, LANE_E, MeCar, onCircle } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Sortie de giratoire avec piéton engagé',
  desc: "Vue de dessus : votre voiture bleue sort d'un giratoire par la branche est ; un piéton est engagé sur le passage piétons situé juste après la sortie.",
} as const;

const RING_R = 46;
const CROSS_X = 276;
const [exitX, exitY] = onCircle(CENTER_X, CENTER_Y, RING_R, 40);

/** Blue car: on the ring, leaves by the east arm and stops before the crosswalk. */
const vApp = pathFrom(...onCircle(CENTER_X, CENTER_Y, RING_R, 100))
  .arc(CENTER_X, CENTER_Y, RING_R, 100, 40)
  .curve(exitX + 9, exitY - 11, exitX + 14, LANE_E, 234, LANE_E)
  .line(247, LANE_E)
  .build();
const vGo = polyline([[247, LANE_E], [326, LANE_E]]);
const pWalk = polyline([[CROSS_X, 98], [CROSS_X, 166]]);

const STEPS = [
  par(
    drive('v', vApp, 3000, 'easeOut'),
    lamp('v', 'brake', 3000),
    blink('v', 'right', 1500),
    drive('p', pWalk, 6500, 'linear'),
  ),
  at(0, set('step', 0)),
  at(2900, set('step', 1)),
  at(3100, set('note', true)),
  at(5700, set('step', 2)),
  at(5700, drive('v', vGo, 1500, 'easeIn')),
  at(7500, set('end', true)),
] as const;

/** Leaving a roundabout: V stops for the pedestrian already crossing, then drives off once the road is clear. */
export default function PrioritesGiratoirePieton({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={52} />
      <Tree x={100} y={34} size={0.8} />
      <Tree x={40} y={196} size={0.9} />
      <Tree x={318} y={206} size={0.9} />
      <Road layout="roundabout" ringRadius={RING_R} />
      <Crosswalk x={CROSS_X} y={CENTER_Y} angle={0} />
      <Actor id="v" initial={startPose(vApp)}>
        <MeCar />
      </Actor>
      <Actor id="p" initial={startPose(pWalk)}>
        <Pedestrian kind="adult" />
      </Actor>
      <NumberArrow x={312} y={72} n={1} to={[CROSS_X + 8, 96]} visible={step >= 1} />
      <NumberArrow x={236} y={186} n={2} to={[246, LANE_E + 14]} visible={step >= 2} />
      <Caption x={298} y={8} lines={['Je cède au', 'piéton engagé']} visible={note} />
    </SceneFrame>
  );
}
