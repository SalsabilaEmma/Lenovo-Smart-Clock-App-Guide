const { withAndroidManifest } = require('@expo/config-plugins');

module.exports = (config, { androidAppId }) => {
  config = withAndroidManifest(config, (cfg) => {
    const androidManifest = cfg.modResults;
    const mainApplication = androidManifest.manifest.application[0];

    if (!mainApplication['meta-data']) {
      mainApplication['meta-data'] = [];
    }

    if (!androidManifest.manifest.$['xmlns:tools']) {
      androidManifest.manifest.$['xmlns:tools'] = 'http://schemas.android.com/tools';
    }

    const admobEntry = {
      $: {
        'android:name': 'com.google.android.gms.ads.APPLICATION_ID',
        'android:value': androidAppId,
        'tools:replace': 'android:value',
      },
    };

    const idx = mainApplication['meta-data'].findIndex(
      (item) => item.$['android:name'] === 'com.google.android.gms.ads.APPLICATION_ID'
    );

    if (idx >= 0) {
      mainApplication['meta-data'][idx] = admobEntry;
    } else {
      mainApplication['meta-data'].push(admobEntry);
    }

    return cfg;
  });

  return config;
};
