import type { Course, Lesson, Question } from '../../src/content/schema';

export const mcq: Question = {
  id: 'demo.0.1',
  type: 'mcq',
  prompt: 'Que fait le paramètre temperature ?',
  context: "Vous configurez un assistant de support client et vous voulez des réponses très stables d'un appel à l'autre.",
  choices: ['Il règle la longueur maximale', 'Il contrôle la part de hasard des réponses', 'Il choisit le modèle utilisé'],
  answerIndex: 1,
  explanation: 'Une température basse rend les réponses plus déterministes ; une haute les rend plus variées.',
};

export const truefalse: Question = {
  id: 'demo.0.2',
  type: 'truefalse',
  prompt: 'Claude garde en mémoire vos conversations passées par défaut.',
  answer: false,
  explanation: "Chaque conversation repart d'un contexte vide, sauf si vous fournissez l'historique.",
};

export const blank: Question = {
  id: 'demo.0.3',
  type: 'blank',
  prompt: 'Un prompt système définit le ___ de l\'assistant.',
  options: ['rôle', 'budget', 'serveur'],
  answerIndex: 0,
  explanation: "Le prompt système cadre le rôle, le ton et les limites de l'assistant.",
};

export const order: Question = {
  id: 'demo.0.4',
  type: 'order',
  prompt: 'Remettez les étapes d\'un appel API dans l\'ordre.',
  items: ['Construire la requête', 'Envoyer la requête', 'Lire la réponse', 'Gérer les erreurs'],
  explanation: "On prépare, on envoie, on lit puis on traite les erreurs éventuelles.",
};

export const match: Question = {
  id: 'demo.0.5',
  type: 'match',
  prompt: 'Associez chaque terme à sa définition.',
  pairs: [
    { left: 'Token', right: 'Unité de texte' },
    { left: 'Contexte', right: 'Ce que le modèle voit' },
    { left: 'Outil', right: 'Fonction appelable' },
  ],
  explanation: 'Ces trois notions reviennent dans toutes les intégrations.',
};

export const mcq2: Question = {
  id: 'demo.0.6',
  type: 'mcq',
  prompt: 'Quel en-tête authentifie un appel à l\'API ?',
  choices: ['x-api-key', 'x-token-id', 'authorization-key', 'x-secret'],
  answerIndex: 0,
  explanation: "La clé API se transmet dans l'en-tête x-api-key.",
};

export const lessonQuestions: Question[] = [mcq, truefalse, blank, order, match, mcq2];

export const demoLesson: Lesson = {
  id: 'demo.0',
  title: 'Premiers pas avec Claude',
  summary: "Comprendre ce que fait un modèle et comment lui parler.",
  keyPoints: ['Les modèles lisent des tokens', 'Le contexte est limité', 'Le prompt système cadre le rôle'],
  questions: lessonQuestions,
};

export const demoLesson2: Lesson = { ...demoLesson, id: 'demo.1', title: 'Aller plus loin' };

export const demoCourse: Course = {
  slug: 'demo',
  title: 'Cours de démonstration',
  url: 'https://example.com',
  track: 'fondamentaux',
  level: 'debutant',
  durationMin: 30,
  hasQuiz: false,
  hasBadge: false,
  lessonCountOfficial: 2,
  partial: false,
  lessons: [demoLesson, demoLesson2],
};

/** A short fixed session for tests (3 questions). */
export const shortSession: Question[] = [mcq, truefalse, blank];
