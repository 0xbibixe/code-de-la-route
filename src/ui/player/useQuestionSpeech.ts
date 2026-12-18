import { useCallback, useEffect, useRef, useState } from 'react';
import type { Question } from '../../content/schema';
import { questionToSpeech } from './questionToSpeech';
import { canSpeak, speak, stopSpeaking } from './speak';

export interface QuestionSpeech {
  supported: boolean;
  speaking: boolean;
  /** Starts reading the question, or stops it when it is being read. */
  toggle: () => void;
}

/**
 * Reading of one question: toggle button state, optional automatic reading when the question
 * appears, and a hard stop on unmount and when the page is hidden.
 */
export function useQuestionSpeech(question: Question, rate: number, autoRead: boolean): QuestionSpeech {
  const supported = canSpeak();
  const [speaking, setSpeaking] = useState(false);
  const live = useRef({ question, rate });
  live.current = { question, rate };

  const start = useCallback(() => {
    const { question: q, rate: r } = live.current;
    setSpeaking(speak(questionToSpeech(q), { rate: r, onEnd: () => setSpeaking(false) }));
  }, []);

  const toggle = useCallback(() => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      start();
    }
  }, [speaking, start]);

  useEffect(() => {
    if (autoRead && supported) start();
    const onHide = () => {
      if (document.visibilityState === 'hidden') {
        stopSpeaking();
        setSpeaking(false);
      }
    };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      stopSpeaking();
    };
    // Mount-only: one automatic reading per question (the frame is re-mounted per question).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { supported, speaking, toggle };
}
