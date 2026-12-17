import type { ReactNode } from 'react';
import { Actor, at, blink, Building, drive, palette, Pedestrian, polyline, Road, SceneFrame, set, Sign, startPose, Tree, useTimeline, useValue } from './kit';
import { BarrierArm, Caption, LANE_E, MeCar, RailLights, Railway, SaintAndrewCross } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Véhicule immobilisé sur un passage à niveau',
  desc: "Vue de dessus : votre voiture bleue est immobilisée en panne sur les rails d'un passage à niveau ; le conducteur est descendu et cherche à alerter.",
} as const;

const TRACK_X = 180;
const stuck = polyline([[TRACK_X, LANE_E], [TRACK_X, LANE_E]]);
/** The driver walks to the rear to try to push, then to the information panel. */
const toRear = polyline([[188, 158], [150, 152], [148, 136], [155, 136]]);
const toPanel = polyline([[155, 136], [146, 150], [118, 160]]);

const flash = Array.from({ length: 4 }, (_, k) => at(6000 + k * 450, set('phase', k % 2)));

const STEPS = [
  at(0, blink('v', 'hazard', 7200)),
  at(2000, set('push', true)),
  at(2000, drive('d', toRear, 1100, 'easeInOut')),
  at(4000, set('call', true)),
  at(4000, drive('d', toPanel, 1500, 'easeInOut')),
  at(6000, set('red', true)),
  ...flash,
  at(7600, set('end', true)),
] as const;

function PhoneIcon({ x, y, visible }: { x: number; y: number; visible: boolean }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`} opacity={visible ? 1 : 0} data-testid="phone-icon">
      <circle r={12} fill={palette.white} stroke={palette.blue} strokeWidth={2.4} />
      <path d="M-5 -5 Q-6 -2 -2 3 Q2 7 5 6 L6 3 L3 1 L1 2.6 Q-1 1.6 -2.6 -1 L-1 -3 L-3 -6 Z" fill={palette.blue} />
    </g>
  );
}

/** Stuck on the crossing: first try to clear it, otherwise warn the railway agents without delay. */
export default function PrioritesPnPanne({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const push = useValue(tl, 'push', false);
  const call = useValue(tl, 'call', false);
  const red = useValue(tl, 'red', false);
  const phase = useValue(tl, 'phase', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={8} y={8} width={64} height={30} color="#d8c9b8" />
      <Building x={282} y={192} width={70} height={40} color="#cfd6dc" />
      <Tree x={40} y={196} size={0.9} />
      <Tree x={250} y={190} size={0.8} />
      <Road layout="straight" />
      <Railway x={TRACK_X} />
      <SaintAndrewCross x={138} y={166} />
      <g transform="translate(96 172)" data-testid="info-panel">
        <rect x={-1} y={6} width={2} height={12} fill={palette.gray} />
        <rect x={-11} y={-12} width={22} height={20} rx={3} fill={palette.blue} stroke={palette.white} strokeWidth={1.6} />
        <path d="M-5 -6 Q-6 -3 -2 2 Q2 6 5 5 L6 2 L3 0 L1 1.6 Q-1 0.6 -2.6 -2 L-1 -4 L-3 -7 Z" fill={palette.white} />
      </g>
      <Sign x={58} y={168} shape="triangle" size={26} />
      <RailLights x={218} y={62} phase={red ? phase : -1} />
      <RailLights x={166} y={196} phase={red ? 1 - phase : -1} />
      <BarrierArm x={152} y={156} angle={90} length={30} />
      <BarrierArm x={208} y={84} angle={-90} length={30} />
      <Actor id="v" initial={startPose(stuck)}>
        <MeCar />
        <rect x={10} y={-8} width={12} height={16} rx={2} fill="#9aa0a8" stroke={palette.ink} strokeWidth={1.4} data-testid="open-hood" />
        <rect x={6} y={-6} width={5} height={12} rx={1.5} fill={palette.ink} opacity={0.55} />
      </Actor>
      <Actor id="d" initial={startPose(toRear)}>
        <Pedestrian kind="adult" color={palette.orange} />
      </Actor>
      <PhoneIcon x={118} y={140} visible={call} />
      <Caption x={92} y={46} lines={['Faire cesser', 'l’obstruction']} visible={push} />
      <Caption x={274} y={10} lines={['Sinon, prévenir', 'sans délai']} visible={call} />
    </SceneFrame>
  );
}
