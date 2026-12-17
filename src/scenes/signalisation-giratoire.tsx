import { Actor, blink, CENTER_X, CENTER_Y, drive, laneCoord, lamp, par, pathFrom, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, YieldLine } from './kit';
import { Leader, SignPanel, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Entrée dans un giratoire',
  desc: 'Voiture bleue à l’entrée d’un giratoire à quatre branches. Une voiture rouge sur l’anneau passe devant elle ; l’ego s’engage ensuite.',
} as const;

const RING_R = 46;
const rad = (deg: number): number => (deg * Math.PI) / 180;
const onRing = (deg: number): [number, number] => [CENTER_X + RING_R * Math.cos(rad(deg)), CENTER_Y + RING_R * Math.sin(rad(deg))];

const WEST_IN = laneCoord('E');
const SOUTH_IN = laneCoord('N');
const [ringEastX, ringEastY] = onRing(40);
const [exitNX, exitNY] = onRing(-30);
const [entryX, entryY] = onRing(55);

/** Red car: already on the ring (counter-clockwise), crosses in front of the entry, leaves by the east arm. */
const redPath = pathFrom(-40, WEST_IN)
  .line(106, WEST_IN)
  .curve(126, WEST_IN, 135.2, 134.3, 140.2, 143)
  .arc(CENTER_X, CENTER_Y, RING_R, 150, 40)
  .curve(ringEastX + 9, ringEastY - 11, ringEastX + 18, WEST_IN, 252, WEST_IN)
  .line(322, WEST_IN)
  .build();

const blueApproach = pathFrom(SOUTH_IN, 332).line(SOUTH_IN, 212).build();
const bluePass = pathFrom(SOUTH_IN, 212)
  .line(SOUTH_IN, 188)
  .curve(SOUTH_IN, 172, entryX - 8, entryY + 6, entryX, entryY)
  .arc(CENTER_X, CENTER_Y, RING_R, 55, -30)
  .curve(exitNX - 7, exitNY - 12, SOUTH_IN, exitNY - 22, SOUTH_IN, 58)
  .line(SOUTH_IN, 30)
  .build();

const STEPS = [
  par(
    seq(wait(700), drive('red', redPath, 5200, 'easeInOut')),
    seq(
      set('step', 1),
      par(drive('blue', blueApproach, 3000, 'easeOut'), lamp('blue', 'brake', 3000)),
      set('step', 2),
      wait(1800),
      par(drive('blue', bluePass, 2800, 'easeInOut'), seq(wait(1500), blink('blue', 'right', 1300))),
    ),
  ),
  wait(0),
] as const;

/** Roundabout entry: give way to traffic already on the ring. */
export default function SignalisationGiratoire({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} />
      <Tree x={96} y={24} size={0.8} />
      <Tree x={318} y={34} />
      <Tree x={304} y={214} size={0.9} />
      <Road layout="roundabout" ringRadius={RING_R} />
      <YieldLine x={SOUTH_IN} y={187} angle={-90} />
      <SignPanel x={230} y={196} code="AB25" size={28} />
      <Actor id="red" initial={startPose(redPath)}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Actor id="blue" initial={startPose(blueApproach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Leader from={[84, 88]} to={[130, 130]} visible={step >= 2} />
      <Tag x={70} y={72} lines={['Anneau :', 'priorité']} visible={step >= 2} />
    </SceneFrame>
  );
}
