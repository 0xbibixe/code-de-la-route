import {
  Actor, Building, drive, fade, lamp, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, palette,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, ForbiddenPass, MeCar, Sidewalk } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: "Tramway à l'arrêt à une station en voie banalisée",
  desc:
    "Vue de dessus : un tramway est à l'arrêt à une station au milieu de la rue, portes ouvertes côté chaussée, voyageurs qui montent et descendent ; votre voiture bleue arrive derrière lui, dans la voie du côté des portes.",
} as const;

const TRAM_Y = 120;
const LANE_Y = 137;
const TRAM_X = 200;
const DOOR_XS = [176, 204, 224] as const;
const CURB_Y = 135;

const approach = polyline([[22, LANE_Y], [128, LANE_Y]]);
const down1 = polyline([[DOOR_XS[0], CURB_Y], [DOOR_XS[0], 160]]);
const down2 = polyline([[DOOR_XS[1], CURB_Y], [DOOR_XS[1] + 5, 161]]);
const up3 = polyline([[DOOR_XS[2], 161], [DOOR_XS[2], CURB_Y]]);

const STEPS = [
  par(
    drive('v', approach, 3400, 'easeOut'),
    seq(wait(1800), lamp('v', 'brake', 3600)),
    seq(wait(3000), drive('p1', down1, 1800, 'linear')),
    seq(wait(3300), drive('p2', down2, 1800, 'linear')),
    seq(wait(2900), par(drive('p3', up3, 1700, 'linear'), seq(wait(1400), fade('p3', 0, 300)))),
    seq(wait(3600), set('step', 1)),
  ),
  wait(700),
] as const;

/** Overtaking a stopped tram is forbidden on the passengers' side: the car waits behind it. */
export default function PrioritesTramArret({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={14} y={10} width={120} height={50} />
      <Building x={236} y={14} width={110} height={46} color="#d8c9b8" />
      <Sidewalk y={72} />
      <Sidewalk y={150} />
      <Road layout="straight" />
      <g stroke="#7d838c" strokeWidth={1.8} data-testid="rails">
        <line x1={0} y1={TRAM_Y - 6} x2={360} y2={TRAM_Y - 6} />
        <line x1={0} y1={TRAM_Y + 6} x2={360} y2={TRAM_Y + 6} />
      </g>
      <Actor id="tram" initial={{ x: TRAM_X, y: TRAM_Y, angle: 0 }}>
        <Vehicle kind="tram" color={palette.gold} />
      </Actor>
      {DOOR_XS.map((x) => (
        <rect key={x} x={x - 7} y={TRAM_Y + 9} width={14} height={4} rx={1.5} fill={palette.green} stroke={palette.white} strokeWidth={1} />
      ))}
      <Actor id="v" initial={startPose(approach)}>
        <MeCar />
      </Actor>
      <Actor id="p1" initial={{ ...startPose(down1), angle: 90 }}>
        <Pedestrian kind="adult" />
      </Actor>
      <Actor id="p2" initial={{ ...startPose(down2), angle: 90 }}>
        <Pedestrian kind="child" />
      </Actor>
      <Actor id="p3" initial={{ ...startPose(up3), angle: -90 }}>
        <Pedestrian kind="adult" color={palette.red} />
      </Actor>
      <ForbiddenPass from={[112, 118]} to={[262, 118]} lift={36} visible={step >= 1} />
      <Caption x={180} y={180} width={290} lines={['Pas de dépassement :', 'voyageurs côté chaussée']} tone="bad" visible={step >= 1} />
    </SceneFrame>
  );
}
