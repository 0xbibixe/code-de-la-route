import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { FONT_FAMILY } from './kit';
import { SceneFrame, set, useTimeline, useValue, wait } from './kit';
import { Belt, CabinShell, Caption, Person, ScrollRoad, Seat, Tag, useAmbient } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Trois enfants dans une voiture à cinq places';
const DESC = "Vue de dessus d'une voiture à 5 places : trois enfants à l'arrière dans des sièges adaptés, un enfant de 9 ans assis à l'avant à côté du conducteur.";

const DRIVER = { x: 212, y: 96 };
const FRONT_CHILD = { x: 212, y: 144 };
const REAR_NORTH = { x: 150, y: 88 };
const REAR_MIDDLE = { x: 150, y: 120 };
const REAR_SOUTH = { x: 150, y: 152 };
const CHILD_SCALE = 1.6;

const STEPS = [wait(1100), set('roll', true), wait(3900)] as const;

/** Child seat shell around the rear occupant. */
function ChildSeat({ x, y, color }: { x: number; y: number; color: string }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="child-seat">
      <rect x={-12} y={-11} width={22} height={22} rx={7} fill={color} stroke="#1899d6" strokeWidth={1.6} />
      <rect x={-12} y={-11} width={7} height={22} rx={3} fill="#1899d6" />
    </g>
  );
}

/** Cut-away: 9-year-old in the front seat (seat belt only), two smaller children in child seats behind. */
export default function DispositionsLegalesEnfantsAvant({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const roll = useValue(tl, 'roll', false);
  const ambient = useAmbient(playing);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <ScrollRoad active={ambient && roll} />
      <CabinShell />
      <Seat x={DRIVER.x} y={DRIVER.y} />
      <Seat x={FRONT_CHILD.x} y={FRONT_CHILD.y} />
      <Seat x={REAR_NORTH.x} y={REAR_NORTH.y} />
      <Seat x={REAR_MIDDLE.x} y={REAR_MIDDLE.y} />
      <Seat x={REAR_SOUTH.x} y={REAR_SOUTH.y} />
      <rect x={REAR_MIDDLE.x - 11} y={REAR_MIDDLE.y - 10} width={22} height={20} rx={6} fill="none" stroke="#6f7783" strokeWidth={1.4} strokeDasharray="3 3" />
      <ChildSeat x={REAR_NORTH.x} y={REAR_NORTH.y} color="#bfe6fb" />
      <ChildSeat x={REAR_SOUTH.x} y={REAR_SOUTH.y} color="#ffe28a" />
      <g transform={`translate(${DRIVER.x} ${DRIVER.y})`}>
        <Person color="#1cb0f6" scale={2} />
      </g>
      <g transform={`translate(${FRONT_CHILD.x} ${FRONT_CHILD.y})`}>
        <Person color="#ff9600" hair="#7a4b2a" scale={CHILD_SCALE} />
      </g>
      <g transform={`translate(${REAR_NORTH.x} ${REAR_NORTH.y})`}>
        <Person color="#ce82ff" hair="#2b2f36" scale={1.4} />
      </g>
      <g transform={`translate(${REAR_SOUTH.x} ${REAR_SOUTH.y})`}>
        <Person color="#58cc02" hair="#a8742a" scale={1.2} />
      </g>
      <Belt x={DRIVER.x} y={DRIVER.y} ry={12.4} fastened active={false} />
      <Belt x={FRONT_CHILD.x} y={FRONT_CHILD.y} ry={6.2 * CHILD_SCALE} fastened active={false} />
      <motion.circle
        cx={FRONT_CHILD.x}
        cy={FRONT_CHILD.y}
        r={19}
        fill="none"
        stroke="#ff4b4b"
        strokeWidth={3}
        initial={{ opacity: 1 }}
        animate={ambient ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
        transition={ambient ? { duration: 1.1, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
      />
      <text x={REAR_MIDDLE.x} y={REAR_MIDDLE.y} textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={800} fill="#4b4b4b" fontFamily={FONT_FAMILY}>
        libre
      </text>
      <Tag x={FRONT_CHILD.x} y={198} lines={['9 ans']} fill="#ff9600" stroke="#d97e00" textColor="#ffffff" minWidth={56} />
      <Tag x={REAR_NORTH.x} y={46} lines={['6 ans']} minWidth={56} />
      <Tag x={REAR_SOUTH.x} y={198} lines={['4 ans']} minWidth={56} />
      <Caption text="Enfant de 9 ans sur le siège avant" y={225} />
    </SceneFrame>
  );
}
