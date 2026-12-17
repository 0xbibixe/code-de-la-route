import type { Course, Lesson, Question } from '../../src/content/schema';
import { SRC } from './source';

/** Small, schema-valid course used by UI tests. Slug matches a catalogue entry. */
export const FIXTURE_SLUG = 'dispositions-legales';

function questions(lessonId: string, topic: string): Question[] {
  return [
    {
      id: `${lessonId}.1`,
      type: 'mcq',
      prompt: `Quel est l'objectif principal de « ${topic} » ?`,
      choices: ['Comprendre le concept', 'Ignorer le concept', 'Supprimer le projet'],
      answerIndex: 0,
      explanation: 'La leçon vise à comprendre le concept.',
      source: SRC,
    },
    {
      id: `${lessonId}.2`,
      type: 'truefalse',
      prompt: `« ${topic} » fait partie du programme.`,
      answer: true,
      explanation: 'Le sujet est couvert par le cours.',
      source: SRC,
    },
    {
      id: `${lessonId}.3`,
      type: 'blank',
      prompt: 'Le conducteur doit s’arrêter au ___.',
      options: ['STOP', 'ralentisseur'],
      answerIndex: 0,
      explanation: 'Au STOP, l’arrêt est complet.',
      source: SRC,
    },
    {
      id: `${lessonId}.4`,
      type: 'order',
      prompt: 'Remets les étapes dans l’ordre.',
      items: ['Installer', 'Lancer', 'Demander'],
      explanation: 'On installe, on lance, puis on demande.',
      source: SRC,
    },
    {
      id: `${lessonId}.5`,
      type: 'match',
      prompt: 'Associe chaque élément à son rôle.',
      pairs: [
        { left: 'STOP', right: 'Arrêt obligatoire' },
        { left: 'Cédez le passage', right: 'Ralentir' },
        { left: 'Sens interdit', right: 'Entrée interdite' },
      ],
      explanation: 'Chaque élément a un rôle précis.',
      source: SRC,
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
  title: 'Dispositions légales',
  theme: 1,
  track: 'regles',
  level: 'debutant',
  description: 'Thème de démonstration pour les tests.',
  lessons: [
    lesson(0, 'Découvrir le permis'),
    lesson(1, 'Installer et lancer'),
    lesson(2, 'Les contrôles'),
  ],
};
