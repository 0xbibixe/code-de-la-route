import { Actor, blink, drive, par, polyline, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait, palette, type Step } from './kit';
import { Caption, Guardrail, Lanes, laneY, Me, Tag } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Moto en inter-files',
  desc: "Vue de dessus : autoroute en bouchon, une moto passe entre deux files de voitures.",
} as const;

const TOP = 75;
const GAP = laneY(TOP, 0) + 15;
const SPACING = 46;
const COLORS = ['#9aa3ad', '#ff9600', '#f4f4f4', '#58cc02', '#ce82ff', '#9aa3ad', '#f4f4f4', '#ff9600'];
const fileA = polyline([[10, laneY(TOP, 0)], [46, laneY(TOP, 0)]]);
const fileB = polyline([[-14, laneY(TOP, 1)], [24, laneY(TOP, 1)]]);
const motoPath = polyline([[-30, GAP], [325, GAP]]);

const STEPS: readonly Step[] = [
  par(
    drive('fileA', fileA, 6000, 'easeOut'),
    drive('fileB', fileB, 6000, 'easeOut'),
    drive('moto', motoPath, 6000, 'linear'),
    blink('moto', 'left', 2400),
    seq(wait(2500), set('step', 1)),
  ),
];

function File({ shift }: { shift: number }) {
  return (
    <>
      {COLORS.map((color, i) => (
        <g key={`${color}-${i}`} transform={`translate(${i * SPACING - shift} 0)`}>
          <Vehicle kind={i % 4 === 2 ? 'van' : 'car'} color={color} />
        </g>
      ))}
    </>
  );
}

/** Traffic jam: only L3e / L5e motorcycles may filter between the two files. */
export default function LaRouteInterFiles({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Guardrail y={65} />
      <Lanes top={TOP} count={2} />
      <Actor id="fileA" initial={startPose(fileA)}>
        <File shift={0} />
      </Actor>
      <Actor id="fileB" initial={startPose(fileB)}>
        <File shift={20} />
      </Actor>
      <Actor id="moto" initial={startPose(motoPath)}>
        <g transform="scale(1.3)">
          <Me kind="moto" color={palette.red} />
        </g>
      </Actor>
      <Caption x={180} y={160} lines={['Inter-files :', 'motos L3e/L5e uniquement']} visible={step >= 1} />
      <Tag x={180} y={202} text="Largeur : 1 m maxi" color={palette.greenDark} visible={step >= 1} />
    </SceneFrame>
  );
}
