import { Actor, blink, drive, par, pathFrom, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, wait, palette } from './kit';
import { Caption, Guardrail, Lanes, laneY, Me, Panel } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Sortie d'autoroute annoncée",
  desc:
    "Vue de dessus : autoroute, la voiture bleue quitte la voie de gauche pour rejoindre la voie de droite avant la sortie annoncée.",
} as const;

const TOP = 62;
const L0 = laneY(TOP, 0);
const L1 = laneY(TOP, 1);
const L2 = laneY(TOP, 2);
const START_X = 232;

const p1 = pathFrom(-30, L0).line(60, L0).build();
const p2 = pathFrom(60, L0).curve(85, L0, 85, L1, 115, L1).line(135, L1).build();
const p3 = pathFrom(135, L1).curve(160, L1, 160, L2, 185, L2).line(215, L2).build();
const p4 = pathFrom(215, L2).line(250, L2).curve(282, L2, 296, 168, 316, 200).build();
const ramp = pathFrom(205, L2).line(250, L2).curve(282, L2, 296, 168, 316, 200).line(338, 250).build();

const STEPS = [
  par(
    seq(
      drive('me', p1, 1500, 'linear'),
      drive('me', p2, 1500, 'linear'),
      drive('me', p3, 1800, 'linear'),
      set('step', 1),
      drive('me', p4, 3200, 'easeOut'),
    ),
    seq(wait(1100), blink('me', 'right', 6900)),
  ),
] as const;

/** Motorway exit: reach the right-hand lane before the signals that start the slip road. */
export default function LaRouteSortieAnnoncee({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={196} size={0.9} />
      <Tree x={150} y={214} />
      <Tree x={20} y={30} size={0.8} />
      <Guardrail y={52} />
      <path d={ramp.d} fill="none" stroke={palette.white} strokeWidth={31} />
      <path d={ramp.d} fill="none" stroke={palette.asphalt} strokeWidth={28} />
      <Lanes top={TOP} count={3} />
      <rect x={236} y={150} width={30} height={4} fill={palette.asphalt} />
      <line x1={START_X} y1={TOP - 4} x2={START_X} y2={TOP + 90} stroke={palette.gold} strokeWidth={2} strokeDasharray="4 4" />
      <Panel x={45} y={34} lines={['1000 m']} />
      <Panel x={120} y={34} lines={['500 m']} />
      <Panel x={195} y={34} lines={['300 m']} />
      <Actor id="me" initial={startPose(p1)}>
        <Me />
      </Actor>
      <Caption x={290} y={10} lines={['Début de bretelle']} />
      <Caption x={118} y={178} lines={['Voie de droite avant les signaux', 'de début de bretelle']} visible={step >= 1} />
    </SceneFrame>
  );
}
