import { Actor, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Leader, Streets, Tag } from './signa-parts';
import { palette } from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Ligne continue accolée à une discontinue',
  desc: 'Une voiture bleue derrière un tracteur lent, la ligne discontinue étant de son côté, dépasse et se rabat avant la fin des traits discontinus.',
} as const;

const CENTER = 120;
const LANE_E = 135;
const LANE_W = 105;
const DASH_END = 312;
const ego = pathFrom(0, LANE_E).line(44, LANE_E).curve(60, LANE_E, 70, LANE_W, 90, LANE_W).line(200, LANE_W).curve(222, LANE_W, 234, LANE_E, 256, LANE_E).line(334, LANE_E).build();
const tractor = polyline([[140, LANE_E], [196, LANE_E]]);

const STEPS = [
  par(
    drive('ego', ego, 8000, 'linear'),
    drive('tractor', tractor, 8000, 'linear'),
    seq(wait(500), set('side', true)),
    seq(wait(6600), set('end', true)),
  ),
  wait(0),
] as const;

/** Solid line next to a dashed one: the dashed side is the car's, so it may overtake and return before the dashes end. */
export default function SignalisationMarqLigneAccolee({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const side = useValue(tl, 'side', false);
  const end = useValue(tl, 'end', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} size={0.9} />
      <Tree x={200} y={44} size={0.8} />
      <Tree x={150} y={206} size={0.9} />
      <Streets h={{ at: CENTER, hw: 30, center: 'none' }} />
      <line x1={0} y1={CENTER - 2} x2={360} y2={CENTER - 2} stroke={palette.white} strokeWidth={2} />
      <line x1={0} y1={CENTER + 2} x2={DASH_END} y2={CENTER + 2} stroke={palette.white} strokeWidth={2} strokeDasharray="10 9" />
      <line x1={DASH_END} y1={CENTER + 2} x2={360} y2={CENTER + 2} stroke={palette.white} strokeWidth={2} />
      <Actor id="tractor" initial={startPose(tractor)}>
        <Vehicle kind="tractor" />
      </Actor>
      <Actor id="ego" initial={startPose(ego)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Leader from={[60, 172]} to={[60, CENTER + 3]} visible={side} />
      <Tag x={80} y={186} lines={['Discontinue', 'de mon côté']} visible={side} />
      <Leader from={[DASH_END, 168]} to={[DASH_END, CENTER + 3]} visible={end} />
      <Tag x={DASH_END - 6} y={186} lines={['Fin des', 'traits']} visible={end} />
    </SceneFrame>
  );
}
