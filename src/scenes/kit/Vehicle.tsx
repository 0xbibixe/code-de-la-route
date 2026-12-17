import type { ReactNode } from 'react';
import type { Pose } from './path';
import { BeaconArt } from './peopleArt';
import { palette } from './theme';
import { VehicleBody } from './VehicleBodies';
import { VEHICLE_SPECS, type VehicleKind, type VehicleSignals } from './vehicleSpecs';

export interface VehicleProps {
  readonly kind: VehicleKind;
  /** Body colour (defaults to the kind's colour). */
  readonly color?: string;
  /** Static signals. Animate them from a timeline with `blink` / `lamp` steps inside an <Actor>. */
  readonly signals?: VehicleSignals;
  /** Optional placement for static use; inside <Actor> leave it out (the Actor moves it). */
  readonly pose?: Pose;
  /** Accessible label (optional; scenes describe themselves via title/desc). */
  readonly label?: string;
}

function Lamp({ name, x, y, r = 2, color, on }: { name: 'left' | 'right' | 'brake' | 'beacon'; x: number; y: number; r?: number; color: string; on: boolean }): ReactNode {
  if (name === 'beacon') {
    return (
      <g data-lamp={name} style={{ opacity: on ? 1 : 0 }} transform={`translate(${x} ${y}) scale(${r / 2.6})`}>
        <BeaconArt color={color} />
      </g>
    );
  }
  return (
    <g data-lamp={name} style={{ opacity: on ? 1 : 0 }}>
      <circle cx={x} cy={y} r={r * 1.9} fill={color} opacity={0.35} />
      <circle cx={x} cy={y} r={r} fill={color} />
    </g>
  );
}

/**
 * Top-down vehicle facing east (+x), centred on its origin. Lamps carry `data-lamp` so an Actor
 * can light them from the timeline (`blink(id, 'left', ms)`, `lamp(id, 'brake', ms)`).
 */
export function Vehicle({ kind, color, signals = {}, pose, label }: VehicleProps): ReactNode {
  const spec = VEHICLE_SPECS[kind];
  const { length: L, width: W } = spec;
  const left = Boolean(signals.left || signals.hazard);
  const right = Boolean(signals.right || signals.hazard);
  const twoWheels = kind === 'moto' || kind === 'bike' || kind === 'scooter';
  const sideY = twoWheels ? W / 2 + 0.5 : W / 2 - 1.4;
  const lampR = twoWheels ? 1.2 : 2;
  const body = (
    <g data-testid={`vehicle-${kind}`} role={label ? 'img' : undefined} aria-label={label}>
      <VehicleBody kind={kind} color={color ?? spec.color} />
      {!twoWheels && kind !== 'tram' && kind !== 'train' && (
        <>
          <circle cx={L / 2 - 0.6} cy={-W / 2 + 4.5} r={1.4} fill={palette.gold} />
          <circle cx={L / 2 - 0.6} cy={W / 2 - 4.5} r={1.4} fill={palette.gold} />
        </>
      )}
      <Lamp name="left" r={lampR} x={L / 2 - 2} y={-sideY} color={palette.orange} on={left} />
      <Lamp name="left" r={lampR} x={-L / 2 + 2} y={-sideY} color={palette.orange} on={left} />
      <Lamp name="right" r={lampR} x={L / 2 - 2} y={sideY} color={palette.orange} on={right} />
      <Lamp name="right" r={lampR} x={-L / 2 + 2} y={sideY} color={palette.orange} on={right} />
      <Lamp name="brake" x={-L / 2 + 0.8} y={-W / 2 + 5} r={twoWheels ? 1.2 : 1.8} color={palette.red} on={Boolean(signals.brake)} />
      <Lamp name="brake" x={-L / 2 + 0.8} y={W / 2 - 5} r={twoWheels ? 1.2 : 1.8} color={palette.red} on={Boolean(signals.brake)} />
      {(kind === 'ambulance' || signals.beacon !== undefined) && (
        <g transform={`translate(${L * 0.05} 0)`}>
          <Lamp name="beacon" x={0} y={-4} r={2.6} color={palette.blue} on={Boolean(signals.beacon)} />
          <Lamp name="beacon" x={0} y={4} r={2.6} color={palette.blue} on={Boolean(signals.beacon)} />
        </g>
      )}
    </g>
  );
  if (!pose) return body;
  return <g transform={`translate(${pose.x} ${pose.y}) rotate(${pose.angle})`}>{body}</g>;
}
