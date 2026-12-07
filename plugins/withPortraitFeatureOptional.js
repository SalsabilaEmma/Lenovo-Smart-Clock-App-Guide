const { withAndroidManifest } = require('@expo/config-plugins');

// The app is portrait-locked (app.json orientation). Declaring the portrait screen feature as NOT required keeps
// Google Play from filtering out devices that report no portrait support (TVs, some Chromebooks, landscape-only
// hardware). Idempotent: exactly one portrait entry after any number of prebuild runs. No landscape entry is added.
const FEATURE = 'android.hardware.screen.portrait';

module.exports = (config) =>
  withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest;
    const others = (manifest['uses-feature'] || []).filter(
      (f) => !(f && f.$ && f.$['android:name'] === FEATURE),
    );
    manifest['uses-feature'] = [
      ...others,
      { $: { 'android:name': FEATURE, 'android:required': 'false' } },
    ];
    return cfg;
  });
