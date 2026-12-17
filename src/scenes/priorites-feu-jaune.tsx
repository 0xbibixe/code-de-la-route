import {
  Actor, at, Building, drive, lamp, polyline, Road, SceneFrame, set, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue,
  type LightState,
} from './kit';
import { Caption, LANE_N, MeCar } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu jaune fixe à distance d’arrêt confortable',
  desc: "Vue de dessus : votre voiture bleue roule à 50 km/h à 25 m d'un feu qui vient de passer au jaune fixe ; la chaussée est sèche et aucun véhicule ne vous suit.",
} as const;

const vPath = polyline([[LANE_N, 232], [LANE_N, 187]]);

const STEPS = [
  at(0, drive('v', vPath, 4600, 'easeOut')),
  at(1000, set('light', 'orange')),
  at(1000, lamp('v', 'brake', 3600)),
  at(2400, set('start', false)),
  at(3300, set('note', true)),
  at(4000, set('light', 'red')),
  at(5600, set('end', true)),
] as const;

/** Steady amber with room to stop: V brakes progressively and stops before the line. */
export default function PrioritesFeuJaune({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const light = useValue<LightState>(tl, 'light', 'green');
  const start = useValue(tl, 'start', true);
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
      <StopLine x={LANE_N} y={164} angle={-90} />
      <TrafficLight x={226} y={172} state={light} />
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <Caption x={66} y={176} lines={['50 km/h,', 'feu à 25 m']} visible={start} />
      <Caption x={66} y={168} lines={['Arrêt possible', 'en sécurité :', 'je m’arrête']} visible={note} />
    </SceneFrame>
  );
}
