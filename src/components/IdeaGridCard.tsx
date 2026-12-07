import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, LayoutChangeEvent } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const COLUMNS = 2;
const GAP = 10;

export interface IdeaGridItem {
  emoji: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
}

interface Props {
  items: IdeaGridItem[];
  /** Marks one item selected by index (select-grid usage, e.g. symptom/mode pickers). */
  selectedIndex?: number;
}

/**
 * Reference/select grid for raw-emoji item sets (mode pickers, symptom pickers,
 * obstacle lists) - not a sequential step list, so no numbered markers.
 * Column width is measured via onLayout (GeneralHeroImage's approach) rather
 * than assuming a fixed screen-width formula, since this is a shared component
 * dropped into screens with different container padding. Selected-state border
 * and card shadow both match the existing app-wide conventions (IconSubtitleListItem's
 * accent-border-on-select; SpecTable/TipBox/OutcomeCallout's shadow recipe).
 */
export default function IdeaGridCard({ items, selectedIndex }: Props) {
  const { colors } = useTheme();
  const [containerWidth, setContainerWidth] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0 && Math.round(w) !== Math.round(containerWidth)) setContainerWidth(w);
  };

  const cardWidth = containerWidth > 0
    ? Math.floor((containerWidth - GAP * (COLUMNS - 1)) / COLUMNS)
    : 0;

  return (
    <View style={s.grid} onLayout={onLayout}>
      {containerWidth > 0 && items.map((item, i) => {
        const selected = i === selectedIndex;
        const Wrapper = item.onPress ? TouchableOpacity : View;
        return (
          <Wrapper
            key={i}
            style={[
              s.card,
              {
                width: cardWidth,
                marginRight: (i + 1) % COLUMNS === 0 ? 0 : GAP,
                marginBottom: GAP,
                backgroundColor: colors.card,
                borderColor: selected ? colors.accent : colors.cardBorder,
                shadowColor: colors.shadow,
              },
            ]}
            onPress={item.onPress}
            activeOpacity={item.onPress ? 0.8 : 1}
            accessibilityRole={item.onPress ? 'button' : undefined}
            accessibilityLabel={item.subtitle ? `${item.title}. ${item.subtitle}` : item.title}
            accessibilityState={item.onPress ? { selected } : undefined}
          >
            <Text style={s.emoji}>{item.emoji}</Text>
            <Text style={[s.title, { color: colors.text }]} numberOfLines={2}>{item.title}</Text>
            {item.subtitle ? (
              <Text style={[s.subtitle, { color: colors.textMuted }]} numberOfLines={2}>{item.subtitle}</Text>
            ) : null}
          </Wrapper>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  emoji: { fontSize: 28, marginBottom: 8 },
  title: { fontSize: 15, fontWeight: '700', marginBottom: 2 },
  subtitle: { fontSize: 13, lineHeight: 17 },
});
