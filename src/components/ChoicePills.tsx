import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export interface ChoiceOption {
  key: string;
  label: string;
  /** Optional screen-reader label, for example the question plus the answer. Defaults to label. */
  accessibilityLabel?: string;
}

interface Props {
  options: ChoiceOption[];
  selectedKey: string | null;
  onSelect: (key: string) => void;
  /** segmented = equal-width pills in one row (Yes/No). wrap = pills flow onto several rows. */
  layout?: 'segmented' | 'wrap';
}

const MIN_TOUCH = 44;
const GAP = 8;

export default function ChoicePills({ options, selectedKey, onSelect, layout = 'segmented' }: Props) {
  const { colors } = useTheme();
  const segmented = layout === 'segmented';

  return (
    <View style={[s.row, segmented ? s.rowSegmented : s.rowWrap]} accessibilityRole="radiogroup">
      {options.map((opt) => {
        const selected = opt.key === selectedKey;
        return (
          <Pressable
            key={opt.key}
            onPress={() => onSelect(opt.key)}
            accessibilityRole="radio"
            accessibilityLabel={opt.accessibilityLabel ?? opt.label}
            accessibilityState={{ selected, checked: selected }}
            style={({ pressed }) => [
              s.pill,
              segmented && s.pillSegmented,
              {
                backgroundColor: selected ? colors.accent : colors.card,
                borderColor: selected ? colors.accent : colors.controlBorder,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Text
              style={[s.label, { color: selected ? colors.onAccent : colors.text }]}
              numberOfLines={2}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', gap: GAP, marginVertical: 8 },
  rowSegmented: { flexWrap: 'nowrap' },
  rowWrap: { flexWrap: 'wrap' },
  pill: {
    minHeight: MIN_TOUCH,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillSegmented: { flex: 1 },
  label: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
});
