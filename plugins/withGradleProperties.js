const { withGradleProperties } = require('@expo/config-plugins');

module.exports = (config) => {
  config = withGradleProperties(config, (cfg) => {
    const properties = cfg.modResults;

    const architecturesEntry = {
      type: 'property',
      key: 'reactNativeArchitectures',
      value: 'arm64-v8a,armeabi-v7a',
    };

    const idx = properties.findIndex(
      (item) => item.type === 'property' && item.key === 'reactNativeArchitectures'
    );

    if (idx >= 0) {
      properties[idx] = architecturesEntry;
    } else {
      properties.push(architecturesEntry);
    }

    return cfg;
  });

  return config;
};
