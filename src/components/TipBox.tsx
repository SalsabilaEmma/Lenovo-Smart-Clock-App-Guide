import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface Props {
  text: string;
  variant?: 'tip' | 'warning' | 'info';
}

export default function TipBox({ text, variant = 'tip' }: Props) {
  const { colors } = useTheme();
  const accentColor = variant === 'warning' ? colors.warning : variant === 'info' ? colors.textSecondary : colors.accentDark;
  const label = variant === 'warning' ? '⚠️ Warning:' : variant === 'info' ? 'ℹ️ Note:' : '💡 Tip:';
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.cardBorder, borderLeftColor: accentColor }]}>
      <Text style={[styles.label, { color: accentColor }]}>{label}</Text>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  label: { fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
  body: { fontSize: 14, lineHeight: 20 },
});
