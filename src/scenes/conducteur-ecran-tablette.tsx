import {
  at, FONT_FAMILY, par, Pedestrian, SceneFrame, seq, set, useTimeline, useValue, wait, palette,
} from './kit';
import { Caption, Fade } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Écran dans le champ de vision',
  desc:
    "Vue de dessus avec zoom sur l'habitacle : une tablette posée sur le tableau de bord diffuse une vidéo devant le conducteur ; " +
    'un GPS fixé au pare-brise est entouré d\u2019un trait vert.',
} as const;

const blinkHalo = (cycles: number) =>
  Array.from({ length: cycles }, () => seq(set('halo', true), wait(450), set('halo', false), wait(300)));

const STEPS = [
  par(
    seq(wait(300), set('labels', true), wait(2700), set('cap', true), ...blinkHalo(3), set('halo', true), wait(300)),
    at(0, wait(7000)),
  ),
] as const;

/** Cabin seen from above: a video tablet is forbidden, a navigation GPS is allowed. */
export default function ConducteurEcranTablette({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const labels = useValue(tl, 'labels', false);
  const cap = useValue(tl, 'cap', false);
  const halo = useValue(tl, 'halo', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#9aa3ad">
      <rect x={22} y={8} width={316} height={150} rx={38} fill={palette.blueDark} />
      <rect x={30} y={14} width={300} height={140} rx={32} fill="#e4ddd2" />
      <rect x={44} y={16} width={272} height={16} rx={6} fill="#bfe6ff" opacity={0.9} />
      <rect x={34} y={32} width={292} height={34} rx={10} fill="#4b5260" />
      <rect x={72} y={104} width={56} height={44} rx={9} fill="#8b93a1" />
      <rect x={232} y={104} width={56} height={34} rx={9} fill="#8b93a1" />
            <circle cx={100} cy={88} r={14} fill="none" stroke={palette.ink} strokeWidth={4} />
      <circle cx={100} cy={88} r={3} fill={palette.ink} />
      <g transform="translate(100 124) rotate(-90) scale(1.9)"><Pedestrian kind="adult" /></g>
      {/* tablet in front of the driver */}
      <Fade visible={halo}>
        <rect x={62} y={26} width={76} height={42} rx={12} fill={palette.red} opacity={0.5} data-testid="halo" />
      </Fade>
      <rect x={70} y={34} width={60} height={28} rx={5} fill={palette.ink} stroke="#d0d4da" strokeWidth={1.5} />
      <rect x={74} y={37} width={52} height={22} rx={2} fill="#e8587a" />
      <polygon points="96,41 96,55 109,48" fill={palette.white} />
      <g transform="translate(130 36)">
        <circle r={9} fill={palette.red} stroke={palette.white} strokeWidth={1.6} />
        <path d="M-3.4,-3.4 L3.4,3.4 M3.4,-3.4 L-3.4,3.4" stroke={palette.white} strokeWidth={2.2} strokeLinecap="round" />
      </g>
      {/* GPS at the bottom of the windshield */}
      <rect x={181} y={22} width={50} height={32} rx={8} fill="none" stroke={palette.green} strokeWidth={3.2} />
      <rect x={186} y={27} width={40} height={22} rx={3} fill={palette.ink} />
      <polyline points="190,45 200,38 208,42 221,31" fill="none" stroke={palette.green} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={221} cy={31} r={2.6} fill={palette.white} />
      <g transform="translate(231 24)">
        <circle r={9} fill={palette.green} stroke={palette.white} strokeWidth={1.6} />
        <path d="M-4,0.5 L-1.2,3.4 L4.2,-3" fill="none" stroke={palette.white} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Fade visible={labels && !cap}>
        <g fontFamily={FONT_FAMILY} fontWeight={800} fontSize={11.5} fill={palette.white} stroke={palette.ink} strokeWidth={3} paintOrder="stroke" textAnchor="middle">
          <text x={56} y={88} dominantBaseline="central" fill={palette.white}>Tablette</text>
        </g>
      </Fade>
      <Fade visible={labels && !cap}>
        <g fontFamily={FONT_FAMILY} fontWeight={800} fontSize={11.5} fill={palette.white} stroke={palette.ink} strokeWidth={3} paintOrder="stroke" textAnchor="middle">
          <text x={206} y={76} dominantBaseline="central">GPS</text>
        </g>
      </Fade>
      <Caption x={92} y={164} lines={['Appareil à écran non lié', 'à la conduite : interdit,', '3 points, saisie']} tone="bad" visible={cap} />
      <Caption x={268} y={164} lines={['Aide à la navigation :', 'autorisé, à programmer', "à l'arrêt"]} tone="good" visible={cap} />
    </SceneFrame>
  );
}
