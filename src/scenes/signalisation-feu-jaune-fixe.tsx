import { Actor, Building, drive, lamp, par, polyline, SceneFrame, seq, set, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait, type LightState } from './kit';
import { Leader, Measure, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Le feu passe au jaune fixe',
  desc: 'Une voiture verte roule à 50 km/h à 60 m d’un feu. Le feu passe au jaune fixe puis au rouge. La voiture freine et s’arrête derrière la ligne.',
} as const;

const cruise = polyline([[180, 330], [180, 270]]);
const brake = polyline([[180, 270], [180, 136]]);
const STEPS = [
  par(
    seq(drive('car', cruise, 1000, 'linear'), drive('car', brake, 4500, 'easeOut')),
    seq(wait(1000), lamp('car', 'brake', 4500)),
    seq(wait(1000), set('light', 'orange'), wait(3000), set('light', 'red')),
  ),
  wait(1500),
] as const;

/** Steady amber at 60 m: the car brakes normally and stops behind the line. */
export default function SignalisationFeuJauneFixe({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const light = useValue<LightState>(tl, 'light', 'green');
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={4} width={108} height={44} />
      <Building x={16} y={8} width={100} height={40} color="#d8c9b8" />
      <Tree x={316} y={214} size={0.9} />
      <Tree x={34} y={150} size={0.8} />
      <Streets v={{ at: 180, hw: 24, center: 'none' }} h={{ at: 62, hw: 24, center: 'none' }} />
      <StopLine x={180} y={112} angle={-90} width={46} />
      <TrafficLight x={214} y={112} state={light} />
      <Measure x={128} y1={228} y2={112} />
      <Tag x={104} y={170} lines={['60 m']} />
      <Actor id="car" initial={startPose(cruise)}>
        <Vehicle kind="car" color="#58cc02" />
      </Actor>
      <Leader from={[262, 150]} to={[221, 118]} visible={light !== 'green'} />
      <Tag x={290} y={172} lines={['Jaune fixe :', 'je peux m’arrêter', 'en sécurité']} visible={light !== 'green'} />
    </SceneFrame>
  );
}
