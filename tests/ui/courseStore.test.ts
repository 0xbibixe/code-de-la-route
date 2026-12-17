import { describe, expect, it, vi } from 'vitest';
import { createCourseStore, preloadedSource, slugOfId, type CourseSource } from '../../src/ui/hooks/courseStore';
import { fixtureCourse, FIXTURE_SLUG } from '../fixtures/course';
import type { Course } from '../../src/content/schema';

function deferredSource(slugs: string[]) {
  const pending = new Map<string, { resolve: (c: Course) => void; reject: (e: Error) => void }>();
  const load = vi.fn(
    (slug: string) =>
      new Promise<Course>((resolve, reject) => {
        pending.set(slug, { resolve, reject });
      }),
  );
  const source: CourseSource = { slugs, load };
  return { source, load, pending };
}

const flush = () => new Promise((r) => setTimeout(r, 0));

describe('courseStore', () => {
  it('starts idle, loads on ensure, then is ready', async () => {
    const { source, load, pending } = deferredSource([FIXTURE_SLUG]);
    const store = createCourseStore(source);
    expect(store.getSnapshot()[FIXTURE_SLUG]).toBeUndefined();
    const listener = vi.fn();
    store.subscribe(listener);
    store.ensure([FIXTURE_SLUG]);
    expect(store.getSnapshot()[FIXTURE_SLUG]?.status).toBe('loading');
    pending.get(FIXTURE_SLUG)!.resolve(fixtureCourse);
    await flush();
    expect(store.getSnapshot()[FIXTURE_SLUG]).toEqual({ status: 'ready', course: fixtureCourse });
    expect(listener).toHaveBeenCalledTimes(2);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('dedupes concurrent and repeated ensure calls', async () => {
    const { source, load, pending } = deferredSource([FIXTURE_SLUG]);
    const store = createCourseStore(source);
    store.ensure([FIXTURE_SLUG, FIXTURE_SLUG]);
    store.ensure([FIXTURE_SLUG]);
    pending.get(FIXTURE_SLUG)!.resolve(fixtureCourse);
    await flush();
    store.ensure([FIXTURE_SLUG]);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('marks slugs without a content file as missing without loading', () => {
    const { source, load } = deferredSource([]);
    const store = createCourseStore(source);
    store.ensure(['conducteur']);
    expect(store.getSnapshot()['conducteur']?.status).toBe('missing');
    expect(load).not.toHaveBeenCalled();
  });

  it('records a load failure as error and logs it', async () => {
    const { source, pending } = deferredSource([FIXTURE_SLUG]);
    const store = createCourseStore(source);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    store.ensure([FIXTURE_SLUG]);
    pending.get(FIXTURE_SLUG)!.reject(new Error('Cours invalide'));
    await flush();
    const entry = store.getSnapshot()[FIXTURE_SLUG];
    expect(entry?.status).toBe('error');
    expect(entry && 'error' in entry ? entry.error : '').toMatch(/Cours invalide/);
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it('retry reloads a course whose chunk failed, and is a no-op otherwise', async () => {
    const { source, load, pending } = deferredSource([FIXTURE_SLUG]);
    const store = createCourseStore(source);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    store.retry(FIXTURE_SLUG); // never requested: nothing to retry
    expect(load).not.toHaveBeenCalled();
    store.ensure([FIXTURE_SLUG]);
    pending.get(FIXTURE_SLUG)!.reject(new Error('Failed to fetch dynamically imported module'));
    await flush();
    expect(store.getSnapshot()[FIXTURE_SLUG]?.status).toBe('error');
    store.retry(FIXTURE_SLUG);
    expect(store.getSnapshot()[FIXTURE_SLUG]?.status).toBe('loading');
    store.retry(FIXTURE_SLUG); // already loading: no second request
    expect(load).toHaveBeenCalledTimes(2);
    pending.get(FIXTURE_SLUG)!.resolve(fixtureCourse);
    await flush();
    expect(store.getSnapshot()[FIXTURE_SLUG]).toEqual({ status: 'ready', course: fixtureCourse });
    spy.mockRestore();
  });

  it('keeps snapshots immutable (new object on change)', async () => {
    const { source, pending } = deferredSource([FIXTURE_SLUG]);
    const store = createCourseStore(source);
    const before = store.getSnapshot();
    store.ensure([FIXTURE_SLUG]);
    expect(store.getSnapshot()).not.toBe(before);
    expect(before[FIXTURE_SLUG]).toBeUndefined();
    pending.get(FIXTURE_SLUG)!.resolve(fixtureCourse);
    await flush();
  });

  it('preloaded source is ready synchronously', () => {
    const store = createCourseStore(...preloadedSource([fixtureCourse]));
    expect(store.getSnapshot()[FIXTURE_SLUG]).toEqual({ status: 'ready', course: fixtureCourse });
    expect(store.has(FIXTURE_SLUG)).toBe(true);
    expect(store.has('conducteur')).toBe(false);
  });
});

describe('slugOfId', () => {
  it('extracts the course slug from lesson and question ids', () => {
    expect(slugOfId('dispositions-legales.2')).toBe('dispositions-legales');
    expect(slugOfId('demo.0.1')).toBe('demo');
  });
});
