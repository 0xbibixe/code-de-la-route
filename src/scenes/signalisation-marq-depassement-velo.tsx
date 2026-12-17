import { Actor, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Measure, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Dépassement d’un cycliste sur ligne continue',
  desc: 'Une voiture bleue dépasse un cycliste en chevauchant la ligne continue, à 1,5 m de lui, sur une route dégagée.',
} as const;

const CENTER = 120;
const LANE_E = 135;
const STRADDLE = 119;
const BIKE_Y = 146;
const ego = pathFrom(-20, LANE_E).line(30, LANE_E).curve(52, LANE_E, 60, STRADDLE, 84, STRADDLE).line(170, STRADDLE).curve(194, STRADDLE, 204, LANE_E, 228, LANE_E).line(320, LANE_E).build();
const bike = polyline([[96, BIKE_Y], [164, BIKE_Y]]);

const STEPS = [
  par(
    drive('ego', ego, 8000, 'linear'),
    drive('bike', bike, 8000, 'linear'),
    seq(wait(3300), set('gap', true), wait(2000), set('gap', false)),
    seq(wait(2800), set('line', true)),
  ),
  wait(0),
] as const;

/** Overtaking a cyclist: straddling the solid line is tolerated with 1.5 m clearance on a clear road. */
export default function SignalisationMarqDepassementVelo({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const gap = useValue(tl, 'gap', false);
  const line = useValue(tl, 'line', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={44} size={0.9} />
      <Tree x={230} y={40} size={0.8} />
      <Tree x={90} y={204} size={0.9} />
      <Tree x={300} y={206} size={0.8} />
      <Streets h={{ at: CENTER, hw: 30, center: 'solid' }} />
      <Actor id="bike" initial={startPose(bike)}>
        <Vehicle kind="bike" color="#ff9600" />
        <Measure x={14} y1={-18} y2={-3.5} visible={gap} />
        <line x1={14} y1={-2} x2={14} y2={17} stroke="#2b2f36" strokeWidth={1.8} opacity={gap ? 1 : 0} />
        <Tag x={14} y={30} lines={['1,5 m']} visible={gap} />
      </Actor>
      <Actor id="ego" initial={startPose(ego)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Tag x={290} y={72} lines={['Chevauchement de', 'la ligne continue']} visible={line} />
    </SceneFrame>
  );
}
