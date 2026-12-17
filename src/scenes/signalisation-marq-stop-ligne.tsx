import { Actor, Building, drive, lamp, laneCoord, par, pathFrom, polyline, SceneFrame, seq, set, Sign, startPose, StopLine, blink, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { GazeArrows, Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'STOP : où s’arrêter',
  desc: 'Une voiture bleue arrive à un STOP, s’arrête à la ligne continue, regarde des deux côtés puis s’engage.',
} as const;

const LANE_N = laneCoord('N');
const MAIN_Y = 100;
const LANE_E = MAIN_Y + 15;
const R = 22;
const approach = polyline([[LANE_N, 310], [LANE_N, 168]]);
const go = pathFrom(LANE_N, 168).line(LANE_N, LANE_E + R).arc(LANE_N + R, LANE_E + R, R, 180, 270).line(350, LANE_E).build();

const STEPS = [
  par(
    seq(drive('car', approach, 3000, 'easeOut'), wait(2300), blink('car', 'right', 2200)),
    seq(wait(3000), lamp('car', 'brake', 2300)),
    seq(wait(3200), set('look', true), wait(1900), set('look', false)),
    seq(wait(5300), drive('car', go, 2200, 'easeIn')),
  ),
  wait(0),
] as const;

/** STOP at a T junction: full stop at the solid line, look both ways, then go. */
export default function SignalisationMarqStopLigne({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const look = useValue(tl, 'look', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={186} width={108} height={46} />
      <Building x={16} y={186} width={100} height={46} color="#d8c9b8" />
      <Tree x={40} y={30} size={0.9} />
      <Tree x={300} y={36} size={0.9} />
      <Streets h={{ at: MAIN_Y, hw: 30, center: 'dashed' }} v={{ at: 180, hw: 30, center: 'dashed', from: MAIN_Y }} />
      <StopLine x={LANE_N} y={146} angle={-90} width={28} />
      <Sign x={226} y={174} shape="octagon" glyph="stop" size={26} />
      <GazeArrows x={186} y={MAIN_Y - 6} visible={look} />
      <Actor id="car" initial={startPose(approach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Leader from={[256, 172]} to={[236, 172]} />
      <Tag x={290} y={172} lines={['STOP']} />
      <Leader from={[96, 150]} to={[182, 147]} />
      <Tag x={72} y={152} lines={['Ligne continue']} />
    </SceneFrame>
  );
}
