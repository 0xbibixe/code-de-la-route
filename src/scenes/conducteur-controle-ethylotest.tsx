import {
  Actor, blink, drive, laneCoord, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose,
  Tree, useTimeline, useValue, Vehicle, wait, palette, FONT_FAMILY,
} from './kit';
import { Caption, Fade, PoliceVan, Waves } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Contrôle d'alcoolémie : 0,40 mg/L",
  desc:
    "Vue de dessus : un véhicule de gendarmerie sur le bas-côté, un gendarme tend un éthylotest à la conductrice d'une voiture arrêtée, " +
    "l'écran affiche 0,40 mg/L.",
} as const;

const LANE = laneCoord('E');
const walk = polyline([[128, 160], [212, 152], [214, 118], [247, 114]]);
const stand = { x: 95, y: 163, angle: 0 };
const carPose = { x: 250, y: LANE, angle: 0 };

const STEPS = [
  par(
    drive('gendarme', walk, 2000, 'easeInOut'),
    blink('gend', 'beacon', 7200),
    seq(wait(2000), set('step', 1), wait(2000), set('step', 2), wait(1200), set('step', 3), wait(2000)),
  ),
] as const;

/** Breath test at the roadside: a 0.40 mg/L result is the offence threshold. */
export default function ConducteurControleEthylotest({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} size={1.1} />
      <Tree x={120} y={214} size={0.9} />
      <Tree x={330} y={216} size={1} />
      <Road layout="straight" />
      <rect x={0} y={150} width={360} height={26} fill="#cfcac0" />
      <Actor id="gend" initial={stand}>
        <PoliceVan />
      </Actor>
      <Actor id="car" initial={carPose}>
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <Actor id="gendarme" initial={startPose(walk)}>
        <Pedestrian kind="adult" color="#2f4f9d" />
      </Actor>
      <Fade visible={step >= 1}>
        <rect x={250} y={119} width={11} height={5} rx={1.5} fill={palette.ink} stroke={palette.white} strokeWidth={1} />
      </Fade>
      <Waves x={252} y={126} angle={-90} color="#4aa8d8" visible={step === 1 || step === 2} />
      <Fade visible={step >= 2}>
        <line x1={248} y1={70} x2={248} y2={108} stroke={palette.ink} strokeWidth={1.6} strokeDasharray="3 3" />
        <rect x={198} y={36} width={100} height={34} rx={8} fill={palette.ink} stroke={palette.white} strokeWidth={2} />
        <text x={248} y={53} textAnchor="middle" dominantBaseline="central" fontSize={16} fontWeight={800} fill={palette.red} fontFamily={FONT_FAMILY}>0,40 mg/L</text>
      </Fade>
      <Caption x={250} y={156} lines={['Conducteur ordinaire']} />
      <Caption x={180} y={188} lines={["0,40 mg/L d'air expiré", '= 0,80 g/L de sang']} tone="bad" visible={step >= 3} />
    </SceneFrame>
  );
}
