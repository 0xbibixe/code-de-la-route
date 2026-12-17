import { Actor, blink, drive, par, pathFrom, polyline, RoadArrow, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Leader, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Véhicule de secours avec avertisseurs',
  desc: 'Une ambulance avec gyrophare et sirène arrive derrière une voiture bleue qui se range à droite et ralentit ; l’ambulance la dépasse.',
} as const;

const RIGHT = 135;
const LEFT = 105;

const egoCruise = polyline([[40, RIGHT], [100, RIGHT]]);
const egoPull = pathFrom(100, RIGHT).curve(114, RIGHT, 122, 144, 142, 144).line(176, 144).build();
const ambJoin = pathFrom(-80, LEFT).line(-36, LEFT).curve(-16, LEFT, -8, RIGHT, 16, RIGHT).build();
const ambFollow = polyline([[16, RIGHT], [46, RIGHT]]);
const ambPass = pathFrom(46, RIGHT).curve(66, RIGHT, 78, LEFT, 102, LEFT).line(318, LEFT).build();

const STEPS = [
  par(
    seq(drive('ego', egoCruise, 1500, 'linear'), drive('ego', egoPull, 3300, 'easeOut')),
    seq(wait(1000), blink('ego', 'right', 3800)),
    seq(wait(1200), set('range', true)),
    blink('amb', 'beacon', 6600),
    seq(drive('amb', ambJoin, 1700, 'linear'), drive('amb', ambFollow, 900, 'linear'), drive('amb', ambPass, 3900, 'linear')),
  ),
  wait(0),
] as const;

/** Siren behind: the car signals right, pulls over and slows so the ambulance can pass. */
export default function SignalisationVehiculePrioritaire({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const range = useValue(tl, 'range', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={22} y={28} size={0.9} />
      <Tree x={250} y={36} size={0.8} />
      <Tree x={120} y={206} size={0.9} />
      <Tree x={310} y={208} size={0.8} />
      <Streets h={{ at: 120, hw: 30, center: 'dashed' }} />
      <RoadArrow x={64} y={105} angle={0} />
      <RoadArrow x={236} y={135} angle={0} />
      <Actor id="ego" initial={startPose(egoCruise)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="amb" initial={startPose(ambJoin)}>
        <Vehicle kind="ambulance" />
      </Actor>
      <Tag x={92} y={54} lines={['Avertisseurs', 'spéciaux']} />
      <Leader from={[236, 178]} to={[174, 152]} visible={range} />
      <Tag x={262} y={188} lines={['Je me range']} visible={range} />
    </SceneFrame>
  );
}
