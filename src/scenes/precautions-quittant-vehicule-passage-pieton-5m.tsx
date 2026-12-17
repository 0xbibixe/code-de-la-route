import { Actor, Building, Crosswalk, drive, lamp, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, wait } from './kit';
import { Dimension, Me } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Voiture avant un passage piéton',
  desc:
    'Vue de dessus : une voiture est arrêtée à 3 m avant un passage pour piétons, hors emplacement matérialisé ; un piéton attend au bord de la chaussée, masqué par la voiture.',
} as const;

const CROSS_X = 180;
const CAR_X = 131;
const carPath = polyline([[-40, 135], [CAR_X, 135]]);
const pedPath = polyline([[CROSS_X, 160], [CROSS_X, 74]]);
const EDGE = CROSS_X - 7;

const STEPS = [
  par(
    seq(par(drive('car', carPath, 2000, 'easeOut'), lamp('car', 'brake', 2000)), set('step', 1)),
    seq(wait(4000), drive('ped', pedPath, 2000, 'linear')),
  ),
] as const;

/** Stopped 3 m before a zebra crossing, inside the 5 m where stopping or parking is forbidden. */
export default function PassagePieton5m({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  const on = step >= 1;
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect x={0} y={150} width={360} height={26} fill={palette.sidewalk} />
      <rect x={0} y={64} width={360} height={26} fill={palette.sidewalk} />
      <Tree x={40} y={30} />
      <Tree x={300} y={34} size={0.9} />
      <Building x={30} y={186} width={130} height={44} />
      <Building x={210} y={186} width={120} height={44} color="#d8c9b8" />
      <Road layout="straight" centerLine="none" />
      <Crosswalk x={CROSS_X} y={120} angle={0} span={60} depth={14} />
      <line x1={EDGE - 40} y1={72} x2={EDGE - 40} y2={150} stroke={palette.gold} strokeWidth={2} strokeDasharray="4 4" opacity={on ? 1 : 0} />
      <Actor id="ped" initial={startPose(pedPath)}>
        <Pedestrian kind="adult" color={palette.gold} />
      </Actor>
      <Actor id="car" initial={startPose(carPath)}>
        <Me />
      </Actor>
      <Dimension x1={CAR_X + 18} x2={EDGE} y={100} label="3 m" visible={on} above={false} />
      <Dimension x1={EDGE - 40} x2={EDGE} y={80} label="5 m" visible={on} />
    </SceneFrame>
  );
}
