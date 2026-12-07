import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';
import { getRemoteAdConfig, useInitialConfigReady } from '../config/remoteAdConfig';
import { useTheme } from '../context/ThemeContext';
import { useAd } from '../context/AdContext';

// Rendered in normal layout flow (never absolute) directly above the tab bar, so the banner pushes content up.
// onLoadedChange(true) once an ad is on screen; false on a load failure and when the banner unmounts (the tab bar renderer
// uses it to show the spacer between banner and tab buttons only while an ad is actually shown).
export default function BannerAdUnit({ onLoadedChange }: { onLoadedChange?: (loaded: boolean) => void }) {
  const { colors } = useTheme();
  const ready = useInitialConfigReady();
  // No request before setRequestConfiguration + initialize (AdProvider), so the test-device config always applies.
  const { initialized } = useAd();
  const cb = useRef(onLoadedChange);
  cb.current = onLoadedChange;
  useEffect(() => () => { cb.current?.(false); }, []);
  if (HIDE_ADS_FOR_SCREENSHOTS) return null;
  const cfg = getRemoteAdConfig().banner;
  if (!ready || !initialized || !cfg.enabled) return null;
  // Sits on the page background (the content above it), not on the tab bar surface.
  return (
    <View style={{ alignItems: 'center', backgroundColor: colors.background }}>
      <BannerAd
        unitId={cfg.unitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        onAdLoaded={() => cb.current?.(true)}
        onAdFailedToLoad={() => cb.current?.(false)}
      />
    </View>
  );
}
