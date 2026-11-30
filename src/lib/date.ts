const DEFAULT_TIMEZONE = process.env.HUB_TIMEZONE || 'America/Chicago';

/**
 * Returns YYYY-MM-DD in the configured local timezone (default America/Chicago).
 */
export function getLocalDateString(
  date: Date = new Date(),
  timeZone: string = DEFAULT_TIMEZONE
): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const year = parts.find((p) => p.type === 'year')?.value ?? '1970';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

/**
 * Returns 12-hour or 24-hour compact time string for CYD/Android headers.
 */
export function getLocalTimeString(
  date: Date = new Date(),
  timeZone: string = DEFAULT_TIMEZONE
): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

/**
 * Returns a short display date like "Mon, Nov 30".
 */
export function getLocalDisplayDate(
  date: Date = new Date(),
  timeZone: string = DEFAULT_TIMEZONE
): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
