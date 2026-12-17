import { describe, expect, it } from 'vitest';
import { isStreakAtRisk, trackEmblemState } from '../../src/ui/motion/logic';
import type { CourseView } from '../../src/ui/hooks/useCourses';
import { fixtureCourse, FIXTURE_SLUG } from '../fixtures/course';

const at = (h: number) => new Date(2026, 11, 16, h, 30);

describe('isStreakAtRisk', () => {
  const live = { count: 3, lastDay: '2026-12-15' };
  it('is true after 18:00 with a live streak and no activity today', () => {
    expect(isStreakAtRisk(live, 0, at(18))).toBe(true);
    expect(isStreakAtRisk({ count: 1, lastDay: '2026-12-15' }, 0, at(23))).toBe(true);
  });

  it('is false before 18:00, without a streak, or once XP was earned today', () => {
    expect(isStreakAtRisk(live, 0, at(17))).toBe(false);
    expect(isStreakAtRisk({ count: 0, lastDay: null }, 0, at(20))).toBe(false);
    expect(isStreakAtRisk(live, 10, at(20))).toBe(false);
  });

  it('is false after a practice session today (streak kept, but no XP)', () => {
    expect(isStreakAtRisk({ count: 3, lastDay: '2026-12-16' }, 0, at(20))).toBe(false);
  });
});

const view = (patch: Partial<CourseView>): CourseView => ({
  slug: 'x',
  title: 'X',
  theme: 1,
  track: 'regles',
  level: 'debutant',
  description: 'x',
  course: null,
  status: 'ready',
  ...patch,
});

describe('trackEmblemState', () => {
  const withContent = view({ slug: FIXTURE_SLUG, course: fixtureCourse, track: fixtureCourse.track });
  const track = fixtureCourse.track;

  it('is locked while no course of the track is started', () => {
    expect(trackEmblemState(track, [withContent], {}, {}, [])).toBe('locked');
  });

  it('is unlocked once a lesson of the track is done', () => {
    const done = { [fixtureCourse.lessons[0]!.id]: { score: 0.5, at: 1 } };
    expect(trackEmblemState(track, [withContent], done, {}, [])).toBe('unlocked');
  });

  it('is gold when every theme of the track is finished', () => {
    const other = view({ slug: 'y', track });
    expect(trackEmblemState(track, [withContent, other], {}, { [FIXTURE_SLUG]: 100 }, [])).toBe('unlocked');
    expect(trackEmblemState(track, [withContent, other], {}, { [FIXTURE_SLUG]: 100, y: 100 }, [])).toBe('gold');
  });

  it('is gold when the track achievement is earned, even if a theme is not finished', () => {
    expect(trackEmblemState(track, [withContent], {}, {}, [`track-${track}`])).toBe('gold');
  });

  it('is not gold for a track without any theme', () => {
    expect(trackEmblemState('secours', [], {}, {}, [])).toBe('locked');
  });
});
