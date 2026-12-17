import { ACHIEVEMENT_URLS, type AchievementId } from '../../assets/achievements';
import { TRACK_EMBLEM_URLS, type TrackId } from '../../assets/tracks';

/** Achievements without their own artwork reuse a generated medal. */
const MEDAL_ALIASES: Readonly<Record<string, AchievementId>> = { 'first-exam': 'first-course', 'exam-35': 'perfect-lesson' };

const isMedal = (id: string): id is AchievementId => id in ACHIEVEMENT_URLS;
const isTrack = (id: string): id is TrackId => id in TRACK_EMBLEM_URLS;

/** Artwork for an achievement id: its medal, or the gold track emblem for `track-<id>`. */
export function achievementArt(id: string): string | null {
  const medal = MEDAL_ALIASES[id] ?? id;
  if (isMedal(medal)) return ACHIEVEMENT_URLS[medal];
  const track = id.startsWith('track-') ? id.slice('track-'.length) : '';
  return isTrack(track) ? TRACK_EMBLEM_URLS[track].gold : null;
}

/** Decorative medal (the title next to it names the achievement); locked state is styled in CSS. */
export function AchievementMedal({ id, size = 48 }: { id: string; size?: number }) {
  const src = achievementArt(id);
  if (src === null) return null;
  return <img src={src} width={size} height={size} alt="" aria-hidden="true" decoding="async" draggable={false} className="medal" />;
}
