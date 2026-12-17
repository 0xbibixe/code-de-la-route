import { BikeBox, Building, Crosswalk, SceneFrame, set, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait, type LightState } from './kit';
import { Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Deux lignes d’arrêt au feu',
  desc: 'Un feu avec deux lignes d’arrêt (voitures, cycles). La voiture bleue reste derrière la ligne arrière car la circulation devant est bloquée.',
} as const;

const REAR_Y = 152;
const FRONT_Y = 122;

const STEPS = [wait(1000), set('light', 'green'), wait(5000)] as const;

/** Green light, two stop lines: the queue ahead is stuck, so the car must not enter the cycle box. */
export default function SignalisationMarqSasVelo({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const light = useValue<LightState>(tl, 'light', 'red');
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={6} width={108} height={40} />
      <Building x={16} y={8} width={100} height={40} color="#d8c9b8" />
      <Tree x={318} y={206} size={0.9} />
      <Tree x={40} y={214} size={0.8} />
      <Streets v={{ at: 180, hw: 24, center: 'none' }} h={{ at: 62, hw: 24, center: 'none' }} />
      <Crosswalk x={180} y={102} angle={-90} span={48} />
      <BikeBox x={180} y={137} angle={-90} width={46} depth={26} />
      <StopLine x={180} y={FRONT_Y} angle={-90} width={46} />
      <StopLine x={180} y={REAR_Y} angle={-90} width={46} />
      <TrafficLight x={214} y={REAR_Y} state={light} />
      <Vehicle kind="car" color="#9aa5b1" pose={{ x: 180, y: 78, angle: -90 }} signals={{ brake: true }} />
      <Vehicle kind="car" color="#c9ced6" pose={{ x: 180, y: 38, angle: -90 }} signals={{ brake: true }} />
      <Vehicle kind="bike" color="#ff9600" pose={{ x: 168, y: 136, angle: -90 }} />
      <Vehicle kind="bike" color="#ce82ff" pose={{ x: 191, y: 134, angle: -90 }} />
      <Vehicle kind="car" color="#1cb0f6" pose={{ x: 180, y: 174, angle: -90 }} signals={{ brake: true }} />
      <Leader from={[134, 126]} to={[156, FRONT_Y]} />
      <Tag x={86} y={126} lines={['Ligne cycles']} />
      <Leader from={[140, 180]} to={[156, REAR_Y]} />
      <Tag x={86} y={184} lines={['Ligne voitures']} />
    </SceneFrame>
  );
}
