import { Actor, blink, drive, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Fade, Mark, Me, OTHER } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Tracteur sur une route de campagne',
  desc:
    "Vue de dessus : une voiture suit un tracteur lent sur une route à ligne médiane discontinue ; elle patiente tant qu'un véhicule arrive en face, puis double le tracteur quand la voie est libre.",
} as const;

const tractor = polyline([[90, 135], [225, 135]]);
const behind = polyline([[-30, 135], [62, 135]]);
const pass = pathFrom(62, 135).line(72, 135).curve(100, 135, 108, 105, 140, 105).line(250, 105).curve(280, 105, 290, 135, 314, 135).build();
const oncoming = polyline([[430, 105], [-70, 105]]);

const STEPS = [
  par(
    drive('t', tractor, 7000, 'linear'),
    drive('o', oncoming, 3600, 'linear'),
    seq(set('step', 1), drive('c', behind, 3200, 'easeOut'), set('step', 2), wait(300), par(drive('c', pass, 3300, 'easeInOut'), blink('c', 'left', 1600))),
  ),
] as const;

/** Slow vehicle ahead on a dashed centre line: wait for a clear road, then overtake. */
export default function ExemplesTracteurLigneDiscontinue({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={42} />
      <Tree x={170} y={30} size={0.9} />
      <Tree x={300} y={200} size={1.1} />
      <Road layout="straight" />
      <Actor id="o" initial={startPose(oncoming)}>
        <Vehicle kind="van" color={OTHER} />
      </Actor>
      <Actor id="t" initial={startPose(tractor)}>
        <Vehicle kind="tractor" />
      </Actor>
      <Actor id="c" initial={startPose(behind)}>
        <Me />
      </Actor>
      <Fade visible={step <= 1}>
        <Mark x={322} y={44} ok={false} />
      </Fade>
      <Fade visible={step >= 2}>
        <Mark x={322} y={44} ok />
      </Fade>
      <Caption x={95} y={8} lines={['Je patiente']} visible={step <= 1} />
      <Caption x={95} y={8} lines={['Voie libre, je double']} visible={step >= 2} />
    </SceneFrame>
  );
}
