import { Actor, drive, lamp, palette, par, polyline, SceneFrame, seq, startPose, useTimeline, Vehicle, wait, blink } from './kit';
import { Counter, GrowBar, Pill, Ruler, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Distance parcourue pendant 1 seconde de réaction à 130 km/h',
  desc: 'Vue de dessus : berline sur autoroute à 130 km/h, un obstacle apparaît devant ; la distance parcourue pendant 1 seconde avant le début du freinage est mesurée',
} as const;

const U = 2; // units per metre
const Y = 120;
const MARK_X = 48;
const REACT_END = MARK_X + 36 * U;
const STOP_X = MARK_X + 129 * U;
const car = polyline([[MARK_X - 18, Y], [STOP_X - 18, Y]]);
const REACT_FRAC = (36 * U) / (129 * U);
const profile = (t: number): number => {
  if (t <= 0.2) return (t / 0.2) * REACT_FRAC;
  const u = (t - 0.2) / 0.8;
  return REACT_FRAC + (1 - REACT_FRAC) * (1 - (1 - u) * (1 - u));
};

const STEPS = [
  par(
    drive('car', car, 5000, profile),
    seq(wait(1000), lamp('car', 'brake', 5000)),
    blink('obstacle', 'hazard', 6000),
  ),
  wait(1000),
] as const;

/** 130 km/h: 36 m covered during the 1 s reaction time, then 93 m of braking (129 m in all). */
export default function Reaction130({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={60} width={360} height={120} fill={palette.asphalt} />
      <line x1={0} y1={61.5} x2={360} y2={61.5} stroke="#fff" strokeWidth={2} />
      <line x1={0} y1={178.5} x2={360} y2={178.5} stroke="#fff" strokeWidth={2} />
      <line x1={0} y1={90} x2={360} y2={90} stroke="#fff" strokeWidth={1.6} strokeDasharray="12 10" />
      <line x1={0} y1={150} x2={360} y2={150} stroke="#fff" strokeWidth={1.6} strokeDasharray="12 10" />
      <g data-testid="marker">
        <line x1={MARK_X} y1={64} x2={MARK_X} y2={176} stroke={palette.gold} strokeWidth={2.4} strokeDasharray="5 4" />
      </g>
      <Actor id="obstacle" initial={{ x: 352, y: Y, angle: 0 }}>
        <Vehicle kind="van" color="#e5e5e5" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Pill x={8} y={28} align="start" lines={['130 km/h']} tone="ink" />
      <Pill x={MARK_X + 4} y={46} align="start" lines={['Obstacle repéré']} tone="gold" />
      <Show tl={tl} from={0} to={1300}>
        <rect x={150} y={14} width={50} height={26} rx={13} fill={palette.ink} />
        <Counter tl={tl} x={175} y={27} from={0} to={1000} v0={0} v1={1} suffix=" s" />
      </Show>
      <Show tl={tl} from={1000}>
        <Pill x={140} y={28} align="start" lines={['Début du freinage']} tone="red" />
      </Show>
      <Ruler x1={MARK_X} x2={STOP_X} y={188} ticks={[MARK_X, REACT_END, STOP_X]} />
      <GrowBar tl={tl} x1={MARK_X} x2={REACT_END} y={188} h={5} from={0} to={1000} color={palette.blue} />
      <GrowBar tl={tl} x1={REACT_END} x2={STOP_X} y={188} h={5} from={1000} to={5000} color={palette.red} />
      <Show tl={tl} from={1000}>
        <Pill x={(MARK_X + REACT_END) / 2} y={208} lines={['Réaction : 36 m']} tone="blue" />
      </Show>
      <Show tl={tl} from={4800}>
        <Pill x={(REACT_END + STOP_X) / 2 + 20} y={208} lines={['Freinage : 93 m']} tone="red" />
        <Pill x={250} y={46} lines={['Distance d\u2019arrêt : 129 m']} tone="white" />
      </Show>
    </SceneFrame>
  );
}
