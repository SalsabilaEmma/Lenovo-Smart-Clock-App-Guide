import { useState, useEffect, useCallback } from 'react';
import { Alert, Platform, ToastAndroid } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'saved_items';

export type BookmarkType = 'general' | 'interactive' | 'manual';

export interface BookmarkItem {
  id: string;
  type: BookmarkType;
  title: string;
  subtitle: string;
  screen?: string;
  params?: Record<string, any>;
  timestamp: number;
}

function showToast(message: string) {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  } else {
    Alert.alert('', message, [{ text: 'OK' }]);
  }
}

// Compound key: id alone is not guaranteed unique across content types, so every
// lookup/toggle matches on (id, type) together - this is what actually prevents
// cross-type collisions, not the naming discipline of whoever picks ids later.
function isSameItem(item: BookmarkItem, id: string, type: BookmarkType) {
  return item.id === id && item.type === type;
}

export function useBookmark(
  id: string,
  title: string,
  subtitle: string,
  screen?: string,
  type: BookmarkType = 'general',
  params?: Record<string, any>,
) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        const list: BookmarkItem[] = raw ? JSON.parse(raw) : [];
        setIsBookmarked(list.some((b) => isSameItem(b, id, type)));
      } catch (_) {}
    })();
  }, [id, type]);

  const toggleBookmark = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const list: BookmarkItem[] = raw ? JSON.parse(raw) : [];
      if (isBookmarked) {
        const updated = list.filter((b) => !isSameItem(b, id, type));
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        setIsBookmarked(false);
      } else {
        const alreadyExists = list.some((b) => isSameItem(b, id, type));
        if (alreadyExists) {
          showToast('Already saved');
          return;
        }
        const newItem: BookmarkItem = { id, type, title, subtitle, screen, params, timestamp: Date.now() };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([...list, newItem]));
        setIsBookmarked(true);
      }
    } catch (_) {}
  }, [id, title, subtitle, screen, type, params, isBookmarked]);

  return { isBookmarked, toggleBookmark };
}
