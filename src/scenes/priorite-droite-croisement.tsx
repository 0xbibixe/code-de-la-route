import {
  Actor, Bubble, Building, laneCoord, NumberArrow, par, pathFrom, Road, SceneFrame, seq, set, startPose,
  Tree, useTimeline, useValue, Vehicle, wait, drive, lamp, polyline,
} from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Priorité à droite au carrefour',
  desc:
    "Carrefour sans panneau, vu de dessus. Trois véhicules arrivent ensemble. Celui de l'est passe en premier, " +
    "car il n'a personne à sa droite. Celui du sud passe en second : il cède à celui de sa droite, venu de l'est. " +
    "Celui de l'ouest passe en dernier : il cède à celui de sa droite, venu du sud.",
} as const;

const EAST_LANE = laneCoord('W'); // y of traffic heading west
const SOUTH_LANE = laneCoord('N'); // x of traffic heading north
const WEST_LANE = laneCoord('E'); // y of traffic heading east

const eastCar = polyline([[390, EAST_LANE], [232, EAST_LANE]]);
const eastPass = polyline([[232, EAST_LANE], [48, EAST_LANE]]);
const southCar = polyline([[SOUTH_LANE, 290], [SOUTH_LANE, 176]]);
const southPass = polyline([[SOUTH_LANE, 176], [SOUTH_LANE, 34]]);
const westCar = polyline([[-40, WEST_LANE], [128, WEST_LANE]]);
const westPass = pathFrom(128, WEST_LANE).line(312, WEST_LANE).build();

const APPROACH_MS = 1400;
const PASS_MS = 1500;

const STEPS = [
  par(
    drive('east', eastCar, APPROACH_MS, 'easeOut'),
    drive('south', southCar, APPROACH_MS, 'easeOut'),
    drive('west', westCar, APPROACH_MS, 'easeOut'),
    lamp('east', 'brake', APPROACH_MS),
    lamp('south', 'brake', APPROACH_MS),
    lamp('west', 'brake', APPROACH_MS),
  ),
  wait(350),
  set('step', 1),
  par(
    drive('east', eastPass, PASS_MS, 'easeIn'),
    seq(
      wait(1000),
      set('step', 2),
      par(
        drive('south', southPass, PASS_MS + 100, 'easeIn'),
        seq(wait(1000), set('step', 3), drive('west', westPass, PASS_MS + 200, 'easeIn')),
      ),
    ),
  ),
  wait(300),
  set('note', true),
  wait(900),
] as const;

/** Priority to the right at an unmarked crossroads: 1 east, 2 south, 3 west. */
export default function PrioriteDroiteCroisement({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={10} width={108} height={52} />
      <Building x={16} y={172} width={92} height={52} color="#d8c9b8" />
      <Building x={238} y={176} width={96} height={48} color="#cfd6dc" />
      <Tree x={30} y={84} />
      <Tree x={116} y={80} size={0.8} />
      <Road layout="cross" />
      <Actor id="east" initial={startPose(eastCar)}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Actor id="south" initial={startPose(southCar)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Actor id="west" initial={startPose(westCar)}>
        <Vehicle kind="van" color="#ffc800" />
      </Actor>
      <NumberArrow x={256} y={86} n={1} to={[238, 104]} visible={step >= 1} />
      <NumberArrow x={226} y={196} n={2} to={[204, 182]} visible={step >= 2} />
      <NumberArrow x={106} y={156} n={3} to={[124, 142]} visible={step >= 3} />
      <Bubble x={82} y={14} tail="none" width={112} lines={['Priorité à droite :', 'chacun cède à', 'sa droite']} visible={note} />
    </SceneFrame>
  );
}
