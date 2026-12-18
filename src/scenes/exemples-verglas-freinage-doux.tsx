import { Actor, drive, FONT_FAMILY, lamp, par, polyline, Road, SceneFrame, startPose, palette, useTimeline } from './kit';
import { FONT_MIN, Me, RealSign, Show, Tween } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Plaque de verglas : freiner en douceur',
  desc:
    "Vue de dessus : une voiture réduit sa vitesse avant une plaque de verglas brillante, puis la traverse en ligne droite en freinant très légèrement ; un pictogramme montre une pédale à peine enfoncée et l'ABS qui veille.",
} as const;

const car = polyline([[-40, 135], [310, 135]]);
const SPARKS: readonly (readonly [number, number])[] = [[205, 128], [236, 142], [262, 126], [280, 140]];

const STEPS = [par(drive('car', car, 6200, 'easeOut'), lamp('car', 'brake', 4600))] as const;

/** Black ice: no sudden braking, no steering; gentle pressure on the pedal, ABS ready. */
export default function ExemplesVerglasFreinageDoux({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Road layout="straight" />
      <path d="M190 124 Q200 116 230 120 Q270 114 300 122 Q312 134 298 148 Q250 154 210 150 Q184 142 190 124 Z" fill="#14305f" opacity={0.38} stroke="#9fd2ff" strokeWidth={1.6} strokeDasharray="5 3" data-testid="ice" />
      {SPARKS.map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 5} L${x + 1.4} ${y - 1.4} L${x + 5} ${y} L${x + 1.4} ${y + 1.4} L${x} ${y + 5} L${x - 1.4} ${y + 1.4} L${x - 5} ${y} L${x - 1.4} ${y - 1.4} Z`} fill={palette.white} />
      ))}
      <RealSign code="A4" x={150} y={62} size={32} />
      <g transform="translate(70 196)" data-testid="pedal-gauge">
        <circle r={30} fill={palette.white} stroke={palette.ink} strokeWidth={2} />
        <path d="M-22 4 A22 22 0 0 1 22 4" fill="none" stroke={palette.grayLight} strokeWidth={7} strokeLinecap="round" />
        <path d="M-22 4 A22 22 0 0 1 -12 -15" fill="none" stroke={palette.blue} strokeWidth={7} strokeLinecap="round" />
        <Tween tl={tl} from={600} to={2600} transform={(k) => `rotate(${(-78 + k * 22).toFixed(1)} 0 6)`}>
          <line x1={0} y1={6} x2={0} y2={-17} stroke={palette.ink} strokeWidth={3} strokeLinecap="round" />
        </Tween>
        <circle cx={0} cy={6} r={3.6} fill={palette.ink} />
        <rect x={-9} y={12} width={18} height={11} rx={3} fill={palette.gray} />
      </g>
      <g transform="translate(142 196)" data-testid="abs-badge">
        <circle r={22} fill={palette.white} stroke={palette.ink} strokeWidth={2} />
        <circle r={16} fill="none" stroke={palette.ink} strokeWidth={2.6} strokeDasharray="5 3.5" />
        <text textAnchor="middle" dominantBaseline="central" fontSize={FONT_MIN} fontWeight={800} fill={palette.ink} fontFamily={FONT_FAMILY}>
          ABS
        </text>
      </g>
      <Show tl={tl} from={2800}>
        <circle cx={142} cy={196} r={27} fill="none" stroke={palette.green} strokeWidth={3} />
      </Show>
      <Actor id="car" initial={startPose(car)}>
        <Me />
      </Actor>
    </SceneFrame>
  );
}
