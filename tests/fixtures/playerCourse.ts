import type { Course, Lesson, Question } from '../../src/content/schema';
import { SRC } from './source';

export const mcq: Question = {
  id: 'demo.0.1',
  type: 'mcq',
  prompt: 'Quelle est la vitesse maximale autorisée en agglomération ?',
  context: 'Vous traversez une commune, sur une route sans panneau de limitation particulier.',
  choices: ['30 km/h', '50 km/h', '70 km/h'],
  answerIndex: 1,
  explanation: 'En agglomération, la vitesse est limitée à 50 km/h sauf indication contraire.',
  source: SRC,
};

export const multi: Question = {
  id: 'demo.0.7',
  type: 'multi',
  prompt: 'Quels équipements sont obligatoires dans une voiture ?',
  choices: ['Un gilet de sécurité', 'Un triangle de présignalisation', 'Une trousse de secours', 'Un extincteur'],
  answerIndexes: [0, 1],
  explanation: 'Le gilet et le triangle sont obligatoires ; la trousse et l’extincteur sont seulement conseillés.',
  source: SRC,
};

export const truefalse: Question = {
  id: 'demo.0.2',
  type: 'truefalse',
  prompt: 'Le port de la ceinture est obligatoire à toutes les places.',
  answer: true,
  explanation: 'La ceinture est obligatoire pour le conducteur et tous les passagers.',
  source: SRC,
};

export const blank: Question = {
  id: 'demo.0.3',
  type: 'blank',
  prompt: 'Un panneau STOP impose de s’___ complètement.',
  options: ['arrêter', 'ralentir', 'klaxonner'],
  answerIndex: 0,
  explanation: 'Le STOP impose l’arrêt complet, même si la voie est libre.',
  source: SRC,
};

export const order: Question = {
  id: 'demo.0.4',
  type: 'order',
  prompt: 'Remettez les gestes de secours dans l’ordre.',
  items: ['Protéger', 'Alerter', 'Secourir'],
  explanation: 'On protège d’abord, on alerte, puis on secourt.',
  source: SRC,
};

export const match: Question = {
  id: 'demo.0.5',
  type: 'match',
  prompt: 'Associez chaque panneau à sa signification.',
  pairs: [
    { left: 'STOP', right: 'Arrêt obligatoire' },
    { left: 'Cédez le passage', right: 'Ralentir et céder' },
    { left: 'Sens interdit', right: 'Entrée interdite' },
  ],
  explanation: 'Ces trois panneaux reviennent souvent à l’examen.',
  source: SRC,
};

export const mcq2: Question = {
  id: 'demo.0.6',
  type: 'mcq',
  prompt: 'Quel taux d’alcool maximal pour un conducteur novice ?',
  choices: ['0,2 g/l', '0,5 g/l', '0,8 g/l', '1 g/l'],
  answerIndex: 0,
  explanation: 'Pour un permis probatoire, la limite est de 0,2 g/l de sang.',
  source: SRC,
};

export const lessonQuestions: Question[] = [mcq, truefalse, blank, order, match, mcq2];

export const demoLesson: Lesson = {
  id: 'demo.0',
  title: 'Les premières règles',
  summary: 'Vitesse, ceinture et panneaux de base.',
  keyPoints: ['50 km/h en agglomération', 'Ceinture pour tous', 'STOP : arrêt complet'],
  questions: lessonQuestions,
};

export const demoLesson2: Lesson = { ...demoLesson, id: 'demo.1', title: 'Aller plus loin' };

export const demoCourse: Course = {
  slug: 'demo',
  title: 'Thème de démonstration',
  theme: 1,
  track: 'regles',
  level: 'debutant',
  description: 'Thème de démonstration pour les tests.',
  lessons: [demoLesson, demoLesson2],
};

/** A short fixed session for tests (3 questions). */
export const shortSession: Question[] = [mcq, truefalse, blank];
