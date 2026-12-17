import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { palette } from './theme';

export type LightState = 'red' | 'orange' | 'green' | 'blinking';

export interface TrafficLightProps {
  readonly x: number;
  readonly y: number;
  /** red / orange / green; `blinking` = flashing orange (vehicle) or flashing green (pedestrian). */
  readonly state: LightState;
  /** `pedestrian`: two lamps (red standing / green walking figure). */
  readonly kind?: 'vehicle' | 'pedestrian';
}

const OFF = '#3d4148';

function Lit({ cx, cy, r, color, flashing }: { cx: number; cy: number; r: number; color: string; flashing: boolean }): ReactNode {
  const reduced = useReducedMotion() ?? false;
  const animate = flashing && !reduced ? { opacity: [1, 0.15, 1] } : { opacity: 1 };
  return (
    <motion.g animate={animate} transition={flashing && !reduced ? { duration: 0.9, repeat: Infinity, ease: 'linear' } : { duration: 0 }}>
      <circle cx={cx} cy={cy} r={r * 1.8} fill={color} opacity={0.3} />
      <circle cx={cx} cy={cy} r={r} fill={color} />
    </motion.g>
  );
}

function Figure({ x, y, color, walking }: { x: number; y: number; color: string; walking: boolean }): ReactNode {
  return (
    <g fill={color} stroke={color} strokeWidth={1.2} strokeLinecap="round">
      <circle cx={x} cy={y - 3.2} r={1.3} stroke="none" />
      {walking ? (
        <path d={`M${x} ${y - 1.5} L${x} ${y + 1.5} L${x - 1.6} ${y + 4} M${x} ${y + 1.5} L${x + 1.6} ${y + 4}`} fill="none" />
      ) : (
        <path d={`M${x} ${y - 1.5} L${x} ${y + 4}`} fill="none" />
      )}
    </g>
  );
}

/** Traffic light drawn as a small upright housing. */
export function TrafficLight({ x, y, state, kind = 'vehicle' }: TrafficLightProps): ReactNode {
  if (kind === 'pedestrian') {
    const green = state === 'green' || state === 'blinking';
    return (
      <g transform={`translate(${x} ${y})`} data-testid="traffic-light" data-state={state}>
        <rect x={-8} y={-15} width={16} height={30} rx={4} fill={palette.ink} />
        <circle cx={0} cy={-7} r={5} fill={green ? OFF : palette.red} opacity={green ? 1 : 0.2} />
        {!green ? <Lit cx={0} cy={-7} r={4.5} color={palette.red} flashing={false} /> : null}
        <circle cx={0} cy={7} r={5} fill={OFF} />
        {green ? <Lit cx={0} cy={7} r={4.5} color={palette.green} flashing={state === 'blinking'} /> : null}
        <Figure x={0} y={-7} color={green ? '#59606a' : palette.white} walking={false} />
        <Figure x={0} y={7} color={green ? palette.white : '#59606a'} walking />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y})`} data-testid="traffic-light" data-state={state}>
      <rect x={-6.5} y={-17} width={13} height={34} rx={4} fill={palette.ink} />
      <circle cx={0} cy={-10} r={4} fill={OFF} />
      <circle cx={0} cy={0} r={4} fill={OFF} />
      <circle cx={0} cy={10} r={4} fill={OFF} />
      {state === 'red' && <Lit cx={0} cy={-10} r={4} color={palette.red} flashing={false} />}
      {(state === 'orange' || state === 'blinking') && <Lit cx={0} cy={0} r={4} color={palette.orange} flashing={state === 'blinking'} />}
      {state === 'green' && <Lit cx={0} cy={10} r={4} color={palette.green} flashing={false} />}
    </g>
  );
}
