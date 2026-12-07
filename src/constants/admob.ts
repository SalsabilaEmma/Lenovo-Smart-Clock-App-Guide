// Ad constants. Unit IDs used at runtime come from RemoteAdConfig (src/config/remoteAdConfig.ts): remote JSON, then
// cache, then bundled defaults (src/config/remoteAdConstants.ts: prod units from product.config.ts when
// IS_PRODUCTION_ADS is true, the Google test units below otherwise). Keep IS_PRODUCTION_ADS false during dev/testing.
//
// The AndroidManifest App ID comes from app.json (plugins -> withAdmobAndroid and the react-native-google-mobile-ads key).

// This file imports nothing (remoteAdConstants.ts and remoteAdConfig.ts import from it: no circular import).

export const TEST_IDS = {
  BANNER:       'ca-app-pub-3940256099942544/9214589741', // Adaptive Banner test
  INTERSTITIAL: 'ca-app-pub-3940256099942544/1033173712', // Interstitial test
  NATIVE:       'ca-app-pub-3940256099942544/2247696110', // Native Advanced test
  APP_OPEN:     'ca-app-pub-3940256099942544/9257395921', // App Open test
};

// Bundled default for the remote everyNTaps. Rule: all prod unit IDs real -> 3, any placeholder -> 10.
// This app has real prod banner, interstitial and native units, so 3.
export const INTERSTITIAL_EVERY_N_TAPS = 3;

// Bundled default for the remote cooldownSec: no interstitial within this many seconds after a full-screen ad
// (interstitial or App Open) CLOSED. The remote JSON overrides it.
export const INTERSTITIAL_COOLDOWN_SEC = 30;

// TEMPORARY - REVERT TO false BEFORE RELEASE
// Hides all ad rendering/triggering for clean screenshot capture. One-line revert: flip to false.
export const HIDE_ADS_FOR_SCREENSHOTS = false;
