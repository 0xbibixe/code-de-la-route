import { Actor, blink, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, palette, Tree, useTimeline, useValue, Vehicle } from './kit';
import { Caption, Guardrail, Lanes, Me, OTHER, SpeedBadge } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Accélérer sur la voie d\'accélération',
  desc:
    "Vue de dessus : une voiture quitte une bretelle, accélère sur la voie d'accélération jusqu'à la vitesse de la file de droite de l'autoroute, puis s'insère derrière un fourgon.",
} as const;

const ramp = pathFrom(-10, 206).curve(40, 206, 30, 126, 90, 126).build();
const accel = polyline([[90, 126], [232, 126]]);
const merge = pathFrom(232, 126).line(250, 126).curve(280, 126, 282, 96, 312, 96).line(318, 96).build();
const van = polyline([[-80, 96], [250, 96]]);
const lead = polyline([[170, 96], [430, 96]]);
const left = polyline([[-60, 66], [300, 66]]);

const STEPS = [
  par(
    seq(set('step', 1), drive('c', ramp, 2000, 'easeIn'), set('step', 2), drive('c', accel, 2400, 'easeIn'), set('step', 3), par(drive('c', merge, 1800, 'linear'), blink('c', 'left', 1800))),
    drive('van', van, 6200, 'linear'),
    drive('lead', lead, 6200, 'linear'),
    drive('left', left, 6200, 'linear'),
  ),
] as const;

/** Slip road: build up to motorway speed on the acceleration lane, then merge into a gap. */
export default function ExemplesAutorouteAcceleration({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={26} />
      <Tree x={300} y={200} size={0.9} />
      <Guardrail y={46} />
      <path d={ramp.d} fill="none" stroke={palette.asphalt} strokeWidth={30} />
      <Lanes top={51} count={2} />
      <polygon points="60,111 60,141 220,141 300,111" fill={palette.asphalt} />
      <polyline points="60,140 220,140 300,111" fill="none" stroke={palette.white} strokeWidth={1.8} />
      <Actor id="left" initial={startPose(left)}>
        <Vehicle kind="truck" color="#f4f4f4" />
      </Actor>
      <Actor id="lead" initial={startPose(lead)}>
        <Vehicle kind="car" color={OTHER} />
      </Actor>
      <Actor id="van" initial={startPose(van)}>
        <Vehicle kind="van" color={palette.gold} />
      </Actor>
      <Actor id="c" initial={startPose(ramp)}>
        <Me />
      </Actor>
      <SpeedBadge x={310} y={178} value={50} visible={step === 1} />
      <SpeedBadge x={310} y={178} value={90} visible={step === 2} />
      <SpeedBadge x={310} y={178} value={110} visible={step === 3} />
      <Caption x={95} y={206} lines={["Je m'insère"]} visible={step >= 3} />
    </SceneFrame>
  );
}
