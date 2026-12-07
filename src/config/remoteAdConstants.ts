// RemoteAdConfig constants. Edit here only.
// Lenovo port (R3b) of the fleet reference: same exports; the unit IDs and this app's publisher are read from
// product.config.ts and src/constants/admob.ts instead of being typed in twice.
import { PRODUCT_CONFIG } from './product.config';
import { TEST_IDS } from '../constants/admob';

// Base URL of the hosted JSON files. Full URL = base + '/v1/' + package + '.json'.
// Empty = no fetch (bundled defaults / cache only). Release builds require https.
export const REMOTE_AD_CONFIG_BASE_URL: string = 'https://salsabilaemma.github.io/ADP-Ad-Config';

// __DEV__ only: full URL override for local testing (https, or http://localhost). Ignored in release builds.
export const DEV_REMOTE_AD_CONFIG_URL: string = '';

// Publisher part of Google's public test App ID. While IS_PRODUCTION_ADS is false this app runs with that test App ID
// (product.config.ts admob.prodPublisherId.android), so it is forced to serve test unit IDs (see toServed in remoteAdConfig.ts).
export const TEST_PUBLISHER_ID = '3940256099942544';

// This app's PROD units (same values as the live JSON v1/<package>.json in ADP-Ad-Config). Bundled defaults ONLY when
// IS_PRODUCTION_ADS is true (product.config.ts); otherwise the bundled defaults are the Google test units below.
// __DEV__ always serves the test units.
export const PROD_UNIT_IDS = {
  appOpen: PRODUCT_CONFIG.admob.prodAdUnits.android.appOpen,
  banner: PRODUCT_CONFIG.admob.prodAdUnits.android.banner,
  interstitial: PRODUCT_CONFIG.admob.prodAdUnits.android.interstitial,
  native: PRODUCT_CONFIG.admob.prodAdUnits.android.native,
} as const;

// This app's own AdMob publisher, taken from its prod App Open unit ID (ca-app-pub-<16 digits>/<10 digits>).
const OWN_PUBLISHER_ID = (/^ca-app-pub-(\d{16})\//.exec(PROD_UNIT_IDS.appOpen) || ['', ''])[1];

// Publisher IDs accepted in remote unit IDs: Google's test publisher, and this app's own AdMob publisher.
export const ALLOWED_PUBLISHERS: readonly string[] = OWN_PUBLISHER_ID
  ? [TEST_PUBLISHER_ID, OWN_PUBLISHER_ID]
  : [TEST_PUBLISHER_ID];

// Google public test units. Always served in __DEV__, and in any build whose App ID is the Google test App ID.
export const TEST_UNIT_IDS = {
  appOpen: TEST_IDS.APP_OPEN,
  banner: TEST_IDS.BANNER,
  interstitial: TEST_IDS.INTERSTITIAL,
  native: TEST_IDS.NATIVE,
} as const;
