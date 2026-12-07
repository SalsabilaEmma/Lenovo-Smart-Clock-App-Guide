import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import BulletList from './BulletList';

interface Props {
  title?: string;
  items: string[];
}

/**
 * "Key Takeaways" block: a title row followed by the shared BulletList card.
 * BulletList already draws the card (border, radius, shadow), so the title row
 * sits directly above it instead of wrapping it in a second card.
 */
export default function TakeawaysCard({ title = 'Key Takeaways', items }: Props) {
  const { colors } = useTheme();
  return (
    <View style={s.wrap}>
      <View style={s.titleRow} accessibilityRole="header">
        <Ionicons name="bookmark" size={14} color={colors.accentDark} style={s.icon} />
        <Text style={[s.title, { color: colors.accentDark }]}>{title.toUpperCase()}</Text>
      </View>
      <BulletList items={items} />
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, paddingHorizontal: 2 },
  icon: { marginRight: 6 },
  title: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
});
