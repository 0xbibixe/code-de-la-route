import { LEVELS, TRACKS, type Level, type Track } from '../../content/schema';

export const TRACK_LABELS: Record<Track, string> = {
  fondamentaux: 'Fondamentaux',
  'claude-code': 'Claude Code',
  api: 'API & développeurs',
  'agents-mcp': 'Agents & MCP',
  cloud: 'Cloud (Bedrock, Vertex)',
  'ai-fluency': 'AI Fluency',
  entreprise: 'Entreprise & équipes',
};

export const LEVEL_LABELS: Record<Level, string> = {
  debutant: 'Débutant',
  intermediaire: 'Intermédiaire',
  avance: 'Avancé',
};

export { LEVELS, TRACKS };

export function formatDuration(min: number | null): string {
  if (min === null) return 'Durée libre';
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, '0')}`;
}

export const plural = (n: number, one: string, many: string): string => `${n} ${n > 1 ? many : one}`;

export interface AchievementLabel {
  title: string;
  description: string;
}

const BASE_ACHIEVEMENTS: Record<string, AchievementLabel> = {
  'first-lesson': { title: 'Première leçon', description: 'Terminer une première leçon.' },
  'perfect-lesson': { title: 'Sans faute', description: 'Réussir une leçon avec 100 % de bonnes réponses.' },
  'streak-3': { title: 'Trois jours de suite', description: 'Apprendre trois jours d’affilée.' },
  'streak-7': { title: 'Une semaine entière', description: 'Apprendre sept jours d’affilée.' },
  'streak-30': { title: 'Un mois de constance', description: 'Apprendre trente jours d’affilée.' },
  'first-course': { title: 'Premier quiz officiel', description: 'Déclarer un premier quiz officiel réussi.' },
  'questions-100': { title: 'Cent questions', description: 'Répondre à cent questions différentes.' },
};

const TRACK_ACHIEVEMENTS: Record<string, AchievementLabel> = Object.fromEntries(
  TRACKS.map((t) => [
    `track-${t}`,
    { title: `Parcours ${TRACK_LABELS[t]}`, description: `Réussir tous les quiz du parcours ${TRACK_LABELS[t]}.` },
  ]),
);

export const ACHIEVEMENTS: Record<string, AchievementLabel> = { ...BASE_ACHIEVEMENTS, ...TRACK_ACHIEVEMENTS };

export const achievementIds = (): string[] => Object.keys(ACHIEVEMENTS);

/** Human title of an achievement id (single source for every screen); the raw id only as a last resort. */
export const achievementTitle = (id: string): string => ACHIEVEMENTS[id]?.title ?? id;
