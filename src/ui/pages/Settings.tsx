import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLearner } from '../../store';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ChoiceGroup, Switch, type ChoiceOption } from '../components/Choice';
import { Icon } from '../components/Icon';
import { Sheet } from '../components/Sheet';
import { updateSettings } from '../hooks/learner';
import { EXAM_SECONDS_CHOICES, EXAM_SECONDS_PER_QUESTION, type ExamSeconds } from '../../engine/exam';
import { GALLERY } from '../player/routes';
import { applyTheme, PREF_KEYS, readTheme, writePref, type ThemeChoice } from '../lib/prefs';

const GOALS: readonly ChoiceOption<number>[] = [10, 20, 30, 50].map((v) => ({ value: v, label: `${v} XP` }));

const EXAM_TIMERS: readonly ChoiceOption<ExamSeconds>[] = EXAM_SECONDS_CHOICES.map((v) => ({
  value: v,
  label: v === 0 ? 'Illimité' : `${v} s`,
}));

const SPEECH_RATES: readonly ChoiceOption<number>[] = [
  { value: 0.9, label: 'Lente' },
  { value: 1, label: 'Normale' },
  { value: 1.1, label: 'Rapide' },
];

const THEMES: readonly ChoiceOption<ThemeChoice>[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'clair', label: 'Clair' },
  { value: 'sombre', label: 'Sombre' },
];

export default function Settings() {
  const settings = useLearner((s) => s.settings);
  const resetAll = useLearner((s) => s.resetAll);
  const [theme, setTheme] = useState<ThemeChoice>(readTheme);
  const [confirming, setConfirming] = useState(false);
  const [notice, setNotice] = useState('');

  const chooseTheme = (t: ThemeChoice) => {
    setTheme(t);
    writePref(PREF_KEYS.theme, t);
    applyTheme(t);
  };

  const reset = () => {
    resetAll();
    chooseTheme('auto');
    writePref(PREF_KEYS.theme, null);
    writePref(PREF_KEYS.onboarded, null);
    writePref(PREF_KEYS.daily, null);
    writePref(PREF_KEYS.goalBurst, null);
    writePref(PREF_KEYS.examRun, null);
    setConfirming(false);
    setNotice('Progression effacée. Tu repars de zéro.');
  };

  return (
    <div className="page page--settings">
      <Link to="/profil" className="back-link">
        <Icon name="back" size={20} />
        Profil
      </Link>
      <h1 className="display">Réglages</h1>

      <Card aria-labelledby="set-goal">
        <h2 id="set-goal" className="section-title">
          Objectif quotidien
        </h2>
        <p className="muted small">Une leçon rapporte entre 10 et 40 XP environ.</p>
        <ChoiceGroup
          legend="Objectif quotidien"
          hideLegend
          options={GOALS}
          value={settings.dailyGoalXp}
          onChange={(v) => updateSettings({ dailyGoalXp: v })}
        />
      </Card>

      <Card aria-labelledby="set-exam">
        <h2 id="set-exam" className="section-title">
          Chrono de l’examen blanc
        </h2>
        <p className="muted small">
          Temps par question. Le chrono officiel (environ 20 s) n’est pas confirmé par un texte : c’est une estimation.
        </p>
        <ChoiceGroup
          legend="Chrono de l’examen blanc"
          hideLegend
          options={EXAM_TIMERS}
          value={settings.examSeconds ?? EXAM_SECONDS_PER_QUESTION}
          onChange={(v) => updateSettings({ examSeconds: v })}
        />
      </Card>

      <Card aria-labelledby="set-comfort">
        <h2 id="set-comfort" className="section-title">
          Confort
        </h2>
        <Switch
          label="Sons"
          description="Petits sons de réussite et d’erreur pendant les leçons."
          checked={settings.sound}
          onChange={(v) => updateSettings({ sound: v })}
        />
        <Switch
          label="Réduire les animations"
          description="Coupe les mouvements décoratifs, même si ton système les autorise."
          checked={settings.reducedMotion}
          onChange={(v) => updateSettings({ reducedMotion: v })}
        />
        <ChoiceGroup legend="Thème" options={THEMES} value={theme} onChange={chooseTheme} />
      </Card>

      <Card aria-labelledby="set-audio">
        <h2 id="set-audio" className="section-title">
          Lecture audio
        </h2>
        <p className="muted small">
          La voix française de ton appareil lit la question, ses affirmations et ses réponses. Fonctionne hors ligne.
        </p>
        <Switch
          label="Lecture audio automatique des questions"
          description="Lit chaque nouvelle question dès qu’elle s’affiche."
          checked={settings.autoRead ?? false}
          onChange={(v) => updateSettings({ autoRead: v })}
        />
        <ChoiceGroup
          legend="Vitesse de lecture"
          options={SPEECH_RATES}
          value={settings.speechRate ?? 1}
          onChange={(v) => updateSettings({ speechRate: v })}
        />
      </Card>

      <Card tone="sunk" aria-labelledby="set-data">
        <h2 id="set-data" className="section-title">
          Données
        </h2>
        <p className="muted small">
          Ta progression reste sur cet appareil. Rien n’est envoyé à un serveur.
        </p>
        <Button variant="danger" onClick={() => setConfirming(true)}>
          Tout réinitialiser
        </Button>
        <p role="status" className="small">
          {notice}
        </p>
      </Card>

      <nav className="link-list" aria-label="Plus">
        <Link to={GALLERY} className="link-row">
          <Icon name="play" size={22} />
          <span className="link-row__text">Galerie des exercices</span>
        </Link>
      </nav>

      <Sheet
        open={confirming}
        title="Tout réinitialiser ?"
        onClose={() => setConfirming(false)}
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirming(false)}>
              Annuler
            </Button>
            <Button variant="danger" onClick={reset}>
              Tout effacer
            </Button>
          </>
        }
      >
        <p>
          Tes XP, ta série, tes leçons terminées, tes succès et tes réglages (objectif, sons, animations, thème) seront
          effacés de cet appareil. Cette action est définitive.
        </p>
      </Sheet>
    </div>
  );
}
