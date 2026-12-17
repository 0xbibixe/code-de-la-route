import { useLearner } from '../../../store';
import { useNow } from '../../hooks/learner';
import { plural } from '../../lib/labels';
import { daysUntil, parseExamDate } from '../../lib/quests';
import { Icon } from '../Icon';

/** Days left before the exam; renders nothing unless the optional `settings.examDate` is set and valid. */
export function ExamCountdown() {
  const raw = useLearner((s) => (s.settings as { examDate?: unknown }).examDate);
  const now = useNow();
  const day = parseExamDate(raw);
  if (day === null) return null;
  const left = daysUntil(day, Math.max(now, Date.now()));
  if (left < 0) return null;
  const text = left === 0 ? 'C’est aujourd’hui, bonne chance !' : `J-${left} avant ton examen`;
  return (
    <p className="exam-countdown" data-testid="exam-countdown">
      <Icon name="clock" size={22} />
      <span>
        <strong>{text}</strong>
        {left > 0 ? <span className="exam-countdown__sub"> {plural(left, 'jour', 'jours')} pour t’entraîner</span> : null}
      </span>
    </p>
  );
}
