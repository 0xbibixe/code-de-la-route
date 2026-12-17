/**
 * App-wide motion setup, imported once from main.tsx (after keyframes.css):
 * - the app's motion styles (motion.css);
 * - <html data-motion="reduced"> kept in sync with the in-app setting on every route, including the
 *   full-screen lesson player that renders outside AppLayout.
 */
import { useLearner } from '../../store/useLearner';
import { applyReducedMotion } from '../lib/prefs';
import './motion.css';

applyReducedMotion(useLearner.getState().settings.reducedMotion);
useLearner.subscribe((s, prev) => {
  if (s.settings.reducedMotion !== prev.settings.reducedMotion) applyReducedMotion(s.settings.reducedMotion);
});
