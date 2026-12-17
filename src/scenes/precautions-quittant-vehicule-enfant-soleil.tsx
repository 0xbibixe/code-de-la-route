import { motion, useReducedMotion } from 'framer-motion';
import { Actor, Building, drive, palette, par, polyline, Pedestrian, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, type Step } from './kit';
import { FONT_FAMILY } from './kit';
import { Alert, FONT, Sun, Tag } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Enfant seul au soleil',
  desc:
    'Vue de dessus : un parent quitte sa voiture garée en plein soleil sur un parking et entre dans une boulangerie ; un bébé reste attaché dans le siège arrière, un thermomètre monte.',
} as const;

const CAR = { x: 95, y: 172 };
const parentPath = polyline([[80, 166], [78, 128], [150, 100], [260, 96], [288, 68]]);
const TEMPS = [20, 28, 36, 45] as const;

const pulses: Step[] = Array.from({ length: 14 }, (_, i) => seq(set('pulse', i % 2), wait(500)));

const STEPS = [
  par(
    seq(wait(1000), drive('parent', parentPath, 3000, 'linear'), set('walkEnd', true)),
    seq(wait(1000), set('temp', 28), wait(1000), set('temp', 36), wait(1000), set('temp', 45), wait(1000), set('step', 1), wait(1000), set('step', 2)),
    seq(...pulses),
  ),
] as const;

function Baby() {
  return (
    <g transform="translate(-8 0)" data-testid="baby">
      <rect x={-6} y={-7} width={12} height={14} rx={3} fill="#4b4b4b" />
      <ellipse cx={0} cy={0} rx={4} ry={5.5} fill="#8fd3ff" />
      <circle cx={1.5} cy={0} r={3.3} fill="#f2c9a0" stroke="#c9976a" strokeWidth={0.8} />
    </g>
  );
}

function Thermometer({ temp }: { temp: number }) {
  const reduced = useReducedMotion() ?? false;
  const level = 8 + ((temp - 20) / 25) * 66;
  return (
    <g data-testid="thermometer">
      <rect x={180} y={108} width={14} height={82} rx={7} fill={palette.white} stroke={palette.ink} strokeWidth={2} />
      <motion.rect initial={false} x={183.5} width={7} rx={3} fill={palette.red} animate={{ y: 184 - level, height: level }} transition={{ duration: reduced ? 0 : 0.6 }} />
      <circle cx={187} cy={196} r={11} fill={palette.red} stroke={palette.ink} strokeWidth={2} />
      <rect x={202} y={134} width={54} height={22} rx={8} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
      <text x={229} y={146} textAnchor="middle" dominantBaseline="central" fontSize={FONT + 1} fontWeight={800} fill={palette.red} fontFamily={FONT_FAMILY}>
        {temp} °C
      </text>
    </g>
  );
}

/** A baby left alone in a parked car under the sun: the temperature climbs. */
export default function EnfantSoleil({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const temp = useValue<number>(tl, 'temp', TEMPS[0]);
  const step = useValue<number>(tl, 'step', 0);
  const pulse = useValue<number>(tl, 'pulse', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect x={0} y={84} width={360} height={156} fill={palette.asphaltDark} />
      <rect x={0} y={70} width={360} height={14} fill={palette.sidewalk} />
      {[26, 62, 112, 148].map((x) => (
        <line key={x} x1={x} y1={150} x2={x} y2={198} stroke={palette.white} strokeWidth={2} opacity={0.8} />
      ))}
      <Building x={232} y={10} width={112} height={54} color="#e8cf9c" />
      <rect x={246} y={52} width={30} height={12} fill={palette.red} />
      <text x={288} y={36} textAnchor="middle" dominantBaseline="central" fontSize={FONT} fontWeight={800} fill={palette.text} fontFamily={FONT_FAMILY}>
        Boulangerie
      </text>
      <Tree x={20} y={110} size={0.8} />
      <Tree x={330} y={170} size={0.9} />
      <g transform={`translate(${CAR.x - 36} ${CAR.y}) rotate(-90)`}>
        <Vehicle kind="car" color="#9aa3ad" />
      </g>
      <g transform={`translate(${CAR.x + 36} ${CAR.y}) rotate(-90)`}>
        <Vehicle kind="car" color="#ff9600" />
      </g>
      <g transform={`translate(${CAR.x} ${CAR.y}) rotate(-90)`}>
        <rect x={-24} y={-14} width={48} height={28} rx={10} fill={palette.gold} opacity={0.4} stroke={palette.gold} strokeWidth={1.6} />
        <Vehicle kind="car" color={palette.blue} />
        <Baby />
      </g>
      <Actor id="parent" initial={startPose(parentPath)}>
        <Pedestrian kind="adult" color="#7a4bd1" />
      </Actor>
      <Sun x={50} y={34} scale={pulse === 1 ? 1.16 : 1} />
      <Thermometer temp={temp} />
      <Alert x={CAR.x} y={203} visible={step >= 1} />
      <Tag x={190} y={212} text="Jamais seul" visible={step >= 2} />
    </SceneFrame>
  );
}
