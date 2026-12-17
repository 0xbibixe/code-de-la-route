import type { ReactNode } from 'react';
import { Actor, at, blink, drive, laneCoord, polyline, Road, SceneFrame, set, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { BeaconGlow, Caption, NightOverlay, Officer, Person, Tag, useAmbient } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Rétention du permis après un contrôle à 0,9 g/l';
const DESC = "Vue de dessus d'un contrôle : un gendarme retient le permis d'un conducteur dont l'éthylomètre indique 0,9.";

const CAR_Y = laneCoord('E');
const PEOPLE_Y = 108;
const DRIVER_X = 200;
const OFFICER_X = 250;
const PERSON = 1.9;
const HAND = { x: OFFICER_X - 17, y: PEOPLE_Y - 2.5 };
const TOTAL_MS = 6400;
const POUCH = { x: OFFICER_X + 4, y: PEOPLE_Y + 24 };

const handOver = polyline([[DRIVER_X + 14, PEOPLE_Y + 1], [HAND.x, HAND.y]]);
const intoPouch = polyline([[HAND.x, HAND.y], [POUCH.x, POUCH.y - 4]]);

const STEPS = [
  at(0, blink('police', 'beacon', TOTAL_MS)),
  at(0, set('reading', true)),
  at(1000, drive('card', handOver, 1300, 'easeInOut')),
  at(2900, drive('card', intoPouch, 900, 'easeInOut')),
  at(4000, set('kept', true)),
  at(TOTAL_MS, wait(0)),
] as const;

/** Driving licence card. */
function Card(): ReactNode {
  return (
    <g data-testid="licence">
      <rect x={-8} y={-5.5} width={16} height={11} rx={2} fill="#f7c6d9" stroke="#d98aa8" strokeWidth={1} />
      <rect x={-6} y={-3.4} width={5} height={6} rx={1} fill="#ffffff" />
      <line x1={0} y1={-2} x2={6} y2={-2} stroke="#d98aa8" strokeWidth={1.2} />
      <line x1={0} y1={1} x2={6} y2={1} stroke="#d98aa8" strokeWidth={1.2} />
    </g>
  );
}

/** Night checkpoint, 0.9 g/l: the driver hands over the licence, the officer keeps it in a pouch. */
export default function DispositionsLegalesRetentionPermis({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const reading = useValue(tl, 'reading', false);
  const kept = useValue(tl, 'kept', false);
  const glow = useAmbient(playing);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl} background="#7da35a">
      <Tree x={40} y={200} />
      <Tree x={300} y={196} size={0.9} />
      <Tree x={110} y={50} size={0.9} />
      <Road layout="straight" />
      <NightOverlay />
      <BeaconGlow x={96} y={CAR_Y} active={glow} />
      <Actor id="police" initial={{ x: 96, y: CAR_Y, angle: 0 }}>
        <Vehicle kind="car" color="#2b4a8a" signals={{ beacon: false }} />
      </Actor>
      <Actor id="grey" initial={{ x: 212, y: CAR_Y, angle: 0 }}>
        <Vehicle kind="car" color="#9aa1ab" />
      </Actor>
      <Actor id="driver" initial={{ x: DRIVER_X, y: PEOPLE_Y, angle: 0 }}>
        <Person color="#1cb0f6" scale={PERSON} />
      </Actor>
      <Actor id="officer" initial={{ x: OFFICER_X, y: PEOPLE_Y, angle: 180 }}>
        <Officer size={PERSON} />
      </Actor>
      <g transform={`translate(${POUCH.x} ${POUCH.y})`} data-testid="pouch">
        <rect x={-13} y={-9} width={26} height={18} rx={3} fill="#ffc800" stroke="#d9a900" strokeWidth={1.4} />
      </g>
      <Actor id="card" initial={{ x: DRIVER_X + 14, y: PEOPLE_Y + 1, angle: 0 }}>
        <Card />
      </Actor>
      <g transform={`translate(${POUCH.x} ${POUCH.y + 3})`}>
        <rect x={-13} y={-6} width={26} height={9} rx={3} fill="#ffc800" stroke="#d9a900" strokeWidth={1.4} />
      </g>
      <Tag x={228} y={52} lines={['0,9 g/l']} fontSize={26} fill="#2b2f36" stroke="#ff4b4b" textColor="#ff4b4b" minWidth={130} visible={reading} />
      <Tag x={OFFICER_X + 4} y={168} lines={['Permis retenu']} fill="#ffc800" stroke="#d9a900" visible={kept} />
      <Caption text="Rétention du permis" />
    </SceneFrame>
  );
}
