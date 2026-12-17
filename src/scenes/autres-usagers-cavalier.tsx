import {
  Actor, blink, drive, lamp, laneCoord, par, poseAt, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline,
  useValue, Vehicle, wait,
} from './kit';
import { Caption, Horse, overtakePath, Ruler } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Dépasser un cavalier',
  desc: 'Vue de dessus : route de campagne, une voiture ralentit et dépasse un cavalier avec un grand écart latéral.',
} as const;

const LANE = laneCoord('E');
const HORSE_Y = 143;
const PASS_Y = 113;
const GAP = 15;
const SLOW_AT_MS = 2000;
const LEG2_MS = 5000;
const MEET_MS = 1800; // into the second leg
const HORSE_SPEED = 8;

const lead = polyline([[8, LANE], [148, LANE]]);
const passing = overtakePath({ from: 148, lane: LANE, pass: PASS_Y, out: 165, back: 275, end: 322 });
const meetX = poseAt(passing, (passing.length * MEET_MS) / LEG2_MS).x + 6;
const horseStart = meetX - (HORSE_SPEED * (SLOW_AT_MS + MEET_MS)) / 1000;
const horse = polyline([[horseStart, HORSE_Y], [horseStart + (HORSE_SPEED * (SLOW_AT_MS + LEG2_MS)) / 1000, HORSE_Y]]);

const STEPS = [
  par(
    seq(drive('car', lead, SLOW_AT_MS, 'linear'), drive('car', passing, LEG2_MS, 'linear')),
    drive('horse', horse, SLOW_AT_MS + LEG2_MS, 'linear'),
    seq(wait(SLOW_AT_MS), lamp('car', 'brake', 1000), set('step', 1)),
    seq(wait(SLOW_AT_MS + 600), blink('car', 'left', 1800)),
    seq(wait(SLOW_AT_MS + 1500), set('step', 2), wait(2800), set('step', 3)),
  ),
  wait(400),
] as const;

/** Overtaking a horse rider outside built-up areas: slow down, no horn, keep 1.50 m. */
export default function AutresUsagersCavalier({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={50} size={1.1} />
      <Tree x={300} y={48} size={0.9} />
      <Tree x={40} y={204} size={1} />
      <Tree x={332} y={210} size={0.9} />
      <Road layout="straight" />
      <Actor id="horse" initial={startPose(horse)}>
        <Horse />
      </Actor>
      <Actor id="car" initial={startPose(lead)}>
        <Vehicle kind="car" color="#1cb0f6" />
        <Ruler x1={8} y1={9.5} x2={8} y2={9.5 + GAP} visible={step === 2} />
        <Caption x={52} y={11} lines={['1,50 m']} visible={step === 2} />
      </Actor>
      <Caption x={180} y={186} lines={['Ralentir, ne pas klaxonner,', 'écart d’au moins 1,50 m']} visible={step >= 1} tone="ok" />
    </SceneFrame>
  );
}
