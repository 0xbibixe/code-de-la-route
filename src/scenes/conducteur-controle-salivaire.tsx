import {
  Actor, blink, drive, FONT_FAMILY, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose,
  Tree, useTimeline, useValue, Vehicle, wait, palette,
} from './kit';
import { Caption, Fade, PoliceVan, Speech } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Test salivaire positif au cannabis',
  desc:
    "Vue de dessus : un gendarme fait un test salivaire à un conducteur de voiture arrêtée sur le bas-côté ; le test affiche « positif ».",
} as const;

const walk = polyline([[128, 160], [214, 148], [247, 146]]);
const CAR = { x: 250, y: 163, angle: 0 };

const STEPS = [
  par(
    drive('gendarme', walk, 2200, 'easeInOut'),
    blink('gend', 'beacon', 7200),
    seq(wait(2600), set('step', 1), wait(2200), set('step', 2), wait(700), set('step', 3), wait(1700)),
  ),
] as const;

/** Saliva test at the roadside: positive for cannabis, an offence with no tolerance threshold. */
export default function ConducteurControleSalivaire({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={40} size={1.2} />
      <Tree x={300} y={48} size={1} />
      <Tree x={150} y={214} size={0.9} />
      <Road layout="straight" />
      <rect x={0} y={150} width={360} height={26} fill="#cfcac0" />
      <Actor id="gend" initial={{ x: 95, y: 163, angle: 0 }}><PoliceVan /></Actor>
      <Actor id="car" initial={CAR}><Vehicle kind="car" color="#9aa0a8" /></Actor>
      <Actor id="gendarme" initial={startPose(walk)}><Pedestrian kind="adult" color="#2f4f9d" /></Actor>
      <Fade visible={step >= 1}>
        <rect x={248} y={137} width={14} height={6} rx={2} fill={palette.white} stroke={palette.ink} strokeWidth={1.4} data-testid="test-kit" />
      </Fade>
      <Speech x={250} y={174} tail="up" lines={['Cannabis consommé', 'la veille']} visible={step >= 1} />
      <Fade visible={step >= 2}>
        <line x1={248} y1={70} x2={248} y2={134} stroke={palette.ink} strokeWidth={1.6} strokeDasharray="3 3" />
        <rect x={204} y={36} width={88} height={34} rx={8} fill={palette.ink} stroke={palette.white} strokeWidth={2} />
        <text x={248} y={53} textAnchor="middle" dominantBaseline="central" fontSize={16} fontWeight={800} fill={palette.red} fontFamily={FONT_FAMILY}>positif</text>
      </Fade>
      <Caption x={180} y={6} lines={['Aucun seuil de tolérance : délit']} tone="bad" visible={step >= 3} />
    </SceneFrame>
  );
}
