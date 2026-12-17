import { palette } from './theme';

export type VehicleKind = 'car' | 'van' | 'truck' | 'bus' | 'moto' | 'bike' | 'scooter' | 'ambulance' | 'tram' | 'train' | 'tractor';

export interface VehicleSpec {
  /** Length along the heading (x axis), in scene units. */
  readonly length: number;
  /** Width across (y axis). */
  readonly width: number;
  readonly color: string;
}

/** Sizes are drawn at scene scale: a car is about 36x18 so that it reads at 360 px wide. */
export const VEHICLE_SPECS: Readonly<Record<VehicleKind, VehicleSpec>> = {
  car: { length: 36, width: 18, color: palette.blue },
  van: { length: 42, width: 20, color: palette.gold },
  truck: { length: 66, width: 21, color: palette.red },
  bus: { length: 72, width: 22, color: palette.orange },
  moto: { length: 22, width: 8, color: palette.red },
  bike: { length: 20, width: 7, color: palette.purple },
  scooter: { length: 20, width: 8, color: palette.green },
  ambulance: { length: 44, width: 20, color: palette.white },
  tram: { length: 84, width: 22, color: palette.grayLight },
  train: { length: 84, width: 22, color: palette.red },
  tractor: { length: 34, width: 21, color: palette.green },
};

export type SignalName = 'left' | 'right' | 'brake' | 'beacon';

export interface VehicleSignals {
  /** Turn signal on the left side of the vehicle (north side when heading east). */
  readonly left?: boolean;
  readonly right?: boolean;
  readonly hazard?: boolean;
  readonly brake?: boolean;
  /** Blue emergency beacon. */
  readonly beacon?: boolean;
}
