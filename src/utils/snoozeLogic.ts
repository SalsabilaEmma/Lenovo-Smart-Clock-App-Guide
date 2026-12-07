// Pure snooze math for SnoozeCalculatorScreen.
// Source: src/assets/interactive/01_snooze_wake_up_time_calculator.html (script).
// No React / React Native imports, so this file can be tested in plain node.

/** Snooze repeats the alarm 9 minutes later (Quick Start Guide). */
export const SNOOZE_MINUTES = 9;
export const MIN_SNOOZES = 0;
export const MAX_SNOOZES = 30;
const MINUTES_PER_DAY = 1440;

/** 24-hour clock time. hour 0-23, minute 0-59. */
export interface ClockTime {
  hour: number;
  minute: number;
}

export interface Ring {
  /** "Alarm" or "After snooze N" */
  label: string;
  /** Minutes after midnight of the alarm day (can be >= 1440). */
  totalMinutes: number;
  /** 12-hour text, for example "6:39 AM" or "12:04 AM (next day)". */
  text: string;
  nextDay: boolean;
}

export interface SnoozeResult {
  snoozes: number;
  extraMinutes: number;
  finalRing: Ring;
  /** Alarm first, then one entry per snooze. Length = snoozes + 1. */
  rings: Ring[];
}

/** Same as the html: NaN or below 0 -> 0, above 30 -> 30. Fractions are dropped. */
export function clampSnoozes(n: number): number {
  if (!Number.isFinite(n) || n < MIN_SNOOZES) return MIN_SNOOZES;
  const k = Math.floor(n);
  return k > MAX_SNOOZES ? MAX_SNOOZES : k;
}

/** html fmt(): 12-hour time, "12" for hour 0 and 12, " (next day)" when past midnight. */
export function formatTotalMinutes(total: number): string {
  const day = Math.floor(total / MINUTES_PER_DAY);
  const m = ((total % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const h = Math.floor(m / 60);
  const mm = m % 60;
  const ap = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return h12 + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap + (day > 0 ? ' (next day)' : '');
}

/** Adds minutes to a clock time; nextDay is true once the result passes midnight. */
export function addMinutes(time: ClockTime, minutes: number): { totalMinutes: number; text: string; nextDay: boolean } {
  const totalMinutes = time.hour * 60 + time.minute + minutes;
  return {
    totalMinutes,
    text: formatTotalMinutes(totalMinutes),
    nextDay: Math.floor(totalMinutes / MINUTES_PER_DAY) > 0,
  };
}

export function computeSnooze(time: ClockTime, snoozeCount: number): SnoozeResult {
  const k = clampSnoozes(snoozeCount);
  const rings: Ring[] = [];
  for (let i = 0; i <= k; i++) {
    const r = addMinutes(time, SNOOZE_MINUTES * i);
    rings.push({
      label: i === 0 ? 'Alarm' : 'After snooze ' + i,
      totalMinutes: r.totalMinutes,
      text: r.text,
      nextDay: r.nextDay,
    });
  }
  return {
    snoozes: k,
    extraMinutes: SNOOZE_MINUTES * k,
    finalRing: rings[rings.length - 1],
    rings,
  };
}
