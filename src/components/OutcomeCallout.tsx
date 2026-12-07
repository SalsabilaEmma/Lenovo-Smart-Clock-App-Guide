import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { withAlpha } from '../theme/colors';

export type OutcomeVariant = 'success' | 'warning' | 'danger' | 'info';

interface Props {
  variant: OutcomeVariant;
  title: string;
  body: string;
}

export default function OutcomeCallout({ variant, title, body }: Props) {
  const { colors } = useTheme();

  const accent =
    variant === 'success' ? colors.success :
    variant === 'warning' ? colors.warning :
    variant === 'danger' ? colors.error :
    colors.accent; // info - no purple token in this palette, stay on-brand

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
    <View style={[s.container, { backgroundColor: withAlpha(accent, 0.12), borderLeftColor: accent, borderColor: colors.cardBorder, shadowColor: colors.shadow }]}>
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
