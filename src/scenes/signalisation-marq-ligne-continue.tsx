import { Actor, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { ForbiddenMark, Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Ligne continue axiale',
  desc: 'Une voiture bleue dépasse un camion en franchissant la ligne axiale continue ; une voiture grise arrive en sens inverse à 200 m.',
} as const;

const CENTER = 120;
const LANE_E = 135;
const LANE_W = 105;
const ego = pathFrom(20, LANE_E).line(70, LANE_E).curve(92, LANE_E, 104, LANE_W, 128, LANE_W).line(250, LANE_W).build();
const truck = polyline([[170, LANE_E], [240, LANE_E]]);
const oncoming = polyline([[446, LANE_W], [346, LANE_W]]);

const STEPS = [
  par(
    drive('ego', ego, 6000, 'linear'),
    drive('truck', truck, 6000, 'linear'),
    drive('grey', oncoming, 6000, 'linear'),
    seq(wait(2500), set('crossed', true)),
  ),
  wait(0),
] as const;

/** Solid centre line: the car crosses it to overtake, which is forbidden. */
export default function SignalisationMarqLigneContinue({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const crossed = useValue(tl, 'crossed', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={36} size={0.9} />
      <Tree x={250} y={44} size={0.8} />
      <Tree x={110} y={206} size={0.9} />
      <Tree x={300} y={200} size={0.8} />
      <Streets h={{ at: CENTER, hw: 30, center: 'solid' }} />
      <Actor id="truck" initial={startPose(truck)}>
        <Vehicle kind="truck" color="#ff4b4b" />
      </Actor>
      <Actor id="grey" initial={startPose(oncoming)}>
        <Vehicle kind="car" color="#9aa5b1" />
      </Actor>
      <Actor id="ego" initial={startPose(ego)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Leader from={[96, 168]} to={[96, CENTER + 1]} />
      <Tag x={96} y={182} lines={['Ligne continue']} />
      <ForbiddenMark x={120} y={56} visible={crossed} />
      <Tag x={196} y={56} lines={['Ligne continue', 'franchie']} tone="red" visible={crossed} />
      <Leader from={[318, 86]} to={[330, LANE_W - 6]} />
      <Tag x={318} y={74} lines={['200 m']} />
    </SceneFrame>
  );
}
