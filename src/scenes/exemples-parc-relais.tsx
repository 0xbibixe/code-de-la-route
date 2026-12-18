import { Actor, drive, par, pathFrom, polyline, SceneFrame, seq, startPose, palette, useTimeline, Vehicle, wait, FONT_FAMILY } from './kit';
import { Caption, OTHER } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Parc relais P+R',
  desc:
    "Vue de dessus : une voiture entre dans un parking à l'entrée signalée par un panneau bleu P+R et se gare près d'une ligne de tramway ; un tram quitte la station.",
} as const;

const PITCH = 24;
const COLORS = ['#e8d8a0', OTHER, palette.red, '#f4f4f4', palette.gold, palette.orange, '#7fd6b1'];
const TOP_TAKEN = [0, 1, 3, 4, 6, 7, 8];
const LOW_TAKEN = [0, 2, 3, 5, 6, 8, 9];
const bayX = (k: number): number => 32 + PITCH * k;

const car = pathFrom(-30, 214).line(250, 214).curve(266, 214, 266, 214, 266, 198).line(266, 140).curve(266, 134, 266, 134, 252, 134).line(158, 134).curve(152, 134, 152, 134, 152, 122).line(152, 106).build();
const tram = polyline([[125, 40], [310, 40]]);

const STEPS = [
  par(
    seq(drive('car', car, 5200, 'easeOut'), wait(400)),
    seq(wait(1200), drive('tram', tram, 4400, 'easeInOut')),
  ),
] as const;

/** P+R car park: park the car, take the tram. */
export default function ExemplesParcRelais({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g data-testid="rails">
        {Array.from({ length: 46 }, (_, i) => (
          <rect key={i} x={i * 8} y={33} width={3} height={14} fill="#9c8f7a" />
        ))}
        <line x1={0} y1={36} x2={360} y2={36} stroke="#7d838c" strokeWidth={2} />
        <line x1={0} y1={44} x2={360} y2={44} stroke="#7d838c" strokeWidth={2} />
      </g>
      <rect x={40} y={54} width={160} height={12} rx={3} fill={palette.sidewalk} stroke="#bdbdbd" />
      <rect x={14} y={78} width={236} height={114} rx={6} fill={palette.asphaltDark} />
      <rect x={250} y={128} width={30} height={70} fill={palette.asphaltDark} />
      <rect x={0} y={198} width={360} height={32} fill={palette.asphalt} />
      <line x1={0} y1={214} x2={360} y2={214} stroke={palette.white} strokeWidth={1.8} strokeDasharray="10 9" />
      {Array.from({ length: 10 }, (_, k) => (
        <g key={k} stroke={palette.white} strokeWidth={1.4} opacity={0.8}>
          <line x1={20 + PITCH * k} y1={82} x2={20 + PITCH * k} y2={118} />
          <line x1={20 + PITCH * k} y1={150} x2={20 + PITCH * k} y2={186} />
        </g>
      ))}
      {TOP_TAKEN.map((k) => (
        <g key={`t${k}`} transform={`translate(${bayX(k)} 100) rotate(-90)`}>
          <Vehicle kind="car" color={COLORS[k % COLORS.length]} />
        </g>
      ))}
      {LOW_TAKEN.map((k) => (
        <g key={`b${k}`} transform={`translate(${bayX(k)} 168) rotate(90)`}>
          <Vehicle kind="car" color={COLORS[(k + 3) % COLORS.length]} />
        </g>
      ))}
      <Actor id="tram" initial={startPose(tram)}>
        <Vehicle kind="tram" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <g data-testid="pr-sign" transform="translate(322 112)">
        <rect x={-1.5} y={22} width={3} height={22} fill={palette.gray} />
        <rect x={-24} y={-24} width={48} height={48} rx={6} fill="#0f5fa6" stroke={palette.white} strokeWidth={2.4} />
        <text textAnchor="middle" dominantBaseline="central" fontSize={19} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
          P+R
        </text>
      </g>
      <Caption x={62} y={4} lines={['Parc relais']}  />
    </SceneFrame>
  );
}
