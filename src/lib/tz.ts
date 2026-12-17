/** Device time zone (IANA name), UTC when the runtime reports none. The one place that reads it. */
export const localTz = (): string => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
