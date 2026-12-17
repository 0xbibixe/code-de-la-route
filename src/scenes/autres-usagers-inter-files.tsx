import {
  Actor, blink, drive, laneCoord, palette, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose, useTimeline,
  useValue, Vehicle, wait, type Path, type Step, type VehicleKind,
} from './kit';
import { Caption, RedCross } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Moto en inter-files',
  desc: 'Vue de dessus : autoroute en circulation dense, une moto circule entre les deux files de gauche.',
} as const;

const TOTAL_MS = 7600;
const DRIFT = 30;
const COLORS = ['#ff4b4b', '#1cb0f6', '#ffc800', '#58cc02', '#ce82ff', '#8b929c', '#ff9600'] as const;
const BETWEEN_Y = (laneCoord('E', 0) + laneCoord('E', 1)) / 2;

interface Slow {
  readonly id: string;
  readonly kind: VehicleKind;
  readonly color: string;
  readonly path: Path;
}

const row = (prefix: string, y: number, xs: readonly number[], shift: number): Slow[] =>
  xs.map((x, i) => ({
    id: `${prefix}${i}`,
    kind: i % 5 === 3 ? 'van' : 'car',
    color: COLORS[(i + shift) % COLORS.length] ?? palette.blue,
    path: polyline([[x, y], [x + DRIFT, y]]),
  }));

const slow: readonly Slow[] = [
  ...row('a', laneCoord('E', 0), [14, 72, 130, 188, 246, 304], 0),
  ...row('b', laneCoord('E', 1), [118, 178, 238, 298], 3),
];
const oncoming: readonly { x: number; y: number; color: string }[] = [30, 100, 170, 240, 310].flatMap((x, i) =>
  [laneCoord('W', 0), laneCoord('W', 1), laneCoord('W', 2)].map((y, j) => ({ x: x + ((i + j) % 2) * 14, y, color: COLORS[(i + 2 * j) % COLORS.length] ?? palette.red })),
);
const laneThree = [30, 92, 154, 216, 278, 340].map((x, i) => ({ x, y: laneCoord('E', 2), color: COLORS[(i + 1) % COLORS.length] ?? palette.red }));

const moto = pathFrom(8, laneCoord('E', 1)).line(26, laneCoord('E', 1)).curve(44, laneCoord('E', 1), 50, BETWEEN_Y, 70, BETWEEN_Y).line(330, BETWEEN_Y).build();
const second = polyline([[-22, BETWEEN_Y], [225, BETWEEN_Y]]);
const secondSlow = polyline([[225, BETWEEN_Y], [250, BETWEEN_Y]]);

const STEPS: readonly Step[] = [
  par(
    ...slow.map((s) => drive(s.id, s.path, TOTAL_MS, 'linear')),
    drive('m', moto, TOTAL_MS, 'linear'),
    seq(wait(1000), blink('m', 'left', 1800)),
    seq(wait(2000), set('step', 1)),
    seq(wait(4000), drive('m2', second, 2600, 'easeOut'), drive('m2', secondSlow, 1000, 'linear')),
    seq(wait(5600), set('step', 2)),
  ),
  wait(300),
];

/** Motorbike filtering between the two left-hand queues: 50 km/h at most, and no overtaking another filtering bike. */
export default function AutresUsagersInterFiles({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Road layout="straight" lanes={3} centerLine="none" />
      <rect x={0} y={116} width={360} height={8} fill="#9aa0a8" />
      {oncoming.map((v) => (
        <Vehicle key={`${v.x}-${v.y}`} kind="car" color={v.color} pose={{ x: v.x, y: v.y, angle: 180 }} />
      ))}
      {laneThree.map((v) => (
        <Vehicle key={v.x} kind="car" color={v.color} pose={{ x: v.x, y: v.y, angle: 0 }} />
      ))}
      {slow.map((s) => (
        <Actor key={s.id} id={s.id} initial={startPose(s.path)}>
          <Vehicle kind={s.kind} color={s.color} />
        </Actor>
      ))}
      <Actor id="m" initial={startPose(moto)}>
        <Vehicle kind="moto" color="#ff4b4b" />
      </Actor>
      <Actor id="m2" initial={startPose(second)}>
        <Vehicle kind="moto" color="#1cb0f6" />
        <RedCross x={0} y={0} size={8} visible={step >= 2} />
      </Actor>
      <Caption x={88} y={3} lines={['Voitures : 20 km/h']} />
      <Caption x={262} y={3} lines={['Moto : 40 km/h']} visible={step >= 1} tone="ok" />
      <Caption x={180} y={213} lines={['50 km/h max, pas de dépassement entre files']} visible={step >= 2} tone="bad" />
    </SceneFrame>
  );
}
