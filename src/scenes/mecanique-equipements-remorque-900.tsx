import { Actor, blink, drive, palette, par, pathFrom, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle } from './kit';
import { GrowBar, Pill, Show, Trailer } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Voiture et remorque : le permis B suffit-il ?',
  desc: "Vue de dessus : voiture rouge (PTAC 1 700 kg) attelée à une remorque bâchée (PTAC 900 kg) qui s'engage sur une route nationale ; légendes des PTAC au-dessus de chaque élément",
} as const;

const R = 24;
const entry = pathFrom(110, 205).line(110, 135 + R).arc(110 + R, 135 + R, R, 180, 270).line(134, 135).build();
const along = pathFrom(134, 135).line(272, 135).build();
const STEPS = [par(seq(drive('rig', entry, 2300, 'linear'), drive('rig', along, 4700, 'linear')), blink('rig', 'right', 2400))] as const;

const GAUGE_X = 60;
const GAUGE_W = 240;

/** Car (1 700) + trailer (900) = 2 600 kg, under the 3 500 kg limit of licence B. */
export default function Remorque900({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect x={92} y={150} width={36} height={90} fill="#d8c9a0" />
      <Tree x={40} y={196} />
      <Tree x={310} y={200} size={0.9} />
      <Road layout="straight" />
      <Actor id="rig" initial={startPose(entry)}>
        <g transform="translate(-50 0)">
          <Trailer />
        </g>
        <Vehicle kind="car" color="#ff4b4b" />
        <Show tl={tl} from={2600}>
          <Pill x={30} y={34} lines={['PTAC 1 700 kg']} tone="red" />
          <Pill x={-76} y={34} lines={['PTAC 900 kg']} tone="gold" />
        </Show>
      </Actor>
      <Show tl={tl} from={2200}>
        <Pill x={180} y={16} lines={['1 700 + 900 = 2 600 kg']} tone="white" size={13} />
        <rect x={GAUGE_X} y={34} width={GAUGE_W} height={14} rx={7} fill="#fff" stroke={palette.gray} strokeWidth={2} />
        <line x1={GAUGE_X + GAUGE_W} y1={28} x2={GAUGE_X + GAUGE_W} y2={54} stroke={palette.red} strokeWidth={3} />
        <Pill x={GAUGE_X + GAUGE_W - 50} y={70} lines={['3 500 kg max (permis B)']} tone="ink" />
      </Show>
      <GaugeFill tl={tl} />
      <Show tl={tl} from={4400}>
        <Pill x={180} y={206} lines={['Remorque > 750 kg,', 'ensemble ≤ 3 500 kg : permis B']} tone="green" />
      </Show>
    </SceneFrame>
  );
}

function GaugeFill({ tl }: { tl: Parameters<typeof GrowBar>[0]['tl'] }) {
  return <GrowBar tl={tl} x1={GAUGE_X + 3} x2={GAUGE_X + 3 + ((GAUGE_W - 6) * 2600) / 3500} y={41} h={8} from={2400} to={3800} color={palette.green} />;
}
