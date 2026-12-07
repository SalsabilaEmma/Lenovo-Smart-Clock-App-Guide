import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabsParamList, HomeStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { BookmarkItem, BookmarkType } from '../hooks/useBookmark';

const STORAGE_KEY = 'saved_items';

const TYPE_LABEL: Record<BookmarkType, string> = {
  general: 'General',
  interactive: 'Tool',
  manual: 'Manual',
};

const TYPE_ICON: Record<BookmarkType, React.ComponentProps<typeof Ionicons>['name']> = {
  general: 'document-text-outline',
  interactive: 'construct-outline',
  manual: 'book-outline',
};

function resolveScreen(item: BookmarkItem): keyof HomeStackParamList | undefined {
  return item.screen as keyof HomeStackParamList | undefined;
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function BookmarkScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<BottomTabNavigationProp<MainTabsParamList>>();
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);

  const load = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      setBookmarks(raw ? JSON.parse(raw) : []);
    } catch (_) {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const remove = async (item: BookmarkItem) => {
    const type: BookmarkType = item.type ?? 'general';
    const updated = bookmarks.filter((b) => !(b.id === item.id && (b.type ?? 'general') === type));
    setBookmarks(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const openItem = (item: BookmarkItem) => {
    const screen = resolveScreen(item);
    if (!screen) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    navigation.navigate('HomeTab', { screen, params: item.params } as any);
  };

  const renderItem = ({ item }: { item: BookmarkItem }) => {
    const screen = resolveScreen(item);
    const type: BookmarkType = item.type ?? 'general';
    return (
      // Card is a plain View - content area and delete button are siblings, no nesting conflicts
      <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        {/* Main content - tap to navigate */}
        <TouchableOpacity
          style={s.cardContent}
          onPress={() => openItem(item)}
          activeOpacity={screen ? 0.65 : 1}
        >
          <View style={[s.cardIcon, { backgroundColor: colors.backgroundSecondary }]}>
            <Ionicons name="bookmark" size={18} color={colors.accentDark} />
          </View>

          <View style={s.cardText}>
            <View style={s.typeRow}>
              <Ionicons name={TYPE_ICON[type]} size={12} color={colors.accentDark} />
              <Text style={[s.typeLabel, { color: colors.accentDark }]}>{TYPE_LABEL[type]}</Text>
            </View>
            <Text style={[s.cardTitle, { color: colors.text }]}>{item.title}</Text>
            <Text style={[s.cardSub, { color: colors.textSecondary }]} numberOfLines={1}>
              {item.subtitle}
            </Text>
            <Text style={[s.cardDate, { color: colors.textMuted }]}>
              Saved {formatDate(item.timestamp)}
            </Text>
          </View>

          {screen
            ? <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            : <Ionicons name="chevron-forward" size={18} color={colors.cardBorder} />
          }
        </TouchableOpacity>

        {/* Delete button - separate sibling, guaranteed to receive its own tap */}
        <TouchableOpacity
          style={[s.deleteBtn, { borderLeftColor: colors.cardBorder }]}
          onPress={() => remove(item)}
          activeOpacity={0.6}
        >
          <Ionicons name="trash-outline" size={18} color={colors.error} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[s.header, { borderBottomColor: colors.cardBorder }]}>
        <Text style={[s.headerTitle, { color: colors.text }]}>Saved Content</Text>
        {bookmarks.length > 0 && (
          <Text style={[s.headerCount, { color: colors.textMuted }]}>
            {bookmarks.length} item{bookmarks.length !== 1 ? 's' : ''}
          </Text>
        )}
      </View>

      {bookmarks.length === 0 ? (
        <View style={s.empty}>
          <Ionicons name="bookmark-outline" size={64} color={colors.textMuted} />
          <Text style={[s.emptyTitle, { color: colors.text }]}>No saved items yet</Text>
          <Text style={[s.emptySub, { color: colors.textMuted }]}>
            Tap the bookmark icon on any guide to save it here
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookmarks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold' },
  headerCount: { fontSize: 13 },
  list: { padding: 16, paddingBottom: 70 },
  // Card: outer View, children are siblings - avoids gesture conflicts from nesting
  card: {
    flexDirection: 'row',
    borderRadius: 12, borderWidth: 1, marginBottom: 8, overflow: 'hidden',
  },
  cardContent: {
    flex: 1, flexDirection: 'row', alignItems: 'center', padding: 14,
  },
  cardIcon: {
    width: 36, height: 36, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  cardText: { flex: 1, marginRight: 8 },
  typeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 3, gap: 4 },
  typeLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' },
  cardTitle: { fontSize: 17, fontWeight: '600', marginBottom: 2 },
  cardSub: { fontSize: 14, marginBottom: 2 },
  cardDate: { fontSize: 11 },
  deleteBtn: {
    width: 52, justifyContent: 'center', alignItems: 'center',
    borderLeftWidth: 1,
  },
  empty: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    gap: 10, paddingHorizontal: 40,
  },
  emptyTitle: { fontSize: 18, fontWeight: '600', marginTop: 8 },
  emptySub: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
});
