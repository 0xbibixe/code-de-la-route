import { Actor, blink, drive, lamp, par, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Fin de file à allure fortement réduite',
  desc: "Vue de dessus : quatre voitures forment une file à l'arrêt ; la dernière, une voiture rouge, allume ses feux de détresse en arrivant, les trois autres non.",
} as const;

const LANE = 135; // right-hand lane, both lanes go east
const SLOW = 22;
const c1 = polyline([[296, LANE], [296 + SLOW, LANE]]);
const c2 = polyline([[254, LANE], [254 + SLOW, LANE]]);
const c3 = polyline([[212, LANE], [212 + SLOW, LANE]]);
const c4 = polyline([[-40, LANE], [170, LANE]]);
const d = polyline([[-40, LANE], [66, LANE]]);

const STEPS = [
  par(
    drive('c1', c1, 2200, 'easeOut'),
    drive('c2', c2, 2200, 'easeOut'),
    drive('c3', c3, 2200, 'easeOut'),
    lamp('c1', 'brake', 7000),
    lamp('c2', 'brake', 7000),
    lamp('c3', 'brake', 7000),
    drive('c4', c4, 4600, 'easeOut'),
    lamp('c4', 'brake', 7000),
    seq(wait(3000), blink('c4', 'hazard', 4000)),
    seq(wait(4400), drive('d', d, 2600, 'easeOut')),
  ),
] as const;

/** End of a slow queue: only the last car switches its hazard lights on. */
export default function BouchonDetresse({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} />
      <Tree x={300} y={190} size={0.9} />
      <Tree x={90} y={200} size={0.8} />
      <Road layout="straight" />
      <Actor id="c1" initial={{ x: 296, y: LANE, angle: 0 }}><Vehicle kind="car" color="#ce82ff" /></Actor>
      <Actor id="c2" initial={{ x: 254, y: LANE, angle: 0 }}><Vehicle kind="car" color="#58cc02" /></Actor>
      <Actor id="c3" initial={{ x: 212, y: LANE, angle: 0 }}><Vehicle kind="van" color="#ffc800" /></Actor>
      <Actor id="c4" initial={startPose(c4)}><Vehicle kind="car" color="#ff4b4b" /></Actor>
      <Actor id="d" initial={startPose(d)}><Vehicle kind="car" color="#1cb0f6" /></Actor>
      <Show tl={tl} from={3000}>
        <Pill x={170} y={72} lines={['Dernier véhicule', 'de la file']} tone="orange" />
      </Show>
    </SceneFrame>
  );
}
