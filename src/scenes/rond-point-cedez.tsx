import {
  Actor, blink, Bubble, CENTER_X, CENTER_Y, drive, laneCoord, lamp, NumberArrow, par, pathFrom, Road,
  SceneFrame, seq, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle, wait, YieldLine,
} from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Rond-point : cédez le passage',
  desc:
    "Rond-point vu de dessus, avec un panneau cédez le passage à l'entrée sud. Une voiture rouge circule déjà sur l'anneau, " +
    "dans le sens inverse des aiguilles d'une montre, et traverse devant l'entrée. La voiture bleue, qui arrive par le sud, " +
    "s'arrête à la ligne, laisse passer la voiture de l'anneau, puis entre et sort par le nord en mettant son clignotant droit.",
} as const;

const RING_R = 46;
const rad = (deg: number): number => (deg * Math.PI) / 180;
const onRing = (deg: number): [number, number] => [CENTER_X + RING_R * Math.cos(rad(deg)), CENTER_Y + RING_R * Math.sin(rad(deg))];

const WEST_IN = laneCoord('E'); // y of eastbound lane on the west arm
const SOUTH_IN = laneCoord('N'); // x of northbound lane on the south arm
const [ringEastX, ringEastY] = onRing(40);
const [exitNX, exitNY] = onRing(-30);
const [entryX, entryY] = onRing(55);

/** Red car: already on the ring, goes round and leaves by the east arm. */
const redPath = pathFrom(-40, WEST_IN)
  .line(106, WEST_IN)
  .curve(126, WEST_IN, 135.2, 134.3, 140.2, 143)
  .arc(CENTER_X, CENTER_Y, RING_R, 150, 40)
  .curve(ringEastX + 9, ringEastY - 11, ringEastX + 18, WEST_IN, 252, WEST_IN)
  .line(322, WEST_IN)
  .build();

const blueApproach = pathFrom(SOUTH_IN, 300).line(SOUTH_IN, 212).build();
const bluePass = pathFrom(SOUTH_IN, 212)
  .line(SOUTH_IN, 188)
  .curve(SOUTH_IN, 172, entryX - 8, entryY + 6, entryX, entryY)
  .arc(CENTER_X, CENTER_Y, RING_R, 55, -30)
  .curve(exitNX - 7, exitNY - 12, SOUTH_IN, exitNY - 22, SOUTH_IN, 58)
  .line(SOUTH_IN, 30)
  .build();

const RED_MS = 5200;
const STEPS = [
  par(
    drive('red', redPath, RED_MS, 'easeInOut'),
    seq(
      set('step', 1),
      par(drive('blue', blueApproach, 1500, 'easeOut'), lamp('blue', 'brake', 1500)),
      set('step', 2),
      wait(1700),
      par(
        drive('blue', bluePass, 2800, 'easeInOut'),
        seq(wait(1700), blink('blue', 'right', 1100)),
      ),
    ),
  ),
  set('note', true),
  wait(900),
] as const;

/** Roundabout with a give-way sign: the car on the ring has priority, the entering car waits. */
export default function RondPointCedez({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} />
      <Tree x={96} y={24} size={0.8} />
      <Tree x={318} y={34} />
      <Tree x={300} y={208} size={0.9} />
      <Road layout="roundabout" ringRadius={RING_R} />
      <YieldLine x={SOUTH_IN} y={187} angle={-90} />
      <Sign x={226} y={200} shape="triangle" inverted />
      <Actor id="red" initial={startPose(redPath)}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Actor id="blue" initial={startPose(blueApproach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <NumberArrow x={96} y={100} n={1} to={[130, 118]} visible={step >= 1} />
      <NumberArrow x={134} y={214} n={2} to={[SOUTH_IN - 14, 208]} visible={step >= 2} />
      <Bubble x={282} y={16} tail="none" width={120} lines={['Sur l\u2019anneau,', 'priorité à celui', 'qui circule']} visible={note} />
    </SceneFrame>
  );
}
