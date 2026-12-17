import {
  Actor, blink, drive, lamp, par, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, ForbiddenPass, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Dépassement à l'approche d'une intersection sans priorité",
  desc:
    "Vue de dessus : votre voiture bleue suit une voiture rouge à 20 m d'une intersection en croix sans feu ni panneau ; une voiture verte s'approche par l'est.",
} as const;

const vPath = polyline([[26, 135], [66, 135]]);
const aPath = polyline([[98, 135], [112, 135]]);
const bPath = polyline([[195, 290], [195, 20]]);

const STEPS = [
  par(
    drive('a', aPath, 6000, 'linear'),
    drive('v', vPath, 6000, 'easeOut'),
    seq(wait(3000), blink('v', 'left', 3000)),
    seq(wait(4000), lamp('v', 'brake', 2000)),
    seq(wait(2700), drive('b', bPath, 3300, 'linear')),
    seq(wait(4400), set('step', 1)),
  ),
] as const;

/** At an intersection with no priority sign, overtaking is forbidden. */
export default function PrioritesDepassementCarrefour({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={60} y={50} />
      <Tree x={40} y={196} size={0.9} />
      <Tree x={270} y={50} size={1.1} />
      <Road layout="cross" />
      <Actor id="a" initial={startPose(aPath)}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <Actor id="b" initial={startPose(bPath)}>
        <Vehicle kind="car" color={palette.green} />
      </Actor>
      <Dim from={[84, 168]} to={[150, 168]} label="20 m" labelAt={[117, 190]} />
      <ForbiddenPass from={[50, 112]} to={[168, 112]} lift={22} visible={step >= 1} />
      <Caption x={290} y={168} width={130} lines={['Intersection sans', 'priorité : pas de', 'dépassement']} tone="bad" visible={step >= 1} />
    </SceneFrame>
  );
}
