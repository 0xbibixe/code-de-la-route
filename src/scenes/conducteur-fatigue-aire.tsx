import {
  Actor, blink, drive, lamp, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose, Tree,
  useTimeline, useValue, Vehicle, wait, at, palette, laneCoord,
} from './kit';
import { Caption, Speech, Zzz } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Premiers signes de fatigue sur autoroute',
  desc:
    "Vue de dessus : sur une autoroute, une voiture bleue quitte la voie de droite pour entrer sur une aire de repos ; " +
    'une bulle « bâillements » apparaît au-dessus d\u2019elle.',
} as const;

const RIGHT = laneCoord('E', 1); // right-hand lane of the carriageway
const LEFT = laneCoord('E', 0);
const AISLE_Y = 191;

const cruise = polyline([[30, RIGHT], [100, RIGHT]]);
const exitAndPark = pathFrom(100, RIGHT)
  .curve(135, RIGHT, 140, AISLE_Y, 170, AISLE_Y)
  .line(206, AISLE_Y)
  .arc(206, AISLE_Y + 24, 24, -90, 0)
  .line(230, 222)
  .build();
const grey = polyline([[120, LEFT], [420, LEFT]]);
const red = polyline([[10, LEFT], [330, LEFT]]);
const BAY_X = 230;

const STEPS = [
  par(
    seq(drive('blue', cruise, 2000, 'linear'), drive('blue', exitAndPark, 3400, 'easeOut')),
    at(2000, blink('blue', 'right', 2600)),
    at(3500, lamp('blue', 'brake', 1900)),
    drive('grey', grey, 7600, 'linear'),
    drive('red', red, 7600, 'linear'),
    at(2400, set('step', 1)),
    at(5400, set('step', 2)),
    at(6000, set('step', 3)),
    wait(7600),
  ),
] as const;

/** First signs of fatigue on a motorway: leave at the next rest area and sleep. */
export default function ConducteurFatigueAire({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={30} y={206} size={1.1} />
      <Tree x={66} y={222} size={0.8} />
      <Road lanes={2} centerLine="double" />
      <path d={exitAndPark.d} fill="none" stroke={palette.asphalt} strokeWidth={26} strokeLinejoin="round" />
      <rect x={150} y={181} width={200} height={57} fill={palette.asphalt} />
      <rect x={150} y={181} width={200} height={57} fill="none" stroke={palette.white} strokeWidth={1.5} opacity={0.8} />
      {[165, 191, 217, 243, 269, 295].map((x) => (
        <line key={x} x1={x} y1={203} x2={x} y2={236} stroke={palette.white} strokeWidth={1.5} opacity={0.85} />
      ))}
      <Actor id="park1" initial={{ x: 178, y: 220, angle: 90 }}><Vehicle kind="car" color="#e5e5e5" /></Actor>
      <Actor id="park2" initial={{ x: 256, y: 220, angle: 90 }}><Vehicle kind="car" color={palette.gold} /></Actor>
      <Actor id="grey" initial={startPose(grey)}><Vehicle kind="car" color="#9aa0a8" /></Actor>
      <Actor id="red" initial={startPose(red)}><Vehicle kind="car" color={palette.red} /></Actor>
      <Actor id="blue" initial={startPose(cruise)}>
        <Vehicle kind="car" color={palette.blue} signals={{ right: false }} />
      </Actor>
      <Speech x={72} y={176} tail="up" lines={['Bâillements,', 'paupières lourdes']} visible={step === 0} tone="bad" />
      <Zzz x={BAY_X - 16} y={206} visible={step >= 2} />
      <Caption x={248} y={20} lines={['Dormir au moins une', 'vingtaine de minutes']} visible={step >= 3} tone="good" />
    </SceneFrame>
  );
}
