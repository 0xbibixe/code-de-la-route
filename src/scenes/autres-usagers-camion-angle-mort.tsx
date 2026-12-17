import {
  Actor, blink, Building, Crosswalk, drive, fade, laneCoord, palette, par, pathFrom, polyline, Road, SceneFrame, seq, set,
  startPose, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait, type LightState,
} from './kit';
import { Caption, Hatch, Show, Sidewalk, Tag } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Angle mort du camion',
  desc:
    'Vue de dessus : un camion s’arrête à un carrefour en clignotant à droite ; un cycliste arrive sur sa droite ' +
    'et s’arrête dans la zone latérale signalée.',
} as const;

const LANE = laneCoord('E');
const KERB_Y = 159;
const TRUCK_COLOR = '#6c7a89';
const TURN_R = 40;

const truckStart = { x: 90, y: LANE, angle: 0 };
const turn = pathFrom(90, LANE)
  .line(125, LANE)
  .arc(125, LANE + TURN_R, TURN_R, -90, 0)
  .line(laneCoord('S'), 205)
  .build();
const bikeArrive = polyline([[-20, KERB_Y], [80, KERB_Y]]);
const bikeWait = { x: 22, y: KERB_Y, angle: 0 };

const STEPS = [
  set('light', 'red'),
  par(
    drive('c1', bikeArrive, 1400, 'easeOut'),
    blink('t1', 'right', 4000),
    seq(wait(2000), set('light', 'green'), drive('t1', turn, 1700, 'easeIn')),
    seq(wait(2300), set('alert', true), wait(1200), set('alert', false)),
    seq(
      wait(3800),
      par(fade('t1', 0, 300), fade('c1', 0, 300)),
      set('replay', true),
      set('light', 'red'),
      par(fade('t2', 1, 300), fade('c2', 1, 300)),
      wait(500),
      set('light', 'green'),
      par(drive('t2', turn, 1700, 'easeIn'), blink('t2', 'right', 1700)),
      set('end', true),
    ),
  ),
  wait(700),
] as const;

function BlindIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} data-testid="blind-spot-icon">
      <rect x={-11} y={-11} width={22} height={22} rx={5} fill={palette.white} stroke={palette.orange} strokeWidth={2} />
      <path d="M-7 0 Q0 -6.5 7 0 Q0 6.5 -7 0Z" fill="none" stroke={palette.text} strokeWidth={1.5} />
      <circle r={2.2} fill={palette.text} />
      <line x1={-7} y1={7} x2={7} y2={-7} stroke={palette.red} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

/** A lorry turning right: the cyclist waiting in its blind spot is in danger; replay with the cyclist kept back. */
export default function AutresUsagersCamionAngleMort({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const light = useValue<LightState>(tl, 'light', 'red');
  const alert = useValue(tl, 'alert', false);
  const replay = useValue(tl, 'replay', false);
  const end = useValue(tl, 'end', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={20} y={8} width={110} height={40} />
      <Building x={236} y={10} width={100} height={44} color="#d8c9b8" />
      <Tree x={196} y={30} size={0.8} />
      <Sidewalk x={0} y={150} w={150} h={40} />
      <Sidewalk x={210} y={150} w={150} h={40} />
      <rect x={0} y={152} width={150} height={14} fill={palette.green} opacity={0.35} />
      <Road layout="cross" />
      <StopLine x={134} y={LANE} angle={0} />
      <Crosswalk x={142} y={120} angle={0} span={60} depth={8} />
      <Hatch x={48} y={147} w={94} h={27} />
      <Hatch x={6} y={122} w={40} h={26} />
      <TrafficLight x={150} y={170} state={light} />
      <Actor id="t1" initial={truckStart}>
        <Vehicle kind="truck" color={TRUCK_COLOR} />
      </Actor>
      <Actor id="t2" initial={truckStart} initialOpacity={0}>
        <Vehicle kind="truck" color={TRUCK_COLOR} />
      </Actor>
      <Actor id="c1" initial={startPose(bikeArrive)}>
        <Vehicle kind="bike" color="#ce82ff" />
      </Actor>
      <Actor id="c2" initial={bikeWait} initialOpacity={0}>
        <Vehicle kind="bike" color="#ce82ff" />
      </Actor>
      <Show visible={alert}>
        <circle cx={80} cy={KERB_Y} r={15} fill={palette.red} opacity={0.5} stroke={palette.red} strokeWidth={2} data-testid="alert" />
        <text x={80} y={KERB_Y - 24} textAnchor="middle" fontSize={16} fontWeight={800} fill={palette.red} stroke={palette.white} strokeWidth={3} paintOrder="stroke">
          !
        </text>
      </Show>
      <BlindIcon x={34} y={207} />
      <Tag x={96} y={196} lines={['Angle mort']} to={[96, 175]} />
      <Caption x={180} y={58} lines={['Rejeu : le cycliste reste en arrière']} visible={replay && !end} />
      <Caption x={180} y={58} lines={['Ne pas stationner dans l’angle mort']} visible={end} tone="ok" />
    </SceneFrame>
  );
}
