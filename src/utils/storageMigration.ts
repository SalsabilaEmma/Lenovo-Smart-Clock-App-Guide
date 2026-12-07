import AsyncStorage from '@react-native-async-storage/async-storage';

// One-time storage migration for users upgrading from the previous app on the same package (ROPVACNIC S1 guide).
// Old bookmark ids can collide with this app's ids, so the old data is wiped instead of filtered.
// theme_preference is kept. remote_ad_config_v1 and every other key are never touched.

/** Written ('1') only after every legacy key was removed. Present = migration done, nothing is removed again. */
export const MIGRATION_MARKER_KEY = 'storage_migration_lenovo_v1';

/** Keys cleared once: splash seen, disclaimer accepted, bookmarks. */
export const LEGACY_KEYS_TO_CLEAR: readonly string[] = ['has_launched', 'disclaimer_accepted', 'saved_items'];

/**
 * Runs the migration once per install. Never rejects: on any error the marker is not written,
 * app start continues, and the next launch retries.
 */
export async function runStorageMigration(): Promise<void> {
  try {
    const done = await AsyncStorage.getItem(MIGRATION_MARKER_KEY);
    if (done !== null) return;
    await AsyncStorage.multiRemove(LEGACY_KEYS_TO_CLEAR);
    await AsyncStorage.setItem(MIGRATION_MARKER_KEY, '1');
  } catch (_) {
    // Marker stays absent: the next launch retries.
  }
}
