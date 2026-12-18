import { Actor, Crosswalk, drive, lamp, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, palette, Tree, useTimeline, useValue, Vehicle, wait, Zebra } from './kit';
import { Caption, Dim, Fade, Mark, OTHER, RealSign, Sidewalk } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Stationnement sur la voie de bus, avant un passage piéton',
  desc:
    "Vue de dessus : une voiture se gare sur la voie réservée aux bus, dans les 5 mètres qui précèdent un passage piéton ; un bus arrive derrière elle et ne peut plus avancer.",
} as const;

const CROSS_X = 290;
const ZONE_X = CROSS_X - 7 - 22;
const parked = polyline([[-40, 135], [262, 135]]);
const bus = polyline([[-90, 135], [176, 135]]);
const walker = polyline([[CROSS_X, 80], [CROSS_X, 168]]);

const STEPS = [
  par(
    seq(drive('car', parked, 3200, 'easeOut'), set('step', 1), wait(3400)),
    lamp('car', 'brake', 3800),
    seq(wait(1400), drive('bus', bus, 3600, 'easeOut'), set('step', 2), wait(1600)),
    lamp('bus', 'brake', 6600),
    seq(wait(3900), drive('ped', walker, 2700, 'linear')),
  ),
] as const;

/** Parked in a bus lane, less than 5 m before a crossing: forbidden twice over. */
export default function ExemplesStationnementVoieBus({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={330} y={30} />
      <Sidewalk y={74} />
      <Sidewalk y={150} />
      <Road layout="straight" />
      <rect x={0} y={120} width={360} height={30} fill={palette.orange} opacity={0.3} data-testid="bus-lane" />
      <line x1={0} y1={120} x2={360} y2={120} stroke={palette.white} strokeWidth={2} />
      <Crosswalk x={CROSS_X} y={120} angle={0} />
      <Zebra x={ZONE_X} y={135} width={44} height={26} />
      <g stroke={palette.ink} strokeWidth={1.4} strokeDasharray="3 3" opacity={0.8}>
        <line x1={ZONE_X - 22} y1={62} x2={ZONE_X - 22} y2={122} />
        <line x1={CROSS_X - 7} y1={62} x2={CROSS_X - 7} y2={122} />
      </g>
      <Dim from={[ZONE_X - 22, 62]} to={[CROSS_X - 7, 62]} label="5 m" labelAt={[ZONE_X, 44]} visible={step >= 1} />
      <RealSign code="B27a" x={110} y={176} size={28} />
      <RealSign code="B6a1" x={226} y={176} size={28} />
      <Actor id="bus" initial={startPose(bus)}>
        <Vehicle kind="bus" color={palette.gold} />
      </Actor>
      <Actor id="car" initial={startPose(parked)}>
        <Vehicle kind="car" color={OTHER} />
      </Actor>
      <Actor id="ped" initial={{ ...startPose(walker), angle: 90 }}>
        <Pedestrian kind="adult" color={palette.purple} />
      </Actor>
      <Fade visible={step >= 1}>
        <Mark x={262} y={104} ok={false} />
      </Fade>
      <Caption x={95} y={8} lines={['Stationnement interdit']} visible={step >= 1} />
      <Caption x={95} y={36} lines={['Bus bloqué']} visible={step >= 2} />
    </SceneFrame>
  );
}
