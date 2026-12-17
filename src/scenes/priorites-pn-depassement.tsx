import type { ReactNode } from 'react';
import {
  Actor, blink, drive, par, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, ForbiddenPass, MeCar, RealSign } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Tracteur lent avant un passage à niveau sans barrière',
  desc:
    "Vue de dessus : votre voiture bleue suit un tracteur à 30 m d'un passage à niveau sans barrière ; la route est droite et dégagée, aucun train n'est visible.",
} as const;

const RAIL_X = [262, 278] as const;
const vPath = polyline([[30, 135], [112, 135]]);
const tractor = polyline([[170, 135], [195, 135]]);

const STEPS = [
  par(
    drive('a', tractor, 6000, 'linear'),
    drive('v', vPath, 3000, 'easeOut'),
    seq(wait(3000), blink('v', 'left', 3000)),
    seq(wait(3400), set('step', 1), wait(2600)),
  ),
] as const;

function Crossing(): ReactNode {
  return (
    <g data-testid="level-crossing">
      {Array.from({ length: 26 }, (_, i) => (
        <line key={i} x1={256} y1={4 + i * 9.2} x2={284} y2={4 + i * 9.2} stroke="#6b5a45" strokeWidth={3} />
      ))}
      {RAIL_X.map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={240} stroke="#9aa0a8" strokeWidth={2.4} />
      ))}
    </g>
  );
}

function SaintAndrewCross({ x, y }: { x: number; y: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="saint-andrew-cross">
      <rect x={-1} y={0} width={2} height={14} fill={palette.gray} />
      <g transform="rotate(45)"><rect x={-15} y={-3.5} width={30} height={7} rx={1.5} fill={palette.white} stroke={palette.red} strokeWidth={1.6} /></g>
      <g transform="rotate(-45)"><rect x={-15} y={-3.5} width={30} height={7} rx={1.5} fill={palette.white} stroke={palette.red} strokeWidth={1.6} /></g>
    </g>
  );
}

/** A level crossing without gates: overtaking is forbidden on the approach. */
export default function PrioritesPnDepassement({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={50} />
      <Tree x={150} y={40} size={0.9} />
      <Tree x={320} y={50} size={1.1} />
      <Tree x={330} y={210} size={0.9} />
      <Road layout="straight" />
      <Crossing />
      <SaintAndrewCross x={298} y={158} />
      <RealSign code="A8" x={240} y={184} size={28} />
      <Actor id="a" initial={startPose(tractor)}>
        <Vehicle kind="tractor" color={palette.green} />
      </Actor>
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <Dim from={[130, 160]} to={[RAIL_X[0], 160]} label="30 m" />
      <ForbiddenPass from={[112, 112]} to={[236, 112]} lift={24} visible={step >= 1} />
      <Caption x={105} y={184} width={190} lines={['Pas de dépassement à la', "traversée d'une voie ferrée", 'sans barrière']} tone="bad" visible={step >= 1} />
    </SceneFrame>
  );
}
