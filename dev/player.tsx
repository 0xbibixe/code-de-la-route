import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { demoCourse, demoLesson, lessonQuestions } from '../tests/fixtures/playerCourse';
import { LessonPlayer } from '../src/ui/player/LessonPlayer';
import { createInitialState } from '../src/engine/types';
import { useLearner } from '../src/store/useLearner';

// ?types=mcq,order  ?hearts=1  ?reduced=1  ?practice=1
const params = new URLSearchParams(location.search);
const types = (params.get('types') ?? '').split(',').filter(Boolean);
const questions = types.length ? lessonQuestions.filter((q) => types.includes(q.type)) : lessonQuestions;
useLearner.setState({
  ...createInitialState(),
  hearts: { count: Number(params.get('hearts') ?? 5), since: Date.now() },
  settings: { dailyGoalXp: 30, sound: false, reducedMotion: params.get('reduced') === '1' },
});

createRoot(document.getElementById('root')!).render(
  <MemoryRouter>
    <LessonPlayer course={demoCourse} lesson={demoLesson} questions={questions} practice={params.get('practice') === '1'} />
  </MemoryRouter>,
);
