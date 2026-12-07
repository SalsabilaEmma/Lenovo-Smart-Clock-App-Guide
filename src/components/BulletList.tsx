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
  // Status icons carry meaning by shape AND color: warning -> warning token,
  // check -> success token (both >= 5.3:1 on card); everything else stays accent.
  const iconColor = (name: IconName): string =>
    name === 'warning' || name === 'warning-outline' ? colors.warning
      : name === 'checkmark-circle' || name === 'checkmark' || name === 'checkmark-circle-outline' ? colors.success
        : colors.accent;
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.cardBorder, shadowColor: colors.shadow }]}>
      {items.map((item, i) => {
        const rowIcon = icons ? icons[i] : icon;
        return (
          <View key={i} style={[styles.row, i > 0 && { marginTop: 10 }]}>
            <Ionicons name={rowIcon} size={!icons && icon === 'ellipse' ? 7 : 16} color={iconColor(rowIcon)} style={styles.icon} />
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  icon: { marginRight: 10, marginTop: 6 },
  text: { flex: 1, fontSize: 14, lineHeight: 21 },
});
