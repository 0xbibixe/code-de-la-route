import {
  Actor, drive, lamp, par, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Deux poids lourds qui se suivent hors agglomération',
  desc:
    "Vue de dessus : deux camions de 19 tonnes roulent à 80 km/h dans la voie de droite d'une route à quatre voies ; une jauge mesure 30 m entre eux, puis 50 m.",
} as const;

const RIGHT_LANE_Y = 165;
const LEFT_LANE_Y = 135;
const PL1_X = 282;
const pl2Back = polyline([[126, RIGHT_LANE_Y], [66, RIGHT_LANE_Y]]);
const carPath = polyline([[190, LEFT_LANE_Y], [230, LEFT_LANE_Y]]);

const STEPS = [
  par(
    drive('v', carPath, 6000, 'linear'),
    seq(
      wait(4000),
      par(drive('pl2', pl2Back, 1500, 'easeInOut'), lamp('pl2', 'brake', 1500), set('gap', 1)),
      set('gap', 2),
      wait(500),
    ),
  ),
] as const;

/** Two heavy vehicles must keep 50 m between them outside built-up areas. */
export default function PrioritesPoidsLourds50m({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const gap = useValue<number>(tl, 'gap', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={320} y={214} size={0.9} />
      <Road layout="straight" lanes={2} centerLine="double" />
      <Actor id="pl1" initial={{ x: PL1_X, y: RIGHT_LANE_Y, angle: 0 }}>
        <Vehicle kind="truck" color={palette.red} />
      </Actor>
      <Actor id="pl2" initial={startPose(pl2Back)}>
        <Vehicle kind="truck" color={palette.orange} />
      </Actor>
      <Actor id="v" initial={startPose(carPath)}>
        <MeCar />
      </Actor>
      <Dim from={[159, RIGHT_LANE_Y]} to={[PL1_X - 33, RIGHT_LANE_Y]} label="30 m" tickEvery={30} visible={gap === 0} />
      <Dim from={[99, RIGHT_LANE_Y]} to={[PL1_X - 33, RIGHT_LANE_Y]} label="50 m" tickEvery={30} visible={gap >= 2} />
      <Caption x={180} y={10} width={230} lines={['2 camions de 19 t à 80 km/h']} />
      <Caption x={180} y={196} width={200} lines={['30 m : insuffisant']} tone="bad" visible={gap === 0} />
      <Caption x={180} y={196} width={200} lines={['50 m minimum']} tone="good" visible={gap >= 2} />
    </SceneFrame>
  );
}
