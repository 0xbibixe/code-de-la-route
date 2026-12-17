import { Actor, Bubble, drive, fade, laneCoord, par, polyline, Road, SceneFrame, set, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Officer, Person } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Contrôle routier, carte grise absente';
const DESC = "Vue de dessus d'un contrôle de gendarmerie : le conducteur fouille sa boîte à gants et indique qu'il n'a pas sa carte grise.";

const CAR_X = 210;
const CAR_Y = laneCoord('E');
const SEAT = { x: CAR_X + 3, y: CAR_Y - 4.5 };
const GLOVE_BOX = { x: CAR_X + 6, y: CAR_Y + 3.5 };
const lean = polyline([[SEAT.x, SEAT.y], [GLOVE_BOX.x, GLOVE_BOX.y]]);
const leanBack = polyline([[GLOVE_BOX.x, GLOVE_BOX.y], [SEAT.x, SEAT.y]]);

const STEPS = [
  set('ask', true),
  wait(500),
  drive('driver', lean, 1000, 'easeInOut'),
  wait(500),
  drive('driver', leanBack, 900, 'easeInOut'),
  par(set('hands', true), fade('hands', 1, 300)),
  wait(2100),
] as const;

/** The driver searches the glove box, then shows empty hands: the registration papers are missing. */
export default function DispositionsLegalesControleCarteGrise({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const ask = useValue(tl, 'ask', false);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <Tree x={40} y={200} />
      <Tree x={310} y={196} size={0.9} />
      <Tree x={120} y={50} size={0.9} />
      <Road layout="straight" />
      <Actor id="gendarmerie" initial={{ x: 96, y: CAR_Y, angle: 0 }}>
        <Vehicle kind="car" color="#2b4a8a" />
      </Actor>
      <Actor id="car" initial={{ x: CAR_X, y: CAR_Y, angle: 0 }}>
        <Vehicle kind="car" color="#9aa1ab" />
        <rect x={-8} y={-8} width={20} height={16} rx={5} fill="#ffffff" opacity={0.3} />
      </Actor>
      <Actor id="driver" initial={{ ...SEAT, angle: 0 }}>
        <Person color="#1cb0f6" scale={1.2} />
      </Actor>
      <Actor id="hands" initial={{ x: SEAT.x + 5, y: SEAT.y, angle: 0 }} initialOpacity={0}>
        <line x1={0} y1={-3} x2={2} y2={-8} stroke="#1cb0f6" strokeWidth={2.2} strokeLinecap="round" />
        <line x1={0} y1={3} x2={2} y2={8} stroke="#1cb0f6" strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={2} cy={-8} r={2.5} fill="#f2c9a0" />
        <circle cx={2} cy={8} r={2.5} fill="#f2c9a0" />
        <path d="M3 -9 Q6 -7 3 -5 M3 5 Q6 7 3 9" fill="none" stroke="#ffffff" strokeWidth={1} />
      </Actor>
      <Actor id="gendarme" initial={{ x: CAR_X + 34, y: 108, angle: 180 }}>
        <Officer size={1.8} />
      </Actor>
      <Bubble x={CAR_X + 34} y={96} lines={['Carte grise ?']} width={84} visible={ask} />
      <Caption text="Carte grise oubliée à la maison" />
    </SceneFrame>
  );
}
