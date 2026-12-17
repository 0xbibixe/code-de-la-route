import { Actor, blink, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Guardrail, Lanes, laneY, Me, OrangeBeacon, SpeedBadge } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Véhicule à feux spéciaux sur la BAU',
  desc:
    "Vue de dessus : une dépanneuse à feux orange est arrêtée sur la bande d'arrêt d'urgence, la voiture bleue sur la voie de droite se déporte à gauche.",
} as const;

const TOP = 70;
const LEFT = laneY(TOP, 0);
const RIGHT = laneY(TOP, 1);
const BAU_Y = TOP + 60 + 11;
const slowDown = pathFrom(-20, RIGHT).line(125, RIGHT).build();
const changeLane = pathFrom(125, RIGHT).line(135, RIGHT).curve(165, RIGHT, 170, LEFT, 200, LEFT).line(335, LEFT).build();
const towPath = polyline([[250, BAU_Y], [250, BAU_Y]]);

const STEPS = [
  par(
    seq(drive('me', slowDown, 3000, 'easeOut'), drive('me', changeLane, 3000, 'easeIn')),
    seq(blink('tow', 'beacon', 6000)),
    seq(wait(1000), set('spd', 100), wait(1000), set('spd', 90)),
    seq(wait(2800), blink('me', 'left', 3200)),
  ),
] as const;

/** Special vehicle stopped on the hard shoulder: slow down and move over if it is safe. */
export default function LaRouteVehiculeBau({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const spd = useValue<number>(tl, 'spd', 110);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={190} size={0.9} />
      <Tree x={160} y={208} />
      <Tree x={320} y={196} size={0.9} />
      <Guardrail y={60} />
      <Lanes top={TOP} count={2} bau={22} />
      <Actor id="tow" initial={startPose(towPath)}>
        <Vehicle kind="truck" color="#ecebe6" />
        <OrangeBeacon x={20} />
      </Actor>
      <Actor id="me" initial={startPose(slowDown)}>
        <Me />
      </Actor>
      <SpeedBadge x={46} y={28} value={spd} />
      <Caption x={180} y={176} lines={['Ralentir, changer de voie']} />
    </SceneFrame>
  );
}
