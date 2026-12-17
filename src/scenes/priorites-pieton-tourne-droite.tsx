import {
  Actor, blink, Building, Crosswalk, drive, lamp, par, pathFrom, Pedestrian, polyline, Road, SceneFrame, seq, set,
  startPose, Tree, useTimeline, useValue, wait,
} from './kit';
import { Caption, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Tourne-à-droite et piéton sur le passage',
  desc:
    "Vue de dessus : votre voiture bleue tourne à droite ; un piéton est déjà engagé sur le passage piétons de la rue dans laquelle vous entrez.",
} as const;

const CROSS_X = 256;
const toStop = pathFrom(195, 214).line(195, 165).arc(225, 165, 30, 180, 270).build();
const onward = polyline([[225, 135], [335, 135]]);
const pedWalk = polyline([[CROSS_X, 100], [CROSS_X, 168]]);

const STEPS = [
  par(
    seq(
      par(drive('v', toStop, 2600, 'easeOut'), seq(wait(1200), lamp('v', 'brake', 1400))),
      set('step', 1),
      wait(2000),
      drive('v', onward, 1800, 'easeIn'),
      wait(300),
    ),
    blink('v', 'right', 6400),
    drive('p', pedWalk, 6200, 'linear'),
  ),
] as const;

/** Turning right: give way to the pedestrian already crossing the street you enter. */
export default function PrioritesPietonTourneDroite({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={14} width={108} height={50} />
      <Building x={240} y={178} width={100} height={46} color="#d8c9b8" />
      <Building x={16} y={16} width={110} height={52} color="#cfd6dc" />
      <Building x={16} y={180} width={110} height={44} />
      <Tree x={140} y={30} size={0.8} />
      <Road arms={['N', 'S', 'E']} />
      <Crosswalk x={CROSS_X} y={120} angle={0} />
      <Actor id="v" initial={startPose(toStop)}>
        <MeCar />
      </Actor>
      <Actor id="p" initial={startPose(pedWalk)}>
        <Pedestrian kind="adult" />
      </Actor>
      <Caption x={84} y={146} width={150} lines={['Je cède au piéton']} tone="good" visible={step >= 1} />
    </SceneFrame>
  );
}
