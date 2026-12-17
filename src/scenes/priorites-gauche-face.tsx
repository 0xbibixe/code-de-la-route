import {
  Actor, blink, Building, drive, lamp, NumberArrow, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose,
  palette, Tree, useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Tourne-à-gauche avec un véhicule en face et un à droite',
  desc:
    "Vue de dessus : votre voiture bleue tourne à gauche ; une voiture verte arrive en face et une voiture rouge arrive de la droite, toutes deux tout droit.",
} as const;

const vApproach = polyline([[195, 208], [195, 170]]);
const vTurn = pathFrom(195, 170).line(195, 150).arc(150, 150, 45, 0, -90).line(100, 105).build();
const aPath = polyline([[330, 105], [30, 105]]);
const bPath = polyline([[165, 18], [165, 215]]);

const STEPS = [
  par(
    seq(
      par(drive('v', vApproach, 3000, 'easeOut'), seq(wait(1500), lamp('v', 'brake', 3000))),
      wait(1500),
      drive('v', vTurn, 3200, 'easeInOut'),
      set('step', 3),
      wait(300),
    ),
    blink('v', 'left', 7700),
    drive('a', aPath, 6000, 'linear'),
    drive('ba', aPath, 6000, 'linear'),
    drive('b', bPath, 6000, 'linear'),
    drive('bb', bPath, 6000, 'linear'),
    seq(wait(600), set('step', 1)),
  ),
] as const;

/** Left turn: give way to the vehicle on the right (1), to the oncoming one (1), then go (2). */
export default function PrioritesGaucheFace({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={12} width={108} height={50} />
            <Building x={240} y={178} width={100} height={46} color="#cfd6dc" />
      <Tree x={40} y={40} />
      <Tree x={110} y={50} size={0.8} />
      <Road layout="cross" />
      <Actor id="a" initial={startPose(aPath)}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Actor id="b" initial={startPose(bPath)}>
        <Vehicle kind="car" color={palette.green} />
      </Actor>
      <Actor id="v" initial={startPose(vApproach)}>
        <MeCar />
      </Actor>
      <Actor id="ba" initial={startPose(aPath)}>
        <g transform="rotate(180)">
          <NumberArrow x={0} y={-27} n={1} to={[0, -13]} visible={step >= 1} />
        </g>
      </Actor>
      <Actor id="bb" initial={startPose(bPath)}>
        <g transform="rotate(-90)">
          <NumberArrow x={-29} y={0} n={1} to={[-13, 0]} visible={step >= 1} />
        </g>
      </Actor>
      <NumberArrow x={100} y={72} n={2} to={[100, 92]} visible={step >= 3} />
      <Caption x={78} y={164} width={140} lines={['Je cède à droite', 'et au véhicule en face']} tone="good" visible={step >= 3} />
    </SceneFrame>
  );
}
