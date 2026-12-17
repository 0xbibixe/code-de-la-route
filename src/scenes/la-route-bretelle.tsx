import { Actor, drive, lamp, blink, par, pathFrom, polyline, SceneFrame, seq, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle, palette } from './kit';
import { Caption, Guardrail, Lanes, Me, OTHER } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Entrée sur autoroute par une bretelle',
  desc:
    "Vue de dessus : une voiture bleue s'engage sur la bretelle d'accès pendant que deux voitures roulent sur la voie de droite de l'autoroute.",
} as const;

const SPEED = 59.5; // px/s of the motorway vehicles (110 km/h)
const aPath = polyline([[33, 105], [33 + SPEED * 6, 105]]);
const bPath = polyline([[-27, 105], [-27 + SPEED * 6, 105]]);
const cApproach = polyline([[60, 135], [150, 135]]);
const cWait = polyline([[150, 135], [190, 135]]);
const cMerge = pathFrom(190, 135).line(230, 135).curve(250, 135, 250, 105, 272, 105).build();
const rampPath = pathFrom(-10, 215).curve(30, 215, 20, 135, 80, 135).line(236, 135).build();

const STEPS = [
  par(
    drive('a', aPath, 6000, 'linear'),
    drive('b', bPath, 6000, 'linear'),
    seq(
      drive('c', cApproach, 2000, 'linear'),
      set('step', 1),
      par(drive('c', cWait, 2000, 'easeOut'), lamp('c', 'brake', 2000)),
      set('step', 2),
      par(drive('c', cMerge, 2000, 'easeIn'), blink('c', 'left', 2000)),
    ),
  ),
] as const;

/** Motorway entry: the car on the slip road gives way, then merges behind the van. */
export default function LaRouteBretelle({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={32} />
      <Tree x={300} y={196} size={0.9} />
      <Tree x={160} y={214} size={0.8} />
      <Guardrail y={50} />
      <path d={rampPath.d} fill="none" stroke={palette.asphalt} strokeWidth={30} />
      <Lanes top={60} count={2} />
      <rect x={0} y={118.5} width={236} height={3} fill={palette.asphalt} />
      <polygon points="236,150 300,120 236,120" fill={palette.asphalt} />
      <line x1={0} y1={120} x2={236} y2={120} stroke={palette.white} strokeWidth={1.8} strokeDasharray="10 9" />
      <line x1={236} y1={149} x2={300} y2={121} stroke={palette.white} strokeWidth={1.8} />
      <Sign x={92} y={176} shape="triangle" inverted />
      <Actor id="a" initial={startPose(aPath)}>
        <Vehicle kind="car" color={OTHER} />
      </Actor>
      <Actor id="b" initial={startPose(bPath)}>
        <Vehicle kind="van" color="#f4f4f4" />
      </Actor>
      <Actor id="c" initial={startPose(cApproach)}>
        <Me />
      </Actor>
      <Caption x={180} y={10} lines={['Je cède le passage']} visible={step === 1} />
      <Caption x={180} y={10} lines={["Je m'insère"]} visible={step === 2} />
    </SceneFrame>
  );
}
