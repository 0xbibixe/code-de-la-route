import { afterEach, describe, expect, it, vi } from 'vitest';
import { localTz } from '../../src/lib/tz';

afterEach(() => vi.restoreAllMocks());

describe('localTz', () => {
  it('returns the device time zone', () => {
    expect(localTz()).toBe(Intl.DateTimeFormat().resolvedOptions().timeZone);
  });
  it('falls back to UTC when the runtime reports none', () => {
    vi.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({ timeZone: '' } as Intl.ResolvedDateTimeFormatOptions);
    expect(localTz()).toBe('UTC');
  });
});
