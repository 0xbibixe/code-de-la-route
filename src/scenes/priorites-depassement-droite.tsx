import {
  Actor, blink, drive, lamp, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Dépassement par la droite d'un véhicule qui tourne à gauche",
  desc:
    "Vue de dessus : une voiture rouge, clignotant gauche allumé, se déporte vers l'axe pour tourner à gauche ; votre voiture bleue arrive derrière elle.",
} as const;

const A_Y = 119;
const V_Y = 140;
const TRACK_X = 252;

const aMove = pathFrom(110, 135).curve(150, 135, 150, A_Y, 190, A_Y).build();
const aCreep = polyline([[190, A_Y], [232, A_Y]]);
const aTurn = pathFrom(232, A_Y).curve(246, A_Y, TRACK_X, 112, TRACK_X, 96).line(TRACK_X, 36).build();
const vPath = pathFrom(28, 135).curve(60, 135, 70, V_Y, 100, V_Y).line(345, V_Y).build();

const STEPS = [
  par(
    blink('a', 'left', 6000),
    seq(
      par(drive('a', aMove, 2000, 'easeOut'), lamp('a', 'brake', 2000)),
      drive('a', aCreep, 2000, 'linear'),
      drive('a', aTurn, 2000, 'easeInOut'),
    ),
    drive('v', vPath, 5400, 'linear'),
    seq(wait(4400), set('note', true)),
  ),
  wait(600),
] as const;

/** A driver who signalled a left turn is passed on the right. */
export default function PrioritesDepassementDroite({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect x={TRACK_X - 11} y={0} width={22} height={92} fill="#d9c9a3" data-testid="side-track" />
      <Tree x={210} y={40} size={1.1} />
      <Tree x={300} y={50} size={0.9} />
      <Tree x={60} y={50} />
      <Road layout="straight" />
      <Actor id="a" initial={startPose(aMove)}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <Caption x={180} y={176} width={290} lines={['Clignotant gauche =', 'dépassement par la droite']} tone="good" visible={note} />
    </SceneFrame>
  );
}
