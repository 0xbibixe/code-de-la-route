import { Actor, drive, laneCoord, par, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Beam, Caption, Me, Tag } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Croisement de nuit sur route non éclairée',
  desc:
    "Vue de dessus, de nuit : la voiture bleue passe de feux de route à feux de croisement à l'approche d'une voiture venant en sens inverse.",
} as const;

const BLUE_Y = laneCoord('E');
const RED_Y = laneCoord('W');
const bluePath = polyline([[10, BLUE_Y], [197, BLUE_Y]]);
const redPath = polyline([[350, RED_Y], [163, RED_Y]]);

const STEPS = [
  par(
    drive('blue', bluePath, 7000, 'linear'),
    drive('red', redPath, 7000, 'linear'),
    seq(wait(2000), set('beam', 1), wait(3300), set('note', true)),
  ),
] as const;

/** Night driving: switch from main beam to dipped beam early enough, before meeting the other car. */
export default function LaRouteCroisementNuit({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const dipped = useValue<number>(tl, 'beam', 0) === 1;
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#2f4a38">
      <Tree x={30} y={50} />
      <Tree x={90} y={40} size={0.8} />
      <Tree x={300} y={50} />
      <Tree x={50} y={196} size={0.9} />
      <Tree x={250} y={204} />
      <Road layout="straight" />
      <rect width={360} height={240} fill="#070d1f" opacity={0.6} />
      <Actor id="red" initial={startPose(redPath)}>
        <Beam length={70} spread={18} />
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Actor id="blue" initial={startPose(bluePath)}>
        <Beam length={dipped ? 50 : 160} spread={dipped ? 17 : 26} opacity={dipped ? 0.6 : 0.75} />
        <Me />
      </Actor>
      <Tag x={95} y={186} text={dipped ? 'Feux de croisement' : 'Feux de route'} color={dipped ? palette.greenDark : palette.blueDark} />
      <Caption x={265} y={176} lines={['Croisement', 'assez tôt']} visible={note} />
    </SceneFrame>
  );
}
