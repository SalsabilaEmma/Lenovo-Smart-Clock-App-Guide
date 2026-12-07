import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

interface Props {
  /** Plain label; also the screen-reader label. */
  label: string;
  /** Optional visible label with nested Text (for example bold segments). label stays the a11y text. */
  richLabel?: React.ReactNode;
  checked: boolean;
  onToggle: () => void;
}

const MIN_TOUCH = 44;

/** Done state is shown by the icon shape (filled check box vs empty square), not by color alone. */
export default function ChecklistRow({ label, richLabel, checked, onToggle }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      style={({ pressed }) => [
        s.row,
        { backgroundColor: colors.card, borderColor: colors.cardBorder, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <Ionicons
        name={checked ? 'checkbox' : 'square-outline'}
        size={24}
        color={checked ? colors.accent : colors.textMuted}
        style={s.icon}
      />
      <Text style={[s.label, { color: checked ? colors.textSecondary : colors.text }]}>{richLabel ?? label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: MIN_TOUCH,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  icon: { marginRight: 12 },
  label: { flex: 1, fontSize: 14, lineHeight: 20 },
});
