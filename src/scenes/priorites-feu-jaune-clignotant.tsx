import {
  Actor, at, Building, drive, lamp, NumberArrow, polyline, Road, SceneFrame, set, startPose, Tree, TrafficLight, useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, COLOR_A, LANE_N, LANE_W, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Carrefour à feux jaunes clignotants',
  desc: "Vue de dessus d'un carrefour en croix dont les feux clignotent au jaune sur chaque branche, sans panneau : votre voiture bleue arrive par le sud, une voiture rouge par l'est, à votre droite.",
} as const;

const vApp = polyline([[LANE_N, 222], [LANE_N, 172]]);
const vGo = polyline([[LANE_N, 172], [LANE_N, 40]]);
const aPass = polyline([[330, LANE_W], [60, LANE_W]]);

const STEPS = [
  at(0, drive('v', vApp, 2400, 'easeOut')),
  at(0, lamp('v', 'brake', 2400)),
  at(0, drive('a', aPass, 5400, 'linear')),
  at(2500, set('step', 1)),
  at(3500, set('step', 2)),
  at(3500, drive('v', vGo, 2400, 'easeIn')),
  at(6100, set('note', true)),
  at(7000, set('end', true)),
] as const;

/** Flashing amber lights, no sign: priority to the right still applies, V gives way to A. */
export default function PrioritesFeuJauneClignotant({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={10} width={84} height={44} />
      <Building x={282} y={10} width={70} height={42} color="#d8c9b8" />
      <Building x={282} y={190} width={70} height={42} color="#cfd6dc" />
      <Tree x={36} y={196} size={0.9} />
      <Road layout="cross" />
      <TrafficLight x={226} y={172} state="blinking" />
      <TrafficLight x={226} y={70} state="blinking" />
      <TrafficLight x={134} y={170} state="blinking" />
      <TrafficLight x={134} y={70} state="blinking" />
      <Actor id="a" initial={startPose(aPass)}>
        <Vehicle kind="car" color={COLOR_A} />
      </Actor>
      <Actor id="v" initial={startPose(vApp)}>
        <MeCar />
      </Actor>
      <NumberArrow x={262} y={66} n={1} to={[240, 94]} visible={step >= 1} />
      <NumberArrow x={238} y={200} n={2} to={[212, 184]} visible={step >= 2} />
      <Caption x={74} y={192} lines={['Jaune clignotant :', 'priorité à droite']} visible={note} />
    </SceneFrame>
  );
}
