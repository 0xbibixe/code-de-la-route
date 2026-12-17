import {
  Actor, Building, drive, lamp, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose,
  useTimeline, useValue, wait,
} from './kit';
import { Caption, MeCar, RealSign, Sidewalk } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Piéton qui traverse hors passage en zone de rencontre',
  desc:
    "Vue de dessus : votre voiture bleue roule dans une zone de rencontre (panneau B52) ; un piéton traverse la chaussée en diagonale, sans passage matérialisé.",
} as const;

const toStop = polyline([[24, 135], [164, 135]]);
const onward = polyline([[164, 135], [340, 135]]);
const pedWalk = polyline([[200, 86], [245, 158]]);

const STEPS = [
  par(
    seq(
      par(drive('v', toStop, 3000, 'easeOut'), seq(wait(1800), lamp('v', 'brake', 1200))),
      set('step', 1),
      wait(2300),
      drive('v', onward, 1600, 'easeIn'),
    ),
    drive('p', pedWalk, 6000, 'linear'),
  ),
] as const;

/** Shared space: the pedestrian crossing anywhere has priority, the car stops. */
export default function PrioritesZoneRencontre({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={14} y={12} width={110} height={46} />
      <Building x={136} y={14} width={90} height={44} color="#d8c9b8" />
      <Building x={240} y={12} width={104} height={46} color="#cfd6dc" />
      <Sidewalk y={74} />
      <Sidewalk y={150} />
      <Road layout="straight" />
      <RealSign code="B52" x={40} y={190} size={34} />
      <Actor id="v" initial={startPose(toStop)}>
        <MeCar />
      </Actor>
      <Actor id="p" initial={startPose(pedWalk)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Caption x={215} y={180} width={206} lines={['Zone de rencontre :', 'le piéton est prioritaire']} tone="good" visible={step >= 1} />
    </SceneFrame>
  );
}
