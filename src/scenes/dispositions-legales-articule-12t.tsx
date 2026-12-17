import type { ReactNode } from 'react';
import { Actor, drive, laneCoord, par, polyline, Road, SceneFrame, startPose, Tree, useTimeline, Vehicle } from './kit';
import { Caption } from './dispositions-legales/shared';
import { FONT_FAMILY } from './kit';
import type { SceneProps } from './types';

const TITLE = 'Camion articulé de plus de 12 tonnes';
const DESC = "Vue de dessus d'une route ordinaire à double sens : un camion articulé de 18 tonnes roule suivi d'une voiture.";

const Y = laneCoord('E');
const DRIVE_MS = 7000;
const truck = polyline([[130, Y], [300, Y]]);
const follower = polyline([[23, Y], [193, Y]]);
const STEPS = [par(drive('truck', truck, DRIVE_MS, 'linear'), drive('car', follower, DRIVE_MS, 'linear'))] as const;

/** Tractor unit + semi-trailer (88 long), trailer labelled with the weight. */
function ArticulatedTruck(): ReactNode {
  return (
    <g data-testid="articulated-truck">
      <rect x={-44} y={-10} width={60} height={20} rx={3} fill="#e5e5e5" stroke="#afafaf" strokeWidth={1.6} />
      {[-30, -16, -2].map((x) => (
        <line key={x} x1={x} y1={-9} x2={x} y2={9} stroke="#c9ced6" strokeWidth={1.2} />
      ))}
      <rect x={16} y={-3} width={5} height={6} fill="#7d848e" />
      <rect x={20} y={-9.5} width={24} height={19} rx={5} fill="#ff4b4b" stroke="#d33a3a" strokeWidth={1.4} />
      <rect x={34} y={-7} width={7} height={14} rx={2} fill="#bfe6fb" />
      <circle cx={42} cy={-6} r={1.4} fill="#ffc800" />
      <circle cx={42} cy={6} r={1.4} fill="#ffc800" />
      <text x={-14} y={0.5} textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={800} fill="#4b4b4b" fontFamily={FONT_FAMILY}>
        18 t
      </text>
    </g>
  );
}

/** An 18 t articulated lorry on an ordinary road, a grey car following at a distance. */
export default function DispositionsLegalesArticule12t({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <Tree x={30} y={188} />
      <Tree x={140} y={198} size={0.8} />
      <Tree x={250} y={190} size={0.9} />
      <Tree x={70} y={44} size={0.9} />
      <Tree x={300} y={50} />
      <Road layout="straight" />
      <Actor id="car" initial={startPose(follower)}>
        <Vehicle kind="car" color="#9aa1ab" />
      </Actor>
      <Actor id="truck" initial={startPose(truck)}>
        <ArticulatedTruck />
      </Actor>
      <Caption text="Route ordinaire, hors agglomération" />
    </SceneFrame>
  );
}
