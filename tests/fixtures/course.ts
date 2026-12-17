import type { Course, Lesson, Question } from '../../src/content/schema';

/** Small, schema-valid course used by UI tests. Slug matches a catalogue entry. */
export const FIXTURE_SLUG = 'claude-code-101';

function questions(lessonId: string, topic: string): Question[] {
  return [
    {
      id: `${lessonId}.1`,
      type: 'mcq',
      prompt: `Quel est l'objectif principal de « ${topic} » ?`,
      choices: ['Comprendre le concept', 'Ignorer le concept', 'Supprimer le projet'],
      answerIndex: 0,
      explanation: 'La leçon vise à comprendre le concept.',
    },
    {
      id: `${lessonId}.2`,
      type: 'truefalse',
      prompt: `« ${topic} » fait partie de Claude Code.`,
      answer: true,
      explanation: 'Le sujet est couvert par le cours.',
    },
    {
      id: `${lessonId}.3`,
      type: 'blank',
      prompt: 'Claude Code se lance depuis le ___.',
      options: ['terminal', 'fax'],
      answerIndex: 0,
      explanation: 'Claude Code est un outil en ligne de commande.',
    },
    {
      id: `${lessonId}.4`,
      type: 'order',
      prompt: 'Remets les étapes dans l’ordre.',
      items: ['Installer', 'Lancer', 'Demander'],
      explanation: 'On installe, on lance, puis on demande.',
    },
    {
      id: `${lessonId}.5`,
      type: 'match',
      prompt: 'Associe chaque élément à son rôle.',
      pairs: [
        { left: 'CLAUDE.md', right: 'Mémoire du projet' },
        { left: '/help', right: 'Aide' },
        { left: 'Esc', right: 'Interrompre' },
      ],
      explanation: 'Chaque élément a un rôle précis.',
    },
  ];
}

function lesson(index: number, title: string): Lesson {
  const id = `${FIXTURE_SLUG}.${index}`;
  return {
    id,
    title,
    summary: `Résumé de la leçon « ${title} ».`,
    keyPoints: ['Point clé un', 'Point clé deux', 'Point clé trois'],
    questions: questions(id, title),
  };
}

export const fixtureCourse: Course = {
  slug: FIXTURE_SLUG,
  title: 'Claude Code 101',
  url: 'https://academy.claude.com/fr/courses/claude-code-101',
  track: 'claude-code',
  level: 'debutant',
  durationMin: 90,
  hasQuiz: true,
  hasBadge: true,
  lessonCountOfficial: 12,
  partial: false,
  lessons: [
    lesson(0, 'Découvrir Claude Code'),
    lesson(1, 'Installer et lancer'),
    lesson(2, 'Le fichier CLAUDE.md'),
  ],
};
