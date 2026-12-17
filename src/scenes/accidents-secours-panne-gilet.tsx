import { Actor, blink, drive, fade, NumberArrow, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Door, DriverIcon, Fade, Shoulder, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Panne au bord de la route : le gilet avant de sortir',
  desc: "Vue de dessus : une voiture en panne, feux de détresse allumés, arrêtée sur l'accotement d'une route à deux voies ; le conducteur est au volant, gilet jaune posé sur le siège passager.",
} as const;

const CAR_X = 190;
const CAR_Y = 160;
const DRIVER = { x: CAR_X - 3, y: CAR_Y - 4.5 } as const;
const PASSENGER = { x: CAR_X - 3, y: CAR_Y + 4.5 } as const;
const OVERTAKE_LANE = 135;

const carPass = polyline([[-30, OVERTAKE_LANE], [400, OVERTAKE_LANE]]);
const truckPass = polyline([[-80, OVERTAKE_LANE], [440, OVERTAKE_LANE]]);
const vestMove = polyline([[PASSENGER.x, PASSENGER.y], [DRIVER.x, DRIVER.y]]);
const exitPath = polyline([[CAR_X - 4, CAR_Y + 6], [CAR_X - 14, CAR_Y + 38]]);

function Vest() {
  return (
    <g data-testid="vest">
      <path d="M-4.2 -4.4 L-1.6 -4.4 L0 -2.6 L1.6 -4.4 L4.2 -4.4 L4.6 4.4 L-4.6 4.4 Z" fill={palette.gold} stroke="#b88a00" strokeWidth={0.7} />
      <line x1={-4.4} y1={0.3} x2={4.4} y2={0.3} stroke="#fff" strokeWidth={1.1} />
    </g>
  );
}

const STEPS = [
  par(
    blink('car', 'hazard', 7600),
    seq(wait(300), drive('pass', carPass, 3200, 'linear')),
    seq(wait(2300), drive('truck', truckPass, 4600, 'linear')),
    seq(
      wait(1500),
      set('step', 1),
      drive('vest', vestMove, 700, 'easeInOut'),
      set('vest', true),
      fade('vest', 0, 150),
      wait(1000),
      set('door', true),
      set('step', 2),
      wait(350),
      set('seated', false),
      fade('driver', 1, 100),
      drive('driver', exitPath, 1600, 'easeInOut'),
      wait(500),
    ),
  ),
] as const;

/** Breakdown on the verge: hazard lights, then the vest goes on BEFORE the driver gets out. */
export default function AccidentsSecoursPanneGilet({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const vest = useValue(tl, 'vest', false);
  const door = useValue(tl, 'door', false);
  const seated = useValue(tl, 'seated', true);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Road layout="straight" />
      <Shoulder y={150} height={30} />
      <Tree x={36} y={214} size={0.9} />
      <Tree x={322} y={212} size={0.8} />
      <Actor id="car" initial={pose(CAR_X, CAR_Y)}>
        <g data-lamp="left">
          <circle cx={-18} cy={-9} r={7} fill={palette.orange} opacity={0.45} />
          <circle cx={18} cy={-9} r={7} fill={palette.orange} opacity={0.45} />
        </g>
        <g data-lamp="right">
          <circle cx={-18} cy={9} r={7} fill={palette.orange} opacity={0.45} />
          <circle cx={18} cy={9} r={7} fill={palette.orange} opacity={0.45} />
        </g>
        <Vehicle kind="car" color="#9aa0a6" />
      </Actor>
      <Actor id="pass" initial={startPose(carPass)}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Actor id="truck" initial={startPose(truckPass)}>
        <Vehicle kind="truck" color="#ffffff" />
      </Actor>
      <Fade visible={seated}>
        <DriverIcon x={DRIVER.x} y={DRIVER.y} vest={vest} />
      </Fade>
      <Actor id="vest" initial={pose(PASSENGER.x, PASSENGER.y)}>
        <Vest />
      </Actor>
      <Door x={CAR_X + 6} y={CAR_Y + 9} open={door} dir={-1} angleOpen={-60} length={13} />
      <Actor id="driver" initial={startPose(exitPath)} initialOpacity={0}>
        <Pedestrian kind="adult" color={palette.gold} />
      </Actor>
      <NumberArrow x={128} y={196} n={1} to={[PASSENGER.x - 8, PASSENGER.y + 4]} visible={step >= 1} />
      <NumberArrow x={248} y={198} n={2} to={[CAR_X + 6, CAR_Y + 18]} visible={step >= 2} />
      <Caption x={180} y={40} lines={['Feux de détresse']} tone="warn" />
      <Caption x={180} y={224} lines={['Gilet enfilé AVANT de sortir']} tone="ok" visible={step >= 1} />
    </SceneFrame>
  );
}
