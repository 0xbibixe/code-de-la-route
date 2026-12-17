import {
  Actor, blink, Building, drive, lamp, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Tourne-à-droite avec piste cyclable',
  desc:
    "Vue de dessus : votre voiture bleue tourne à droite dans une rue latérale ; un cycliste roule sur la piste cyclable verte à votre droite, dans le même sens, et va tout droit.",
} as const;

const PISTE_X = 236;
const R = 30;
const CENTER: readonly [number, number] = [225, 165];
const onArc = (deg: number): [number, number] => [CENTER[0] + R * Math.cos((deg * Math.PI) / 180), CENTER[1] + R * Math.sin((deg * Math.PI) / 180)];
const STOP_DEG = 228;
const [stopX, stopY] = onArc(STOP_DEG);

const vToStop = pathFrom(195, 214).line(195, 165).arc(CENTER[0], CENTER[1], R, 180, STOP_DEG).build();
const vOnward = pathFrom(stopX, stopY).arc(CENTER[0], CENTER[1], R, STOP_DEG, 270).line(332, 135).build();
const cyclist = polyline([[PISTE_X, 196], [PISTE_X, 30]]);

const STEPS = [
  par(
    seq(
      par(drive('v', vToStop, 2800, 'easeOut'), seq(wait(1500), lamp('v', 'brake', 1300))),
      set('step', 1),
      wait(1200),
      drive('v', vOnward, 2000, 'easeIn'),
    ),
    blink('v', 'right', 6000),
    drive('c', cyclist, 6000, 'linear'),
  ),
] as const;

/** Turning right across a cycle track: give way to the cyclist going straight on. */
export default function PrioritesPisteCyclableDroite({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={262} y={16} width={86} height={50} />
      <Building x={262} y={180} width={86} height={44} color="#d8c9b8" />
      <Building x={16} y={16} width={110} height={52} color="#cfd6dc" />
      <Building x={16} y={178} width={110} height={46} />
      <Tree x={140} y={36} size={0.8} />
      <Road arms={['N', 'S', 'E']} />
      <g data-testid="cycle-track">
        <rect x={225} y={0} width={4} height={90} fill={palette.sidewalk} />
        <rect x={225} y={150} width={4} height={90} fill={palette.sidewalk} />
        <rect x={229} y={0} width={14} height={240} fill={palette.green} opacity={0.88} />
        <line x1={229} y1={90} x2={229} y2={150} stroke={palette.white} strokeWidth={1.5} strokeDasharray="4 4" />
        <line x1={243} y1={90} x2={243} y2={150} stroke={palette.white} strokeWidth={1.5} strokeDasharray="4 4" />
      </g>
      <Actor id="c" initial={startPose(cyclist)}>
        <Vehicle kind="bike" />
      </Actor>
      <Actor id="v" initial={startPose(vToStop)}>
        <MeCar />
      </Actor>
      <Caption x={84} y={146} width={170} lines={['Je cède au cycliste', 'de la piste']} tone="good" visible={step >= 1} />
    </SceneFrame>
  );
}
