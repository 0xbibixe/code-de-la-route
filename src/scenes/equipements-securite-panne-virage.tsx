import {
  Actor, Building, blink, drive, fade, lamp, par, pathFrom, Pedestrian, polyline, SceneFrame, seq, set, startPose, Tree,
  useTimeline, useValue, Vehicle, wait, palette,
} from './kit';
import { Caption, Dimension, HazardGlow, WarningTriangle, Fade } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Panne dans un virage',
  desc: 'Vue de dessus : une voiture en panne immobilisée sur la voie dans un virage, feux de détresse allumés ; une voiture arrive derrière.',
} as const;

/** Road centre line: heading east, then a right-hand bend toward the south. */
const CENTER = pathFrom(-20, 70).line(130, 70).arc(130, 140, 70, -90, 0).line(200, 262).build();
const A_POSE = { x: 185, y: 215, angle: 90 } as const;
const TRIANGLE = { x: 185, y: 158 } as const;

const pathB = pathFrom(-40, 85).line(130, 85).arc(130, 140, 55, -90, -8).build();
const walkOut = pathFrom(201, 210).line(201, 176).line(195, 160).build();
const walkBack = polyline([[195, 160], [246, 184]]);

const STEPS = [
  par(
    drive('B', pathB, 7000, 'easeOut'),
    seq(wait(3800), lamp('B', 'brake', 3200)),
    seq(wait(300), set('cap', true)),
    blink('flash', 'beacon', 7000),
    seq(wait(500), fade('P', 1, 200), drive('P', walkOut, 3400, 'easeInOut'), set('tri', true), wait(300), set('dim', true), drive('P', walkBack, 1700, 'easeInOut')),
  ),
  wait(400),
] as const;

/** Breakdown in a bend: hazard lights on, triangle placed 30 m behind, vest worn, car B approaching. */
export default function PanneVirage({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue(tl, 'cap', false);
  const tri = useValue(tl, 'tri', false);
  const dim = useValue(tl, 'dim', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={28} y={150} width={108} height={64} color="#d8c9b8" />
      <Tree x={60} y={120} size={1.2} />
      <Tree x={106} y={128} size={1} />
      <Tree x={286} y={58} size={1.1} />
      <path d={CENTER.d} fill="none" stroke={palette.white} strokeWidth={64} strokeLinejoin="round" />
      <path d={CENTER.d} fill="none" stroke={palette.asphalt} strokeWidth={60} strokeLinejoin="round" />
      <path d={CENTER.d} fill="none" stroke={palette.white} strokeWidth={2} strokeDasharray="10 9" />
      <Actor id="B" initial={startPose(pathB)}>
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <g transform={`translate(${A_POSE.x} ${A_POSE.y}) rotate(${A_POSE.angle})`}>
        <Vehicle kind="car" color={palette.gold} signals={{ hazard: true }} />
        <HazardGlow id="flash" length={36} width={18} />
      </g>
      <Fade visible={tri}>
        <WarningTriangle x={TRIANGLE.x} y={TRIANGLE.y} size={9} />
      </Fade>
      <Dimension from={[214, 197]} to={[214, 160]} text="30 m" visible={dim} />
      <Actor id="P" initial={startPose(walkOut)} initialOpacity={0}>
        <Pedestrian kind="adult" color="#ffe600" />
      </Actor>
      <Caption lines={['Danger : visibilité réduite']} y={8} visible={cap} />
    </SceneFrame>
  );
}
