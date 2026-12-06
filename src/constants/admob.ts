// AdMob IDs - single source of truth for all ad unit IDs.
// Production values live in product.config.ts (admob.prodAdUnits). Selection is gated by IS_PRODUCTION_ADS
// (product.config.ts) - keep it false during dev/testing so real ads never load; Google's public test unit IDs are
// used otherwise (hardcoded below; no ads library import needed).
//
// The AndroidManifest App ID comes from app.json (plugins -> withAdmobAndroid and the react-native-google-mobile-ads key).

import { IS_PRODUCTION_ADS, PRODUCT_CONFIG } from '../config/product.config';

const TEST_IDS = {
  BANNER:       'ca-app-pub-3940256099942544/9214589741', // Adaptive Banner test
  INTERSTITIAL: 'ca-app-pub-3940256099942544/1033173712', // Interstitial test
  NATIVE:       'ca-app-pub-3940256099942544/2247696110', // Native Advanced test
  APP_OPEN:     'ca-app-pub-3940256099942544/9257395921', // App Open test
};

const prodUnits = PRODUCT_CONFIG.admob.prodAdUnits.android;

const PROD_IDS = {
  BANNER:       prodUnits.banner,
  INTERSTITIAL: prodUnits.interstitial,
  NATIVE:       prodUnits.native,
  APP_OPEN:     prodUnits.appOpen,
};

export const AD_UNITS: { BANNER: string; INTERSTITIAL: string; NATIVE: string; APP_OPEN: string } =
  IS_PRODUCTION_ADS ? PROD_IDS : TEST_IDS;

// TEMPORARY - REVERT TO false BEFORE RELEASE
// Hides all ad rendering/triggering for clean screenshot capture. One-line revert: flip to false.
export const HIDE_ADS_FOR_SCREENSHOTS = false;
