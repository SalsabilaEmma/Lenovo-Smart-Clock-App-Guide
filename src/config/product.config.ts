// ─────────────────────────────────────────────────────────────
// PRODUCT CONFIG — Single source of truth for product identity
// and AdMob values.  Edit ONLY this file when creating a new
// product from this template.  Never touch component logic.
// ─────────────────────────────────────────────────────────────

// Manual switch for real vs test ad units — set true ONLY right before
// building the Play Store release AAB, then back to false immediately after.
// Leaving this true during dev/testing risks accidental taps on real ads,
// which AdMob can flag as invalid traffic on the account.
export const IS_PRODUCTION_ADS = false;

export const PRODUCT_CONFIG = {
  appName: 'ROPVACNIC S1 RoboVac app Guide',
  shortName: 'ROPVACNIC S1 RoboVac',
  slug: 'ropvacnic-s1-robovac-app-guide',
  version: '1.1.8',
  android: {
    package: 'com.skadinoto.Ropvacnics1Robotvacuum.appguide',
    versionCode: 118,
  },
  admob: {
    // Selected by IS_PRODUCTION_ADS: Google TEST App ID while false, prod App ID when true.
    // The AndroidManifest App ID is written from app.json (withAdmobAndroid), not from here.
    prodPublisherId: {
      android: IS_PRODUCTION_ADS ? 'ca-app-pub-7266045684564879~7744766174' : 'ca-app-pub-3940256099942544~3347511713',
    },
    prodAdUnits: {
      android: {
        appOpen:      'ca-app-pub-7266045684564879/4532279478',
        banner:       'ca-app-pub-7266045684564879/6431684508',
        native:       'ca-app-pub-7266045684564879/8279952798',
        interstitial: 'ca-app-pub-7266045684564879/7545455623',
      },
    },
  },
} as const;

export const STORE_URL = `https://play.google.com/store/apps/details?id=${PRODUCT_CONFIG.android.package}`;
