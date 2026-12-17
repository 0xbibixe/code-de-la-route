import { Actor, Building, drive, palette, Pedestrian, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Highlight, Mark, Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Voitures arrêtées devant une entrée carrossable et en double file',
  desc: "Vue de dessus : une voiture en double file, une devant l'entrée d'un garage et une devant une borne de recharge reçoivent un avis de contravention.",
} as const;

const PARK_Y = 159;
const V1 = { x: 72, y: 136 };
const V2 = { x: 178, y: PARK_Y };
const V3 = { x: 300, y: PARK_Y };
const WALK_Y = 177;
const agent = polyline([[16, WALK_Y], [V1.x, WALK_Y]]);
const agent2 = polyline([[V1.x, WALK_Y], [V2.x, WALK_Y]]);
const agent3 = polyline([[V2.x, WALK_Y], [V3.x, WALK_Y]]);

const STEPS = [seq(drive('agent', agent, 1200, 'easeInOut'), wait(500), drive('agent', agent2, 1500, 'easeInOut'), wait(500), drive('agent', agent3, 1500, 'easeInOut'), wait(800))] as const;

function Notice({ x, y }: { x: number; y: number }) {
  return <rect x={x} y={y - 3} width={8} height={6} rx={1} fill={palette.gold} stroke={palette.ink} strokeWidth={0.9} data-testid="notice" />;
}

/** Three illegal parkings (double file, driveway, charging point): a warden leaves a notice on each. */
export default function StationnementGene({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={8} y={8} width={150} height={56} />
      <Building x={176} y={8} width={170} height={56} color="#d8c9b8" />
      <rect y={72} width={360} height={18} fill="#d9d9d9" />
      <rect y={150} width={360} height={18} fill={palette.asphaltDark} />
      <rect y={168} width={360} height={18} fill="#d9d9d9" />
      <Building x={0} y={190} width={150} height={46} color="#cfd6dc" />
      <Building x={206} y={190} width={154} height={46} color="#d8c9b8" />
      <rect x={156} y={190} width={44} height={50} fill="#3d4148" rx={3} />
      <Road layout="straight" />
      <rect y={150} width={360} height={1.6} fill="#fff" />
      <g data-testid="driveway">
        <rect x={156} y={168} width={44} height={18} fill="#e8d98a" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={160 + i * 9} y1={186} x2={168 + i * 9} y2={168} stroke={palette.ink} strokeWidth={2} opacity={0.5} />
        ))}
      </g>
      <g data-testid="charging-bay">
        <rect x={274} y={151} width={52} height={17} fill={palette.green} opacity={0.35} />
        <rect x={296} y={171} width={9} height={13} rx={2} fill={palette.green} stroke={palette.greenDark} strokeWidth={1.4} />
        <path d="M301.5 173 l-3 5 h3 l-1.5 4 l4 -6 h-3 z" fill="#fff" />
      </g>
      <Tree x={110} y={80} size={0.7} />
      <g data-testid="garage-owner">
        <g transform="translate(178 218) rotate(-90)">
          <Vehicle kind="car" color="#ff4b4b" />
        </g>
        <Mark x={214} y={204} ok={false} />
      </g>
      <Show tl={tl} from={0}>
        <Highlight x={V1.x - 22} y={V1.y - 12} w={44} h={24} color={palette.orange} />
        <Highlight x={V2.x - 22} y={V2.y - 12} w={44} h={24} color={palette.orange} />
        <Highlight x={V3.x - 22} y={V3.y - 12} w={44} h={24} color={palette.orange} />
      </Show>
      <g transform={`translate(${V1.x} ${PARK_Y})`}>
        <Vehicle kind="car" color="#9aa1ab" />
      </g>
      <g transform={`translate(${V1.x} ${V1.y})`}>
        <Vehicle kind="car" color="#1cb0f6" />
      </g>
      <g transform={`translate(${V2.x} ${V2.y})`}>
        <Vehicle kind="car" color="#ce82ff" />
      </g>
      <g transform={`translate(${V3.x} ${V3.y})`}>
        <Vehicle kind="car" color="#58cc02" />
      </g>
      <Show tl={tl} from={1600}>
        <Notice x={V1.x + 4} y={V1.y} />
      </Show>
      <Show tl={tl} from={3600}>
        <Notice x={V2.x + 4} y={V2.y} />
      </Show>
      <Show tl={tl} from={5600}>
        <Notice x={V3.x + 4} y={V3.y} />
      </Show>
      <Actor id="agent" initial={startPose(agent)}>
        <Pedestrian kind="adult" color="#2b4a8f" />
      </Actor>
      <Pill x={V1.x} y={108} lines={['Double file']} tone="orange" />
      <Pill x={V2.x} y={106} lines={['Entrée', 'carrossable']} tone="orange" />
      <Pill x={V3.x - 4} y={106} lines={['Borne de', 'recharge']} tone="orange" />
    </SceneFrame>
  );
}
