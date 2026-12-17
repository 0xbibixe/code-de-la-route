import { Actor, Building, drive, lamp, par, polyline, SceneFrame, seq, startPose, StopLine, TrafficLight, Tree, useTimeline, Vehicle, wait } from './kit';
import { BikeLane, BikeLight, Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu cycliste vert, feu voiture rouge',
  desc: 'Deux signaux côte à côte : un feu R11 rouge et un feu vélo R13c vert. Un cycliste démarre, la voiture bleue reste arrêtée.',
} as const;

const bike = polyline([[208, 164], [208, 26]]);
const STEPS = [
  par(
    seq(wait(1600), drive('bike', bike, 4000, 'easeInOut')),
    lamp('car', 'brake', 6000),
  ),
  wait(0),
] as const;

/** Cycle signal green, car signal red: the bike goes, the car stays at the line. */
export default function SignalisationFeuR13c({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={6} width={108} height={44} />
      <Building x={16} y={8} width={100} height={44} color="#d8c9b8" />
      <Tree x={30} y={150} size={0.9} />
      <Tree x={326} y={214} size={0.8} />
      <Streets v={{ at: 180, hw: 36, center: 'dashed' }} h={{ at: 72, hw: 24, center: 'none' }} />
      <BikeLane x={202.5} width={11} y0={100} y1={240} />
      <StopLine x={190} y={152} angle={-90} width={20} />
      <TrafficLight x={234} y={142} state="red" />
      <BikeLight x={254} y={142} state="green" />
      <Actor id="car" initial={{ x: 190, y: 176, angle: -90 }}>
        <Vehicle kind="car" color="#1cb0f6" signals={{ brake: true }} />
      </Actor>
      <Actor id="bike" initial={startPose(bike)}>
        <Vehicle kind="bike" color="#ff9600" />
      </Actor>
      <Leader from={[290, 112]} to={[240, 132]} />
      <Tag x={316} y={106} lines={['R11 rouge']} />
      <Leader from={[300, 182]} to={[260, 156]} />
      <Tag x={304} y={196} lines={['Feu vélo vert']} />
    </SceneFrame>
  );
}
