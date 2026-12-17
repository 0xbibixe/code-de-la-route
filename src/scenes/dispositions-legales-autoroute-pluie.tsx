import { Actor, drive, laneCoord, par, polyline, Road, SceneFrame, Sign, startPose, useTimeline, Vehicle } from './kit';
import { Caption, Rain, Tag, useAmbient } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Autoroute sous la pluie';
const DESC = "Vue de dessus d'une autoroute à 3 voies sous la pluie, une voiture bleue roule sur la voie centrale ; panneau 130 en début de section.";

const DRIVE_MS = 6000;
const FAST = laneCoord('E', 0);
const CENTRE = laneCoord('E', 1);
const RIGHT = laneCoord('E', 2);

const blue = polyline([[70, CENTRE], [290, CENTRE]]);
const left = polyline([[18, FAST], [322, FAST]]);
const right = polyline([[170, RIGHT], [282, RIGHT]]);

const STEPS = [
  par(drive('blue', blue, DRIVE_MS, 'linear'), drive('left', left, DRIVE_MS, 'linear'), drive('right', right, DRIVE_MS, 'linear')),
] as const;

/** Three-lane motorway in the rain: the blue car in the middle lane, speed still unknown. */
export default function DispositionsLegalesAutoroutePluie({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const rain = useAmbient(playing);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <Road layout="straight" lanes={3} centerLine="solid" />
      <Sign x={30} y={222} shape="disc" label="130" size={26} />
      <Actor id="left" initial={startPose(left)}>
        <Vehicle kind="car" color="#d9dde2" />
      </Actor>
      <Actor id="right" initial={startPose(right)}>
        <Vehicle kind="car" color="#ffc800" />
      </Actor>
      <Actor id="blue" initial={startPose(blue)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Rain active={rain} />
      <Tag x={296} y={222} lines={['? km/h']} fontSize={15} fill="#2b2f36" stroke="#2b2f36" textColor="#ffffff" minWidth={82} />
      <Caption text="Il pleut" y={14} />
    </SceneFrame>
  );
}
