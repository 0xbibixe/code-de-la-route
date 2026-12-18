import { Actor, blink, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, palette, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Lanes, OTHER } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: "Laisser passer un véhicule d'urgence",
  desc:
    "Vue de dessus : sur une route à deux voies de même sens, les voitures de gauche et de droite se serrent chacune vers leur bord, libérant un couloir central où passe une ambulance gyrophare allumé.",
} as const;

const shift = (y0: number, y1: number, x0: number) =>
  pathFrom(x0, y0).line(x0 + 60, y0).curve(x0 + 90, y0, x0 + 100, y1, x0 + 130, y1).line(x0 + 210, y1).build();
const cars = [
  { id: 'a', path: shift(95, 89, -40), color: palette.blue, lamp: 'left' as const },
  { id: 'b', path: shift(125, 131, -30), color: OTHER, lamp: 'right' as const },
  { id: 'c', path: shift(95, 89, -150), color: '#f4f4f4', lamp: 'left' as const },
  { id: 'd', path: shift(125, 131, -140), color: palette.gold, lamp: 'right' as const },
];
const amb = polyline([[-80, 110], [330, 110]]);

const STEPS = [
  par(
    ...cars.map((c) => par(drive(c.id, c.path, 4000, 'easeOut'), blink(c.id, c.lamp, 2800))),
    seq(wait(1800), drive('amb', amb, 3800, 'easeIn'), wait(200)),
    blink('amb', 'beacon', 5800),
    seq(wait(1400), set('step', 1)),
  ),
] as const;

/** An emergency vehicle approaches: both lanes move aside to open a corridor. */
export default function ExemplesAmbulanceChemin({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={40} />
      <Tree x={290} y={200} size={1.1} />
      <Lanes top={80} count={2} />
      {cars.map((c) => (
        <Actor key={c.id} id={c.id} initial={startPose(c.path)}>
          <Vehicle kind="car" color={c.color} />
        </Actor>
      ))}
      <Actor id="amb" initial={startPose(amb)}>
        <Vehicle kind="ambulance" signals={{ beacon: false }} />
      </Actor>
      <Caption x={180} y={30} lines={['Je me range']} visible={step >= 1} />
    </SceneFrame>
  );
}
