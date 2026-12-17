import type { ReactNode } from 'react';
import { ACHIEVEMENT_URLS, type AchievementId } from '../../assets/achievements';
import { MOODS } from '../../assets/mascot';
import { MOTION_ASSET_URLS, type MotionAsset } from '../../assets/motion';
import { TRACK_IDS, type EmblemState } from '../../assets/tracks';
import { palette, VEHICLE_SPECS, Vehicle, type VehicleKind } from '../../scenes/kit';
import { Mascot, MASCOT_ICON_MAX, type MascotMood } from '../components/Mascot';
import { TrackEmblem } from '../components/TrackEmblem';
import { ACHIEVEMENTS, TRACK_LABELS } from '../lib/labels';

const MOOD_LABEL: Record<MascotMood, string> = {
  idle: 'Au repos',
  happy: 'Contente',
  sad: 'Encourageante',
  celebrate: 'Fête',
  thinking: 'Réfléchit',
  sleepy: 'Endormie',
  proud: 'Fière',
};

const EMBLEM_STATES: readonly { state: EmblemState; label: string }[] = [
  { state: 'locked', label: 'Verrouillé' },
  { state: 'unlocked', label: 'En cours' },
  { state: 'gold', label: 'Or' },
];

const MOTION_ICONS: readonly { id: MotionAsset; label: string; anim?: string }[] = [
  { id: 'flame', label: 'Flamme de série', anim: 'pa-anim-flame' },
  { id: 'flame-off', label: 'Flamme éteinte' },
  { id: 'heart', label: 'Cœur', anim: 'pa-anim-pulse' },
  { id: 'xp', label: 'Éclair d’XP', anim: 'pa-anim-pulse' },
  { id: 'spark', label: 'Étincelle', anim: 'pa-anim-twinkle' },
];

const VEHICLES = Object.keys(VEHICLE_SPECS) as VehicleKind[];
const VEHICLE_LABEL: Record<VehicleKind, string> = {
  car: 'Voiture',
  van: 'Camionnette',
  truck: 'Camion',
  bus: 'Bus',
  moto: 'Moto',
  bike: 'Vélo',
  scooter: 'Trottinette',
  ambulance: 'Ambulance',
  tram: 'Tramway',
  train: 'Train',
  tractor: 'Tracteur',
};

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="gallery__group">
      <h3 className="gallery__h3">{title}</h3>
      {children}
    </div>
  );
}

function Tile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="gallery__tile">
      <div className="gallery__tile-art">{children}</div>
      <span className="gallery__tile-label">{label}</span>
    </li>
  );
}

/** One board: mascot poses, track emblems (3 states), medals, motion icons and the scene-kit vehicles. */
export function AssetBoard() {
  return (
    <div>
      <Group title="Mascotte, 8 poses">
        <ul className="gallery__tiles" aria-label="Poses de la mascotte">
          {MOODS.map((mood) => (
            <Tile key={mood} label={MOOD_LABEL[mood]}>
              <Mascot mood={mood} size={MASCOT_ICON_MAX + 56} label={`Mascotte : ${MOOD_LABEL[mood]}`} />
            </Tile>
          ))}
          <Tile label="Tête (en-tête)">
            <Mascot icon size={88} label="Mascotte : icône de l’en-tête" />
          </Tile>
        </ul>
      </Group>
      <Group title="Emblèmes de thèmes, 3 états">
        <ul className="gallery__tiles gallery__tiles--emblems" aria-label="Emblèmes de thèmes">
          {TRACK_IDS.flatMap((track) =>
            EMBLEM_STATES.map(({ state, label }) => (
              <Tile key={`${track}-${state}`} label={`${TRACK_LABELS[track]} · ${label}`}>
                <TrackEmblem track={track} state={state} label={TRACK_LABELS[track]} size={72} />
              </Tile>
            )),
          )}
        </ul>
      </Group>
      <Group title="Médailles de succès">
        <ul className="gallery__tiles" aria-label="Médailles de succès">
          {(Object.keys(ACHIEVEMENT_URLS) as AchievementId[]).map((id) => (
            <Tile key={id} label={ACHIEVEMENTS[id]?.title ?? id}>
              <img src={ACHIEVEMENT_URLS[id]} width={72} height={72} alt={`Médaille : ${ACHIEVEMENTS[id]?.title ?? id}`} loading="lazy" decoding="async" />
            </Tile>
          ))}
        </ul>
      </Group>
      <Group title="Icônes animées">
        <ul className="gallery__tiles" aria-label="Icônes animées">
          {MOTION_ICONS.map(({ id, label, anim }) => (
            <Tile key={id} label={label}>
              <img src={MOTION_ASSET_URLS[id]} width={64} height={64} alt="" className={anim} />
            </Tile>
          ))}
        </ul>
      </Group>
      <Group title="Véhicules du kit de scènes">
        <ul className="gallery__tiles gallery__tiles--vehicles" aria-label="Véhicules du kit">
          {VEHICLES.map((kind) => (
            <Tile key={kind} label={VEHICLE_LABEL[kind]}>
              <svg viewBox="-50 -26 100 52" width="100%" role="img" aria-label={`Vue de dessus : ${VEHICLE_LABEL[kind].toLowerCase()}`} style={{ background: palette.asphalt, borderRadius: 10 }}>
                <Vehicle kind={kind} signals={kind === 'ambulance' ? { beacon: true } : undefined} />
              </svg>
            </Tile>
          ))}
        </ul>
      </Group>
    </div>
  );
}
