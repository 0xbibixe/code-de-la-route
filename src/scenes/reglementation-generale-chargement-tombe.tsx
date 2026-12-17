import { Actor, blink, drive, fade, lamp, par, Pedestrian, pathFrom, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Crate, Pill, Show, VestIcon, WarnTriangle } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Chargement tombé sur la chaussée',
  desc: "Vue de dessus : une caisse tombe d'une camionnette sur la chaussée ; le conducteur allume ses feux de détresse, enfile son gilet et pose le triangle.",
} as const;

const LANE = 135;
const DROP_X = 134;
const TRI_X = 66;
const SHOULDER_Y = 160;
const van1 = polyline([[-50, LANE], [DROP_X, LANE]]);
const van2 = pathFrom(DROP_X, LANE).line(150, LANE).curve(200, LANE, 214, SHOULDER_Y, 262, SHOULDER_Y).build();
const crate1 = polyline([[-50, LANE], [DROP_X, LANE]]);
const crate2 = polyline([[DROP_X, LANE], [DROP_X - 16, LANE + 4]]);
const carB = polyline([[-40, LANE], [16, LANE]]);
const walk = polyline([[258, SHOULDER_Y + 14], [TRI_X, SHOULDER_Y + 14]]);
const triWalk = polyline([[254, SHOULDER_Y + 14], [TRI_X, SHOULDER_Y + 14]]);
const triDown = polyline([[TRI_X, SHOULDER_Y + 14], [TRI_X, LANE + 2]]);

const STEPS = [
  par(
    seq(drive('van', van1, 1600, 'linear'), drive('van', van2, 2600, 'easeOut')),
    lamp('van', 'brake', 4200),
    seq(wait(3000), blink('van', 'hazard', 5000)),
    drive('crate', crate1, 1600, 'linear'),
    seq(wait(1600), drive('crate', crate2, 350, 'easeOut')),
    seq(wait(3200), drive('b', carB, 3700, 'easeOut')),
    lamp('b', 'brake', 8000),
    seq(wait(4300), fade('driver', 1, 150), drive('driver', walk, 2700, 'easeInOut')),
    seq(wait(4300), fade('tri', 1, 150), drive('tri', triWalk, 2700, 'easeInOut'), drive('tri', triDown, 450, 'easeOut')),
  ),
] as const;

/** A crate falls from a van: hazard lights, vest, then the warning triangle before the crate. */
export default function ChargementTombe({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={150} width={360} height={30} fill="#cdbf9f" />
      <Tree x={300} y={50} size={0.9} />
      <Tree x={80} y={52} />
      <Road layout="straight" />
      <Actor id="van" initial={startPose(van1)}>
        <Vehicle kind="van" color="#f4f4f4" />
      </Actor>
      <Actor id="b" initial={startPose(carB)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="crate" initial={startPose(crate1)}>
        <Crate size={13} />
      </Actor>
      <Show tl={tl} from={3000}>
        <Pill x={236} y={118} lines={['Feux de détresse']} tone="orange" />
      </Show>
      <Show tl={tl} from={4300} to={5600}>
        <VestIcon x={262} y={190} />
      </Show>
      <Show tl={tl} from={7500}>
        <Pill x={TRI_X + 52} y={186} lines={['Triangle avant la caisse']} tone="red" />
      </Show>
      <Actor id="tri" initial={{ x: 254, y: SHOULDER_Y + 14, angle: 180 }} initialOpacity={0}>
        <WarnTriangle x={0} y={0} />
      </Actor>
      <Actor id="driver" initial={{ x: 258, y: SHOULDER_Y + 14, angle: 180 }} initialOpacity={0}>
        <Pedestrian kind="adult" color="#f2e600" />
      </Actor>
    </SceneFrame>
  );
}
