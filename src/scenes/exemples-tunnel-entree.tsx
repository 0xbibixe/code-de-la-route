import { Actor, drive, par, polyline, Road, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait } from './kit';
import { Beam, Caption, Me, RealSign, Show, Sidewalk } from './exemples';
import { ForbiddenPass } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Entrée de tunnel',
  desc:
    "Vue de dessus : une voiture suit un camion vers l'entrée d'un tunnel ; elle allume ses feux de croisement et ne tente pas de dépasser, le dépassement étant interdit.",
} as const;

const MOUTH_X = 262;
const car = polyline([[-60, 135], [262, 135]]);
const truck = polyline([[190, 135], [340, 135]]);

const STEPS = [
  par(
    drive('car', car, 6000, 'linear'),
    drive('beam', car, 6000, 'linear'),
    drive('truck', truck, 6000, 'linear'),
    seq(wait(1500), set('step', 1), wait(1800), set('step', 2), wait(2700)),
  ),
] as const;

/** Tunnel: dipped headlights on, no overtaking. */
export default function ExemplesTunnelEntree({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Sidewalk y={150} />
      <Road layout="straight" />
      <rect x={MOUTH_X} y={0} width={360 - MOUTH_X} height={84} fill="#9a958c" />
      <rect x={MOUTH_X} y={156} width={360 - MOUTH_X} height={84} fill="#9a958c" />
      <path d="M290 20 L330 8 L350 30 L310 44 Z M300 180 L345 172 L352 210 L306 218 Z" fill="#847f76" />
      <rect x={MOUTH_X - 5} y={82} width={7} height={76} fill="#d8d2c6" stroke="#7d786e" strokeWidth={1.4} data-testid="portal" />
      <RealSign code="B3" x={150} y={176} size={26} />
      <RealSign code="C111" x={226} y={176} size={26} />
      <Actor id="truck" initial={startPose(truck)}>
        <Vehicle kind="truck" color="#f4f4f4" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Me />
      </Actor>
      <rect x={MOUTH_X} y={84} width={360 - MOUTH_X} height={72} fill="#14161a" opacity={0.6} data-testid="tunnel-dark" />
      <Actor id="beam" initial={startPose(car)}>
        <Show tl={tl} from={1500}>
          <Beam length={70} spread={20} opacity={0.8} />
        </Show>
      </Actor>
      <ForbiddenPass from={[170, 112]} to={[250, 112]} lift={20} visible={step >= 2} />
      <Caption x={95} y={8} lines={['Feux allumés']} visible={step >= 1} />
      <Caption x={95} y={36} lines={['Pas de dépassement']} visible={step >= 2} />
    </SceneFrame>
  );
}
