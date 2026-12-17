import type { ReactNode } from 'react';
import { Actor, Building, drive, laneCoord, polyline, Road, SceneFrame, startPose, Tree, useTimeline, Vehicle } from './kit';
import { Caption, Sidewalks } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Conducteur avec oreillette';
const DESC = "Vue de dessus d'une voiture roulant en ville : le conducteur porte une oreillette à l'oreille droite et parle.";

const Y = laneCoord('E');
const car = polyline([[44, Y], [296, Y]]);
const STEPS = [drive('car', car, 6000, 'linear')] as const;

/** Zoom on the driver's head, seen from above: the right ear (south side) carries an earpiece. */
function Zoom(): ReactNode {
  return (
    <g transform="translate(0 -66)" data-testid="zoom-bubble">
      <line x1={0} y1={34} x2={0} y2={52} stroke="#58cc02" strokeWidth={2.4} strokeDasharray="4 3" />
      <circle r={37} fill="#ffffff" stroke="#58cc02" strokeWidth={3} />
      <circle cx={0} cy={-15} r={3.6} fill="#f2c9a0" />
      <circle cx={0} cy={15} r={3.6} fill="#f2c9a0" />
      <circle r={15} fill="#5a3519" />
      <path d="M13 -3.5 L20 0 L13 3.5 Z" fill="#f2c9a0" />
      <circle cx={0} cy={20.5} r={4.6} fill="#ffffff" stroke="#4b4b4b" strokeWidth={1.6} />
      <path d="M-7 25 Q0 30 7 25" fill="none" stroke="#1cb0f6" strokeWidth={1.8} strokeLinecap="round" />
      <path d="M-11 28.5 Q0 36 11 28.5" fill="none" stroke="#1cb0f6" strokeWidth={1.8} strokeLinecap="round" opacity={0.6} />
      <g transform="translate(20 -17)">
        <ellipse rx={13} ry={9} fill="#1cb0f6" />
        <polygon points="-6,6 -9,13 0,8" fill="#1cb0f6" />
        {[-6, 0, 6].map((dx) => (
          <circle key={dx} cx={dx} cy={0} r={1.8} fill="#ffffff" />
        ))}
      </g>
    </g>
  );
}

/** A grey car in town; a bubble zooms on the driver wearing an earpiece while talking. */
export default function DispositionsLegalesEcouteurs({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl} background="#cfd6dc">
      <Building x={14} y={176} width={84} height={50} color="#d8c9b8" />
      <Building x={116} y={176} width={96} height={50} color="#cfd6dc" />
      <Building x={236} y={176} width={110} height={50} color="#e6d5c3" />
      <Building x={14} y={6} width={92} height={30} color="#cfd6dc" />
      <Building x={250} y={6} width={96} height={30} color="#d8c9b8" />
      <Sidewalks />
      <Tree x={140} y={80} size={0.8} />
      <Road layout="straight" />
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#9aa1ab" />
        <rect x={-8} y={-8} width={20} height={16} rx={5} fill="#ffffff" opacity={0.3} />
        <circle cx={3} cy={-4.5} r={3.4} fill="#5a3519" />
        <circle cx={3} cy={-0.6} r={1.5} fill="#ffffff" />
        <Zoom />
      </Actor>
      <Caption text="Écouteur à l'oreille" />
    </SceneFrame>
  );
}
