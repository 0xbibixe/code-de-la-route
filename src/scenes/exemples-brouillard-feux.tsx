import { Actor, drive, par, polyline, Road, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait } from './kit';
import { Beam, Caption, Dim, Glow, Me, OTHER, Show, SpeedBadge } from './exemples';
import { useId } from 'react';
import type { SceneProps } from './types';

export const meta = {
  title: 'Conduite dans le brouillard',
  desc:
    "Vue de dessus : dans le brouillard dense, la visibilité est limitée à environ 50 mètres autour de la voiture bleue ; elle allume ses feux antibrouillard et réduit sa vitesse, et on ne distingue plus du véhicule qui la précède que ses feux arrière.",
} as const;

const follow = polyline([[40, 135], [130, 135]]);
const lead = polyline([[200, 135], [275, 135]]);

function FogBubble({ clear }: { clear: number }) {
  const id = `${useId()}-bubble`;
  return (
    <g pointerEvents="none" data-testid="fog">
      <defs>
        <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={clear * 2.6}>
          <stop offset={0.38} stopColor="#eef1f3" stopOpacity={0} />
          <stop offset={1} stopColor="#eef1f3" stopOpacity={0.93} />
        </radialGradient>
      </defs>
      <rect x={-700} y={-500} width={1400} height={1000} fill={`url(#${id})`} />
    </g>
  );
}

const STEPS = [
  par(
    drive('f', follow, 6000, 'linear'),
    drive('fog', follow, 6000, 'linear'),
    drive('l', lead, 6000, 'linear'),
    drive('glow', lead, 6000, 'linear'),
    seq(wait(1300), set('step', 1), wait(1800), set('step', 2), wait(2900)),
  ),
] as const;

/** Fog: fog lamps on, speed down, only the lead vehicle's rear lamps are visible. */
export default function ExemplesBrouillardFeux({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#c9d3d6">
      <Road layout="straight" />
      <Actor id="l" initial={startPose(lead)}>
        <Vehicle kind="car" color={OTHER} />
      </Actor>
      <Actor id="f" initial={startPose(follow)}>
        <Show tl={tl} from={1300}>
          <Beam length={60} spread={22} color="#ffe27a" opacity={0.8} />
        </Show>
        <Me />
      </Actor>
      <Actor id="fog" initial={startPose(follow)}>
        <FogBubble clear={45} />
        <Dim from={[18, 26]} to={[63, 26]} label="50 m" visible={step >= 1} />
      </Actor>
      <Actor id="glow" initial={startPose(lead)}>
        <Show tl={tl} from={1300}>
          <Glow x={-20} y={-5} r={11} opacity={0.85} />
          <Glow x={-20} y={5} r={11} opacity={0.85} />
        </Show>
      </Actor>
      <SpeedBadge x={306} y={34} value={50} visible={step >= 2} />
      <Caption x={95} y={8} lines={['Feux antibrouillard']} visible={step >= 1} />
      <Caption x={95} y={36} lines={['Vitesse réduite']} visible={step >= 2} />
    </SceneFrame>
  );
}
