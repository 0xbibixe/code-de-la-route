import { Actor, Building, drive, fade, palette, par, polyline, Pedestrian, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, lamp, at } from './kit';
import { FONT_FAMILY } from './kit';
import { Caption, DriverHead, FONT, Me } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Arrêt ou stationnement',
  desc:
    'Vue de dessus : voiture A arrêtée devant une école, conducteur au volant, un enfant descend ; voiture B garée plus loin, son conducteur s’éloigne à pied.',
} as const;

const A_STOP = 175;
const B_X = 295;
const CURB_Y = 140;
const aPath = polyline([[-40, 136], [A_STOP, CURB_Y]]);
const childPath = polyline([[A_STOP, 154], [A_STOP, 170], [A_STOP, 184]]);
const walkerPath = polyline([[B_X, 126], [302, 100], [330, 78], [385, 74]]);

const STEPS = [
  par(
    seq(par(drive('a', aPath, 2000, 'easeOut'), lamp('a', 'brake', 2000)), set('aNote', true)),
    seq(at(2200, fade('child', 1, 200)), wait(2400), drive('child', childPath, 1700, 'linear'), fade('child', 0, 300)),
    seq(wait(3000), set('bGone', true), fade('walker', 1, 150), drive('walker', walkerPath, 3500, 'linear')),
    seq(wait(3200), set('bNote', true)),
  ),
  wait(0),
] as const;

/** Car A: stopped, driver at the wheel (arrêt). Car B: driver gone (stationnement). */
export default function ArretOuStationnement({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const aNote = useValue<boolean>(tl, 'aNote', false);
  const bNote = useValue<boolean>(tl, 'bNote', false);
  const bGone = useValue<boolean>(tl, 'bGone', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect x={0} y={64} width={360} height={26} fill={palette.sidewalk} />
      <rect x={0} y={150} width={360} height={26} fill={palette.sidewalk} />
      <Tree x={40} y={30} />
      <Tree x={330} y={34} size={0.9} />
      <Road layout="straight" />
      <Building x={105} y={182} width={140} height={48} color="#d8c9b8" />
      <text x={175} y={197} textAnchor="middle" dominantBaseline="central" fontSize={FONT} fontWeight={800} fill={palette.text} fontFamily={FONT_FAMILY}>
        ÉCOLE
      </text>
      <rect x={160} y={216} width={30} height={14} rx={2} fill="#8a6a4a" />
      <g transform={`translate(${B_X} ${CURB_Y})`}>
        <Vehicle kind="car" color={palette.green} />
        {!bGone && <DriverHead />}
      </g>
      <Actor id="a" initial={startPose(aPath)}>
        <Me />
        <DriverHead />
      </Actor>
      <Actor id="child" initial={{ ...startPose(childPath) }} initialOpacity={0}>
        <g transform="scale(1.4)">
          <Pedestrian kind="child" />
        </g>
      </Actor>
      <Actor id="walker" initial={startPose(walkerPath)} initialOpacity={0}>
        <Pedestrian kind="adult" color="#7a4bd1" />
      </Actor>
      <Caption x={135} y={18} lines={['Conducteur au volant']} visible={aNote} />
      <Caption x={288} y={18} lines={['Conducteur parti']} visible={bNote} />
    </SceneFrame>
  );
}
