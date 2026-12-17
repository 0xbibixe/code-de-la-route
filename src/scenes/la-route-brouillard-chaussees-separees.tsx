import { Actor, drive, par, polyline, SceneFrame, startPose, Vehicle, palette } from './kit';
import { useId } from 'react';
import { Beam, Caption, Dimension, Guardrail, Lanes, laneY, Me, SpeedBadge } from './route-parts';
import { useTimeline } from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Brouillard sur chaussées séparées',
  desc: "Vue de dessus : route à deux chaussées séparées, brouillard dense, la voiture bleue roule feux allumés à 50 km/h.",
} as const;

const TOP = 62;
const Y = laneY(TOP, 1);
const mePath = polyline([[30, Y], [150, Y]]);
const truckPath = polyline([[204, Y], [324, Y]]);

const STEPS = [par(drive('me', mePath, 6000, 'linear'), drive('truck', truckPath, 6000, 'linear'), drive('fog', mePath, 6000, 'linear'), drive('gauge', mePath, 6000, 'linear'))] as const;

/** Dense fog: 50 km/h, dipped headlights, rear fog lamps allowed; visibility is only about 40 m. */
export default function LaRouteBrouillardChausseesSeparees({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const id = useId();
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#b9c9b0">
      <rect x={0} y={0} width={360} height={26} fill={palette.asphalt} />
      <line x1={0} y1={14} x2={360} y2={14} stroke={palette.white} strokeWidth={1.8} strokeDasharray="10 9" />
      <Guardrail y={50} />
      <Lanes top={TOP} count={2} />
      <Actor id="truck" initial={startPose(truckPath)}>
        <Vehicle kind="truck" color="#f4f4f4" />
      </Actor>
      <Actor id="me" initial={startPose(mePath)}>
        <circle cx={-22} cy={0} r={11} fill={palette.red} opacity={0.35} />
        <Beam length={34} spread={13} />
        <Me />
      </Actor>
      <defs>
        <radialGradient id={`${id}-fog`}>
          <stop offset="0" stopColor="#e6ecef" stopOpacity={0} />
          <stop offset="0.1" stopColor="#e6ecef" stopOpacity={0} />
          <stop offset="0.19" stopColor="#e6ecef" stopOpacity={0.86} />
          <stop offset="1" stopColor="#e6ecef" stopOpacity={0.86} />
        </radialGradient>
      </defs>
      <Actor id="fog" initial={startPose(mePath)}>
        <circle cx={40} cy={0} r={600} fill={`url(#${id}-fog)`} />
      </Actor>
      <Actor id="gauge" initial={startPose(mePath)}>
        <Dimension x1={20} x2={102} y={-26} label="40 m" />
      </Actor>
      <SpeedBadge x={46} y={206} value={50} />
      <Caption x={230} y={178} lines={['< 50 m : 50 km/h']} />
      <Caption x={230} y={206} lines={['croisement + brouillard']} />
    </SceneFrame>
  );
}
