import type { ReactNode } from 'react';
import { Actor, drive, laneCoord, polyline, Road, SceneFrame, Sign, startPose, useTimeline, Vehicle } from './kit';
import { Caption, Rain, Tag, useAmbient } from './dispositions-legales/shared';
import { FONT_FAMILY } from './kit';
import type { SceneProps } from './types';

const TITLE = 'Jeune conducteur à 120 km/h sous la pluie';
const DESC = "Vue de dessus d'une autoroute sous la pluie : une voiture portant le signe de permis probatoire roule à 120 km/h.";

const Y = laneCoord('E', 1);
const car = polyline([[44, Y], [300, Y]]);
const STEPS = [drive('car', car, 6000, 'linear')] as const;

/** Round "A" disc stuck on the rear window (young-driver sign). */
function ProbationSign(): ReactNode {
  return (
    <g transform="translate(-13 0)" data-testid="probation-sign">
      <circle r={6.5} fill="#ff4b4b" stroke="#ffffff" strokeWidth={1} />
      <text textAnchor="middle" dominantBaseline="central" fontSize={9} fontWeight={800} fill="#ffffff" fontFamily={FONT_FAMILY}>
        A
      </text>
    </g>
  );
}

/** Two-lane motorway in the rain: a young driver's car at 120 km/h, a 130 sign at the start. */
export default function DispositionsLegalesJeunePluie120({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const rain = useAmbient(playing);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <Road layout="straight" lanes={2} centerLine="solid" />
      <Sign x={30} y={212} shape="disc" label="130" size={26} />
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#58cc02" />
        <ProbationSign />
        <Tag x={0} y={-27} lines={['Signe A']} fontSize={11} minWidth={62} />
      </Actor>
      <Rain active={rain} />
      <Tag x={296} y={216} lines={['120 km/h']} fontSize={15} fill="#2b2f36" stroke="#2b2f36" textColor="#ffffff" minWidth={96} />
      <Caption text="Permis depuis 14 mois, il pleut" y={20} />
    </SceneFrame>
  );
}
