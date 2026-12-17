import { Actor, Building, Crosswalk, drive, polyline, Road, SceneFrame, seq, set, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait, par, laneCoord } from './kit';
import { Caption, Dimension, Label } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Approche d\u2019un feu rouge',
  desc: 'Vue de dessus : une voiture ralentit en douceur vers un feu rouge, sans feux de stop.',
} as const;

const Y = laneCoord('E');
const car = polyline([[30, Y], [238, Y]]);

const STEPS = [
  par(
    drive('car', car, 7000, 'easeOut'),
    seq(wait(100), set('cap', 1), wait(1900), set('cap', 2), set('dim', false)),
    seq(wait(2000), set('v', 36), wait(1500), set('v', 25), wait(1500), set('v', 14), wait(1500), set('v', 4), wait(500), set('v', 0)),
  ),
] as const;

/** Lifting off early, then slowing with engine braking only (brake lights stay off) down to the red light. */
export default function FreinMoteur({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue<number>(tl, 'cap', 0);
  const dim = useValue(tl, 'dim', true);
  const v = useValue(tl, 'v', 50);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={20} y={14} width={120} height={52} color="#d8c9b8" />
      <Building x={200} y={12} width={140} height={50} color="#cfd6dc" />
      <Building x={24} y={186} width={110} height={40} color="#cfd6dc" />
      <Tree x={170} y={200} size={1} />
      <Road layout="straight" />
      <Crosswalk x={296} y={120} angle={0} />
      <StopLine x={272} y={Y} angle={0} />
      <TrafficLight x={262} y={168} state="red" />
      <Dimension from={[44, 80]} to={[272, 80]} text="150 m" visible={dim} />
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#58cc02" />
      </Actor>
      <Label x={58} y={26} text={`${v} km/h`} size={14} pad={18} />
      <Caption lines={['Je lève le pied']} visible={cap === 1} />
      <Caption lines={['Frein moteur, rapport engagé']} visible={cap === 2} />
    </SceneFrame>
  );
}
