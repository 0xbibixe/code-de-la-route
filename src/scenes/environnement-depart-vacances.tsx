import { Actor, Building, drive, fade, par, Pedestrian, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Caption, Fade } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Départ en vacances',
  desc: 'Vue de dessus : une famille prépare sa voiture, mesure les pneus et retire le coffre de toit avant de partir.',
} as const;

const CAR_Y = 146;
const SCALE = 1.7;
const carRun = polyline([[214, CAR_Y], [320, CAR_Y]]);
const boxDrop = polyline([[214, CAR_Y], [152, 190]]);
const father = polyline([[160, 184], [236, 182]]);
const fatherToBox = polyline([[236, 182], [190, 188], [166, 186]]);
const suitcase = polyline([[118, 150], [176, CAR_Y]]);

const STEPS = [
  par(
    seq(set('cap', 1), wait(5800), set('cap', 3), wait(2000)),
    seq(wait(300), drive('case', suitcase, 1500, 'easeInOut'), fade('case', 0, 250)),
    seq(drive('father', father, 1200, 'easeInOut'), set('gauge', true), set('cap', 4), wait(1500), set('gauge', false), set('cap', 2), drive('father', fatherToBox, 1500, 'easeInOut')),
    seq(wait(3000), drive('box', boxDrop, 3000, 'easeInOut')),
    seq(wait(5800), drive('car', carRun, 2000, 'easeIn')),
  ),
] as const;

function RoofBox() {
  return (
    <g transform={`scale(${SCALE})`}>
      <rect x={-11} y={-6.5} width={20} height={13} rx={4} fill="#4b5563" stroke="#2f3640" strokeWidth={0.9} />
      <line x1={-8} y1={0} x2={5} y2={0} stroke="#6b7482" strokeWidth={1.2} />
    </g>
  );
}

function PressureGauge({ visible }: { visible: boolean }) {
  return (
    <Fade visible={visible}>
      <g transform="translate(264 186)" data-testid="pressure-gauge">
        <circle r={13} fill={palette.white} stroke={palette.ink} strokeWidth={2.4} />
        <path d="M-8 4 A9 9 0 0 1 8 4" fill="none" stroke={palette.green} strokeWidth={3} />
        <line x1={0} y1={2} x2={5} y2={-5} stroke={palette.red} strokeWidth={2} strokeLinecap="round" />
        <circle r={1.6} fill={palette.ink} />
      </g>
    </Fade>
  );
}

/** Family leaving: tyre pressure checked, empty roof box taken off, then the car drives away. */
export default function DepartVacances({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue<number>(tl, 'cap', 1);
  const gauge = useValue(tl, 'gauge', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={78} y={6} width={204} height={64} color="#d8c9b8" />
      <rect x={158} y={70} width={20} height={12} fill="#8b6b4a" />
      <Tree x={30} y={50} size={1.3} />
      <Tree x={332} y={52} size={1.2} />
      <rect x={0} y={96} width={360} height={116} fill="#d6d1c8" />
      <line x1={0} y1={96} x2={360} y2={96} stroke="#bdb7ab" strokeWidth={2} />
      <line x1={0} y1={212} x2={360} y2={212} stroke="#bdb7ab" strokeWidth={2} />
      <rect x={118} y={160} width={20} height={14} rx={2} fill="#a0522d" />
      <Actor id="case" initial={{ x: 118, y: 150, angle: 0 }}>
        <rect x={-8} y={-6} width={16} height={12} rx={2} fill="#c0713a" stroke="#8d4f22" strokeWidth={1.2} />
      </Actor>
      <g transform="translate(96 138) scale(1.35)">
        <Pedestrian kind="adult" color={palette.purple} />
      </g>
      <g transform="translate(84 184) scale(1.5)">
        <Pedestrian kind="child" color={palette.gold} />
      </g>
      <g transform="translate(112 192) scale(1.5)">
        <Pedestrian kind="child" color={palette.green} />
      </g>
      <Actor id="car" initial={startPose(carRun)}>
        <g transform={`scale(${SCALE})`}>
          <Vehicle kind="car" color="#ff4b4b" />
        </g>
      </Actor>
      <Actor id="box" initial={startPose(boxDrop)}>
        <RoofBox />
      </Actor>
      <PressureGauge visible={gauge} />
      <Actor id="father" initial={startPose(father)}>
        <g transform="scale(1.35)">
          <Pedestrian kind="adult" color={palette.blue} />
        </g>
      </Actor>
      <Caption lines={['Je prépare ma voiture']} visible={cap === 1} />
      <Caption lines={['Pression des pneus']} visible={cap === 4} />
      <Caption lines={['Je retire le coffre inutile']} visible={cap === 2} />
      <Caption lines={['En route, en douceur']} visible={cap === 3} />
    </SceneFrame>
  );
}
