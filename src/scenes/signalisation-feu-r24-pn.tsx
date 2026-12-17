import { Actor, drive, lamp, par, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { FlashingRedPair, HalfBarrier, Rails, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Passage à niveau : deux feux rouges clignotants',
  desc: 'Deux feux rouges clignotent à un passage à niveau, les demi-barrières descendent. Aucun train visible. Une voiture bleue s’arrête avant le passage ; un train passe ensuite.',
} as const;

const RAIL_Y = 96;
const ego = polyline([[195, 310], [195, 172]]);
const train = polyline([[420, RAIL_Y], [96, RAIL_Y]]);

const STEPS = [
  par(
    drive('ego', ego, 5000, 'easeOut'),
    lamp('ego', 'brake', 5000),
    seq(wait(1000), set('down', true)),
    seq(wait(5400), drive('train', train, 1900, 'easeOut')),
  ),
  wait(200),
] as const;

/** Level crossing with R24 flashing red lights: the car stops before the barriers, then a train crosses. */
export default function SignalisationFeuR24Pn({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const down = useValue(tl, 'down', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} size={0.9} />
      <Tree x={310} y={30} size={0.8} />
      <Tree x={318} y={206} size={0.9} />
      <Road arms={['N', 'S']} centerLine="dashed" />
      <Rails y={RAIL_Y} />
      <rect x={150} y={RAIL_Y - 13} width={60} height={26} fill="#6f6a66" />
      <line x1={150} y1={RAIL_Y - 5} x2={210} y2={RAIL_Y - 5} stroke="#d9dde2" strokeWidth={2.4} />
      <line x1={150} y1={RAIL_Y + 5} x2={210} y2={RAIL_Y + 5} stroke="#d9dde2" strokeWidth={2.4} />
      <FlashingRedPair x={238} y={134} />
      <FlashingRedPair x={122} y={58} />
      <HalfBarrier px={222} py={128} length={44} restAngle={0} down={down} />
      <HalfBarrier px={138} py={64} length={44} restAngle={180} down={down} />
      <Actor id="ego" initial={startPose(ego)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="train" initial={startPose(train)}>
        <Vehicle kind="tram" color="#ce82ff" pose={{ x: 0, y: 0, angle: 0 }} />
        <Vehicle kind="tram" color="#afafaf" pose={{ x: -88, y: 0, angle: 0 }} />
        <Vehicle kind="tram" color="#afafaf" pose={{ x: -176, y: 0, angle: 0 }} />
      </Actor>
      <Tag x={76} y={190} lines={['Feux rouges', 'clignotants =', 'arrêt absolu']} />
    </SceneFrame>
  );
}
