import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EXAM_QUESTION_COUNT } from '../../src/engine/exam';
import { useLearner } from '../../src/store';
import { newRun, readRun, writeRun } from '../../src/ui/player/examRun';
import { makeCourse, makeLesson } from '../engine/fixtures';
import { renderApp, seedLearner } from './render';

const bigCourse = () => makeCourse('conducteur', [makeLesson('conducteur.0', 45, false)]);

describe('exam home', () => {
  it('shows the rules, the estimate note and a start button', () => {
    renderApp('/examen');
    expect(screen.getByRole('heading', { name: 'Examen blanc' })).toBeInTheDocument();
    expect(screen.getByText(/35 bonnes réponses minimum pour réussir/)).toBeInTheDocument();
    expect(screen.getByTestId('exam-format-note')).toHaveTextContent(
      'Format officiel : 40 questions, 35 bonnes réponses minimum. Chrono et barème des réponses multiples : estimation.',
    );
    expect(screen.getByRole('button', { name: /Démarrer l’examen blanc/ })).toBeInTheDocument();
    expect(screen.getByText(/Aucun examen passé/)).toBeInTheDocument();
  });

  it('lists the last and the best scores', () => {
    const rec = (at: number, score: number) => ({ at, score, total: 40, passed: score >= 35, secondsPerQuestion: 30, faultsByTheme: {} });
    seedLearner({ exams: [rec(1, 36), rec(2, 28), rec(3, 33)] });
    renderApp('/examen');
    expect(screen.getByText(/Dernier score/)).toHaveTextContent('33/40');
    const best = screen.getAllByRole('listitem').filter((li) => /\/40$/.test(li.textContent ?? '') || /^\d+\/40/.test(li.textContent ?? ''));
    expect(best[0]).toHaveTextContent('36/40');
  });

  it('offers to resume a saved exam, or to drop it', () => {
    const questions = makeLesson('conducteur.0', 40, false).questions;
    writeRun({ ...newRun(questions, 1, 30, 0), answers: [1, 1, 1] });
    renderApp('/examen');
    expect(screen.getByText(/répondu à 3 questions sur 40/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Abandonner cet examen' }));
    expect(readRun()).toBeNull();
    expect(screen.getByRole('button', { name: /Démarrer l’examen blanc/ })).toBeInTheDocument();
  });
});

describe('exam run page', () => {
  it('explains when the content is too small for 40 questions', async () => {
    renderApp('/examen/passage', [makeCourse('conducteur', [makeLesson('conducteur.0', 5)])]);
    expect(await screen.findByText('Pas assez de questions')).toBeInTheDocument();
  });

  it('plays 40 questions without correction up to the result, and records the exam', async () => {
    seedLearner({ settings: { dailyGoalXp: 30, sound: false, reducedMotion: true, examSeconds: 0 } });
    renderApp('/examen/passage', [bigCourse()]);
    for (let i = 0; i < EXAM_QUESTION_COUNT; i++) {
      await screen.findByRole('button', { name: 'Valider' });
      fireEvent.click(screen.getByRole('radio', { name: /^\d?\s*b$/ }));
      fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    }
    expect(await screen.findByRole('heading', { name: 'Réussi' })).toBeInTheDocument();
    expect(screen.getByText('Score : 40 sur 40')).toBeInTheDocument();
    const s = useLearner.getState();
    expect(s.exams).toHaveLength(1);
    expect(s.achievements).toEqual(expect.arrayContaining(['first-exam', 'exam-35']));
    expect(readRun()).toBeNull();
  });

  it('resumes a saved run instead of drawing a new one', async () => {
    seedLearner({ settings: { dailyGoalXp: 30, sound: false, reducedMotion: true, examSeconds: 0 } });
    const course = bigCourse();
    const questions = course.lessons[0]!.questions.slice(0, EXAM_QUESTION_COUNT);
    writeRun({ ...newRun(questions, 7, 0, 0), answers: [1, 1, 1, 1] });
    renderApp('/examen/passage', [course]);
    await waitFor(() => expect(screen.getByRole('progressbar', { name: /examen blanc/i })).toHaveAttribute('aria-valuenow', '4'));
    expect(screen.getByText(/Prompt conducteur\.0\.5/)).toBeInTheDocument();
  });
});

describe('entry points', () => {
  it('tab bar links to the exam, settings change the timer', () => {
    renderApp('/');
    expect(screen.getAllByRole('link', { name: /Examen/ }).some((a) => a.getAttribute('href') === '/examen')).toBe(true);
  });

  it('settings: picking a timer is saved', () => {
    renderApp('/reglages');
    fireEvent.click(screen.getByRole('radio', { name: '45 s' }));
    expect(useLearner.getState().settings.examSeconds).toBe(45);
    fireEvent.click(screen.getByRole('radio', { name: 'Illimité' }));
    expect(useLearner.getState().settings.examSeconds).toBe(0);
  });
});
