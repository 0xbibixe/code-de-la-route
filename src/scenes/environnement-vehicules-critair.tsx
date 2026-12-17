import { Building, palette, Road, SceneFrame, seq, set, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Fade, LetterBadge } from './equip-parts';
import { motion, useReducedMotion } from 'framer-motion';
import type { SceneProps } from './types';

export const meta = {
  title: 'Quels véhicules ont une vignette Crit\u2019Air ?',
  desc: 'Vue de dessus : une voiture, un scooter, un camion et un vélo stationnés en file au bord d\'une rue.',
} as const;

const Y = 170;
const ITEMS = [
  { letter: 'A', kind: 'car', x: 65, w: 49, scale: 1.35, color: '#1cb0f6' },
  { letter: 'B', kind: 'scooter', x: 133, w: 44, scale: 2.1, color: '#ff4b4b' },
  { letter: 'C', kind: 'truck', x: 222, w: 89, scale: 1.35, color: '#ffffff' },
  { letter: 'D', kind: 'bike', x: 308, w: 40, scale: 2, color: '#afafaf' },
] as const;

const STEPS = [seq(wait(300), set('s', 1), wait(1000), set('s', 2), wait(1000), set('s', 3), wait(1200), set('s', 4), wait(700), set('s', 5), wait(700))] as const;

function Frame({ x, w, color, pulsing }: { x: number; w: number; color: string; pulsing: boolean }) {
  const reduced = useReducedMotion() ?? false;
  const animate = pulsing && !reduced ? { opacity: [1, 0.35, 1, 0.35, 1] } : { opacity: 1 };
  return (
    <motion.rect
      x={x - w / 2 - 7}
      y={Y - 20}
      width={w + 14}
      height={40}
      rx={10}
      fill="none"
      stroke={color}
      strokeWidth={3.5}
      initial={false}
      animate={animate}
      transition={{ duration: pulsing && !reduced ? 1 : 0 }}
    />
  );
}

/** A frame pulses on A, B, C then D; D (a bicycle, no engine) is greyed out. */
export default function VehiculesCritair({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const s = useValue(tl, 's', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={12} width={96} height={56} color="#d8c9b8" />
      <Building x={118} y={16} width={110} height={52} color="#cfd6dc" />
      <Building x={240} y={10} width={108} height={58} color="#d8c9b8" />
      <Tree x={330} y={214} size={1} />
      <Road layout="straight" />
      <rect x={0} y={150} width={360} height={42} fill="#6a717b" />
      <line x1={0} y1={150} x2={360} y2={150} stroke={palette.white} strokeWidth={2} />
      <rect x={0} y={192} width={360} height={48} fill={palette.sidewalk} />
      {ITEMS.map((it) => (
        <g key={it.letter} opacity={it.letter === 'D' && s >= 5 ? 0.4 : 1}>
          <g transform={`translate(${it.x} ${Y}) scale(${it.scale})`}>
            <Vehicle kind={it.kind} color={it.color} />
          </g>
        </g>
      ))}
      {ITEMS.map((it, i) => {
        const idx = i + 1;
        const shown = s >= idx;
        const isD = it.letter === 'D';
        const color = isD ? palette.gray : palette.green;
        return (
          <Fade key={it.letter} visible={shown}>
            <Frame key={`${it.letter}-${s === idx}`} x={it.x} w={it.w} color={s === idx ? palette.blue : color} pulsing={s === idx} />
          </Fade>
        );
      })}
      {ITEMS.map((it) => (
        <LetterBadge key={it.letter} x={it.x} y={136} letter={it.letter} color={it.letter === 'D' && s >= 5 ? palette.gray : palette.blue} />
      ))}
    </SceneFrame>
  );
}
