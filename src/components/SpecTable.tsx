import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface Props {
  rows: { label: string; value: string }[];
}

export default function SpecTable({ rows }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.cardBorder, shadowColor: colors.shadow }]}>
      {rows.map((row, i) => (
        <View key={i} style={[styles.row, i > 0 && { borderTopWidth: 1, borderTopColor: colors.cardBorder }]}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>{row.label}</Text>
          <Text style={[styles.value, { color: colors.text }]}>{row.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 12, paddingHorizontal: 14, gap: 12 },
  label: { flex: 1, fontSize: 13, lineHeight: 19 },
  value: { flex: 1.3, fontSize: 13, fontWeight: '700', lineHeight: 19 },
});
