import { describe, expect, it } from 'vitest';
import type { Blank, Match, Mcq, Multi, Order, Question, Split, TrueFalse } from '../../content/schema';
import { SRC } from '../../../tests/fixtures/source';
import { normalizeForSpeech, questionToSpeech } from './questionToSpeech';

const base = { explanation: 'x', source: SRC };

const mcq: Mcq = { ...base, id: 'a', type: 'mcq', prompt: 'Vitesse en agglomération ?', choices: ['30 km/h', '50 km/h', '70 km/h'], answerIndex: 1 };
const multi: Multi = { ...base, id: 'b', type: 'multi', prompt: 'Équipements obligatoires ?', choices: ['Un gilet', 'Un triangle', 'Un extincteur'], answerIndexes: [0, 1] };
const truefalse: TrueFalse = { ...base, id: 'c', type: 'truefalse', prompt: 'La ceinture est obligatoire.', answer: true };
const blank: Blank = { ...base, id: 'd', type: 'blank', prompt: 'Un panneau STOP impose de s’___ complètement.', options: ['arrêter', 'ralentir'], answerIndex: 0 };
const order: Order = { ...base, id: 'e', type: 'order', prompt: 'Remettez dans l’ordre.', items: ['Protéger', 'Alerter', 'Secourir'] };
const match: Match = {
  ...base, id: 'f', type: 'match', prompt: 'Associez.',
  pairs: [{ left: 'STOP', right: 'Arrêt obligatoire' }, { left: 'Cédez', right: 'Ralentir' }, { left: 'Interdit', right: 'Entrée interdite' }],
};
const split: Split = {
  ...base, id: 'g', type: 'split', prompt: 'À 50 % du taux légal, je peux :',
  parts: [{ text: 'rouler à 90 km/h', answer: false }, { text: 'm’arrêter à 2 m du STOP', answer: true }],
};

describe('normalizeForSpeech', () => {
  it.each([
    ['50 km/h', '50 kilomètres par heure'],
    ['0,5 g/L', '0,5 grammes par litre'],
    ['10 %', '10 pour cent'],
    ['2 m', '2 mètres'],
    ['1 m', '1 mètre'],
    ['3,5 t', '3,5 tonnes'],
    ['20 °C', '20 degrés Celsius'],
    ['un panneau STOP', 'un panneau stop'],
    ['5 mètres', '5 mètres'],
  ])('%s -> %s', (input, expected) => {
    expect(normalizeForSpeech(input)).toBe(expected);
  });
});

describe('questionToSpeech', () => {
  it('reads an mcq: prompt, hint, lettered choices, with pauses', () => {
    const t = questionToSpeech(mcq);
    expect(t).toBe(
      'Vitesse en agglomération? Une réponse possible. Réponse A : 30 kilomètres par heure. Réponse B : 50 kilomètres par heure. Réponse C : 70 kilomètres par heure.',
    );
  });

  it('reads the multi hint and every choice', () => {
    const t = questionToSpeech(multi);
    expect(t).toContain('Plusieurs réponses possibles.');
    expect(t).toContain('Réponse C : Un extincteur.');
  });

  it('reads vrai and faux for a truefalse', () => {
    expect(questionToSpeech(truefalse)).toMatch(/Réponse A : vrai\. Réponse B : faux\.$/);
  });

  it('reads the gap of a blank question as "blanc"', () => {
    const t = questionToSpeech(blank);
    expect(t).toContain('s’ blanc complètement');
    expect(t).toContain('panneau stop');
    expect(t).not.toContain('_');
  });

  it('reads the split hint and each statement with its letters', () => {
    const t = questionToSpeech(split);
    expect(t).toContain('50 pour cent');
    expect(t).toContain('Réponds OUI ou NON à chaque affirmation.');
    expect(t).toContain('Affirmation 1, réponse A pour oui, B pour non : rouler à 90 kilomètres par heure.');
    expect(t).toContain('Affirmation 2, réponse C pour oui, D pour non : m’arrêter à 2 mètres du stop.');
  });

  it('never reveals the order: items are read in a neutral order', () => {
    const t = questionToSpeech(order);
    expect(t.indexOf('Alerter')).toBeLessThan(t.indexOf('Protéger'));
    expect(t.indexOf('Protéger')).toBeLessThan(t.indexOf('Secourir'));
  });

  it('reads terms then definitions for a match, without pairing them', () => {
    const t = questionToSpeech(match);
    expect(t).toContain('Terme : STOP.'.replace('STOP', 'stop'));
    expect(t).toContain('Définition : Arrêt obligatoire.');
  });

  it.each([mcq, multi, truefalse, blank, order, match, split] as Question[])('ends every sentence with a stop ($type)', (q) => {
    expect(questionToSpeech(q)).toMatch(/[.?!]$/);
  });
});
