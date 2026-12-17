import { Actor, blink, drive, fade, lamp, par, Pedestrian, pathFrom, polyline, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait, palette } from './kit';
import { Leader, SignPanel, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Zigzag jaune à un arrêt de bus',
  desc: 'Une ligne jaune en zigzag borde un arrêt de bus. Une voiture bleue ralentit mais ne s’arrête pas sur la zone.',
} as const;

const LANE_E = 105;
const ZIG_FROM = 110;
const ZIG_TO = 262;
const zig = (() => {
  const pts: string[] = [];
  for (let x = ZIG_FROM, up = false; x <= ZIG_TO; x += 6, up = !up) pts.push(`${pts.length ? 'L' : 'M'}${x} ${up ? 140 : 145}`);
  return pts.join(' ');
})();

const slow = polyline([[-30, LANE_E], [96, LANE_E]]);
const pass = pathFrom(96, LANE_E).line(326, LANE_E).build();
const walkA = polyline([[168, 176], [170, 150]]);
const walkB = polyline([[204, 182], [200, 150]]);

const STEPS = [
  par(
    seq(drive('car', slow, 2200, 'easeOut'), wait(700), drive('car', pass, 2600, 'easeIn')),
    seq(lamp('car', 'brake', 2200)),
    blink('car', 'right', 3000),
    seq(drive('a', walkA, 1800, 'linear'), fade('a', 0, 250)),
    seq(wait(500), drive('b', walkB, 1800, 'linear'), fade('b', 0, 250)),
  ),
  wait(500),
] as const;

/** Yellow zigzag at a bus stop: the car slows, thinks of stopping, but does not stop on the zone. */
export default function SignalisationMarqZigzagBus({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={34} size={0.9} />
      <Tree x={260} y={32} size={0.8} />
      <Tree x={44} y={214} size={0.9} />
      <Streets h={{ at: 90, hw: 30, center: 'dashed' }} />
      <rect x={0} y={150} width={360} height={46} fill={palette.sidewalk} />
      <rect x={100} y={118} width={170} height={32} fill={palette.asphalt} />
      <line x1={100} y1={149} x2={270} y2={149} stroke={palette.gray} strokeWidth={2} />
      <path d={zig} fill="none" stroke="#ffd21f" strokeWidth={3} strokeLinejoin="miter" />
      <Vehicle kind="bus" color="#ff9600" pose={{ x: 185, y: 133, angle: 0 }} />
      <SignPanel x={296} y={172} code="C6" size={24} />
      <Actor id="a" initial={startPose(walkA)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Actor id="b" initial={startPose(walkB)}>
        <Pedestrian kind="child" />
      </Actor>
      <Actor id="car" initial={startPose(slow)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Leader from={[262, 208]} to={[250, 146]} />
      <Tag x={296} y={214} lines={['Ligne jaune', 'en zigzag']} />
    </SceneFrame>
  );
}
