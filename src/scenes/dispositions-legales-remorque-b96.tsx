import type { ReactNode } from 'react';
import { Actor, laneCoord, par, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, drive } from './kit';
import { Caption, Tag } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Voiture et caravane, ensemble de 3 900 kg';
const DESC = "Vue de dessus d'une route : une voiture avec caravane attelée, pancarte indiquant PTAC voiture 2 000 kg et PTAC caravane 1 900 kg.";

const Y = laneCoord('E');
const DRIVE_MS = 6000;
const CAR_LEN = 36;
const CARAVAN_LEN = 58;
const HITCH = 10;
/** Distance between the car centre and the caravan centre. */
const OFFSET = CAR_LEN / 2 + HITCH + CARAVAN_LEN / 2;

const carPath = polyline([[96, Y], [300, Y]]);
const caravanPath = polyline([[96 - OFFSET, Y], [300 - OFFSET, Y]]);
const totalPath = polyline([[96 - OFFSET / 2 - 4, Y], [300 - OFFSET / 2 - 4, Y]]);

const STEPS = [
  par(
    drive('car', carPath, DRIVE_MS, 'linear'),
    drive('caravan', caravanPath, DRIVE_MS, 'linear'),
    drive('total', totalPath, DRIVE_MS, 'linear'),
    seq(wait(1800), set('total', true), wait(1900), set('sum', true)),
  ),
  wait(300),
] as const;

function Caravan(): ReactNode {
  return (
    <g data-testid="caravan">
      <line x1={CARAVAN_LEN / 2} y1={0} x2={CARAVAN_LEN / 2 + HITCH} y2={0} stroke="#7d848e" strokeWidth={2.4} />
      <rect x={-CARAVAN_LEN / 2} y={-9.5} width={CARAVAN_LEN} height={19} rx={6} fill="#ffffff" stroke="#c9ced6" strokeWidth={1.6} />
      <rect x={-CARAVAN_LEN / 2 + 5} y={-6} width={CARAVAN_LEN - 24} height={12} rx={3} fill="#e8eef5" />
      <line x1={-CARAVAN_LEN / 2 + 8} y1={0} x2={CARAVAN_LEN / 2 - 22} y2={0} stroke="#c9ced6" strokeWidth={1.2} />
      <circle cx={-CARAVAN_LEN / 2 + 1.5} cy={-6.5} r={1.7} fill="#ff4b4b" />
      <circle cx={-CARAVAN_LEN / 2 + 1.5} cy={6.5} r={1.7} fill="#ff4b4b" />
    </g>
  );
}

/** Car (PTAC 2 000 kg) + caravan (PTAC 1 900 kg): the two weights add up to 3 900 kg. */
export default function DispositionsLegalesRemorqueB96({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const total = useValue(tl, 'total', false);
  const sum = useValue(tl, 'sum', false);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <Tree x={30} y={190} />
      <Tree x={110} y={196} size={0.8} />
      <Tree x={300} y={192} size={0.9} />
      <Road layout="straight" />
      <Actor id="caravan" initial={startPose(caravanPath)}>
        <Caravan />
        <Tag x={-12} y={-40} lines={['PTAC', '1 900 kg']} />
      </Actor>
      <Actor id="car" initial={startPose(carPath)}>
        <Vehicle kind="car" color="#ffffff" />
        <Tag x={12} y={-40} lines={['PTAC', '2 000 kg']} />
      </Actor>
      <Actor id="total" initial={startPose(totalPath)}>
        <Tag x={0} y={-72} lines={['3 900 kg']} fontSize={15} fill="#58cc02" stroke="#43a302" textColor="#ffffff" visible={total} />
      </Actor>
      <Caption text="2 000 + 1 900 = 3 900 kg" visible={sum} />
    </SceneFrame>
  );
}
