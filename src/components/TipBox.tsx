import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

interface Props {
  /** Plain string, or nested Text nodes (for example bold segments from RichText). */
  text: React.ReactNode;
  variant?: 'tip' | 'warning' | 'info';
}

export default function TipBox({ text, variant = 'tip' }: Props) {
  const { colors } = useTheme();
  const accentColor = variant === 'warning' ? colors.warning : variant === 'info' ? colors.textSecondary : colors.accentDark;
  const label = variant === 'warning' ? 'Warning:' : variant === 'info' ? 'Note:' : 'Tip:';
  const iconName: React.ComponentProps<typeof Ionicons>['name'] =
    variant === 'warning' ? 'warning' : variant === 'info' ? 'information-circle' : 'bulb';
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.cardBorder, borderLeftColor: accentColor, shadowColor: colors.shadow }]}>
      <View style={styles.labelRow}>
        <Ionicons name={iconName} size={16} color={accentColor} style={styles.labelIcon} />
        <Text style={[styles.label, { color: accentColor }]}>{label}</Text>
      </View>
      <Text style={[styles.body, { color: colors.textSecondary }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: StyleSheet.hairlineWidth,
    borderLeftWidth: 3,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  labelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  labelIcon: { marginRight: 6 },
  label: { fontWeight: 'bold', fontSize: 14 },
  body: { fontSize: 14, lineHeight: 20 },
});
