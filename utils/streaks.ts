import { getTodayISO } from './date';

function sortedDates(logDates: Set<string>): string[] {
  return [...logDates].sort();
}

function subtractDays(iso: string, n: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

export function computeCurrentStreak(logDates: Set<string>): number {
  const today = getTodayISO();
  let streak = 0;
  let cursor = logDates.has(today) ? today : subtractDays(today, 1);

  while (logDates.has(cursor)) {
    streak++;
    cursor = subtractDays(cursor, 1);
  }
  return streak;
}

export function computeLongestStreak(logDates: Set<string>): number {
  const dates = sortedDates(logDates);
  if (dates.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const curr = new Date(dates[i]);
    const diff = (curr.getTime() - prev.getTime()) / 86400000;
    if (diff === 1) {
      current++;
      if (current > longest) longest = current;
    } else {
      current = 1;
    }
  }
  return longest;
}
