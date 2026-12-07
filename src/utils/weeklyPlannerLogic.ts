// Pure grouping logic for WeeklyAlarmPlannerScreen.
// Source: src/assets/interactive/04_weekly_alarm_planner.html (script).
// Data only; the screen builds the step text from it.
// No React / React Native imports, so this file can be tested in plain node.

/** Day names used in the group headings (html NAMES). Index 0 = Monday. */
export const DAY_SHORT_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

/** 24-hour clock time. hour 0-23, minute 0-59. */
export interface ClockTime {
  hour: number;
  minute: number;
}

/**
 * How the Hours step names the hour (correction b, Quick Start Guide: hours
 * above 12 show as PM automatically):
 * - am:     1-11 AM, say the number (value = 1..11).
 * - pm24:   1-11 PM, give the 24-hour value (value = 13..23) with the 12-hour time.
 * - twelve: 12 AM (hour 0) or 12 PM (hour 12). No numeric device value is stated,
 *           because the value the clock uses at these two hours is not verified.
 */
export type HourStep =
  | { kind: 'am'; value: number; label12: string }
  | { kind: 'pm24'; value: number; label12: string }
  | { kind: 'twelve'; meridiem: 'AM' | 'PM' };

export interface AlarmGroup {
  /** "HH:MM", 24-hour, zero padded. Sorts in time order. */
  key: string;
  hour: number;
  minute: number;
  /** 12-hour label, for example "6:30 AM". */
  label: string;
  /** Short day names in week order, for example ["Mon", "Tue"]. */
  days: string[];
  hourStep: HourStep;
  /** Two-digit minutes, for example "05". */
  minuteText: string;
}

function p2(n: number): string {
  return (n < 10 ? '0' : '') + n;
}

export function hourStepFor(hour: number): HourStep {
  const h12 = hour % 12 || 12;
  if (hour === 0) return { kind: 'twelve', meridiem: 'AM' };
  if (hour === 12) return { kind: 'twelve', meridiem: 'PM' };
  if (hour > 12) return { kind: 'pm24', value: hour, label12: h12 + ' PM' };
  return { kind: 'am', value: hour, label12: h12 + ' AM' };
}

/**
 * Groups days that share the same time, sorted by time (html: order.sort() on
 * "HH:MM"). Empty days (null) are skipped. times[0] = Monday ... times[6] = Sunday.
 */
export function groupWeek(times: ReadonlyArray<ClockTime | null>): AlarmGroup[] {
  const byKey = new Map<string, AlarmGroup>();
  for (let d = 0; d < DAY_SHORT_NAMES.length; d++) {
    const t = times[d];
    if (!t) continue;
    const hour = t.hour;
    const minute = t.minute;
    const key = p2(hour) + ':' + p2(minute);
    let g = byKey.get(key);
    if (!g) {
      const ap = hour >= 12 ? 'PM' : 'AM';
      g = {
        key,
        hour,
        minute,
        label: (hour % 12 || 12) + ':' + p2(minute) + ' ' + ap,
        days: [],
        hourStep: hourStepFor(hour),
        minuteText: p2(minute),
      };
      byKey.set(key, g);
    }
    g.days.push(DAY_SHORT_NAMES[d]);
  }
  return Array.from(byKey.values()).sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
}
