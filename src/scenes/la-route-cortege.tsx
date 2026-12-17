import { Actor, drive, laneCoord, lamp, par, polyline, Road, SceneFrame, seq, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle, wait, YieldLine, palette } from './kit';
import { Beam, Caption, Forbidden, Me } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Cortège en marche à un carrefour',
  desc: "Vue de dessus : un cortège de voitures traverse un carrefour, une voiture bleue attend au stop.",
} as const;

const ROAD_Y = laneCoord('E');
const COL_X = laneCoord('N');
/** Centre offsets of the six cars of the convoy from the leader; the gap is between the 3rd and the 4th. */
const OFFSETS = [0, -38, -76, -160, -198, -236] as const;
const GAP_CENTER = -118;
const X0 = 120;
const X1 = 458;
const convoy = polyline([[X0, ROAD_Y], [X1, ROAD_Y]]);
const gapPath = polyline([[X0 + GAP_CENTER, ROAD_Y], [X1 + GAP_CENTER, ROAD_Y]]);
const mePath = polyline([[COL_X, 200], [COL_X, 187]]);
const COLORS = ['#f4f4f4', '#cfd6dc', '#f4f4f4', '#cfd6dc', '#f4f4f4', '#cfd6dc'] as const;

const STEPS = [
  par(
    drive('convoy', convoy, 6000, 'linear'),
    drive('gap', gapPath, 6000, 'linear'),
    seq(drive('me', mePath, 600, 'easeOut'), lamp('me', 'brake', 5400)),
    seq(wait(2000), set('note', true)),
  ),
] as const;

/** A convoy with its lights on has priority: do not cut into it, even if a gap appears. */
export default function LaRouteCortege({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={70} y={60} />
      <Tree x={290} y={50} size={0.9} />
      <Tree x={60} y={200} size={0.9} />
      <Tree x={300} y={206} />
      <Road layout="cross" />
      <YieldLine x={COL_X} y={166} angle={-90} />
      <Sign x={226} y={196} shape="triangle" inverted />
      <Actor id="me" initial={startPose(mePath)}>
        <Me />
      </Actor>
      <Actor id="convoy" initial={startPose(convoy)}>
        {OFFSETS.map((dx, i) => (
          <g key={dx} transform={`translate(${dx} 0)`}>
            <Beam length={14} spread={9} opacity={0.7} />
            <Vehicle kind="car" color={COLORS[i]} />
          </g>
        ))}
      </Actor>
      <Actor id="gap" initial={startPose(gapPath)}>
        <rect x={-24} y={-13} width={48} height={26} rx={7} fill="none" stroke={palette.gold} strokeWidth={2} strokeDasharray="4 3" />
        <Forbidden x={0} y={0} r={9} />
      </Actor>
      <Caption x={95} y={14} lines={['Ne pas couper', 'le cortège']} visible={note} />
    </SceneFrame>
  );
}
