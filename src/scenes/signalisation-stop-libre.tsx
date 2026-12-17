import { Actor, drive, laneCoord, lamp, par, polyline, SceneFrame, seq, set, Sign, startPose, StopLine, StopText, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { GazeArrows, Streets, Tag } from './signa-parts';
import { palette } from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'STOP sans circulation visible',
  desc: 'Une voiture arrive à un STOP sans circulation visible ; elle s’arrête complètement à la ligne continue, puis repart.',
} as const;

const LANE_N = laneCoord('N');
const MAIN_Y = 100;
const approach = polyline([[LANE_N, 310], [LANE_N, 168]]);
const go = polyline([[LANE_N, 168], [LANE_N, 30]]);

const STEPS = [
  par(
    seq(drive('car', approach, 3500, 'easeOut'), wait(1600), drive('car', go, 1700, 'easeIn')),
    seq(wait(1500), lamp('car', 'brake', 3600)),
    seq(wait(3600), set('free', true), wait(1500), set('free', false)),
  ),
  wait(0),
] as const;

/** Rural crossing, no traffic in sight: the driver still comes to a complete stop at the line. */
export default function SignalisationStopLibre({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const free = useValue(tl, 'free', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect x={0} y={156} width={134} height={84} fill="#cfe58a" />
      <rect x={226} y={156} width={134} height={84} fill="#e6dc96" />
      <rect x={0} y={4} width={134} height={50} fill="#e6dc96" />
      <Tree x={250} y={26} size={0.9} />
      <Tree x={318} y={38} size={0.8} />
      <Tree x={160} y={30} size={0.7} />
      <Streets h={{ at: MAIN_Y, hw: 30, center: 'dashed' }} v={{ at: 180, hw: 30, center: 'dashed' }} />
      <StopLine x={LANE_N} y={146} angle={-90} width={28} />
      <StopText x={LANE_N} y={206} angle={-90} />
      <Sign x={226} y={174} shape="octagon" glyph="stop" size={26} />
      <GazeArrows x={186} y={MAIN_Y - 6} visible={free} />
      <Actor id="car" initial={startPose(approach)}>
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <Tag x={292} y={174} lines={['STOP']} />
      <Tag x={290} y={52} lines={['Route libre']} tone="green" visible={free} />
    </SceneFrame>
  );
}
