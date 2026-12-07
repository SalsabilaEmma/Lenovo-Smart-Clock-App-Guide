import { useEffect, useRef } from 'react';
import { AdEventType, AppOpenAd } from 'react-native-google-mobile-ads';
import { HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';
import { getRemoteAdConfig } from '../config/remoteAdConfig';
import { useAd } from './AdContext';
import { isFullscreenShowing, markFullscreenClosed, markFullscreenOpened } from '../ads/fullscreenState';

interface Props {
  isReturningUser: boolean;
}

// Cold start only, once per mount, returning users only. Must be mounted inside AdProvider.
export default function AppOpenAdManager({ isReturningUser }: Props) {
  const { initialized } = useAd();
  const hasShownRef = useRef(false);

  useEffect(() => {
    if (HIDE_ADS_FOR_SCREENSHOTS) return;
    const cfg = getRemoteAdConfig().appOpen;
    if (!cfg.enabled || !isReturningUser || !initialized || hasShownRef.current) return;
    // No App Open unit configured - do nothing.
    if (!cfg.unitId) return;

    const appOpenAd = AppOpenAd.createForAdRequest(cfg.unitId, {
      requestNonPersonalizedAdsOnly: true,
    });
    const unsubLoaded = appOpenAd.addAdEventListener(AdEventType.LOADED, () => {
      if (hasShownRef.current || isFullscreenShowing()) return;
      hasShownRef.current = true;
      try {
        appOpenAd.show();
      } catch (_) {}
    });
    const unsubOpened = appOpenAd.addAdEventListener(AdEventType.OPENED, markFullscreenOpened);
    const unsubClosed = appOpenAd.addAdEventListener(AdEventType.CLOSED, markFullscreenClosed);
    const unsubError = appOpenAd.addAdEventListener(AdEventType.ERROR, () => {
      // Silently fail - do not block app usage, no retry.
    });
    appOpenAd.load();

    return () => {
      unsubLoaded();
      unsubOpened();
      unsubClosed();
      unsubError();
    };
  }, [isReturningUser, initialized]);

  return null;
}
