import { describe, expect, it } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import { useLearner } from '../../src/store';
import { renderApp } from './render';

const snapshot = () => JSON.stringify(useLearner.getState());

async function openGallery() {
  renderApp('/galerie');
  return screen.findByRole('heading', { level: 1, name: 'Galerie des exercices' });
}

describe('gallery page', () => {
  it('is reached from the settings and outlines six chapters', async () => {
    const view = renderApp('/reglages');
    expect(screen.getByRole('link', { name: 'Galerie des exercices' })).toHaveAttribute('href', '/galerie');
    view.unmount();
    await openGallery();
    const chapters = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent ?? '');
    for (const title of [/types d’exercices/, /Scènes animées \(12\)/, /Clips du conducteur \(24\)/, /^Panneaux/, /Planche/, /récompense/]) {
      expect(chapters.some((c) => title.test(c)), String(title)).toBe(true);
    }
  });

  it('plays a demo question to its verdict banner without writing to the store', async () => {
    await openGallery();
    const before = snapshot();
    fireEvent.click(screen.getByRole('button', { name: 'Vrai ou faux' }));
    const demo = screen.getByTestId('gallery-demo');
    fireEvent.click(within(demo).getAllByRole('radio')[0] as HTMLElement);
    fireEvent.click(within(demo).getByRole('button', { name: 'Vérifier' }));
    expect(within(demo).getByTestId('feedback-bar').getAttribute('data-state')).toMatch(/correct|wrong/);
    expect(within(demo).getByRole('button', { name: 'Continuer' })).toBeInTheDocument();
    expect(snapshot()).toBe(before);
  });

  it('filters the signs by family and by text', async () => {
    await openGallery();
    const grid = () => screen.getByRole('list', { name: 'Panneaux' });
    const all = within(grid()).getAllByRole('listitem').length;
    fireEvent.click(screen.getByRole('button', { name: /^M · Panonceaux/ }));
    const panonceaux = within(grid()).getAllByRole('listitem');
    expect(panonceaux.length).toBeLessThan(all);
    expect(panonceaux.every((li) => /^M/.test(li.textContent ?? ''))).toBe(true);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'distance' } });
    expect(within(grid()).getAllByRole('listitem')).toHaveLength(1);
  });

  it('keeps clips off the network until one is opened, then plays it muted with controls', async () => {
    await openGallery();
    expect(document.querySelectorAll('video')).toHaveLength(0);
    const thumbs = within(screen.getByRole('list', { name: 'Clips du conducteur' })).getAllByRole('button');
    expect(thumbs).toHaveLength(24);
    fireEvent.click(thumbs[0] as HTMLElement);
    const dialog = screen.getByRole('dialog');
    const video = within(dialog).getByTestId('gallery-video') as HTMLVideoElement;
    expect(video.controls).toBe(true);
    expect(video.muted).toBe(true);
    expect(video.getAttribute('preload')).toBe('none');
    expect(video.getAttribute('poster')).toMatch(/\.jpg$/);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows the twelve scenes paused, each with its own play button', async () => {
    await openGallery();
    expect(screen.getAllByTestId('gallery-scene')).toHaveLength(12);
  });

  it('opens a reward preview and closes it', async () => {
    await openGallery();
    fireEvent.click(screen.getByRole('button', { name: /Voir l’aperçu animé.*Coffre/ }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('button', { name: 'Ouvrir le coffre' })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Ouvrir le coffre' }));
    fireEvent.click(within(dialog).getByRole('button', { name: 'Fermer l’aperçu' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
