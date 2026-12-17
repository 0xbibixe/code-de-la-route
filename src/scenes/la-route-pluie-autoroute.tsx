import { Actor, FONT_FAMILY, drive, par, polyline, SceneFrame, seq, set, Sign, startPose, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Beam, Guardrail, Lanes, laneY, Me, OTHER, Rain, Spray, SpeedBadge, Tag } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Autoroute sous forte pluie',
  desc:
    "Vue de dessus : trois voitures et un camion roulent sous une forte pluie sur une autoroute à deux voies, la vôtre est surlignée en jaune.",
} as const;

const TOP = 50;
const LEFT = laneY(TOP, 0);
const RIGHT = laneY(TOP, 1);
const mePath = polyline([[110, LEFT], [290, LEFT]]);
const followPath = polyline([[24, LEFT], [204, LEFT]]);
const truckPath = polyline([[150, RIGHT], [281, RIGHT]]);

const STEPS = [
  par(
    drive('me', mePath, 6000, 'linear'),
    drive('follow', followPath, 6000, 'linear'),
    drive('truck', truckPath, 6000, 'linear'),
    seq(wait(800), set('step', 1), wait(1500), set('step', 2), wait(1500), set('step', 3), wait(1000)),
  ),
] as const;

/** Heavy rain on a motorway: 110 km/h, dipped headlights, rear fog lamps forbidden. */
export default function LaRoutePluieAutoroute({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Guardrail y={40} />
      <Lanes top={TOP} count={2} />
      <Actor id="truck" initial={startPose(truckPath)}>
        <Spray kind="truck" />
        <Vehicle kind="truck" color="#f4f4f4" />
      </Actor>
      <Actor id="follow" initial={startPose(followPath)}>
        <Spray />
        <Beam length={34} spread={13} />
        <Vehicle kind="car" color={OTHER} />
      </Actor>
      <Actor id="me" initial={startPose(mePath)}>
        <Spray />
        <Beam length={44} spread={15} />
        <Me />
      </Actor>
      <Rain />
      <Sign x={318} y={150} shape="disc" label="130" size={26} />
      <rect x={303} y={166} width={30} height={20} rx={4} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
      <text x={318} y={176} textAnchor="middle" dominantBaseline="central" fontSize={11.5} fontWeight={800} fill={palette.red} fontFamily={FONT_FAMILY}>
        110
      </text>
      <SpeedBadge x={46} y={26} value={110} />
      <Tag x={110} y={136} text="110 km/h max" color={palette.blueDark} visible={step >= 1} />
      <Tag x={110} y={162} text="Feux de croisement" color={palette.greenDark} visible={step >= 2} />
      <Tag x={150} y={188} text="Feux arrière de brouillard interdits" color={palette.red} visible={step >= 3} />
    </SceneFrame>
  );
}
