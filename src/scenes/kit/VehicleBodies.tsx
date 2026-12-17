import type { ReactNode } from 'react';
import { palette, shade } from './theme';
import type { VehicleKind } from './vehicleSpecs';
import { VEHICLE_SPECS } from './vehicleSpecs';

const GLASS = '#d4effc';

interface BodyProps {
  readonly color: string;
}

function Wheels({ width, positions }: { width: number; positions: readonly number[] }): ReactNode {
  return (
    <g fill={palette.ink}>
      {positions.map((p) => (
        <g key={p}>
          <rect x={p - 3} y={-width / 2 - 1.2} width={6} height={2.6} rx={1} />
          <rect x={p - 3} y={width / 2 - 1.4} width={6} height={2.6} rx={1} />
        </g>
      ))}
    </g>
  );
}

function Car({ color }: BodyProps): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS.car;
  return (
    <g>
      <Wheels width={W} positions={[-L * 0.3, L * 0.3]} />
      <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={5} fill={color} />
      <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={5} fill="none" stroke={shade(color, 0.25)} strokeWidth={1} />
      <path d={`M${L * 0.14} ${-W / 2 + 2} L${L * 0.3} ${-W / 2 + 3.2} L${L * 0.3} ${W / 2 - 3.2} L${L * 0.14} ${W / 2 - 2} Z`} fill={GLASS} />
      <rect x={-L * 0.28} y={-W / 2 + 2} width={L * 0.4} height={W - 4} rx={3} fill={shade(color, 0.12)} />
      <path d={`M${-L * 0.3} ${-W / 2 + 3} L${-L * 0.4} ${-W / 2 + 4} L${-L * 0.4} ${W / 2 - 4} L${-L * 0.3} ${W / 2 - 3} Z`} fill={GLASS} />
    </g>
  );
}

function Van({ color }: BodyProps): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS.van;
  return (
    <g>
      <Wheels width={W} positions={[-L * 0.28, L * 0.3]} />
      <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={4} fill={color} stroke={shade(color, 0.25)} />
      <path d={`M${L * 0.22} ${-W / 2 + 2} L${L * 0.38} ${-W / 2 + 3.4} L${L * 0.38} ${W / 2 - 3.4} L${L * 0.22} ${W / 2 - 2} Z`} fill={GLASS} />
      <rect x={-L / 2 + 2} y={-W / 2 + 2} width={L * 0.62} height={W - 4} rx={2} fill={shade(color, 0.1)} />
    </g>
  );
}

function Truck({ color }: BodyProps): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS.truck;
  const cab = 16;
  return (
    <g>
      <Wheels width={W} positions={[-L * 0.32, -L * 0.18, L * 0.3]} />
      <rect x={-L / 2} y={-W / 2 + 0.5} width={L - cab - 2} height={W - 1} rx={2} fill={palette.grayLight} stroke={palette.gray} />
      <rect x={-L / 2 + 3} y={-W / 2 + 3} width={L - cab - 8} height={W - 6} rx={1} fill={palette.white} opacity={0.7} />
      <rect x={L / 2 - cab} y={-W / 2} width={cab} height={W} rx={4} fill={color} stroke={shade(color, 0.25)} />
      <path d={`M${L / 2 - 5} ${-W / 2 + 2} L${L / 2 - 2} ${-W / 2 + 3.4} L${L / 2 - 2} ${W / 2 - 3.4} L${L / 2 - 5} ${W / 2 - 2} Z`} fill={GLASS} />
    </g>
  );
}

function Bus({ color }: BodyProps): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS.bus;
  return (
    <g>
      <Wheels width={W} positions={[-L * 0.3, L * 0.3]} />
      <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={5} fill={color} stroke={shade(color, 0.25)} />
      <rect x={-L / 2 + 4} y={-W / 2 + 3} width={L - 14} height={W - 6} rx={2} fill={shade(color, 0.14)} />
      {[-0.3, -0.1, 0.1, 0.3].map((k) => (
        <rect key={k} x={L * k - 3} y={-2.4} width={6} height={4.8} rx={1} fill={shade(color, 0.3)} />
      ))}
      <path d={`M${L / 2 - 8} ${-W / 2 + 2} L${L / 2 - 3} ${-W / 2 + 3.4} L${L / 2 - 3} ${W / 2 - 3.4} L${L / 2 - 8} ${W / 2 - 2} Z`} fill={GLASS} />
    </g>
  );
}

function Ambulance({ color }: BodyProps): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS.ambulance;
  return (
    <g>
      <Wheels width={W} positions={[-L * 0.28, L * 0.3]} />
      <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={4} fill={color} stroke={palette.gray} />
      <rect x={-L / 2} y={-1.6} width={L} height={3.2} fill={palette.red} />
      <path d={`M${L * 0.22} ${-W / 2 + 2} L${L * 0.38} ${-W / 2 + 3.4} L${L * 0.38} ${W / 2 - 3.4} L${L * 0.22} ${W / 2 - 2} Z`} fill={GLASS} />
      <path d="M-8 -1 H-4 V-5 H-1 V-1 H3 V2 H-1 V6 H-4 V2 H-8 Z" fill={palette.red} transform="translate(-2 0) scale(0.8)" />
    </g>
  );
}

function Tram({ color }: BodyProps): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS.tram;
  const half = L / 2 - 1;
  return (
    <g>
      <rect x={-L / 2} y={-W / 2} width={half} height={W} rx={5} fill={color} stroke={palette.gray} />
      <rect x={1} y={-W / 2} width={half} height={W} rx={5} fill={color} stroke={palette.gray} />
      <rect x={-L / 2 + 3} y={-W / 2 + 3} width={L - 6} height={W - 6} rx={2} fill="#c8e7f7" opacity={0.7} />
      <rect x={-L / 2} y={-1.4} width={L} height={2.8} fill={palette.blue} />
      <path d={`M${L / 2 - 8} ${-W / 2 + 2} L${L / 2 - 2} ${-W / 2 + 3.4} L${L / 2 - 2} ${W / 2 - 3.4} L${L / 2 - 8} ${W / 2 - 2} Z`} fill={GLASS} />
      <path d="M-8 -5 L0 0 L-8 5" fill="none" stroke={palette.ink} strokeWidth={1.4} />
    </g>
  );
}

function Tractor({ color }: BodyProps): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS.tractor;
  return (
    <g>
      <rect x={-L * 0.42} y={-W / 2} width={9} height={W} rx={2.5} fill={palette.ink} />
      <rect x={L * 0.2} y={-W / 2 + 3} width={6} height={W - 6} rx={2} fill={palette.ink} />
      <rect x={-L / 2 + 8} y={-W / 2 + 4} width={L - 8} height={W - 8} rx={3} fill={color} stroke={shade(color, 0.25)} />
      <rect x={-L * 0.2} y={-W / 2 + 4.5} width={10} height={W - 9} rx={2} fill={GLASS} stroke={shade(color, 0.25)} />
    </g>
  );
}

function Rider({ x = 0, helmet }: { x?: number; helmet: string }): ReactNode {
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx={0} cy={0} rx={3} ry={4.2} fill={palette.ink} />
      <circle cx={1} cy={0} r={2.6} fill={helmet} stroke={shade(helmet, 0.3)} strokeWidth={0.8} />
    </g>
  );
}

function TwoWheeler({ color, kind }: BodyProps & { kind: 'moto' | 'bike' | 'scooter' }): ReactNode {
  const { length: L, width: W } = VEHICLE_SPECS[kind];
  const wheel = kind === 'bike' ? 1.2 : 2.6;
  return (
    <g>
      <rect x={-L / 2} y={-wheel / 2} width={3.6} height={wheel} rx={0.8} fill={palette.ink} />
      <rect x={L / 2 - 3.6} y={-wheel / 2} width={3.6} height={wheel} rx={0.8} fill={palette.ink} />
      {kind !== 'bike' && <rect x={-L / 2 + 3} y={-W / 2 + 1.8} width={L - 8} height={W - 3.6} rx={2.4} fill={color} stroke={shade(color, 0.25)} />}
      {kind === 'bike' && <line x1={-L / 2 + 2} y1={0} x2={L / 2 - 2} y2={0} stroke={color} strokeWidth={1.6} />}
      <line x1={L / 2 - 5} y1={-W / 2} x2={L / 2 - 5} y2={W / 2} stroke={palette.ink} strokeWidth={1.4} strokeLinecap="round" />
      <Rider x={kind === 'bike' ? -0.5 : -1} helmet={kind === 'bike' ? palette.gold : palette.white} />
    </g>
  );
}

export function VehicleBody({ kind, color }: { kind: VehicleKind; color: string }): ReactNode {
  switch (kind) {
    case 'car':
      return <Car color={color} />;
    case 'van':
      return <Van color={color} />;
    case 'truck':
      return <Truck color={color} />;
    case 'bus':
      return <Bus color={color} />;
    case 'ambulance':
      return <Ambulance color={color} />;
    case 'tram':
      return <Tram color={color} />;
    case 'tractor':
      return <Tractor color={color} />;
    case 'moto':
    case 'scooter':
    case 'bike':
      return <TwoWheeler color={color} kind={kind} />;
  }
}
