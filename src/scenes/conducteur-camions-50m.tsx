import {
  Actor, at, drive, laneCoord, par, polyline, Road, SceneFrame, set, startPose, Sign, Tree,
  useTimeline, useValue, Vehicle, wait, palette, FONT_FAMILY,
} from './kit';
import { Caption, Pinned } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Distance de sécurité entre deux poids lourds',
  desc:
    "Vue de dessus : sur une route à deux voies, deux camions de 12 tonnes roulent l'un derrière l'autre ; " +
    'une règle graduée indique la distance entre eux, avec la mention 50 m.',
} as const;

const LANE = laneCoord('E', 1);
const TRUCK_LEN = 66;
const GAP = 120; // schematic: drawn gap that stands for 50 m
const WHITE_X = 58;
const YELLOW_X = WHITE_X + TRUCK_LEN + GAP;
const MOVE = 44;
const white = polyline([[WHITE_X, LANE], [WHITE_X + MOVE, LANE]]);
const yellow = polyline([[YELLOW_X, LANE], [YELLOW_X + MOVE, LANE]]);
const RULER_FROM = TRUCK_LEN / 2;
const MS_PER_STEP = 260;
const rulerSteps = [1, 2, 3, 4, 5].map((n, i) => at(3000 + i * MS_PER_STEP, set('ruler', n)));

const STEPS = [
  par(
    drive('white', white, 7000, 'linear'),
    drive('yellow', yellow, 7000, 'linear'),
    ...rulerSteps,
    at(5000, set('cap', true)),
    wait(7000),
  ),
] as const;

/** Two heavy trucks on a main road: at least 50 m between them. */
export default function ConducteurCamions50m({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const ruler = useValue(tl, 'ruler', 0);
  const cap = useValue(tl, 'cap', false);
  const initial = startPose(white);
  const len = (GAP * ruler) / 5;
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={24} y={30} size={1.1} />
      <Tree x={300} y={36} size={0.9} />
      <Tree x={300} y={214} size={1} />
      <Road lanes={2} centerLine="double" />
      <Actor id="white" initial={initial}><Vehicle kind="truck" color="#f4f4f4" /></Actor>
      <Actor id="yellow" initial={startPose(yellow)}>
        <Vehicle kind="truck" color={palette.gold} />
        <rect x={-30} y={-7.5} width={42} height={15} rx={1} fill={palette.gold} />
      </Actor>
      <Pinned tl={tl} id="white" initial={initial} dx={RULER_FROM} dy={0}>
        <g data-testid="ruler" data-value={ruler * 10} opacity={ruler > 0 ? 1 : 0}>
          <line x1={0} y1={0} x2={len} y2={0} stroke={palette.ink} strokeWidth={3} strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5].filter((n) => n <= ruler).map((n) => (
            <line key={n} x1={(GAP * n) / 5} y1={-7} x2={(GAP * n) / 5} y2={7} stroke={palette.ink} strokeWidth={2} />
          ))}
          <rect x={len / 2 - 22} y={-45} width={44} height={22} rx={8} fill={palette.white} stroke={palette.green} strokeWidth={2} />
          <text x={len / 2} y={-34} textAnchor="middle" dominantBaseline="central" fontSize={12.5} fontWeight={800} fill={palette.greenDark} fontFamily={FONT_FAMILY}>
            {ruler * 10} m
          </text>
        </g>
      </Pinned>
      <Pinned tl={tl} id="white" initial={initial} dx={0} dy={-26}>
        <text textAnchor="middle" fontSize={11.5} fontWeight={800} fill={palette.white} stroke={palette.ink} strokeWidth={3} paintOrder="stroke" fontFamily={FONT_FAMILY}>12 t</text>
      </Pinned>
      <Pinned tl={tl} id="yellow" initial={startPose(yellow)} dx={0} dy={-26}>
        <text textAnchor="middle" fontSize={11.5} fontWeight={800} fill={palette.white} stroke={palette.ink} strokeWidth={3} paintOrder="stroke" fontFamily={FONT_FAMILY}>12 t</text>
      </Pinned>
      <Sign x={334} y={198} shape="disc" label="80" size={26} />
      <Caption x={170} y={196} lines={['Poids lourd (> 3,5 t) hors', 'agglomération : au moins 50 m']} tone="good" visible={cap} />
    </SceneFrame>
  );
}
