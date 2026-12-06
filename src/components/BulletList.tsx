import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

interface Props {
  items: string[];
  icon?: IconName;
  icons?: IconName[];
}

export default function BulletList({ items, icon = 'ellipse', icons }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      {items.map((item, i) => {
        const rowIcon = icons ? icons[i] : icon;
        return (
          <View key={i} style={[styles.row, i > 0 && { marginTop: 10 }]}>
            <Ionicons name={rowIcon} size={!icons && icon === 'ellipse' ? 7 : 16} color={colors.accent} style={styles.icon} />
            <Text style={[styles.text, { color: colors.textSecondary }]}>{item}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  icon: { marginRight: 10, marginTop: 6 },
  text: { flex: 1, fontSize: 14, lineHeight: 21 },
});
