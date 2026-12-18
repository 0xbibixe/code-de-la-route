import { Actor, blink, drive, par, Pedestrian, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Dimension, Guardrail, HazardHalo, Lanes } from './exemples';
import { WarnTriangle } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Panne sur autoroute',
  desc:
    "Vue de dessus : une voiture en panne est arrêtée sur la bande d'arrêt d'urgence, feux de détresse allumés ; le conducteur en gilet pose un triangle à 150 mètres, puis lui et ses passagers se mettent à l'abri derrière la glissière.",
} as const;

const VEST = '#f2e600';
const CAR_X = 270;
const TRI_X = 120;
const walkOut = polyline([[262, 125], [246, 118], [126, 118]]);
const walkBack = polyline([[126, 118], [250, 120], [256, 136], [252, 166]]);
const triCarried = polyline([[262, 125], [246, 118], [126, 118]]);
const triPlaced = polyline([[126, 118], [TRI_X, 112]]);
const pax1 = polyline([[266, 125], [268, 150], [274, 174]]);
const pax2 = polyline([[270, 125], [282, 150], [300, 172]]);

const STEPS = [
  par(
    blink('car', 'hazard', 7000),
    seq(wait(600), drive('driver', walkOut, 3000, 'easeInOut'), wait(400), drive('driver', walkBack, 3000, 'easeInOut'), set('step', 2)),
    seq(wait(600), drive('tri', triCarried, 3000, 'easeInOut'), drive('tri', triPlaced, 400, 'easeOut'), set('step', 1)),
    seq(wait(500), drive('p1', pax1, 2400, 'easeOut')),
    seq(wait(900), drive('p2', pax2, 2400, 'easeOut')),
  ),
] as const;

/** Motorway breakdown: hazard lights, triangle 150 m behind, everyone behind the crash barrier. */
export default function ExemplesAutoroutePanne150m({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={26} y={224} />
      <Tree x={330} y={200} size={0.9} />
      <Lanes top={40} count={2} bau={24} />
      <Guardrail y={128} x1={238} />
      <Guardrail y={128} x0={292} />
      <Actor id="car" initial={{ x: CAR_X, y: 112, angle: 0 }}>
        <HazardHalo visible />
        <Vehicle kind="car" color="#9aa3ad" />
      </Actor>
      <Actor id="tri" initial={{ x: 262, y: 125, angle: 0 }}>
        <WarnTriangle x={0} y={0} />
      </Actor>
      {[pax1, pax2].map((p, i) => (
        <Actor key={i} id={i ? 'p2' : 'p1'} initial={{ ...startPose(p), angle: 90 }}>
          <Pedestrian kind="adult" color={VEST} />
        </Actor>
      ))}
      <Actor id="driver" initial={startPose(walkOut)}>
        <Pedestrian kind="adult" color={VEST} />
      </Actor>
      <Dimension x1={TRI_X} x2={CAR_X - 18} y={214} label="150 m" visible={step >= 1} />
      <Caption x={110} y={170} lines={['Derrière la glissière']} visible={step >= 2} />
    </SceneFrame>
  );
}
