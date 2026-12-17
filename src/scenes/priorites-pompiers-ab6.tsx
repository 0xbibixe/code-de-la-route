import type { ReactNode } from 'react';
import {
  Actor, at, blink, Building, drive, lamp, palette, polyline, Road, SceneFrame, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle,
} from './kit';
import { Caption, DiamondSign, LANE_E, LANE_N, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Pompiers sur la route transversale d’une route prioritaire',
  desc: "Vue de dessus : votre voiture bleue roule sur une route prioritaire ; un camion de pompiers, gyrophare allumé, arrive de la route transversale, à gauche.",
} as const;

const vApp = polyline([[LANE_N, 224], [LANE_N, 192], [LANE_N + 6, 174]]);
const vGo = polyline([[LANE_N + 6, 174], [LANE_N + 6, 40]]);
const truckPath = polyline([[-60, LANE_E], [300, LANE_E]]);

/** Sound waves drawn around the fire engine once its two-tone horn is audible. */
function Waves(): ReactNode {
  const arc = (r: number, sign: 1 | -1): string => `M${sign * (36 + r)} ${-9 - r / 2} Q${sign * (46 + r * 1.4)} 0 ${sign * (36 + r)} ${9 + r / 2}`;
  return (
    <g fill="none" stroke={palette.blue} strokeWidth={2.4} strokeLinecap="round" data-testid="siren-waves">
      {[0, 7, 14].map((r, i) => (
        <g key={r} opacity={1 - i * 0.28}>
          <path d={arc(r, 1)} />
          <path d={arc(r, -1)} />
        </g>
      ))}
    </g>
  );
}

const STEPS = [
  at(0, drive('v', vApp, 3800, 'easeOut')),
  at(2200, lamp('v', 'brake', 2600)),
  at(0, drive('truck', truckPath, 6000, 'linear')),
  at(0, blink('truck', 'beacon', 6000)),
  at(2000, set('siren', true)),
  at(3600, set('note', true)),
  at(4900, drive('v', vGo, 2100, 'easeIn')),
  at(7300, set('end', true)),
] as const;

/** V is on a priority road (AB6) but still yields to the emergency vehicle announcing itself. */
export default function PrioritesPompiersAb6({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const siren = useValue(tl, 'siren', false);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={282} y={10} width={70} height={42} color="#d8c9b8" />
      <Building x={282} y={192} width={70} height={40} color="#cfd6dc" />
      <Building x={10} y={190} width={80} height={42} />
      <Tree x={118} y={74} size={0.8} />
      <Tree x={240} y={30} size={0.9} />
      <Road layout="cross" />
      <Sign x={98} y={166} shape="triangle" inverted size={24} />
      <Sign x={262} y={74} shape="triangle" inverted size={24} />
      <DiamondSign x={228} y={204} size={28} />
      <Actor id="truck" initial={startPose(truckPath)}>
        <Vehicle kind="truck" signals={{ beacon: false }} />
        <rect x={-31} y={-8.5} width={30} height={17} rx={2} fill="#ff4b4b" stroke="#d33a3a" strokeWidth={1} data-testid="fire-body" />
        <rect x={-29} y={-1.2} width={26} height={2.4} fill={palette.white} />
        {siren && <Waves />}
      </Actor>
      <Actor id="v" initial={startPose(vApp)}>
        <MeCar />
      </Actor>
      <Caption x={82} y={10} lines={['Prioritaire, mais je', 'cède aux pompiers']} visible={note} />
    </SceneFrame>
  );
}
