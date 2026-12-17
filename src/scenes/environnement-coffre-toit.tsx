import { Actor, Road, SceneFrame, drive, par, polyline, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, laneCoord } from './kit';
import { Fade, Gauge, Label } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Coffre de toit vide',
  desc: 'Vue de dessus : une voiture avec coffre de toit vide roule ; la consommation baisse quand le coffre est retiré.',
} as const;

const Y = laneCoord('E');
const run = polyline([[44, Y], [262, Y]]);

const STEPS = [
  par(
    drive('car', run, 7000, 'linear'),
    seq(set('g', 40), wait(1300), set('g', 58), wait(1300), set('g', 72), wait(1300), set('g', 84), wait(1100), set('box', false), wait(100), set('g', 46), wait(1900)),
  ),
] as const;

/** Empty roof box: consumption gauge climbs, then drops once the box is gone. */
export default function CoffreToit({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const g = useValue(tl, 'g', 40);
  const box = useValue(tl, 'box', true);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={30} y={78} size={1.1} />
      <Tree x={120} y={190} size={1.1} />
      <Tree x={210} y={60} size={1} />
      <Tree x={300} y={196} size={1.2} />
      <Road layout="straight" />
      <Actor id="car" initial={startPose(run)}>
        <g transform="scale(1.5)">
          <Vehicle kind="car" color="#1cb0f6" />
          <Fade visible={box}>
            <rect x={-13} y={-6.5} width={22} height={13} rx={4} fill="#4b5563" stroke="#2f3640" strokeWidth={0.9} />
            <line x1={-9} y1={0} x2={5} y2={0} stroke="#6b7482" strokeWidth={1.2} />
          </Fade>
        </g>
        <g transform="translate(0 -28)">
          <Label x={0} y={0} text="Coffre vide" size={12} visible={box} />
        </g>
      </Actor>
      <Gauge x={20} y={14} width={150} value={g} label="Consommation" />
      <Label x={300} y={30} text="80 km/h" size={14} pad={18} />
    </SceneFrame>
  );
}
