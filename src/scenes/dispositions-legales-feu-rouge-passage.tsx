import { Actor, Crosswalk, drive, laneCoord, lamp, par, Pedestrian, polyline, Road, SceneFrame, seq, startPose, TrafficLight, Tree, useTimeline, Vehicle, wait } from './kit';
import { Caption, Sidewalks } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Feu rouge avec passage piétons, sans ligne d\u2019arrêt';
const DESC = "Vue de dessus d'un carrefour : feu rouge, passage pour piétons juste avant le feu, aucune ligne d'arrêt ; une voiture bleue s'approche.";

const Y = laneCoord('E');
const CROSS_X = 232;
const STOP_X = 192;
const car = polyline([[22, Y], [STOP_X, Y]]);
const DRIVE_MS = 6000;

const STEPS = [par(drive('car', car, DRIVE_MS, 'easeOut'), seq(wait(1800), lamp('car', 'brake', DRIVE_MS - 1800)))] as const;

/** Red light, zebra crossing right before it, no stop line: the car stops before the crossing. */
export default function DispositionsLegalesFeuRougePassage({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <Sidewalks />
      <Tree x={40} y={196} />
      <Tree x={120} y={200} size={0.8} />
      <Tree x={310} y={198} size={0.9} />
      <Tree x={60} y={40} size={0.9} />
      <Tree x={300} y={44} />
      <Road layout="straight" />
      <Crosswalk x={CROSS_X} y={120} />
      <TrafficLight x={CROSS_X + 30} y={172} state="red" />
      <Actor id="walker-n" initial={{ x: CROSS_X, y: 80, angle: 90 }}>
        <Pedestrian kind="adult" color="#ce82ff" />
      </Actor>
      <Actor id="walker-s" initial={{ x: CROSS_X - 6, y: 160, angle: -90 }}>
        <Pedestrian kind="adult" color="#ff9600" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Caption text="Feu rouge" />
    </SceneFrame>
  );
}
