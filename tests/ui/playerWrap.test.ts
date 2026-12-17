import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8');
const rule = (sheet: string, selector: string) =>
  new RegExp(`(^|\\n)${selector.replace('.', '\\.')}\\s*\\{([^}]*)\\}`).exec(sheet)?.[2] ?? '';

/**
 * jsdom has no layout engine: these pin the wrapping contract in the stylesheets. The real
 * layout is checked by the e2e suite (no horizontal scroll at 390px on code-heavy lessons).
 */
describe('player text wrapping', () => {
  const exercises = css('src/ui/player/exercises/exercises.module.css');

  it('exercise prompts wrap long tokens and keep code line breaks and indentation', () => {
    const prompt = rule(exercises, '.prompt');
    expect(prompt).toMatch(/overflow-wrap:\s*anywhere/);
    expect(prompt).toMatch(/white-space:\s*pre-wrap/);
  });

  it('scenario context wraps long tokens and keeps line breaks', () => {
    const context = rule(exercises, '.context');
    expect(context).toMatch(/overflow-wrap:\s*anywhere/);
    expect(context).toMatch(/white-space:\s*pre-wrap/);
  });

  it('blank chips let their label shrink and wrap (no flex: none)', () => {
    const chipText = /\.chip \.optionText\s*\{([^}]*)\}/.exec(exercises)?.[1] ?? '';
    expect(chipText).toMatch(/flex:\s*0 1 auto/);
    expect(chipText).toMatch(/overflow-wrap:\s*anywhere/);
  });
});
