import {
  Actor, drive, lamp, par, Pedestrian, polyline, Road, RoadArrow, Crosswalk, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, MeCar, Sidewalk } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Véhicule garé juste avant un passage piétons',
  desc:
    "Vue de dessus : votre voiture bleue est garée à 3 m en amont d'un passage piétons, hors emplacement matérialisé ; un piéton attend, masqué par elle.",
} as const;

const CROSS_X = 250;
const PARKED_X = 197;
const aPath = polyline([[20, 108], [212, 108]]);
const pedPeek = polyline([[CROSS_X, 156], [CROSS_X, 130]]);

const STEPS = [
  par(
    seq(wait(1500), drive('a', aPath, 3500, 'easeOut')),
    seq(wait(3400), lamp('a', 'brake', 1600)),
    seq(wait(1800), drive('p', pedPeek, 3200, 'easeIn')),
    seq(wait(2000), set('step', 1)),
  ),
] as const;

/** Parking less than 5 m before a crossing hides the pedestrian waiting to cross. */
export default function PrioritesStationnementPassagePieton({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} />
      <Tree x={300} y={44} size={1.1} />
      <Sidewalk y={74} />
      <Sidewalk y={150} />
      <Road layout="straight" centerLine="none" />
      <RoadArrow x={70} y={135} angle={0} />
      <Crosswalk x={CROSS_X} y={120} angle={0} />
      <polygon points="179,132 215,150 270,168 270,150" fill={palette.red} opacity={0.22} stroke={palette.red} strokeWidth={1.5} strokeDasharray="5 4" data-testid="hidden-zone" />
      <Actor id="a" initial={startPose(aPath)}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <g transform={`translate(${PARKED_X} 141)`}>
        <MeCar />
      </g>
      <Actor id="p" initial={{ ...startPose(pedPeek), angle: -90 }}>
        <Pedestrian kind="adult" color={palette.purple} />
      </Actor>
      <Dim from={[PARKED_X + 18, 170]} to={[CROSS_X - 7, 170]} label="3 m" labelAt={[(PARKED_X + 18 + CROSS_X - 7) / 2, 188]} />
      <Caption x={180} y={202} width={250} lines={['< 5 m en amont du passage']} tone="bad" visible={step >= 1} />
    </SceneFrame>
  );
}
