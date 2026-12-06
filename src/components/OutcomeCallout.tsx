import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export type OutcomeVariant = 'success' | 'warning' | 'danger' | 'info';

interface Props {
  variant: OutcomeVariant;
  title: string;
  body: string;
}

function tint(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function OutcomeCallout({ variant, title, body }: Props) {
  const { colors } = useTheme();

  const accent =
    variant === 'success' ? colors.success :
    variant === 'warning' ? colors.warning :
    variant === 'danger' ? colors.error :
    colors.accent; // info — no purple token in this palette, stay on-brand

  // Title text uses the *Strong tokens: the base accent drops below 4.5:1 on its own 12% tint in light mode.
  const titleColor =
    variant === 'success' ? colors.successStrong :
    variant === 'warning' ? colors.warningStrong :
    variant === 'danger' ? colors.errorStrong :
    colors.accent;

  const icon: React.ComponentProps<typeof Ionicons>['name'] =
    variant === 'success' ? 'checkmark-circle' :
    variant === 'warning' ? 'warning' :
    variant === 'danger' ? 'close-circle' :
    'information-circle';

  return (
    <View style={[s.container, { backgroundColor: tint(accent, 0.12), borderLeftColor: accent, borderColor: colors.cardBorder }]}>
      <View style={s.headerRow}>
        <Ionicons name={icon} size={18} color={accent} style={s.icon} />
        <Text style={[s.title, { color: titleColor }]}>{title}</Text>
      </View>
      <Text style={[s.body, { color: colors.text }]}>{body}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    borderLeftWidth: 4,
    padding: 14,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  icon: { marginRight: 8 },
  title: { fontSize: 14, fontWeight: '700', flexShrink: 1 },
  body: { fontSize: 13, lineHeight: 20 },
});
