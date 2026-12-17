import { Actor, drive, palette, lamp, par, pathFrom, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Burst, Counter, Pill, Show, WheelHands } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Éclatement d\u2019un pneu avant à 80 km/h',
  desc: 'Voiture grise vue de dessus roulant à 80 km/h dans sa voie sur une route à deux sens : son pneu avant gauche éclate, elle doit rester dans sa trajectoire',
} as const;

const S = 1.4;
const LANE = 135;
const car = pathFrom(-6, LANE)
  .line(120, LANE)
  .curve(135, LANE, 140, LANE - 5, 152, LANE - 5)
  .curve(164, LANE - 5, 172, LANE, 192, LANE)
  .line(206, LANE)
  .curve(228, LANE, 238, 162, 268, 162)
  .build();
// Speed profile: fast until the burst (2 s), then slows progressively, then pulls over.
const KNOTS: readonly (readonly [number, number])[] = [[0, 0], [0.25, 160], [0.375, 194], [0.75, 250], [1, car.length]];
const profile = (t: number): number => {
  for (let i = 1; i < KNOTS.length; i += 1) {
    const [t1, d1] = KNOTS[i] as readonly [number, number];
    const [t0, d0] = KNOTS[i - 1] as readonly [number, number];
    if (t <= t1) return (d0 + ((d1 - d0) * (t - t0)) / (t1 - t0)) / car.length;
  }
  return 1;
};
const truck = polyline([[430, LANE - 30], [-80, LANE - 30]]);
const pulse = (ms: number) => seq(lamp('car', 'brake', 260), wait(ms));

const STEPS = [
  par(
    drive('car', car, 8000, profile),
    drive('truck', truck, 8000, 'linear'),
    seq(wait(3100), pulse(380), pulse(380), pulse(380), lamp('car', 'brake', 1600)),
  ),
] as const;

/** Front tyre blows out at 80 km/h: firm grip on the wheel, gentle brake pulses, pull over. */
export default function EclatementPneu({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={150} width={360} height={90} fill={palette.grass} />
      <rect y={150} width={360} height={26} fill="#b99a6b" opacity={0.55} />
      <Tree x={60} y={200} />
      <Tree x={300} y={206} size={0.9} />
      <Road layout="straight" />
      <Actor id="truck" initial={{ x: 430, y: LANE - 30, angle: 180 }}>
        <Vehicle kind="truck" color="#ffc800" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <g transform={`scale(${S})`}>
          <Vehicle kind="car" color="#9aa1ab" />
        </g>
        <Show tl={tl} from={2000} to={3400}>
          <Burst x={S * 11} y={-S * 9} />
        </Show>
      </Actor>
      <rect x={8} y={8} width={78} height={24} rx={12} fill={palette.ink} />
      <Counter tl={tl} x={47} y={20} from={3000} to={6000} v0={80} v1={40} suffix=" km/h" />
      <Show tl={tl} from={3000}>
        <WheelHands x={18} y={58} />
        <Pill x={34} y={58} align="start" lines={['Tenir le volant fermement']} tone="blue" />
      </Show>
      <Show tl={tl} from={3300}>
        <Pill x={34} y={84} align="start" lines={['Freiner par petites touches']} tone="green" />
      </Show>
    </SceneFrame>
  );
}
