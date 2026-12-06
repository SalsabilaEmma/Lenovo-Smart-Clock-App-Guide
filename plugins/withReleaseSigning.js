const { withAppBuildGradle } = require('@expo/config-plugins');

const KEYSTORE_LOADER = `
def keystorePropertiesFile = rootProject.file("../keystore.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}

`;

module.exports = (config) => {
  config = withAppBuildGradle(config, (cfg) => {
    let contents = cfg.modResults.contents;

    if (contents.includes('keystorePropertiesFile')) {
      // Already injected (idempotent across repeated prebuild runs).
      return cfg;
    }

    // 1. Load keystore.properties from the project root (one level above android/),
    //    right before the `android {` block.
    contents = contents.replace(
      /\nandroid \{\n/,
      `${KEYSTORE_LOADER}android {\n`,
    );

    // 2. Point buildTypes.release.signingConfig at signingConfigs.release instead of
    //    signingConfigs.debug. Anchored on `minifyEnabled`, NOT on the word "release" —
    //    "release" appears in multiple places (comments, block names) and anchoring on
    //    it previously caused the wrong block to get matched. `minifyEnabled` only
    //    exists inside buildTypes.release, so scoping the match to
    //    "release { ... signingConfig signingConfigs.debug ... minifyEnabled" guarantees
    //    we hit the right block.
    contents = contents.replace(
      /(release\s*\{[\s\S]*?)signingConfig signingConfigs\.debug([\s\S]*?minifyEnabled)/,
      '$1signingConfig signingConfigs.release$2',
    );

    // 3. Inject the signingConfigs.release block, right after signingConfigs { opens.
    contents = contents.replace(
      /signingConfigs \{\n/,
      `signingConfigs {\n        release {
            if (keystorePropertiesFile.exists()) {
                storeFile rootProject.file(keystoreProperties['storeFile'])
                storePassword keystoreProperties['storePassword']
                keyAlias keystoreProperties['keyAlias']
                keyPassword keystoreProperties['keyPassword']
            }
        }
`,
    );

    cfg.modResults.contents = contents;
    return cfg;
  });

  return config;
};
