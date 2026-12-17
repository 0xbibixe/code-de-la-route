import type { Level, Track } from './schema';

export interface CatalogEntry {
  slug: string;
  title: string;
  url: string;
  track: Track;
  level: Level;
  durationMin: number | null;
  hasQuiz: boolean;
  hasBadge: boolean;
  lessonCountOfficial: number;
}

const BASE_URL = 'https://academy.claude.com/fr/courses/';

type Row = readonly [
  slug: string,
  title: string,
  track: Track,
  level: Level,
  durationMin: number | null,
  hasQuiz: boolean,
  hasBadge: boolean,
  lessons: number,
];

const ROWS: readonly Row[] = [
  ['claude-101', 'Claude 101', 'fondamentaux', 'debutant', 150, true, true, 13],
  ['ai-fluency-framework-foundations', "Maîtrise de l'IA : Modèles & Fondamentaux", 'fondamentaux', 'debutant', 240, true, true, 14],
  ['ai-capabilities-and-limitations', "Capacités et limites de l'IA", 'fondamentaux', 'intermediaire', 210, true, true, 13],
  ['claude-code-101', 'Claude Code 101', 'claude-code', 'debutant', 90, true, true, 12],
  ['claude-code-in-action', 'Claude Code en action', 'claude-code', 'intermediaire', 60, true, true, 9],
  ['introduction-to-subagents', 'Introduction aux subagents', 'agents-mcp', 'debutant', 45, false, false, 4],
  ['introduction-to-agent-skills', "Introduction aux Skills d'agent", 'agents-mcp', 'debutant', 60, false, false, 6],
  ['introduction-to-model-context-protocol', 'Introduction au Model Context Protocol', 'agents-mcp', 'debutant', 60, true, true, 10],
  ['model-context-protocol-advanced-topics', 'Model Context Protocol : Sujets avancés', 'agents-mcp', 'avance', 90, true, true, 11],
  ['building-effective-human-agent-teams', 'Créer des équipes humain-agent efficaces (bêta)', 'agents-mcp', 'intermediaire', 45, true, true, 5],
  ['introduction-to-claude-cowork', 'Introduction à Claude Cowork', 'agents-mcp', 'debutant', 150, true, true, 14],
  ['introduction-to-claude-tag', 'Introduction à Claude Tag', 'agents-mcp', 'debutant', 150, true, true, 11],
  ['claude-platform-101', 'Claude Platform 101', 'api', 'debutant', 90, true, true, 13],
  ['building-with-the-claude-api', 'Créer avec la Claude API', 'api', 'intermediaire', 540, true, true, 67],
  ['tool-use-with-the-messages-api', "Utilisation d'outils avec l'API Messages", 'api', 'intermediaire', 90, true, true, 9],
  ['introduction-to-evals', 'Introduction aux évaluations', 'api', 'intermediaire', 60, true, true, 4],
  ['claude-with-amazon-bedrock', 'Claude avec Amazon Bedrock', 'cloud', 'avance', 480, true, true, 65],
  ['claude-with-google-cloud-s-vertex-ai', 'Claude sur Google Cloud', 'cloud', 'avance', 510, true, true, 66],
  ['deploying-claude-enterprise-with-confidence', 'Déployer Claude Enterprise en toute confiance : les cinq décisions qui façonnent votre déploiement', 'entreprise', 'intermediaire', 150, true, true, 14],
  ['ai-native-sdlc-playbook', 'Le manuel du SDLC fondé sur l\'IA', 'entreprise', 'intermediaire', 90, false, false, 14],
  ['ai-fluency-for-scientists', 'AI Fluency for Scientists (beta)', 'ai-fluency', 'intermediaire', 180, false, false, 40],
  ['ai-fluency-for-builders', 'AI Fluency, pour les développeurs', 'ai-fluency', 'intermediaire', null, true, false, 9],
  ['ai-fluency-for-creative-work', 'AI Fluency, pour le travail créatif', 'ai-fluency', 'debutant', null, true, false, 8],
  ['ai-fluency-for-educators', 'AI Fluency, pour les enseignants', 'ai-fluency', 'debutant', null, true, true, 4],
  ['ai-fluency-for-k-12-educators', 'AI Fluency, pour les enseignants de la maternelle au lycée', 'ai-fluency', 'debutant', null, true, true, 10],
  ['ai-fluency-for-pk-12-train-the-trainer', 'AI Fluency, pour les formateurs de la maternelle au lycée', 'ai-fluency', 'intermediaire', null, false, true, 4],
  ['teaching-ai-fluency', 'AI Fluency, pour les facilitateurs', 'ai-fluency', 'intermediaire', null, true, true, 7],
  ['ai-fluency-for-nonprofits', 'AI Fluency, pour les organisations à but non lucratif', 'ai-fluency', 'debutant', null, true, true, 9],
  ['ai-fluency-for-small-businesses', 'AI Fluency, pour les petites entreprises', 'ai-fluency', 'debutant', null, true, true, 8],
  ['ai-fluency-for-students', 'AI Fluency, pour les étudiants', 'ai-fluency', 'debutant', null, true, true, 5],
];

export const COURSE_CATALOG: CatalogEntry[] = ROWS.map(
  ([slug, title, track, level, durationMin, hasQuiz, hasBadge, lessonCountOfficial]) => ({
    slug,
    title,
    url: `${BASE_URL}${slug}`,
    track,
    level,
    durationMin,
    hasQuiz,
    hasBadge,
    lessonCountOfficial,
  }),
);
