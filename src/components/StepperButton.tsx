import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import useHoldRepeat from '../hooks/useHoldRepeat';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

interface Props {
  icon: IconName;
  onStep: () => void;
  accessibilityLabel: string;
  disabled?: boolean;
}

const SIZE = 44;

/**
 * Round +/- button shared by NumberStepper and TimeStepper.
 * Press fires once, holding repeats (useHoldRepeat). Disabled state changes the
 * fill, border and icon color, so it does not rely on opacity alone.
 */
export default function StepperButton({ icon, onStep, accessibilityLabel, disabled = false }: Props) {
  const { colors } = useTheme();
  const { onPressIn, onPressOut } = useHoldRepeat(onStep, { enabled: !disabled });

  return (
    <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled}
      hitSlop={4}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        s.btn,
        disabled
          ? { backgroundColor: colors.backgroundSecondary, borderColor: colors.controlBorder }
          : { backgroundColor: colors.accent, borderColor: colors.accent, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <Ionicons name={icon} size={22} color={disabled ? colors.textMuted : colors.onAccent} />
    </Pressable>
  );
}

const s = StyleSheet.create({
  btn: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
