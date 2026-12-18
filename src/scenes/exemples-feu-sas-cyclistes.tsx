import { Actor, BikeBox, drive, lamp, par, pathFrom, polyline, SceneFrame, seq, set, startPose, palette, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Me, Sidewalk } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Sas pour cyclistes au feu rouge',
  desc:
    "Vue de dessus : au feu rouge, une voiture s'arrête derrière la ligne ; deux cyclistes arrivent par la bande cyclable et se placent dans le sas vert devant elle ; au feu vert ils repartent les premiers.",
} as const;

const bike1 = pathFrom(-40, 143).line(180, 143).curve(230, 143, 232, 138, 246, 138).build();
const bike2 = pathFrom(-80, 143).line(190, 143).curve(222, 143, 226, 106, 247, 106).build();
const car = polyline([[-40, 112], [196, 112]]);
const go1 = polyline([[246, 138], [330, 143]]);
const go2 = polyline([[247, 106], [305, 106]]);
const goCar = polyline([[196, 112], [248, 112]]);

const STEPS = [
  par(
    seq(drive('car', car, 3200, 'easeOut'), wait(1300), drive('car', goCar, 1500, 'easeIn')),
    lamp('car', 'brake', 4500),
    seq(drive('b1', bike1, 3300, 'easeOut'), wait(1200), drive('b1', go1, 1500, 'easeIn')),
    seq(wait(300), drive('b2', bike2, 3500, 'easeOut'), wait(900), drive('b2', go2, 1400, 'easeIn')),
    seq(wait(3400), set('step', 1), wait(1100), set('step', 2), wait(1600)),
  ),
] as const;

/** Advanced bike box: cyclists wait in front of the cars and leave first. */
export default function ExemplesFeuSasCyclistes({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={330} y={30} />
      <Tree x={320} y={196} size={1.1} />
      <Sidewalk y={70} />
      <Sidewalk y={158} height={18} />
      <rect x={0} y={86} width={360} height={72} fill={palette.asphalt} />
      <rect x={0} y={132} width={360} height={22} fill="#4f8a3a" opacity={0.4} data-testid="bike-lane" />
      <line x1={0} y1={88} x2={360} y2={88} stroke={palette.white} strokeWidth={1.8} />
      <line x1={0} y1={156} x2={360} y2={156} stroke={palette.white} strokeWidth={1.8} />
      <line x1={0} y1={131} x2={236} y2={131} stroke={palette.white} strokeWidth={1.8} strokeDasharray="10 9" />
      <BikeBox x={246} y={122} width={64} depth={16} />
      <StopLine x={222} y={112} angle={0} width={32} />
      <TrafficLight x={268} y={64} state={step >= 2 ? 'green' : 'red'} />
      <Actor id="car" initial={startPose(car)}>
        <Me />
      </Actor>
      <Actor id="b1" initial={startPose(bike1)}>
        <Vehicle kind="bike" />
      </Actor>
      <Actor id="b2" initial={startPose(bike2)}>
        <Vehicle kind="bike" color={palette.orange} />
      </Actor>
      <Caption x={85} y={8} lines={['Sas vélo']} visible={step >= 1} />
      <Caption x={85} y={36} lines={['Cyclistes en premier']} visible={step >= 2} />
    </SceneFrame>
  );
}
