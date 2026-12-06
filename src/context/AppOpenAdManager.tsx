import { useEffect, useRef } from 'react';
import { AdEventType, AppOpenAd } from 'react-native-google-mobile-ads';
import { AD_UNITS, HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';
import { useAd } from './AdContext';

interface Props {
  isReturningUser: boolean;
}

// Cold start only, once per mount, returning users only. Must be mounted inside AdProvider.
export default function AppOpenAdManager({ isReturningUser }: Props) {
  const { initialized, isInterstitialShowingRef, markFullscreenAd } = useAd();
  const hasShownRef = useRef(false);

  useEffect(() => {
    if (HIDE_ADS_FOR_SCREENSHOTS || !isReturningUser || !initialized || hasShownRef.current) return;
    // No App Open unit configured - do nothing.
    if (!AD_UNITS.APP_OPEN) return;

    const appOpenAd = AppOpenAd.createForAdRequest(AD_UNITS.APP_OPEN, {
      requestNonPersonalizedAdsOnly: true,
    });
    const unsubLoaded = appOpenAd.addAdEventListener(AdEventType.LOADED, () => {
      if (hasShownRef.current || isInterstitialShowingRef.current) return;
      hasShownRef.current = true;
      try {
        appOpenAd.show();
      } catch (_) {}
    });
    const unsubOpened = appOpenAd.addAdEventListener(AdEventType.OPENED, markFullscreenAd);
    const unsubClosed = appOpenAd.addAdEventListener(AdEventType.CLOSED, markFullscreenAd);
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
  }, [isReturningUser, initialized, isInterstitialShowingRef, markFullscreenAd]);

  return null;
}
