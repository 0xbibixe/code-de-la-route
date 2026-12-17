import {
  Actor, blink, drive, laneCoord, NumberArrow, palette, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose, Tree,
  useTimeline, useValue, Vehicle, wait, lamp,
} from './kit';
import { Caption, ticks } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Véhicule de pompiers en intervention',
  desc: 'Vue de dessus : deux voitures se rangent sur la droite pour laisser passer un camion de pompiers sirène et gyrophare en marche.',
} as const;

const LANE = laneCoord('E');
const EDGE_Y = 141;
const TOTAL_MS = 4800;

const truck = pathFrom(-70, LANE)
  .line(40, LANE)
  .curve(60, LANE, 70, 117, 95, 117)
  .line(240, 117)
  .curve(262, 117, 268, LANE, 288, LANE)
  .line(316, LANE)
  .build();

const cars = [
  { id: 'a', x: 90, color: '#1cb0f6' },
  { id: 'b', x: 160, color: '#ffc800' },
].map(({ id, x, color }) => ({
  id,
  color,
  first: polyline([[x, LANE], [x + 60, LANE]]),
  second: pathFrom(x + 60, LANE).curve(x + 75, LANE, x + 75, EDGE_Y, x + 90, EDGE_Y).line(x + 100, EDGE_Y).build(),
}));

const STEPS = [
  par(
    drive('f', truck, TOTAL_MS, 'linear'),
    blink('f', 'beacon', TOTAL_MS),
    ...ticks('wave', TOTAL_MS, 350),
    ...cars.flatMap((c) => [
      seq(drive(c.id, c.first, 2000, 'linear'), drive(c.id, c.second, 2600, 'easeOut')),
      seq(wait(2000), lamp(c.id, 'brake', 2600), blink(c.id, 'right', 800)),
    ]),
    seq(wait(2000), set('step', 1)),
    seq(wait(4300), set('step', 2)),
  ),
  wait(500),
] as const;

/** A fire engine with siren and beacon: the other drivers pull over to the right and slow down. */
export default function AutresUsagersVehiculePrioritaire({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  const wave = useValue<number>(tl, 'wave', 0);
  const radii = wave === 0 ? [11, 19, 27] : [15, 23, 31];
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={50} size={1.1} />
      <Tree x={250} y={52} size={0.9} />
      <Tree x={90} y={200} size={1} />
      <Tree x={338} y={210} size={0.9} />
      <Road layout="straight" />
      {cars.map((c) => (
        <Actor key={c.id} id={c.id} initial={startPose(c.first)}>
          <Vehicle kind="car" color={c.color} />
        </Actor>
      ))}
      <Actor id="f" initial={startPose(truck)}>
        {radii.map((r, i) => (
          <path key={r} d={`M ${26 + r * 0.5} ${-r} A ${r} ${r} 0 0 1 ${26 + r * 0.5} ${r}`} fill="none" stroke={palette.blue} strokeWidth={2.4} strokeLinecap="round" opacity={0.75 - i * 0.18} data-testid="siren-wave" />
        ))}
        <Vehicle kind="truck" color="#ff4b4b" signals={{ beacon: false }} />
      </Actor>
      <NumberArrow x={296} y={92} n={1} to={[304, 124]} visible={step >= 2} />
      <Caption x={180} y={188} lines={['Sirène et gyrophare :', 'je range à droite et je ralentis']} visible={step >= 1} tone="ok" />
    </SceneFrame>
  );
}
