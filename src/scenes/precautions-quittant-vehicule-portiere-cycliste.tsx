import { motion, useReducedMotion } from 'framer-motion';
import { Actor, Building, drive, palette, par, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Alert, Caption, DriverHead, Fade, Me } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Portière et cycliste',
  desc:
    'Vue de dessus : une voiture est garée le long du bord droit d’une rue, conducteur à bord ; un cycliste arrive derrière elle et longe la portière du conducteur.',
} as const;

const CAR_X = 200;
const CAR_Y = 140;
const HINGE: readonly [number, number] = [CAR_X + 4, CAR_Y - 9];
const DOOR_LEN = 17;
const BIKE_Y = 126;
const bikeBrake = polyline([[-30, BIKE_Y], [184, BIKE_Y]]);
const bikeGo = polyline([[184, BIKE_Y], [345, BIKE_Y]]);

const STEPS = [
  par(
    drive('bike', bikeBrake, 3000, 'easeOut'),
    seq(
      wait(2000),
      set('door', 1),
      wait(1000),
      set('alert', true),
      wait(1000),
      set('alert', false),
      set('door', 0),
      wait(1000),
      set('look', true),
      wait(1000),
      set('door', 1),
      wait(1000),
    ),
    seq(wait(4000), drive('bike', bikeGo, 3000, 'easeIn')),
  ),
] as const;

/** Door swinging on its hinge: angle 180 = closed along the body, 250 = wide open towards the lane. */
function Door({ open }: { open: boolean }) {
  const reduced = useReducedMotion() ?? false;
  const deg = open ? 250 : 180;
  const x2 = HINGE[0] + DOOR_LEN * Math.cos((deg * Math.PI) / 180);
  const y2 = HINGE[1] + DOOR_LEN * Math.sin((deg * Math.PI) / 180);
  return (
    <motion.line
      initial={false}
      x1={HINGE[0]}
      y1={HINGE[1]}
      animate={{ x2, y2 }}
      transition={{ duration: reduced ? 0 : 0.7, ease: 'easeInOut' }}
      stroke="#0f6fa0"
      strokeWidth={4.6}
      strokeLinecap="round"
      data-testid="door"
    />
  );
}

/** A driver about to get out looks behind before opening the door: a cyclist is passing. */
export default function PortiereCycliste({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const door = useValue<number>(tl, 'door', 0);
  const alert = useValue<boolean>(tl, 'alert', false);
  const look = useValue<boolean>(tl, 'look', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} />
      <Tree x={150} y={30} size={0.8} />
      <Tree x={310} y={44} />
      <rect x={0} y={150} width={360} height={26} fill={palette.sidewalk} />
      <Building x={20} y={184} width={150} height={46} />
      <Building x={210} y={186} width={130} height={44} color="#d8c9b8" />
      <Road layout="straight" />
      <g transform={`translate(${CAR_X} ${CAR_Y})`}>
        <Me />
        <DriverHead />
        <Fade visible={look}>
          <polygon points="3,-4 -44,-16 -44,8" fill={palette.gold} opacity={0.35} data-testid="look" />
        </Fade>
      </g>
      <Door open={door === 1} />
      <Actor id="bike" initial={startPose(bikeBrake)}>
        <g transform="scale(1.8)">
          <Vehicle kind="bike" color={palette.red} />
        </g>
      </Actor>
      <Alert x={172} y={102} visible={alert} />
      <Caption x={180} y={14} lines={['Je regarde derrière moi, j’attends']} visible={look} />
    </SceneFrame>
  );
}
