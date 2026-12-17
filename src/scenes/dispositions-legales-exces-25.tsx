import { Actor, drive, laneCoord, par, polyline, Road, SceneFrame, seq, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Tag } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Excès de 25 km/h sur route à 80';
const DESC = "Vue de dessus d'une route départementale : une voiture verte roule à 105 km/h devant un panneau limité à 80 km/h.";

const Y = laneCoord('E');
const DRIVE_MS = 5000;
const car = polyline([[34, Y], [296, Y]]);

const STEPS = [par(drive('car', car, DRIVE_MS, 'linear'), seq(wait(3400), set('gap', true))), wait(400)] as const;

/** Green car at 105 km/h passes an 80 sign: the difference is 25 km/h. */
export default function DispositionsLegalesExces25({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const gap = useValue(tl, 'gap', false);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <Tree x={30} y={196} size={0.9} />
      <Tree x={250} y={198} />
      <Tree x={90} y={48} />
      <Tree x={310} y={52} size={0.9} />
      <Road layout="straight" />
      <Sign x={120} y={172} shape="disc" label="80" size={30} />
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#58cc02" />
        <Tag x={0} y={-30} lines={['105 km/h']} fontSize={13} fill="#2b2f36" stroke="#2b2f36" textColor="#ffffff" minWidth={72} />
      </Actor>
      <Tag x={180} y={36} lines={['105 − 80 = 25 km/h']} fontSize={13} fill="#ffc800" stroke="#d9a900" visible={gap} />
      <Caption text="Vitesse maximale autorisée : 80 km/h" />
    </SceneFrame>
  );
}
