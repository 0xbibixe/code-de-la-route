import { Actor, blink, drive, lamp, par, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, type Step } from './kit';
import { Caption, Guardrail, HazardHalo, Lanes, laneY, Me, SpeedBadge } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Queue de bouchon sur autoroute",
  desc: "Vue de dessus : file de voitures qui ralentit sur autoroute, le dernier véhicule de la file allume ses feux de détresse.",
} as const;

const TOP = 70;
const Y = laneY(TOP, 1);
const DURATION = 6000;
/** Slows down but never stops: final speed is a quarter of the initial one. */
const slowing = (t: number): number => t * (1.6 - 0.6 * t);

const FILE = [
  { id: 'v1', kind: 'car', color: '#9aa3ad', from: 285, to: 320 },
  { id: 'v2', kind: 'van', color: '#f4f4f4', from: 190, to: 275 },
  { id: 'v3', kind: 'car', color: '#ff9600', from: 105, to: 230 },
  { id: 'v4', kind: 'car', color: '#58cc02', from: 20, to: 188 },
  { id: 'me', kind: 'car', color: '#1cb0f6', from: -65, to: 146 },
] as const;
const PATHS = Object.fromEntries(FILE.map((v) => [v.id, polyline([[v.from, Y], [v.to, Y]])]));

const STEPS: readonly Step[] = [
  par(
    ...FILE.flatMap((v) => [drive(v.id, PATHS[v.id] as ReturnType<typeof polyline>, DURATION, slowing), lamp(v.id, 'brake', DURATION)]),
    seq(wait(1800), set('spd', 70), wait(1800), set('spd', 30)),
    seq(wait(2400), set('step', 1), blink('me', 'hazard', 3600)),
  ),
];

/** Tail of a traffic jam: the last vehicle of the queue switches its hazard lights on. */
export default function LaRouteBouchonDetresse({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  const spd = useValue<number>(tl, 'spd', 110);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={190} size={0.9} />
      <Tree x={250} y={206} />
      <Guardrail y={60} />
      <Lanes top={TOP} count={2} />
      {FILE.map((v) => (
        <Actor key={v.id} id={v.id} initial={startPose(PATHS[v.id] as ReturnType<typeof polyline>)}>
          {v.id === 'me' ? (
            <>
              <HazardHalo visible={step >= 1} />
              <Me />
            </>
          ) : (
            <Vehicle kind={v.kind} color={v.color} />
          )}
        </Actor>
      ))}
      <SpeedBadge x={46} y={28} value={spd} />
      <Caption x={180} y={160} lines={['Dernier véhicule de la file :', 'feux de détresse']} visible={step >= 1} />
    </SceneFrame>
  );
}
