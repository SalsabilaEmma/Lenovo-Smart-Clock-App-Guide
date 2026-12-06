import React from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { AD_UNITS, HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';
import { useTheme } from '../context/ThemeContext';

// Rendered in normal layout flow (never absolute) directly above the tab bar, so the banner pushes content up.
export default function BannerAdUnit() {
  const { colors } = useTheme();
  if (HIDE_ADS_FOR_SCREENSHOTS) return null;
  // Sits on the page background (the content above it), not on the tab bar surface.
  return (
    <View style={{ alignItems: 'center', backgroundColor: colors.background }}>
      <BannerAd
        unitId={AD_UNITS.BANNER}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
      />
    </View>
  );
}
