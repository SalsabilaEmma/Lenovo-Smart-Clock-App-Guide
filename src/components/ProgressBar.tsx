import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface Props {
  value: number;
  total: number;
  /** Overrides the default "x of y done" text. */
  label?: string;
}

export default function ProgressBar({ value, total, label }: Props) {
  const { colors } = useTheme();
  const safeTotal = Number.isFinite(total) && total > 0 ? Math.floor(total) : 0;
  const safeValue = Number.isFinite(value) ? Math.min(Math.max(Math.floor(value), 0), safeTotal) : 0;
  const percent = safeTotal > 0 ? (safeValue / safeTotal) * 100 : 0;
  const text = label ?? `${safeValue} of ${safeTotal} done`;

  return (
    <View style={s.wrap}>
      <View
        style={[s.track, { backgroundColor: colors.cardBorder }]}
        accessibilityRole="progressbar"
        accessibilityLabel={text}
        accessibilityValue={{ min: 0, max: safeTotal, now: safeValue }}
      >
        <View style={[s.fill, { width: `${percent}%`, backgroundColor: colors.accent }]} />
      </View>
      <Text style={[s.label, { color: colors.textSecondary }]}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8 },
  track: { height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  label: { fontSize: 13, marginTop: 6 },
});
