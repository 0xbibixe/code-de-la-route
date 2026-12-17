import {
  Actor, Building, drive, lamp, par, polyline, pathFrom, SceneFrame, seq, set, Tree, useTimeline, useValue,
  Vehicle, wait, palette,
} from './kit';
import { Caption, Danger, Sidewalk } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Ouverture de portière',
  desc: 'Vue de dessus : une voiture stationnée, une personne ouvre la portière gauche pendant qu’un cycliste arrive derrière sur la bande cyclable.',
} as const;

const ROAD_TOP = 80;
const ROAD_H = 80;
const CENTER_Y = 100;
const LANE_LINE_Y = 126;
const BIKE_LANE_Y = 133;
const PARKED = { x: 215, y: 149 };
const HINGE = { x: PARKED.x + 2, y: PARKED.y - 9 };
const DOOR_LEN = 14;
const DOOR_ANGLES = [0, 20, 40, 55] as const;
const CAR_COLOR = '#ffc800';

const bike1 = polyline([[-20, BIKE_LANE_Y], [165, BIKE_LANE_Y]]);
const bike2 = pathFrom(165, BIKE_LANE_Y).curve(185, BIKE_LANE_Y, 195, 123, 215, 123).line(310, 123).build();
const passer = polyline([[-60, 108], [330, 108]]);

const STEPS = [
  par(
    seq(drive('bike', bike1, 3000, 'linear'), drive('bike', bike2, 3000, 'linear')),
    seq(wait(3000), lamp('bike', 'brake', 3000)),
    seq(wait(600), drive('passer', passer, 5400, 'linear')),
    seq(
      wait(2000),
      set('step', 1),
      set('door', 1),
      wait(250),
      set('door', 2),
      wait(250),
      set('door', 3),
      wait(500),
      set('step', 2),
    ),
  ),
  wait(500),
] as const;

/** A parked driver opens the door without looking: the cyclist on the bike lane has to swerve. */
export default function AutresUsagersPortiereCycliste({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  const door = useValue<number>(tl, 'door', 0);
  const angle = DOOR_ANGLES[door] ?? 0;
  const rad = (angle * Math.PI) / 180;
  const tip = { x: HINGE.x - DOOR_LEN * Math.cos(rad), y: HINGE.y - DOOR_LEN * Math.sin(rad) };
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={20} y={8} width={130} height={46} />
      <Building x={210} y={12} width={120} height={42} color="#d8c9b8" />
      <Tree x={180} y={36} size={0.8} />
      <Sidewalk x={0} y={160} w={360} h={22} />
      <rect x={0} y={ROAD_TOP} width={360} height={ROAD_H} fill={palette.asphalt} />
      <line x1={0} y1={ROAD_TOP + 1.5} x2={360} y2={ROAD_TOP + 1.5} stroke={palette.white} strokeWidth={1.5} />
      <line x1={0} y1={CENTER_Y} x2={360} y2={CENTER_Y} stroke={palette.white} strokeWidth={2} strokeDasharray="10 9" />
      <line x1={0} y1={LANE_LINE_Y} x2={360} y2={LANE_LINE_Y} stroke={palette.white} strokeWidth={1.5} strokeDasharray="6 5" />
      <rect x={0} y={LANE_LINE_Y} width={360} height={14} fill={palette.green} opacity={0.4} />
      <Danger x={PARKED.x - 26} y={LANE_LINE_Y + 1} w={44} h={13} visible={step >= 1} opacity={0.6} />
      <Vehicle kind="car" color={CAR_COLOR} pose={{ x: PARKED.x, y: PARKED.y, angle: 0 }} />
      <line x1={HINGE.x} y1={HINGE.y} x2={tip.x} y2={tip.y} stroke="#d9a900" strokeWidth={3.2} strokeLinecap="round" data-testid="door" />
      <Actor id="passer" initial={{ x: -60, y: 108, angle: 0 }}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Actor id="bike" initial={{ x: -20, y: BIKE_LANE_Y, angle: 0 }}>
        <Vehicle kind="bike" color="#ce82ff" />
      </Actor>
      <Caption x={180} y={190} lines={['Regarder avant d’ouvrir', 'la portière']} visible={step >= 2} tone="bad" />
    </SceneFrame>
  );
}
