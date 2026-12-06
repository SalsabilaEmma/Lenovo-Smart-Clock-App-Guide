import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import mobileAds, { AdEventType, InterstitialAd, MaxAdContentRating } from 'react-native-google-mobile-ads';
import { AD_UNITS, HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';

// Interstitial: shown on every 3rd counted navigation tap, no per-session cap, no cooldown.
const INTERSTITIAL_EVERY_N_TAPS = 3;
// Load-failure backoff (ms) for the interstitial; attempts stop after the last delay.
const RETRY_DELAYS_MS = [5000, 10000, 20000, 40000, 60000];
// No interstitial within this window after ANY full-screen ad (interstitial or app open) was opened or closed.
const FULLSCREEN_COOLDOWN_MS = 60000;

interface AdContextValue {
  recordTap: () => void;
  initialized: boolean;
  /** True while the interstitial is on screen (App Open must not show over it). */
  isInterstitialShowingRef: React.MutableRefObject<boolean>;
  /** Call when a full-screen ad (app open) opens or closes, so the interstitial cooldown applies after it. */
  markFullscreenAd: () => void;
}

const AdContext = createContext<AdContextValue>({
  recordTap: () => {},
  initialized: false,
  isInterstitialShowingRef: { current: false },
  markFullscreenAd: () => {},
});

export function AdProvider({ children }: { children: React.ReactNode }) {
  const [initialized, setInitialized] = useState(false);
  const tapCount = useRef(0);
  const interstitialRef = useRef<InterstitialAd | null>(null);
  const loadedRef = useRef(false);
  const loadingRef = useRef(false);
  const attemptRef = useRef(0);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);
  const isInterstitialShowingRef = useRef(false);
  const lastFullscreenAdAtRef = useRef(0);
  const markFullscreenAd = useCallback(() => {
    lastFullscreenAdAtRef.current = Date.now();
  }, []);

  const clearRetryTimer = () => {
    if (retryTimer.current) {
      clearTimeout(retryTimer.current);
      retryTimer.current = null;
    }
  };

  const loadWithBackoff = useCallback((attempt: number) => {
    const ad = interstitialRef.current;
    if (!ad || !mounted.current) return;
    if (loadingRef.current && attempt === 0) return;
    loadingRef.current = true;
    attemptRef.current = attempt;
    try {
      ad.load();
    } catch (_) {
      loadingRef.current = false;
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    const interstitial = InterstitialAd.createForAdRequest(AD_UNITS.INTERSTITIAL, {
      requestNonPersonalizedAdsOnly: true,
    });
    interstitialRef.current = interstitial;

    const unsubLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
      loadedRef.current = true;
      loadingRef.current = false;
    });
    const unsubOpened = interstitial.addAdEventListener(AdEventType.OPENED, () => {
      isInterstitialShowingRef.current = true;
      lastFullscreenAdAtRef.current = Date.now();
    });
    const unsubClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      isInterstitialShowingRef.current = false;
      lastFullscreenAdAtRef.current = Date.now();
      loadedRef.current = false;
      loadingRef.current = false;
      clearRetryTimer();
      loadWithBackoff(0);
    });
    const unsubError = interstitial.addAdEventListener(AdEventType.ERROR, () => {
      isInterstitialShowingRef.current = false;
      loadedRef.current = false;
      const attempt = attemptRef.current;
      if (!mounted.current || attempt >= RETRY_DELAYS_MS.length) {
        loadingRef.current = false;
        return;
      }
      clearRetryTimer();
      retryTimer.current = setTimeout(() => loadWithBackoff(attempt + 1), RETRY_DELAYS_MS[attempt]);
    });

    (async () => {
      try {
        await mobileAds().setRequestConfiguration({
          maxAdContentRating: MaxAdContentRating.PG,
          tagForChildDirectedTreatment: false,
          // Registered test devices (this phone and emulators) always get test ads, even with the production units.
          testDeviceIdentifiers: ['C6C2F55B99203BECE2B282A8B1C58405', '077129D9273838627D39D8F07523C5E6', 'EMULATOR'],
        });
        await mobileAds().initialize();
        if (!mounted.current) return;
        setInitialized(true);
        loadWithBackoff(0);
      } catch (_) {
        // Silently fail - ads must never block app usage.
      }
    })();

    return () => {
      mounted.current = false;
      clearRetryTimer();
      unsubLoaded();
      unsubOpened();
      unsubClosed();
      unsubError();
    };
  }, [loadWithBackoff]);

  const recordTap = useCallback(() => {
    tapCount.current += 1;
    if (HIDE_ADS_FOR_SCREENSHOTS || !initialized || tapCount.current % INTERSTITIAL_EVERY_N_TAPS !== 0) return;
    // Cooldown: skip this show (the tap counter is not reset) if a full-screen ad was opened or closed less than 60 s ago.
    if (Date.now() - lastFullscreenAdAtRef.current < FULLSCREEN_COOLDOWN_MS) return;
    const ad = interstitialRef.current;
    if (loadedRef.current && ad) {
      try {
        ad.show();
      } catch (_) {}
    } else {
      // Nothing loaded (earlier load failed or retries ran out): start a fresh load cycle.
      clearRetryTimer();
      loadingRef.current = false;
      loadWithBackoff(0);
    }
  }, [initialized, loadWithBackoff]);

  const value = useMemo(
    () => ({ recordTap, initialized, isInterstitialShowingRef, markFullscreenAd }),
    [recordTap, initialized, markFullscreenAd],
  );

  return <AdContext.Provider value={value}>{children}</AdContext.Provider>;
}

export function useAd() {
  return useContext(AdContext);
}

export default AdContext;
