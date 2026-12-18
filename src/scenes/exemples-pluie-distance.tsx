import { Actor, drive, par, polyline, SceneFrame, seq, set, startPose, palette, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Dim, OTHER, RainBand, Spray, Strip } from './exemples';
import { Sun } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Distance de sécurité et pluie',
  desc:
    "Vue de dessus en deux bandes : par temps sec, deux voitures se suivent à 2 secondes ; sous la pluie, l'écart entre les deux voitures est doublé.",
} as const;

const MS = 6000;
const dryLead = polyline([[150, 60], [300, 60]]);
const dryFollow = polyline([[90, 60], [240, 60]]);
const wetLead = polyline([[190, 180], [330, 180]]);
const wetFollow = polyline([[70, 180], [210, 180]]);

const STEPS = [
  par(
    drive('dl', dryLead, MS, 'linear'),
    drive('df', dryFollow, MS, 'linear'),
    drive('wl', wetLead, MS, 'linear'),
    drive('wf', wetFollow, MS, 'linear'),
    seq(wait(1200), set('step', 1), wait(2200), set('step', 2), wait(2600)),
  ),
] as const;

/** Wet road: the safety distance is doubled (4 s instead of 2 s). */
export default function ExemplesPluieDistance({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Strip y={42} h={36} centre="none" />
      <Strip y={162} h={36} centre="none" />
      <Sun x={322} y={24} scale={0.8} />
      <RainBand y={120} h={120} />
      <line x1={0} y1={120} x2={360} y2={120} stroke={palette.white} strokeWidth={2} opacity={0.9} />
      <Actor id="dl" initial={startPose(dryLead)}>
        <Vehicle kind="car" color={OTHER} />
      </Actor>
      <Actor id="df" initial={startPose(dryFollow)}>
        <Vehicle kind="car" color={palette.blue} />
        <Dim from={[18, 0]} to={[18 + 24, 0]} label="2 s" labelAt={[30, -22]} visible={step >= 1} />
      </Actor>
      <Actor id="wl" initial={startPose(wetLead)}>
        <Vehicle kind="car" color={OTHER} />
      </Actor>
      <Actor id="wf" initial={startPose(wetFollow)}>
        <Spray />
        <Vehicle kind="car" color={palette.blue} />
        <Dim from={[18, 0]} to={[18 + 84, 0]} label="4 s" labelAt={[60, -22]} visible={step >= 1} />
      </Actor>
      <Caption x={95} y={206} lines={['Distance doublée']} visible={step >= 2} />
    </SceneFrame>
  );
}
