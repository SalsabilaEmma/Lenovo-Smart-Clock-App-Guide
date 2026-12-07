import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

interface Props {
  step?: number;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  /** Plain string, or nested Text nodes (for example bold segments from RichText). */
  text: React.ReactNode;
}

export default function StepItem({ step, icon, text }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.cardBorder, shadowColor: colors.shadow }]}>
      <View style={[styles.badge, { backgroundColor: colors.accent }]}>
        {icon ? (
          <Ionicons name={icon} size={16} color={colors.onAccent} />
        ) : (
          <Text style={[styles.badgeText, { color: colors.onAccent }]}>{step}</Text>
        )}
      </View>
      <Text style={[styles.text, { color: colors.text }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  badge: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12, flexShrink: 0 },
  badgeText: { fontWeight: 'bold', fontSize: 14 },
  text: { flex: 1, fontSize: 15, lineHeight: 22, paddingTop: 4 },
});
