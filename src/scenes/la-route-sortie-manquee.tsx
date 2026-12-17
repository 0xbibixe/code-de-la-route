import { Actor, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, wait, palette } from './kit';
import { Guardrail, Lanes, laneY, Me, Panel, Tag } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Sortie manquée',
  desc: "Vue de dessus : une voiture bleue dépasse la sortie, le conducteur continue tout droit.",
} as const;

const TOP = 70;
const RIGHT = laneY(TOP, 1);
const mePath = polyline([[-30, RIGHT], [327, RIGHT]]);
const ramp = pathFrom(140, RIGHT).line(185, RIGHT).curve(220, RIGHT, 240, 160, 265, 212).line(280, 252).build();

const STEPS = [
  par(
    drive('me', mePath, 6000, 'linear'),
    seq(wait(2800), set('step', 1), wait(1200), set('step', 2), wait(800), set('step', 3)),
  ),
] as const;

/** Missed exit: carry on to the next one, no U-turn, no reversing. */
export default function LaRouteSortieManquee({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={200} size={0.9} />
      <Tree x={110} y={214} />
      <Tree x={330} y={170} size={0.8} />
      <Guardrail y={60} />
      <path d={ramp.d} fill="none" stroke={palette.white} strokeWidth={31} />
      <path d={ramp.d} fill="none" stroke={palette.asphalt} strokeWidth={28} />
      <Lanes top={TOP} count={2} />
      <rect x={146} y={126} width={40} height={4} fill={palette.asphalt} />
      <Panel x={290} y={36} lines={['Sortie suivante', '8 km']} visible={step >= 1} />
      <Actor id="me" initial={startPose(mePath)}>
        <Me />
      </Actor>
      <Tag x={110} y={176} text="Demi-tour interdit" visible={step >= 2} />
      <Tag x={120} y={204} text="Marche arrière interdite" visible={step >= 3} />
    </SceneFrame>
  );
}
