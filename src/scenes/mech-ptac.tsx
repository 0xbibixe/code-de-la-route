import { Actor, drive, laneCoord, polyline, Road, SceneFrame, startPose, Tree, useTimeline, Vehicle } from './kit';
import { Caravan, Pill, Scale, Show } from './mech-parts';
import type { SceneProps } from './types';

export interface PtacConfig {
  readonly title: string;
  readonly desc: string;
  readonly carColor: string;
  readonly carLabel: string;
  readonly caravanLabel: string;
  readonly sum: string;
  readonly realText: string;
  readonly realCaption: string;
  readonly permit: string;
}

const LANE = laneCoord('E');
const RIG = polyline([[122, LANE], [268, LANE]]);
const STEPS = [drive('rig', RIG, 6000, 'linear')] as const;

/** Shared layout for the two "car + caravan, sum of the PTAC" scenes. */
export function PtacScene({ cfg, playing, onEnd }: SceneProps & { cfg: PtacConfig }) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={cfg.title} desc={cfg.desc} timeline={tl}>
      <Tree x={24} y={190} size={1.1} />
      <Tree x={330} y={196} size={0.9} />
      <Road layout="straight" />
      <Actor id="rig" initial={startPose(RIG)}>
        <g transform="translate(-58 0)">
          <Caravan />
        </g>
        <Vehicle kind="car" color={cfg.carColor} />
        <g transform="translate(0 0)">
          <circle cx={4} cy={-27} r={9} fill="#1cb0f6" stroke="#fff" strokeWidth={1.6} data-testid="permit-badge" />
          <text x={4} y={-27} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill="#fff">B</text>
        </g>
        <Show tl={tl} from={200}>
          <g transform="translate(30 34)">
            <Pill x={0} y={0} lines={[cfg.carLabel]} tone="blue" />
          </g>
          <g transform="translate(-76 34)">
            <Pill x={0} y={0} lines={[cfg.caravanLabel]} tone="gold" />
          </g>
        </Show>
      </Actor>
      <Show tl={tl} from={2200}>
        <Pill x={150} y={30} lines={[cfg.sum]} tone="white" size={13} />
      </Show>
      <Show tl={tl} from={3400}>
        <Scale x={298} y={34} text={cfg.realText} />
        <Pill x={290} y={68} lines={cfg.realCaption.split('|')} tone="white" />
      </Show>
      <Show tl={tl} from={4600}>
        <Pill x={150} y={62} lines={[cfg.permit]} tone="green" />
      </Show>
    </SceneFrame>
  );
}
