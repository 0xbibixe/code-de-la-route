import { Actor, drive, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, fade } from './kit';
import { Caption, Door, DriverIcon, Fade, Flames, Lying, makeZoom, pose, Shoulder, Smoke } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Conducteur inconscient dans un véhicule en feu',
  desc: "Vue de dessus : une voiture arrêtée en bord de route dont le capot émet des flammes ; le conducteur, inconscient, est au volant et un témoin se tient à trois mètres.",
} as const;

const Z = makeZoom(212, 160, 1.4);
const CAR_X = 262;
const CAR_Y = 156;
/** Witness: runs up from the roadside and stops about 3 m from the driver's door. */
const approach = polyline([[190, 252], [190, 190], [232, 136]]);
/** Then steps to the rear corner of the car, where he takes the victim under the arms. */
const toDoor = polyline([[232, 136], [233.3, 150.1]]);
/** Emergency drag: victim head first towards the verge, witness walking backwards ahead of him. */
const victimDrag = polyline([[CAR_X - 4, 142], [CAR_X - 92, 171]]);
const witnessDrag = polyline([[233.3, 150.1], [145.3, 179.1]]);

const STEPS = [
  set('smoke', 1),
  fade('victim', 0, 1),
  par(
    seq(wait(1500), set('smoke', 2), wait(1500), set('smoke', 3)),
    seq(
      drive('w', approach, 2000, 'easeOut'),
      drive('w', toDoor, 500, 'easeInOut'),
      set('door', true),
      wait(400),
      set('seated', false),
      fade('victim', 1, 150),
      set('drag', true),
      par(drive('w', witnessDrag, 2400, 'easeInOut'), drive('victim', victimDrag, 2400, 'easeInOut')),
      wait(900),
    ),
  ),
] as const;

/** Burning car, unconscious driver: the witness may drag him out (exceptional). */
export default function AccidentsSecoursFeuDegagement({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const smoke = useValue(tl, 'smoke', 1);
  const door = useValue(tl, 'door', false);
  const seated = useValue(tl, 'seated', true);
  const drag = useValue(tl, 'drag', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g transform={Z.transform}>
      <Road layout="straight" />
      <Shoulder y={150} height={32} />
      <Tree x={40} y={216} size={0.9} />
      <Tree x={330} y={214} size={0.8} />
      <Actor id="car" initial={pose(CAR_X, CAR_Y)}>
        <Vehicle kind="car" color="#9aa0a6" />
      </Actor>
      <Door x={CAR_X - 8} y={CAR_Y - 9} open={door} angleOpen={55} dir={-1} length={13} />
      <Fade visible={seated}>
        <DriverIcon x={CAR_X - 3} y={CAR_Y - 4.5} slumped />
      </Fade>
      <Smoke x={CAR_X + 30} y={CAR_Y - 16} level={smoke} />
      <Flames x={CAR_X + 20} y={CAR_Y + 1} visible scale={1.25} />
      <Actor id="victim" initial={pose(CAR_X - 4, 142, 162)} initialOpacity={0}>
        <Lying color={palette.blue} />
      </Actor>
      <Actor id="w" initial={startPose(approach)}>
        <g transform={drag ? 'rotate(180)' : undefined}>
          <Pedestrian kind="adult" color="#ff9600" />
        </g>
      </Actor>
      </g>
      <Caption x={180} y={28} lines={['Danger immédiat : le feu progresse']} tone="danger" />
      <Caption x={Z.pt(CAR_X, 186)[0]} y={Z.pt(CAR_X, 186)[1]} lines={['Victime inconsciente']} tone="warn" visible={!drag} />
      <Caption x={190} y={222} lines={["Dégagement d'urgence, exceptionnel"]} tone="ok" visible={drag} />
    </SceneFrame>
  );
}
