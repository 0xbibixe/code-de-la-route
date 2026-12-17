import { Actor, Building, Crosswalk, drive, lamp, par, polyline, SceneFrame, startPose, StopLine, TrafficLight, Tree, useTimeline, Vehicle, wait } from './kit';
import { Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu rouge avec ligne d’arrêt',
  desc: 'Une voiture bleue approche d’un feu rouge. Une ligne d’arrêt blanche précède un passage pour piétons. La voiture s’immobilise derrière cette ligne.',
} as const;

const approach = polyline([[180, 300], [180, 158]]);
const STEPS = [par(drive('car', approach, 4000, 'easeOut'), lamp('car', 'brake', 6000)), wait(0)] as const;

/** Red light with a stop line: the car stops behind the line, before the crosswalk. */
export default function SignalisationFeuLigneArret({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={6} width={108} height={44} />
      <Building x={16} y={8} width={100} height={44} color="#d8c9b8" />
      <Tree x={318} y={208} size={0.9} />
      <Tree x={36} y={214} size={0.8} />
      <Streets v={{ at: 180, hw: 24, center: 'none' }} h={{ at: 70, hw: 24, center: 'none' }} />
      <Crosswalk x={180} y={112} angle={-90} span={48} />
      <StopLine x={180} y={128} angle={-90} width={46} />
      <TrafficLight x={214} y={128} state="red" />
      <Actor id="car" initial={startPose(approach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Leader from={[240, 128]} to={[222, 128]} />
      <Tag x={278} y={128} lines={['Feu rouge']} />
      <Leader from={[135, 160]} to={[160, 130]} />
      <Tag x={82} y={166} lines={['Ligne d’arrêt']} />
      <Leader from={[135, 108]} to={[156, 112]} />
      <Tag x={76} y={108} lines={['Passage piétons']} />
    </SceneFrame>
  );
}
