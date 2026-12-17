import type { ReactNode } from 'react';
import { Actor, Building, Crosswalk, drive, laneCoord, polyline, Road, SceneFrame, Sign, startPose, Tree, useTimeline, Vehicle } from './kit';
import { Caption, Rain, Sidewalks, useAmbient } from './dispositions-legales/shared';
import { FONT_FAMILY } from './kit';
import type { SceneProps } from './types';

const TITLE = "Traversée d'agglomération sous la pluie";
const DESC = "Vue de dessus d'une rue d'agglomération sous la pluie : une voiture rouge entre dans une ville, panneau d'entrée d'agglomération visible.";

const Y = laneCoord('E');
const car = polyline([[24, Y], [318, Y]]);
const STEPS = [drive('car', car, 6000, 'linear')] as const;

/** EB10 entry panel: white board, red border, town name. */
function EntryPanel({ x, y }: { x: number; y: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="eb10">
      <rect x={-1} y={9} width={2} height={9} fill="#afafaf" />
      <rect x={-22} y={-9} width={44} height={19} rx={3} fill="#ffffff" stroke="#ff4b4b" strokeWidth={2.4} />
      <text x={0} y={1} textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={800} fill="#2b2f36" fontFamily={FONT_FAMILY}>
        VILLE
      </text>
    </g>
  );
}

function BusStop(): ReactNode {
  return (
    <g data-testid="bus-stop">
      <rect x={288} y={153} width={38} height={14} rx={3} fill="#bfe6fb" stroke="#1cb0f6" strokeWidth={1.6} />
      <rect x={291} y={162} width={32} height={3} rx={1} fill="#1899d6" />
      <Sign x={274} y={158} shape="square" label="BUS" size={26} />
    </g>
  );
}

function Bakery(): ReactNode {
  return (
    <g data-testid="bakery">
      <Building x={98} y={176} width={100} height={50} color="#f1d3a5" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={98 + i * 10} y={172} width={10} height={8} fill={i % 2 === 0 ? '#ff4b4b' : '#ffffff'} />
      ))}
      <text x={148} y={208} textAnchor="middle" fontSize={11} fontWeight={800} fill="#4b4b4b" fontFamily={FONT_FAMILY}>
        Boulangerie
      </text>
    </g>
  );
}

/** A red car enters a town in the rain: entry panel, bakery, crosswalk, bus stop. */
export default function DispositionsLegalesAggloPluie({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const rain = useAmbient(playing);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl} background="#cfd6dc">
      <Building x={14} y={28} width={86} height={38} color="#d8c9b8" />
      <Building x={112} y={28} width={96} height={38} color="#cfd6dc" />
      <Building x={226} y={28} width={118} height={38} color="#e6d5c3" />
      <Building x={14} y={176} width={74} height={50} color="#d8c9b8" />
      <Building x={214} y={176} width={130} height={50} color="#cfd6dc" />
      <Sidewalks />
      <Bakery />
      <Tree x={206} y={80} size={0.8} />
      <Road layout="straight" />
      <Crosswalk x={236} y={120} />
      <BusStop />
      <EntryPanel x={60} y={158} />
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Rain active={rain} />
      <Caption text="Il pleut – limite ?" y={13} />
    </SceneFrame>
  );
}
