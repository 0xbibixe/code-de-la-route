import { Actor, Building, drive, lamp, par, polyline, Road, SceneFrame, seq, set, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Agent, Leader, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Agent de circulation face à un feu vert',
  desc: 'Une voiture bleue approche d’un feu vert. Un agent de police au centre du carrefour lui ordonne l’arrêt ; la voiture s’arrête.',
} as const;

const approach = polyline([[195, 300], [195, 184]]);

const STEPS = [
  par(
    seq(wait(900), drive('car', approach, 3200, 'easeOut')),
    seq(wait(900), lamp('car', 'brake', 3200)),
    seq(wait(5200), set('go', true)),
  ),
  wait(1000),
] as const;

/** Green light but the officer faces the car with arms out: stop. Simplified: arms stretched, no raised-arm pose. */
export default function SignalisationAgentVert({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const go = useValue(tl, 'go', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={6} width={108} height={44} />
      <Building x={16} y={8} width={100} height={44} color="#d8c9b8" />
      <Building x={248} y={190} width={96} height={44} color="#cfd6dc" />
      <Tree x={36} y={208} size={0.9} />
      <Road layout="cross" />
      <StopLine x={195} y={164} angle={-90} width={26} />
      <TrafficLight x={222} y={168} state="green" />
      <TrafficLight x={138} y={160} state="red" />
      <TrafficLight x={222} y={80} state="red" />
      <Actor id="car" initial={startPose(approach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Agent x={176} y={112} turned={go} />
      <Leader from={[270, 178]} to={[229, 170]} />
      <Tag x={296} y={190} lines={['Feu vert']} />
      <Leader from={[270, 52]} to={[210, 106]} visible={!go} />
      <Tag x={296} y={40} lines={['Agent : arrêt']} tone="red" visible={!go} />
      <Leader from={[270, 52]} to={[184, 94]} visible={go} />
      <Tag x={290} y={40} lines={['Agent : passage']} tone="green" visible={go} />
    </SceneFrame>
  );
}
