import { Actor, Building, drive, fade, lamp, palette, par, pathFrom, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Parcel } from './route-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Arrêt sur le trottoir',
  desc:
    'Vue de dessus : une camionnette s’arrête les deux roues droites sur le trottoir devant un commerce, le conducteur décharge un colis ; un piéton doit descendre sur la chaussée pour la contourner.',
} as const;

const vanPath = pathFrom(-40, 135).line(130, 135).curve(160, 135, 170, 152, 200, 152).build();
const driverOut = polyline([[203, 138], [174, 132]]);
const driverCarry = polyline([[174, 132], [168, 150], [168, 172], [168, 186]]);
const parcelCarry = polyline([[181, 134], [175, 152], [175, 172], [175, 186]]);
const pedPath = polyline([[372, 166], [255, 166], [235, 152], [226, 130], [170, 126]]);

const STEPS = [
  par(
    seq(par(drive('van', vanPath, 2000, 'easeOut'), lamp('van', 'brake', 2000))),
    seq(
      wait(2700),
      par(fade('driver', 1, 150), seq(wait(100), drive('driver', driverOut, 1100, 'linear'))),
      set('note', true),
      par(drive('driver', driverCarry, 1500, 'linear'), seq(fade('parcel', 1, 100), drive('parcel', parcelCarry, 1400, 'linear'))),
      par(fade('driver', 0, 300), fade('parcel', 0, 300)),
    ),
    drive('ped', pedPath, 7000, 'linear'),
  ),
] as const;


/** A van stops with its right wheels on the pavement for a delivery: the pedestrian must step into the road. */
export default function TrottoirLivraison({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const note = useValue<boolean>(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={40} />
      <Tree x={300} y={44} size={0.9} />
      <rect x={0} y={150} width={360} height={26} fill={palette.sidewalk} />
      <Road layout="straight" />
      <Building x={100} y={184} width={190} height={46} color="#e8cf9c" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={104 + i * 20} y={176} width={10} height={9} fill={i % 2 === 0 ? palette.red : palette.white} />
      ))}
      <Actor id="van" initial={startPose(vanPath)}>
        <Vehicle kind="van" color="#f4f4f4" />
      </Actor>
      <Actor id="driver" initial={startPose(driverOut)} initialOpacity={0}>
        <Pedestrian kind="adult" color="#7a4bd1" />
      </Actor>
      <Actor id="parcel" initial={startPose(parcelCarry)} initialOpacity={0}>
        <Parcel />
      </Actor>
      <Actor id="ped" initial={startPose(pedPath)}>
        <Pedestrian kind="adult" color={palette.gold} />
      </Actor>
      <Caption x={150} y={40} lines={['Quelques secondes seulement']} visible={note} />
    </SceneFrame>
  );
}
