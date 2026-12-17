import {
  Actor, drive, lamp, par, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Distance de sécurité à 90 km/h',
  desc:
    "Vue de dessus : une voiture bleue roule à 90 km/h derrière une voiture rouge ; une jauge affiche l'écart (20 m, puis 50 m).",
} as const;

const A_X = 300;
const A_REAR = A_X - 18;
const vBack = polyline([[204, 135], [114, 135]]);

const STEPS = [
  par(
    seq(
      wait(2000),
      par(drive('v', vBack, 2000, 'easeInOut'), lamp('v', 'brake', 2000), set('gap', 1)),
      set('gap', 2),
      wait(2000),
    ),
  ),
] as const;

/** At 90 km/h the vehicle covers 25 m every second: keep two seconds, that is 50 m. */
export default function PrioritesDistance90({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const gap = useValue<number>(tl, 'gap', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} />
      <Tree x={130} y={52} size={0.9} />
      <Tree x={250} y={40} size={1.1} />
      <Tree x={60} y={204} size={0.9} />
      <Road layout="straight" />
      <Actor id="a" initial={{ x: A_X, y: 135, angle: 0 }}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Actor id="v" initial={startPose(vBack)}>
        <MeCar />
      </Actor>
      <Dim from={[222, 135]} to={[A_REAR, 135]} label="20 m" labelAt={[252, 172]} tickEvery={30} visible={gap === 0} />
      <Dim from={[132, 135]} to={[A_REAR, 135]} label="50 m = 2 s à 90 km/h" labelAt={[207, 172]} tickEvery={30} visible={gap >= 2} />
      <Caption x={180} y={14} width={190} lines={['25 m/s à 90 km/h']} visible={gap < 2} />
      <Caption x={180} y={14} width={190} lines={['2 s = 50 m']} tone="good" visible={gap >= 2} />
    </SceneFrame>
  );
}
