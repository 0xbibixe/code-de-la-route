import { LEVELS, TRACKS, type Level, type Track } from '../../content/schema';

export const TRACK_LABELS: Record<Track, string> = {
  regles: 'Règles & réglementation',
  conducteur: 'Le conducteur',
  route: 'Route & signalisation',
  usagers: 'Les autres usagers',
  vehicule: 'Véhicule & environnement',
  secours: 'Accidents & secours',
};

export const LEVEL_LABELS: Record<Level, string> = {
  debutant: 'Débutant',
  intermediaire: 'Intermédiaire',
  avance: 'Avancé',
};

export { LEVELS, TRACKS };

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
  'first-course': { title: 'Premier thème terminé', description: 'Terminer toutes les leçons d’un premier thème.' },
  'questions-100': { title: 'Cent questions', description: 'Répondre à cent questions différentes.' },
  'first-exam': { title: 'Premier examen blanc', description: 'Terminer un premier examen blanc de 40 questions.' },
  'exam-35': { title: '35/40 ou plus', description: 'Obtenir au moins 35 bonnes réponses sur 40 à un examen blanc.' },
};

const TRACK_ACHIEVEMENTS: Record<string, AchievementLabel> = Object.fromEntries(
  TRACKS.map((t) => [
    `track-${t}`,
    { title: `Parcours ${TRACK_LABELS[t]}`, description: `Terminer tous les thèmes du parcours ${TRACK_LABELS[t]}.` },
  ]),
);

export const ACHIEVEMENTS: Record<string, AchievementLabel> = { ...BASE_ACHIEVEMENTS, ...TRACK_ACHIEVEMENTS };

export const achievementIds = (): string[] => Object.keys(ACHIEVEMENTS);

/** Human title of an achievement id (single source for every screen); the raw id only as a last resort. */
export const achievementTitle = (id: string): string => ACHIEVEMENTS[id]?.title ?? id;
