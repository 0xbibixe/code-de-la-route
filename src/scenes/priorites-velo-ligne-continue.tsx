import {
  Actor, blink, Tree, drive, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Dépassement d'un cycliste sur une ligne continue",
  desc:
    "Vue de dessus : votre voiture bleue chevauche une ligne axiale continue pour dépasser un cycliste, visibilité totale et personne en face ; la distance latérale est de 1,5 m.",
} as const;

const BIKE_Y = 143;
const PASS_Y = 117.5;
const bike = polyline([[150, BIKE_Y], [205, BIKE_Y]]);
const dimTrack = polyline([[150, 0], [205, 0]]);
const approach = polyline([[24, 135], [120, 135]]);
const swingOut = pathFrom(120, 135).curve(138, 135, 138, PASS_Y, 156, PASS_Y).line(262, PASS_Y).build();
const swingIn = pathFrom(262, PASS_Y).curve(280, PASS_Y, 280, 135, 298, 135).line(345, 135).build();

const STEPS = [
  par(
    drive('bike', bike, 7000, 'linear'),
    seq(
      drive('v', approach, 2000, 'linear'),
      set('cap', 1),
      par(drive('v', swingOut, 3000, 'linear'), blink('v', 'left', 3000)),
      par(drive('v', swingIn, 2000, 'linear'), blink('v', 'right', 2000)),
      wait(300),
    ),
    drive('dim', dimTrack, 7000, 'linear'),
    seq(wait(2800), set('gauge', true), wait(2200), set('gauge', false)),
  ),
] as const;

/** Crossing a solid centre line is tolerated to overtake a cycle safely (1.5 m gap outside built-up areas). */
export default function PrioritesVeloLigneContinue({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue(tl, 'cap', 0);
  const gauge = useValue(tl, 'gauge', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={50} size={1.1} />
      <Tree x={120} y={36} size={0.9} />
      <Tree x={300} y={48} size={1.1} />
      <Road layout="straight" centerLine="solid" />
      <Actor id="bike" initial={startPose(bike)}>
        <Vehicle kind="bike" />
      </Actor>
      <Actor id="v" initial={startPose(approach)}>
        <MeCar />
      </Actor>
      <Actor id="dim" initial={{ x: 150, y: 0, angle: 0 }}>
        <Dim from={[0, PASS_Y + 9]} to={[0, BIKE_Y - 3.5]} label="1,5 m" labelAt={[0, 172]} visible={gauge} />
      </Actor>
      <Caption x={180} y={190} width={310} lines={['Chevauchement toléré pour dépasser', 'un cycle, sans danger']} tone="good" visible={cap >= 1} />
    </SceneFrame>
  );
}
