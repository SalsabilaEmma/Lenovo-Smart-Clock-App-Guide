import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';

interface Props {
  percent: number;
  label?: string;
  /** Overrides the "{percent}%" center text with arbitrary text (e.g. a
   * duration) while `percent` still drives the ring's fill amount. */
  centerLabel?: string;
}

const SIZE = 120;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function RadialGaugeDial({ percent, label, centerLabel }: Props) {
  const { colors } = useTheme();
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <View style={s.wrap}>
      <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.cardBorder}
          strokeWidth={STROKE}
          fill="none"
        />
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.accent}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          strokeDashoffset={offset}
          fill="none"
          rotation="-90"
          origin={`${SIZE / 2}, ${SIZE / 2}`}
        />
      </Svg>
      <View style={s.centerOverlay} pointerEvents="none">
        <Text style={[s.percentText, { color: colors.text }]}>{centerLabel ?? `${Math.round(clamped)}%`}</Text>
        {label ? <Text style={[s.labelText, { color: colors.textSecondary }]}>{label}</Text> : null}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  centerOverlay: { position: 'absolute', alignItems: 'center' },
  percentText: { fontSize: 22, fontWeight: '700' },
  labelText: { fontSize: 11, marginTop: 2 },
});
