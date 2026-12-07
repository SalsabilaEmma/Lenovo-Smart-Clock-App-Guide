import React, { useRef } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import StepperButton from './StepperButton';
import ChoicePills from './ChoicePills';

export interface TimeValue {
  /** 0-23 */
  hour: number;
  /** 0-59 */
  minute: number;
}

interface Props {
  value: TimeValue | null;
  onChange: (v: TimeValue | null) => void;
  /** Minute -/+ step, default 1. Values snap to multiples of the step. */
  minuteStep?: number;
  label?: string;
  /** Allows "Not set" (null). Shows Set when empty and Clear when set. */
  allowEmpty?: boolean;
}

// Starting point when the user taps "Set" on an empty value, or when a
// non-empty stepper receives null.
const DEFAULT_TIME: TimeValue = { hour: 7, minute: 0 };
const MIN_TOUCH = 44;

function normalize(v: TimeValue): TimeValue {
  const hour = ((Math.floor(v.hour) % 24) + 24) % 24;
  const minute = ((Math.floor(v.minute) % 60) + 60) % 60;
  return { hour, minute };
}

/** 12-hour display, for example "6:05 AM". The stored value stays 24-hour. */
export function formatTime12(v: TimeValue): string {
  const { hour, minute } = normalize(v);
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const mm = minute < 10 ? `0${minute}` : `${minute}`;
  return `${h12}:${mm} ${hour >= 12 ? 'PM' : 'AM'}`;
}

function stepMinute(minute: number, step: number, dir: 1 | -1): number {
  const base = Math.floor(minute / step) * step;
  if (dir === 1) {
    const next = base + step;
    return next > 59 ? 0 : next;
  }
  const next = base === minute ? minute - step : base;
  return next < 0 ? Math.floor(59 / step) * step : next;
}

const AMPM_OPTIONS = [
  { key: 'AM', label: 'AM' },
  { key: 'PM', label: 'PM' },
];

export default function TimeStepper({ value, onChange, minuteStep = 1, label, allowEmpty = false }: Props) {
  const { colors } = useTheme();
  const step = Number.isFinite(minuteStep) && minuteStep >= 1 && minuteStep <= 30 ? Math.floor(minuteStep) : 1;
  const isEmpty = value === null;
  const current = normalize(value ?? DEFAULT_TIME);

  // Hold-repeat can fire before the parent re-renders; keep the latest value here.
  const valueRef = useRef(current);
  valueRef.current = current;

  const commit = (next: TimeValue) => {
    valueRef.current = next;
    onChange(next);
  };

  const changeHour = (dir: 1 | -1) => {
    const v = valueRef.current;
    commit({ hour: (v.hour + dir + 24) % 24, minute: v.minute });
  };

  const changeMinute = (dir: 1 | -1) => {
    const v = valueRef.current;
    commit({ hour: v.hour, minute: stepMinute(v.minute, step, dir) });
  };

  const setMeridiem = (key: string) => {
    const v = valueRef.current;
    if (key === 'AM' && v.hour >= 12) commit({ hour: v.hour - 12, minute: v.minute });
    if (key === 'PM' && v.hour < 12) commit({ hour: v.hour + 12, minute: v.minute });
  };

  const showEmpty = allowEmpty && isEmpty;
  const ampmOptions = label
    ? AMPM_OPTIONS.map((o) => ({ ...o, accessibilityLabel: `${label} ${o.label}` }))
    : AMPM_OPTIONS;

  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <View style={s.headerRow}>
        {label ? <Text style={[s.label, { color: colors.textSecondary }]}>{label}</Text> : <View />}
        {allowEmpty && !isEmpty ? (
          <Pressable
            onPress={() => onChange(null)}
            accessibilityRole="button"
            accessibilityLabel={label ? `Clear ${label}` : 'Clear time'}
            style={s.linkBtn}
          >
            <Text style={[s.link, { color: colors.accentDark }]}>Clear</Text>
          </Pressable>
        ) : null}
      </View>

      {showEmpty ? (
        <View style={s.emptyRow}>
          <Text style={[s.emptyText, { color: colors.textMuted }]}>Not set</Text>
          <Pressable
            onPress={() => commit(DEFAULT_TIME)}
            accessibilityRole="button"
            accessibilityLabel={label ? `Set ${label}` : 'Set time'}
            style={({ pressed }) => [s.setBtn, { borderColor: colors.accent, opacity: pressed ? 0.85 : 1 }]}
          >
            <Text style={[s.setText, { color: colors.accentDark }]}>Set</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <Text
            style={[s.time, { color: colors.text }]}
            accessibilityLiveRegion="polite"
            accessibilityLabel={label ? `${label}: ${formatTime12(current)}` : formatTime12(current)}
          >
            {formatTime12(current)}
          </Text>

          <View style={s.controls}>
            <View style={s.group}>
              <Text style={[s.groupLabel, { color: colors.textSecondary }]}>Hour</Text>
              <View style={s.btnRow}>
                <StepperButton icon="remove" onStep={() => changeHour(-1)} accessibilityLabel={label ? `${label} hour down` : 'Hour down'} />
                <StepperButton icon="add" onStep={() => changeHour(1)} accessibilityLabel={label ? `${label} hour up` : 'Hour up'} />
              </View>
            </View>
            <View style={s.group}>
              <Text style={[s.groupLabel, { color: colors.textSecondary }]}>Minute</Text>
              <View style={s.btnRow}>
                <StepperButton icon="remove" onStep={() => changeMinute(-1)} accessibilityLabel={label ? `${label} minute down` : 'Minute down'} />
                <StepperButton icon="add" onStep={() => changeMinute(1)} accessibilityLabel={label ? `${label} minute up` : 'Minute up'} />
              </View>
            </View>
          </View>

          <ChoicePills
            options={ampmOptions}
            selectedKey={current.hour >= 12 ? 'PM' : 'AM'}
            onSelect={setMeridiem}
            layout="segmented"
          />
        </>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontSize: 13, fontWeight: '600' },
  linkBtn: { minHeight: MIN_TOUCH, minWidth: MIN_TOUCH, justifyContent: 'center', alignItems: 'flex-end' },
  link: { fontSize: 14, fontWeight: '700' },
  emptyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  emptyText: { fontSize: 15, fontWeight: '600' },
  setBtn: {
    minHeight: MIN_TOUCH,
    minWidth: 88,
    paddingHorizontal: 16,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  setText: { fontSize: 14, fontWeight: '700' },
  time: { fontSize: 28, fontWeight: '800', textAlign: 'center', marginVertical: 8 },
  controls: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 4 },
  group: { alignItems: 'center' },
  groupLabel: { fontSize: 12, fontWeight: '600', marginBottom: 6 },
  btnRow: { flexDirection: 'row', gap: 12 },
});
