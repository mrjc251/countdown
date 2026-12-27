const pad = (n) => String(n).padStart(2, '0');

// Split a Date into clock parts for a 12-hour or 24-hour display.
export function getClockParts(date, use24) {
  const hours24 = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  let hours = hours24;
  let period = '';

  if (!use24) {
    period = hours24 >= 12 ? 'PM' : 'AM';
    hours = hours24 % 12;
    if (hours === 0) hours = 12;
  }

  return {
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    period,
  };
}

// "Monday, 22 December 2026" style date.
export function formatFullDate(date) {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// The browser's timezone name, for example "Europe/Berlin".
export function getTimezoneName(date = new Date()) {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local time';
  } catch {
    // fall through to the offset display
  }
  return formatUtcOffset(date);
}

// UTC offset such as "UTC+02:00".
export function formatUtcOffset(date = new Date()) {
  const offset = -date.getTimezoneOffset();
  const sign = offset >= 0 ? '+' : '-';
  const abs = Math.abs(offset);
  return `UTC${sign}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`;
}

// "HH:MM" -> { hours, minutes } or null when the value is not valid.
export function parseAlarmTime(value) {
  if (typeof value !== 'string') return null;
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value.trim());
  if (!match) return null;
  return { hours: Number(match[1]), minutes: Number(match[2]) };
}

// Show an alarm time in the selected 12-hour or 24-hour format.
export function formatAlarmTime(value, use24) {
  const parsed = parseAlarmTime(value);
  if (!parsed) return value;
  if (use24) return `${pad(parsed.hours)}:${pad(parsed.minutes)}`;
  const period = parsed.hours >= 12 ? 'PM' : 'AM';
  const h = parsed.hours % 12 || 12;
  return `${pad(h)}:${pad(parsed.minutes)} ${period}`;
}

// Most recent moment at or before "reference" when the clock showed hours:minutes.
export function lastOccurrence(alarmTime, reference) {
  const parsed = parseAlarmTime(alarmTime);
  if (!parsed) return null;
  const d = new Date(reference);
  d.setHours(parsed.hours, parsed.minutes, 0, 0);
  if (d.getTime() > reference.getTime()) {
    d.setDate(d.getDate() - 1);
  }
  return d.getTime();
}

// Next moment after "from" when the clock will show hours:minutes.
export function nextOccurrence(alarmTime, from) {
  const parsed = parseAlarmTime(alarmTime);
  if (!parsed) return null;
  const d = new Date(from);
  d.setHours(parsed.hours, parsed.minutes, 0, 0);
  if (d.getTime() <= from.getTime()) {
    d.setDate(d.getDate() + 1);
  }
  return d.getTime();
}

// Human-readable wait time, for example "in 7 h 12 min".
export function formatWait(ms) {
  if (ms <= 0) return 'now';
  const totalMinutes = Math.floor(ms / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  if (totalMinutes < 1) return 'in less than a minute';
  const parts = [];
  if (days > 0) parts.push(`${days} d`);
  if (hours > 0) parts.push(`${hours} h`);
  if (minutes > 0 && days === 0) parts.push(`${minutes} min`);
  return `in ${parts.join(' ')}`;
}

// Milliseconds -> { hours, minutes, seconds } strings for the countdown display.
export function splitDuration(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    totalSeconds,
  };
}
