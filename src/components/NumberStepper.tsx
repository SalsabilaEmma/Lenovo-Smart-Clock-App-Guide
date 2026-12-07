import React, { useRef } from 'react';
import { View, Text, StyleSheet, AccessibilityActionEvent } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import StepperButton from './StepperButton';

interface Props {
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  label?: string;
  unit?: string;
  step?: number;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

export default function NumberStepper({ value, min, max, onChange, label, unit, step = 1 }: Props) {
  const { colors } = useTheme();
  const current = clamp(value, min, max);

  // Hold-repeat fires faster than the parent can re-render, so step from a ref
  // that is updated immediately instead of from the (possibly stale) prop.
  const valueRef = useRef(current);
  valueRef.current = current;

  const change = (dir: 1 | -1) => {
    const next = clamp(valueRef.current + dir * step, min, max);
    if (next === valueRef.current) return;
    valueRef.current = next;
    onChange(next);
  };

  const onAction = (e: AccessibilityActionEvent) => {
    if (e.nativeEvent.actionName === 'increment') change(1);
    if (e.nativeEvent.actionName === 'decrement') change(-1);
  };

  const valueText = unit ? `${current} ${unit}` : `${current}`;

  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      {label ? <Text style={[s.label, { color: colors.textSecondary }]}>{label}</Text> : null}
      <View
        style={s.row}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        accessibilityValue={{ min, max, now: current, text: valueText }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={onAction}
      >
        <StepperButton
          icon="remove"
          onStep={() => change(-1)}
          disabled={current <= min}
          accessibilityLabel={label ? `Decrease ${label}` : 'Decrease'}
        />
        <Text style={[s.value, { color: colors.text }]}>{valueText}</Text>
        <StepperButton
          icon="add"
          onStep={() => change(1)}
          disabled={current >= max}
          accessibilityLabel={label ? `Increase ${label}` : 'Increase'}
        />
      </View>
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
  label: { fontSize: 13, fontWeight: '600', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  value: { flex: 1, textAlign: 'center', fontSize: 22, fontWeight: '800' },
});
