import { Actor, drive, par, pathFrom, polyline, SceneFrame, startPose, palette, useTimeline, Vehicle } from './kit';
import { Caption, GapRuler, OTHER, Show, Strip, Tween } from './exemples';
import type { SceneProps } from './types';

export const meta = {
  title: 'Dépasser un cycliste avec un écart latéral',
  desc:
    "Vue de dessus en deux bandes : en agglomération la voiture double un cycliste en laissant au moins 1 mètre d'écart latéral ; hors agglomération elle laisse au moins 1,5 mètre. Une règle se déploie entre la voiture et le vélo.",
} as const;

const MS = 6000;
const CAR_HALF = 9;
const BIKE_HALF = 3.5;
const M = 10; // scene units per metre

const overtake = (laneY: number, passY: number) =>
  pathFrom(-30, laneY).line(30, laneY).curve(60, laneY, 70, passY, 100, passY).line(190, passY).curve(220, passY, 230, laneY, 260, laneY).line(330, laneY).build();

interface Band {
  readonly id: string;
  readonly top: number;
  readonly metres: number;
  readonly label: string;
  readonly caption: number;
  readonly legend: string;
}
const BANDS: readonly Band[] = [
  { id: 'a', top: 22, metres: 1, label: '1 m', caption: 98, legend: 'Agglomération' },
  { id: 'b', top: 140, metres: 1.5, label: '1,5 m', caption: 214, legend: 'Hors agglomération' },
];

const geom = (b: Band) => {
  const bikeY = b.top + 62;
  const passY = bikeY - BIKE_HALF - b.metres * M - CAR_HALF;
  return { bikeY, passY, laneY: b.top + 52.5, car: overtake(b.top + 52.5, passY), bike: polyline([[88, bikeY], [196, bikeY]]) };
};

const STEPS = [par(...BANDS.flatMap((b) => [drive(`c${b.id}`, geom(b).car, MS, 'linear'), drive(`v${b.id}`, geom(b).bike, MS, 'linear')]))] as const;

/** Overtaking a cyclist: at least 1 m in town, 1.5 m outside built-up areas. */
export default function ExemplesDepassementCyclisteEcart({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      {BANDS.map((b) => {
        const g = geom(b);
        const gap = b.metres * M;
        return (
          <g key={b.id}>
            <Strip y={b.top} h={70} />
            <Actor id={`c${b.id}`} initial={startPose(g.car)}>
              <Vehicle kind="car" color={b.id === 'a' ? palette.blue : OTHER} />
            </Actor>
            <Actor id={`v${b.id}`} initial={startPose(g.bike)}>
              <Vehicle kind="bike" />
              <Show tl={tl} from={2200} to={3900}>
                <Tween tl={tl} from={2200} to={3000} transform={(k) => `translate(0 ${-BIKE_HALF}) scale(1 ${k.toFixed(3)}) translate(0 ${BIKE_HALF})`}>
                  <g transform={`translate(0 ${-BIKE_HALF})`}>
                    <GapRuler gap={gap} label={b.label} />
                  </g>
                </Tween>
              </Show>
            </Actor>
            <Caption x={b.id === 'a' ? 70 : 88} y={b.caption} lines={[b.legend]} />
          </g>
        );
      })}
    </SceneFrame>
  );
}
