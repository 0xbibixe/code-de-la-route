import { Actor, Building, set, SceneFrame, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait, polyline, type LightState } from './kit';
import { Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu vert mais file arrêtée au-delà du carrefour',
  desc: 'Une voiture bleue est à l’arrêt à un feu vert. Une file immobile de quatre voitures bloque la sortie du carrefour. La voiture reste derrière la ligne.',
} as const;

const EGO_Y = 212;
const still = polyline([[180, EGO_Y], [180, EGO_Y]]);
const QUEUE_Y = [104, 66, 28, -10] as const;
const QUEUE_COLORS = ['#afafaf', '#c9ced6', '#9aa5b1', '#afafaf'] as const;

const STEPS = [wait(600), set('exit', true), wait(4400), set('light', 'orange'), wait(1000)] as const;

/** Green light, but the exit of the junction is blocked: the car stays behind the line. */
export default function SignalisationFeuVertBloque({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const light = useValue<LightState>(tl, 'light', 'green');
  const exit = useValue(tl, 'exit', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={6} width={108} height={52} />
      <Building x={16} y={8} width={100} height={52} color="#d8c9b8" />
      <Tree x={320} y={226} size={0.8} />
      <Tree x={36} y={232} size={0.7} />
      <Streets v={{ at: 180, hw: 24, center: 'none' }} h={{ at: 150, hw: 24, center: 'none' }} />
      <StopLine x={180} y={190} angle={-90} width={46} />
      <TrafficLight x={214} y={190} state={light} />
      <TrafficLight x={140} y={184} state="red" />
      <TrafficLight x={222} y={116} state="red" />
      <Vehicle kind="car" color="#9aa5b1" pose={{ x: 112, y: 162, angle: 0 }} signals={{ brake: true }} />
      <Vehicle kind="car" color="#c9ced6" pose={{ x: 68, y: 162, angle: 0 }} signals={{ brake: true }} />
      <Vehicle kind="car" color="#afafaf" pose={{ x: 248, y: 138, angle: 180 }} signals={{ brake: true }} />
      {QUEUE_Y.map((y, i) => (
        <Vehicle key={y} kind="car" color={QUEUE_COLORS[i]} pose={{ x: 180, y, angle: -90 }} signals={{ brake: true }} />
      ))}
      <Actor id="ego" initial={startPose(still)}>
        <Vehicle kind="car" color="#1cb0f6" signals={{ brake: true }} />
      </Actor>
      <Leader from={[262, 196]} to={[221, 196]} />
      <Tag x={290} y={196} lines={['Feu vert']} />
      <Leader from={[246, 70]} to={[192, 64]} visible={exit} />
      <Tag x={290} y={70} lines={['Sortie bloquée']} visible={exit} />
    </SceneFrame>
  );
}
