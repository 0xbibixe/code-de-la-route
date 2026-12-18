import { Actor, blink, Building, drive, lamp, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Me, RealSign, SpeedBadge, Sidewalk } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: "Enfants près d'un arrêt de car scolaire",
  desc:
    "Vue de dessus : un car scolaire est arrêté, feux de détresse allumés, des enfants marchent sur le trottoir vers sa porte ; la voiture qui le suit ralentit nettement à environ 30 km/h et reste derrière.",
} as const;

const car = polyline([[-40, 135], [100, 135]]);
const kids = [
  { id: 'k1', path: polyline([[40, 158], [172, 157]]), color: palette.purple, wait: 300 },
  { id: 'k2', path: polyline([[10, 158], [186, 160]]), color: palette.gold, wait: 700 },
  { id: 'k3', path: polyline([[-10, 160], [198, 158]]), color: palette.green, wait: 1100 },
] as const;

const STEPS = [
  par(
    blink('bus', 'hazard', 6000),
    seq(drive('car', car, 4300, 'easeOut'), set('step', 2), wait(1500)),
    lamp('car', 'brake', 5800),
    seq(wait(900), set('step', 1)),
    ...kids.map((k) => seq(wait(k.wait), drive(k.id, k.path, 4500, 'easeOut'))),
  ),
] as const;

/** A school bus stops; children are around: slow down well below the limit. */
export default function ExemplesEcoleArretBus({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={178} width={100} height={46} />
      <Tree x={250} y={30} />
      <Tree x={20} y={206} size={1.1} />
      <Sidewalk y={74} />
      <Sidewalk y={150} />
      <Road layout="straight" />
      <RealSign code="A13a" x={80} y={196} size={30} />
      <Actor id="bus" initial={{ x: 200, y: 135, angle: 0 }}>
        <Vehicle kind="bus" color={palette.gold} />
      </Actor>
      {kids.map((k) => (
        <Actor key={k.id} id={k.id} initial={startPose(k.path)}>
          <Pedestrian kind="child" color={k.color} />
        </Actor>
      ))}
      <Actor id="car" initial={startPose(car)}>
        <Me />
      </Actor>
      <SpeedBadge x={306} y={34} value={30} visible={step >= 2} />
      <Caption x={95} y={8} lines={['Enfants près du car']} visible={step >= 1} />
      <Caption x={95} y={36} lines={['Je ralentis']} visible={step >= 2} />
    </SceneFrame>
  );
}
