import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MASCOT_ICON_URL, MOOD_URLS, MOODS } from '../../assets/mascot';
import { Mascot } from './Mascot';

afterEach(cleanup);

describe('Mascot', () => {
  it.each(MOODS)('renders the %s mood artwork at a fixed size', (mood) => {
    const { container } = render(<Mascot mood={mood} size={64} />);
    const img = container.querySelector('img')!;
    expect(img).toHaveAttribute('src', MOOD_URLS[mood]);
    expect(img).toHaveAttribute('width', '64');
    expect(img).toHaveAttribute('height', '64');
    expect(img).toHaveAttribute('data-mood', mood);
  });

  it('is decorative without a label and named with one', () => {
    const { container } = render(<Mascot />);
    const img = container.querySelector('img')!;
    expect(img).toHaveAttribute('alt', '');
    expect(img).toHaveAttribute('aria-hidden', 'true');
    cleanup();
    render(<Mascot mood="happy" label="La mascotte te salue" />);
    expect(screen.getByRole('img', { name: 'La mascotte te salue' })).not.toHaveAttribute('aria-hidden');
  });

  it('uses the head-only icon at header sizes, without a loop', () => {
    const { container } = render(<Mascot size={24} />);
    const img = container.querySelector('img')!;
    expect(img).toHaveAttribute('src', MASCOT_ICON_URL);
    expect(img.className).not.toMatch(/pa-anim/);
  });

  it('plays the mood loop unless animation is turned off', () => {
    const { container, rerender } = render(<Mascot mood="thinking" />);
    expect(container.querySelector('img')!.className).toMatch(/pa-anim-sway/);
    rerender(<Mascot mood="sleepy" animated={false} />);
    expect(container.querySelector('img')!.className).not.toMatch(/pa-anim/);
  });
});
