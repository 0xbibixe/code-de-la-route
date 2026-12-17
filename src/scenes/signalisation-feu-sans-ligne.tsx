import { Actor, Building, Crosswalk, drive, lamp, par, polyline, SceneFrame, startPose, TrafficLight, Tree, useTimeline, Vehicle, wait } from './kit';
import { Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu rouge sans ligne d’arrêt',
  desc: 'Une voiture rouge approche d’un feu rouge sans ligne d’arrêt. Un passage pour piétons précède le feu. La voiture s’arrête juste avant le passage.',
} as const;

const approach = polyline([[180, 300], [180, 132]]);
const STEPS = [par(drive('car', approach, 4000, 'easeOut'), lamp('car', 'brake', 6000)), wait(0)] as const;

/** Red light, no stop line: the car stops just before the crosswalk that precedes the light. */
export default function SignalisationFeuSansLigne({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={4} width={108} height={36} />
      <Building x={16} y={6} width={100} height={36} color="#d8c9b8" />
      <Tree x={318} y={190} size={0.9} />
      <Tree x={40} y={206} size={0.8} />
      <Streets v={{ at: 180, hw: 24, center: 'none' }} h={{ at: 62, hw: 24, center: 'none' }} />
      <Crosswalk x={180} y={104} angle={-90} span={48} />
      <TrafficLight x={214} y={86} state="red" />
      <Actor id="car" initial={startPose(approach)}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Leader from={[240, 86]} to={[222, 86]} />
      <Tag x={278} y={86} lines={['Feu rouge']} />
      <Leader from={[135, 118]} to={[156, 106]} />
      <Tag x={76} y={122} lines={['Passage piétons']} />
    </SceneFrame>
  );
}
