import { Actor, blink, drive, fade, lamp, NumberArrow, par, Pedestrian, polyline, Road, SceneFrame, seq, Tree, useTimeline, Vehicle, wait } from './kit';
import { Pill, Show, VestIcon, WarnTriangle } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Panne sur la chaussée : les bons gestes',
  desc: "Vue de dessus : une voiture grise s'arrête sur la chaussée, feux de détresse allumés ; le conducteur enfile son gilet, descend côté accotement et pose un triangle derrière son véhicule.",
} as const;

const LANE = 135;
const CAR_X = 220;
const ARRIVE = polyline([[-40, LANE], [CAR_X, LANE]]);
const EXIT = polyline([[CAR_X + 2, 154], [CAR_X + 2, 162]]);
const WALK = polyline([[CAR_X + 2, 162], [118, 162]]);
const PLACE = polyline([[118, 162], [118, 141]]);
const BACK = polyline([[118, 141], [118, 162], [150, 181]]);
const TRI_WALK = polyline([[CAR_X - 4, 162], [118, 162]]);
const TRI_DOWN = polyline([[118, 162], [118, 138]]);

const STEPS = [
  par(
    seq(drive('a', ARRIVE, 1300, 'easeOut')),
    lamp('a', 'brake', 1300),
    seq(wait(1000), blink('a', 'hazard', 7000)),
    seq(wait(3000), fade('driver', 1, 150), drive('driver', EXIT, 400, 'linear'), drive('driver', WALK, 2300, 'easeInOut'), drive('driver', PLACE, 500, 'easeOut'), drive('driver', BACK, 800, 'easeInOut')),
    seq(wait(3400), fade('tri', 1, 150), drive('tri', TRI_WALK, 2300, 'easeInOut'), drive('tri', TRI_DOWN, 500, 'easeOut')),
  ),
  wait(500),
] as const;

const legends = [
  ['Feux de détresse', 1000],
  ['Gilet avant de descendre', 2000],
  ['Sortir côté sécurité', 3000],
  ['Triangle', 5500],
] as const;

/** Breakdown routine: hazards, vest, exit on the safe side, triangle. */
export default function PanneGestes({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect y={150} width={360} height={14} fill="#d9d9d9" />
      <rect y={170} width={360} height={4} fill="#9aa1ab" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={20 + i * 40} y={166} width={3} height={14} fill="#8a919b" />
      ))}
      <Tree x={320} y={60} size={0.9} />
      <Road layout="straight" />
      <Actor id="a" initial={{ x: -40, y: LANE, angle: 0 }}>
        <Vehicle kind="car" color="#9aa1ab" />
      </Actor>
      <Show tl={tl} from={2000} to={3300}>
        <VestIcon x={CAR_X} y={LANE - 36} />
      </Show>
      {legends.map(([text, at], i) => (
        <Show key={text} tl={tl} from={at}>
          <NumberArrow x={20} y={16 + i * 22} n={i + 1} />
          <Pill x={34} y={16 + i * 22} align="start" lines={[text]} tone={i === 0 ? 'orange' : i === 3 ? 'red' : 'ink'} />
        </Show>
      ))}
      <Actor id="tri" initial={{ x: CAR_X - 4, y: 162, angle: 180 }} initialOpacity={0}>
        <WarnTriangle x={0} y={0} />
      </Actor>
      <Actor id="driver" initial={{ x: CAR_X + 2, y: 154, angle: 90 }} initialOpacity={0}>
        <Pedestrian kind="adult" color="#f2e600" />
      </Actor>
    </SceneFrame>
  );
}
