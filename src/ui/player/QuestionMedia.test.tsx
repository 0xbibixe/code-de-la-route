import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { Media } from '../../content/schema';
import { createInitialState } from '../../engine/types';
import { useLearner } from '../../store/useLearner';
import { QuestionMedia } from './QuestionMedia';

const setReduced = (reducedMotion: boolean) =>
  useLearner.setState({ ...createInitialState(), settings: { dailyGoalXp: 30, sound: false, reducedMotion } });

beforeEach(() => setReduced(false));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const sign: Media = { kind: 'sign', ref: 'B1', alt: 'Panneau de sens interdit' };
const scene: Media = { kind: 'scene', ref: 'demo-stop', alt: 'Une voiture s’arrête au STOP' };
const clip: Media = { kind: 'clip', ref: 'rond-point-1', alt: 'Vue conducteur à l’approche d’un rond-point' };

describe('QuestionMedia: sign', () => {
  it('loads /signs/<code>.svg with the alt text', () => {
    render(<QuestionMedia media={sign} />);
    const img = screen.getByRole('img', { name: sign.alt });
    expect(img.getAttribute('src')).toMatch(/signs\/B1\.svg$/);
  });

  it('shows a visible placeholder when the file is missing', () => {
    render(<QuestionMedia media={sign} />);
    fireEvent.error(screen.getByRole('img', { name: sign.alt }));
    expect(screen.getByTestId('media-placeholder')).toHaveTextContent('Panneau B1 indisponible');
    expect(screen.getByRole('img', { name: sign.alt })).toBeInTheDocument();
  });

  it('refuses a code that could escape the signs folder', () => {
    render(<QuestionMedia media={{ ...sign, ref: '../../secret' }} />);
    expect(screen.getByTestId('media-placeholder')).toBeInTheDocument();
    expect(document.querySelector('img')).toBeNull();
  });
});

describe('QuestionMedia: scene', () => {
  it('loads the scene module, plays by default and offers Pause', async () => {
    render(<QuestionMedia media={scene} />);
    await waitFor(() => expect(screen.getByTestId('scene').querySelector('svg')).not.toBeNull());
    expect(screen.getByTestId('scene')).toHaveAttribute('aria-label', scene.alt);
    expect(screen.getByRole('button', { name: 'Pause' })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(screen.getByRole('button', { name: 'Lecture' })).toBeInTheDocument();
  });

  it('shows a placeholder for an unknown scene', async () => {
    render(<QuestionMedia media={{ ...scene, ref: 'does-not-exist' }} />);
    await waitFor(() => expect(screen.getByTestId('media-placeholder')).toHaveTextContent('Scène does-not-exist indisponible'));
  });

  it('does not autoplay under reduced motion', async () => {
    setReduced(true);
    render(<QuestionMedia media={scene} />);
    await waitFor(() => expect(screen.getByTestId('scene').querySelector('svg')).not.toBeNull());
    expect(screen.getByRole('button', { name: 'Lecture' })).toBeInTheDocument();
  });
});

describe('QuestionMedia: clip', () => {
  const stubPlay = () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
    return play;
  };

  it('renders a muted, looping, inline video with metadata preload, a poster and the alt label', () => {
    stubPlay();
    render(<QuestionMedia media={clip} />);
    const video = screen.getByLabelText(clip.alt) as HTMLVideoElement;
    expect(video.tagName).toBe('VIDEO');
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video).toHaveAttribute('playsinline');
    expect(video).toHaveAttribute('preload', 'metadata');
    expect(video.getAttribute('src')).toMatch(/clips\/rond-point-1\.mp4$/);
    expect(video.getAttribute('poster')).toMatch(/clips\/rond-point-1\.jpg$/);
    expect(video).not.toHaveAttribute('controls');
  });

  it('autoplays when motion is allowed, and Play / Pause follow the video events', () => {
    const play = stubPlay();
    render(<QuestionMedia media={clip} />);
    expect(play).toHaveBeenCalled();
    const video = screen.getByLabelText(clip.alt);
    expect(screen.getByRole('button', { name: 'Lecture' })).toBeInTheDocument();
    fireEvent.play(video);
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
    fireEvent.pause(video);
    expect(screen.getByRole('button', { name: 'Lecture' })).toBeInTheDocument();
  });

  it('never autoplays under reduced motion; the Lecture button starts it', () => {
    setReduced(true);
    const play = stubPlay();
    render(<QuestionMedia media={clip} />);
    expect(play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Lecture' }));
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('shows a placeholder when the file fails to load', () => {
    stubPlay();
    render(<QuestionMedia media={clip} />);
    fireEvent.error(screen.getByLabelText(clip.alt));
    expect(screen.getByTestId('media-placeholder')).toHaveTextContent('Vidéo rond-point-1 indisponible');
  });
});
