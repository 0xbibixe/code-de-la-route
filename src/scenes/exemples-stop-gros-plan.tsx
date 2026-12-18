import { Actor, drive, lamp, par, polyline, Road, SceneFrame, seq, set, Sign, startPose, StopLine, StopText, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Me, SpeedBadge } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Gros plan sur un STOP',
  desc:
    "Vue de dessus : une voiture bleue arrive par une route secondaire, s'immobilise complètement à la ligne d'un grand panneau STOP, puis regarde passer une voiture sur la route principale.",
} as const;

const LANE_X = 195;
const approach = polyline([[LANE_X, 262], [LANE_X, 186]]);
const cross = polyline([[-34, 135], [394, 135]]);

const STEPS = [
  par(
    seq(drive('car', approach, 2500, 'easeOut'), set('step', 1), wait(1900), set('step', 2), wait(600)),
    lamp('car', 'brake', 4800),
    seq(wait(1000), drive('x', cross, 3600, 'linear')),
  ),
] as const;

/** STOP: the car comes to a full halt at the line, then looks before going. */
export default function ExemplesStopGrosPlan({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Road layout="t" />
      <StopLine x={LANE_X} y={160} angle={-90} />
      <StopText x={LANE_X} y={214} angle={-90} />
      <Sign x={250} y={176} shape="octagon" glyph="stop" size={56} />
      <Actor id="x" initial={startPose(cross)}>
        <Vehicle kind="car" color="#9aa3ad" />
      </Actor>
      <Actor id="car" initial={startPose(approach)}>
        <Me />
      </Actor>
      <SpeedBadge x={70} y={196} value={0} visible={step >= 1} />
      <Caption x={95} y={8} lines={['Arrêt complet']} visible={step >= 1} />
      <Caption x={95} y={36} lines={['Je regarde']} visible={step >= 2} />
    </SceneFrame>
  );
}
