import {
  Actor, blink, drive, palette, par, pathFrom, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue,
  Vehicle, wait,
} from './kit';
import { Caption, Ruler, ticks } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Engin large sur route étroite',
  desc: 'Vue de dessus : un engin agricole large et une voiture se rencontrent sur une route étroite ; l’engin ralentit et se gare sur l’accotement.',
} as const;

const ROAD_TOP = 98;
const ROAD_H = 44; // 4.50 m
const TOTAL_MS = 6400;

const tractorIn = polyline([[-24, 131], [90, 131]]);
const tractorAside = pathFrom(90, 131).curve(106, 131, 116, 155, 138, 155).line(146, 155).build();
const car = polyline([[360, 109], [32, 109]]);

const STEPS = [
  par(
    seq(drive('e', tractorIn, 2000, 'linear'), drive('e', tractorAside, 1800, 'easeOut')),
    blink('e', 'hazard', 3800),
    ...ticks('beacon', 3800, 350),
    drive('car', car, TOTAL_MS, 'linear'),
    seq(wait(200), set('step', 1), wait(1800), set('step', 2)),
    seq(wait(3800), set('step', 3)),
  ),
  wait(400),
] as const;

/** On a 4.50 m road an agricultural machine wider than 2 m slows down and stops on the verge for the car. */
export default function AutresUsagersEnginLargeRouteEtroite({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  const beacon = useValue<number>(tl, 'beacon', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={50} size={1.1} />
      <Tree x={160} y={44} size={0.9} />
      <Tree x={310} y={52} size={1.1} />
      <Tree x={330} y={204} size={1} />
      <rect x={0} y={ROAD_TOP + ROAD_H} width={360} height={30} fill={palette.grassDark} data-testid="verge" />
      {[24, 70, 118, 204, 262, 308].map((x) => (
        <path key={x} d={`M${x} 160 l3 -6 l3 6 M${x + 12} 168 l3 -6 l3 6`} fill="none" stroke="#7fb843" strokeWidth={1.6} strokeLinecap="round" />
      ))}
      <rect x={0} y={ROAD_TOP} width={360} height={ROAD_H} fill={palette.asphalt} />
      <line x1={0} y1={ROAD_TOP + 1.5} x2={360} y2={ROAD_TOP + 1.5} stroke={palette.white} strokeWidth={1.5} />
      <line x1={0} y1={ROAD_TOP + ROAD_H - 1.5} x2={360} y2={ROAD_TOP + ROAD_H - 1.5} stroke={palette.white} strokeWidth={1.5} />
      <Actor id="e" initial={startPose(tractorIn)}>
        <Vehicle kind="tractor" color="#58cc02" />
        <circle cx={4} cy={0} r={4.5} fill={palette.orange} opacity={beacon === 1 ? 0.45 : 0.15} />
        <circle cx={4} cy={0} r={2.4} fill={palette.orange} opacity={beacon === 1 ? 1 : 0.4} />
        <Ruler x1={-2} y1={-12.5} x2={-2} y2={12.5} visible={step === 1} />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Caption x={180} y={60} lines={['Route de 4,50 m, engin de 2,50 m']} visible={step === 1} />
      <Caption x={180} y={190} lines={['Le plus gros s’efface :', 'l’engin ralentit et se gare']} visible={step >= 3} tone="ok" />
    </SceneFrame>
  );
}
