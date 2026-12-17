import {
  Actor, at, Building, Crosswalk, drive, lamp, polyline, Road, SceneFrame, set, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue,
  type LightState,
} from './kit';
import { Caption, LANE_N, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: "Feu rouge et ligne d'arrêt",
  desc: "Vue de dessus : votre voiture bleue s'arrête devant la ligne d'arrêt d'un feu qui vient de passer au rouge ; le passage piétons est situé au-delà de la ligne.",
} as const;

const STOP_LINE_Y = 164;
const CENTER_X0 = 180;
const vPath = polyline([[LANE_N, 224], [LANE_N, 187]]);

const STEPS = [
  at(0, drive('v', vPath, 4000, 'easeOut')),
  at(1000, set('light', 'red')),
  at(1000, lamp('v', 'brake', 3000)),
  at(4000, set('note', true)),
  at(5400, set('end', true)),
] as const;

/** Red light: V stops before the white stop line, the crosswalk lies beyond it. */
export default function PrioritesFeuRougeLigne({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const light = useValue<LightState>(tl, 'light', 'green');
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={10} width={84} height={44} />
      <Building x={272} y={10} width={80} height={42} color="#d8c9b8" />
      <Building x={282} y={190} width={70} height={42} color="#cfd6dc" />
      <Tree x={36} y={72} />
      <Tree x={118} y={26} size={0.8} />
      <Tree x={330} y={78} size={0.8} />
      <Road layout="cross" />
      <Crosswalk x={CENTER_X0} y={154} angle={-90} />
      <StopLine x={LANE_N} y={STOP_LINE_Y} angle={-90} />
      <TrafficLight x={226} y={172} state={light} />
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <Caption x={74} y={170} lines={['Arrêt absolu avant', 'la ligne d’arrêt']} visible={note} />
    </SceneFrame>
  );
}


