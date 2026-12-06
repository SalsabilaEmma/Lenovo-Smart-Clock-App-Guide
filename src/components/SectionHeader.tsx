import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface Props {
  title: string;
}

export default function SectionHeader({ title }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { borderLeftColor: colors.accent }]}>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderLeftWidth: 4, paddingLeft: 14, marginBottom: 16, backgroundColor: 'transparent' },
  title: { fontSize: 19, fontWeight: '800' },
});
