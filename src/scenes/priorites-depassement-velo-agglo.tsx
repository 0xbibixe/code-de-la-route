import {
  Actor, blink, Building, drive, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, MeCar, Sidewalk } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Dépassement d'un cycliste en agglomération",
  desc:
    "Vue de dessus : votre voiture bleue dépasse un cycliste sur une route droite en agglomération, ligne discontinue, avec une cote de 1,2 m d'écart latéral.",
} as const;

const BIKE_Y = 143;
const PASS_Y = 120;
const bike = polyline([[150, BIKE_Y], [241, BIKE_Y]]);
const dimTrack = polyline([[150, 0], [241, 0]]);
const approach = polyline([[24, 135], [100, 135]]);
const swingOut = pathFrom(100, 135).curve(118, 135, 118, PASS_Y, 136, PASS_Y).line(252, PASS_Y).build();
const swingIn = pathFrom(252, PASS_Y).curve(270, PASS_Y, 270, 135, 288, 135).line(345, 135).build();

const STEPS = [
  par(
    drive('bike', bike, 7000, 'linear'),
    seq(
      drive('v', approach, 2000, 'linear'),
      set('cap', 1),
      par(drive('v', swingOut, 2500, 'linear'), blink('v', 'left', 2500)),
      set('cap', 2),
      par(drive('v', swingIn, 1500, 'linear'), blink('v', 'right', 1500)),
      set('cap', 3),
      wait(1000),
    ),
    drive('dim', dimTrack, 7000, 'linear'),
    seq(wait(3000), set('gauge', true), wait(1500), set('gauge', false)),
  ),
] as const;

/** Overtaking a cyclist in town: signal first, then keep at least 1 m sideways. */
export default function PrioritesDepassementVeloAgglo({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue<number>(tl, 'cap', 0);
  const gauge = useValue(tl, 'gauge', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={16} y={10} width={108} height={46} />
      <Building x={240} y={12} width={104} height={44} color="#d8c9b8" />
      <Sidewalk y={74} />
      <Sidewalk y={150} />
      <Road layout="straight" />
      <Actor id="bike" initial={startPose(bike)}>
        <Vehicle kind="bike" />
      </Actor>
      <Actor id="v" initial={startPose(approach)}>
        <MeCar />
      </Actor>
      <Actor id="dim" initial={{ x: 150, y: 0, angle: 0 }}>
        <Dim from={[0, PASS_Y + 9]} to={[0, BIKE_Y - 3.5]} label="1,2 m" labelAt={[0, 180]} visible={gauge} />
      </Actor>
      <Caption x={180} y={196} width={230} lines={['Je préviens : clignotant']} visible={cap === 1} />
      <Caption x={180} y={196} width={230} lines={['≥ 1 m en agglomération']} tone="good" visible={cap >= 2} />
    </SceneFrame>
  );
}
