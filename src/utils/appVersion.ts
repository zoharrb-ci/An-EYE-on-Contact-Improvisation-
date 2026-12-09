declare const __APP_VERSION__: string | undefined;
declare const __APP_LAST_UPDATED__: string | undefined;

export const APP_VERSION: string =
  typeof __APP_VERSION__ !== 'undefined' && __APP_VERSION__ ? __APP_VERSION__ : '2.0.0';

export const APP_LAST_UPDATED_ISO: string =
  typeof __APP_LAST_UPDATED__ !== 'undefined' && __APP_LAST_UPDATED__
    ? __APP_LAST_UPDATED__
    : '2026-12-09T20:00:00.000Z';

export function formatAppLastUpdated(
  localeTag: string,
  variant: 'compact' | 'long' = 'compact',
): string {
  const parsed = new Date(APP_LAST_UPDATED_ISO);
  if (Number.isNaN(parsed.getTime())) {
    return APP_LAST_UPDATED_ISO.slice(0, 10);
  }
  try {
    if (variant === 'long') {
      return new Intl.DateTimeFormat(localeTag, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(parsed);
    }
    return new Intl.DateTimeFormat(localeTag, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(parsed);
  } catch {
    return APP_LAST_UPDATED_ISO.slice(0, 10);
  }
}
