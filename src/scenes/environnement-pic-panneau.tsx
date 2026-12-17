import { Actor, drive, lamp, par, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette, FONT_FAMILY } from './kit';
import { DUAL, DualRoad, Radar } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Panneau lumineux pic de pollution',
  desc: 'Vue de dessus d\'une autoroute avec portique affichant 90 et mention Pollution ; les véhicules ralentissent.',
} as const;

const GANTRY_X = 262;
const truck = polyline([[170, DUAL.slowY], [236, DUAL.slowY]]);
const mine = polyline([[70, DUAL.slowY], [152, DUAL.slowY]]);
const fast = polyline([[-50, DUAL.fastY], [335, DUAL.fastY]]);

const STEPS = [
  par(
    drive('truck', truck, 4200, 'easeOut'),
    drive('mine', mine, 4200, 'easeOut'),
    lamp('truck', 'brake', 4200),
    lamp('mine', 'brake', 4200),
    seq(wait(400), set('panel', true)),
    seq(wait(4800), drive('fast', fast, 2000, 'linear')),
    seq(wait(6400), set('flash', true)),
  ),
  wait(500),
] as const;

function Gantry({ lit }: { lit: boolean }) {
  return (
    <g data-testid="gantry">
      <rect x={GANTRY_X - 3} y={40} width={10} height={150} rx={2} fill="#000" opacity={0.15} />
      <rect x={GANTRY_X - 5} y={38} width={10} height={150} rx={2} fill="#8d949c" stroke="#6f7780" strokeWidth={1.5} />
      <circle cx={GANTRY_X} cy={44} r={7} fill="#6f7780" />
      <circle cx={GANTRY_X} cy={182} r={7} fill="#6f7780" />
      <g opacity={lit ? 1 : 0.35}>
        <rect x={GANTRY_X - 70} y={4} width={146} height={48} rx={8} fill="#15181c" stroke={palette.gray} strokeWidth={2} />
        <circle cx={GANTRY_X - 44} cy={28} r={18} fill={palette.white} stroke={palette.red} strokeWidth={5} />
        <text x={GANTRY_X - 44} y={28.5} textAnchor="middle" dominantBaseline="central" fontSize={19} fontWeight={800} fill={palette.ink} fontFamily={FONT_FAMILY}>
          90
        </text>
        <text x={GANTRY_X + 24} y={28} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill="#ffb21a" fontFamily={FONT_FAMILY}>
          POLLUTION
        </text>
      </g>
    </g>
  );
}

/** Motorway gantry shows 90 and "Pollution": the candidate and the truck slow down, a red car speeds and is flashed. */
export default function PicPanneau({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const panel = useValue(tl, 'panel', false);
  const flash = useValue(tl, 'flash', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={60} y={30} size={1.2} />
      <Tree x={120} y={206} size={1} />
      <Tree x={330} y={208} size={1.1} />
      <DualRoad />
      <Gantry lit={panel} />
      <Radar x={GANTRY_X} y={116} flash={flash} />
      <Actor id="truck" initial={startPose(truck)}>
        <Vehicle kind="truck" color="#ff9600" />
      </Actor>
      <Actor id="mine" initial={startPose(mine)}>
        <Vehicle kind="car" color={palette.gold} />
      </Actor>
      <Actor id="fast" initial={startPose(fast)}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
    </SceneFrame>
  );
}
