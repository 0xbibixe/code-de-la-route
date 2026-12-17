import { Actor, blink, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Caption, Me } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Ligne continue accolée à une discontinue',
  desc:
    "Vue de dessus : une route à double sens, ligne continue accolée à une discontinue ; la voiture bleue est du côté de la ligne discontinue et dépasse un cycliste.",
} as const;

const DASH_END = 300;
const meStart = polyline([[20, 135], [105, 135]]);
const meOvertake = pathFrom(105, 135).curve(135, 135, 140, 106, 170, 106).line(215, 106).curve(245, 106, 250, 135, 285, 135).build();
const bikePath = polyline([[140, 146], [170, 146]]);

const STEPS = [
  par(
    seq(drive('me', meStart, 2000, 'linear'), drive('me', meOvertake, 4000, 'linear')),
    seq(blink('me', 'left', 4000), blink('me', 'right', 2000)),
    drive('bike', bikePath, 6000, 'linear'),
    seq(wait(5000), set('step', 1)),
  ),
] as const;

/** Solid line next to a dashed line: crossing is allowed on the dashed side, if the manoeuvre ends before the dashes do. */
export default function LaRouteLigneAccolee({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={50} />
      <Tree x={300} y={60} size={0.9} />
      <Tree x={90} y={196} size={0.9} />
      <Tree x={320} y={206} />
      <rect x={0} y={90} width={360} height={60} fill={palette.asphalt} />
      <line x1={0} y1={91.5} x2={360} y2={91.5} stroke={palette.white} strokeWidth={1.8} />
      <line x1={0} y1={148.5} x2={360} y2={148.5} stroke={palette.white} strokeWidth={1.8} />
      <line x1={0} y1={117.6} x2={360} y2={117.6} stroke={palette.white} strokeWidth={2.6} />
      <line x1={0} y1={122.4} x2={DASH_END} y2={122.4} stroke={palette.white} strokeWidth={2.6} strokeDasharray="10 9" />
      <line x1={DASH_END} y1={122.4} x2={360} y2={122.4} stroke={palette.white} strokeWidth={2.6} />
      <line x1={DASH_END} y1={96} x2={DASH_END} y2={146} stroke={palette.gold} strokeWidth={1.6} strokeDasharray="3 4" />
      <Actor id="bike" initial={startPose(bikePath)}>
        <g transform="scale(1.7)">
          <Vehicle kind="bike" color="#ff4b4b" />
        </g>
      </Actor>
      <Actor id="me" initial={startPose(meStart)}>
        <Me />
      </Actor>
      <Caption x={180} y={170} lines={['Manoeuvre terminée avant', 'la fin de la discontinue']} visible={step >= 1} />
    </SceneFrame>
  );
}
