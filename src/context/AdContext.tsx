import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import mobileAds, { AdEventType, InterstitialAd, MaxAdContentRating } from 'react-native-google-mobile-ads';
import { HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';
import { getRemoteAdConfig, useInitialConfigReady } from '../config/remoteAdConfig';
import {
  isFullscreenShowing,
  isInCooldown,
  markFullscreenClosed,
  markFullscreenOpened,
} from '../ads/fullscreenState';

// Interstitial, load-on-trigger (RayNeo method):
// - no preload at startup, no reload after CLOSED, no retry: every Nth counted tap creates a NEW InterstitialAd and loads it;
// - it is shown only if it loads within INTERSTITIAL_FRESH_WINDOW_MS while the app is active and no full-screen ad is showing;
//   otherwise the trigger is discarded (the Nth tap is lost, the tap counter keeps going);
// - N = everyNTaps and the cooldown after a full-screen ad CLOSED = cooldownSec, both from RemoteAdConfig (read per tap).
/** Load timeout AND stale check for a triggered interstitial. */
const INTERSTITIAL_FRESH_WINDOW_MS = 5000;
const TAG = '[AdTrigger]';

interface Pending {
  ad: InterstitialAd;
  triggeredAt: number;
  unsubs: Array<() => void>;
  timer: ReturnType<typeof setTimeout> | null;
  shown: boolean;
  opened: boolean;
}

interface AdContextValue {
  recordTap: () => void;
  initialized: boolean;
}

const AdContext = createContext<AdContextValue>({
  recordTap: () => {},
  initialized: false,
});

export function AdProvider({ children }: { children: React.ReactNode }) {
  const [initialized, setInitialized] = useState(false);
  // First launch: wait (max 3 s) for the remote fetch before initializing ads, so every format uses the session config.
  const ready = useInitialConfigReady();
  const tapCount = useRef(0);
  const pendingRef = useRef<Pending | null>(null);

  useEffect(() => {
    if (!ready) return;
    let alive = true;
    (async () => {
      try {
        await mobileAds().setRequestConfiguration({
          maxAdContentRating: MaxAdContentRating.PG,
          tagForChildDirectedTreatment: false,
          // Registered test devices (this phone and emulators) always get test ads, even with the production units.
          testDeviceIdentifiers: ['C6C2F55B99203BECE2B282A8B1C58405', '077129D9273838627D39D8F07523C5E6', 'EMULATOR'],
        });
        await mobileAds().initialize();
        if (alive) setInitialized(true);
      } catch (_) {
        // Silently fail - ads must never block app usage.
      }
    })();
    return () => {
      alive = false;
    };
  }, [ready]);

  // Tear down the current trigger: timer, listeners, pending slot.
  const cleanup = useCallback(() => {
    const p = pendingRef.current;
    if (!p) return;
    if (p.timer) clearTimeout(p.timer);
    p.unsubs.forEach((unsub) => {
      try {
        unsub();
      } catch (_) {}
    });
    pendingRef.current = null;
  }, []);

  const discard = useCallback(
    (reason: string) => {
      const p = pendingRef.current;
      if (!p) return;
      if (__DEV__) console.log(`${TAG} discard reason=${reason} elapsedMs=${Date.now() - p.triggeredAt}`);
      // If our ad is on screen we will no longer hear CLOSED; release the shared flag.
      if (p.opened) markFullscreenClosed();
      cleanup();
    },
    [cleanup],
  );

  const startTrigger = useCallback(() => {
    // Unit resolved at trigger time from RemoteAdConfig (JSON, cache or bundled default; __DEV__ serves the test unit).
    const unitId = getRemoteAdConfig().interstitial.unitId;
    let ad: InterstitialAd;
    try {
      ad = InterstitialAd.createForAdRequest(unitId, { requestNonPersonalizedAdsOnly: true });
    } catch (_) {
      return;
    }
    const p: Pending = {
      ad,
      triggeredAt: Date.now(),
      unsubs: [],
      timer: null,
      shown: false,
      opened: false,
    };
    const isCurrent = () => pendingRef.current !== null && pendingRef.current.ad === ad;

    p.unsubs.push(
      ad.addAdEventListener(AdEventType.LOADED, () => {
        if (!isCurrent()) return;
        const cur = pendingRef.current as Pending;
        const elapsed = Date.now() - cur.triggeredAt;
        let reason: string | null = null;
        if (elapsed >= INTERSTITIAL_FRESH_WINDOW_MS) reason = 'stale';
        else if (AppState.currentState !== 'active') reason = 'not_active';
        else if (isFullscreenShowing()) reason = 'fullscreen_showing';
        if (reason) {
          discard(reason);
          return;
        }
        if (cur.timer) {
          clearTimeout(cur.timer);
          cur.timer = null;
        }
        cur.shown = true;
        if (__DEV__) console.log(`${TAG} loaded show elapsedMs=${elapsed}`);
        try {
          ad.show().catch(() => {
            if (isCurrent()) discard('show_failed');
          });
        } catch (_) {
          if (isCurrent()) discard('show_failed');
        }
      }),
    );
    p.unsubs.push(
      ad.addAdEventListener(AdEventType.OPENED, () => {
        if (!isCurrent()) return;
        (pendingRef.current as Pending).opened = true;
        markFullscreenOpened();
      }),
    );
    p.unsubs.push(
      ad.addAdEventListener(AdEventType.CLOSED, () => {
        if (!isCurrent()) return;
        if (__DEV__) console.log(`${TAG} closed`);
        markFullscreenClosed();
        cleanup();
      }),
    );
    p.unsubs.push(
      ad.addAdEventListener(AdEventType.ERROR, (error) => {
        if (!isCurrent()) return;
        if (__DEV__) {
          const code = (error as { code?: string } | undefined)?.code ?? 'unknown';
          console.log(`${TAG} error code=${code}`);
        }
        if ((pendingRef.current as Pending).opened) {
          markFullscreenClosed();
          cleanup();
        } else {
          discard('error');
        }
      }),
    );

    p.timer = setTimeout(() => {
      if (isCurrent()) discard('timeout');
    }, INTERSTITIAL_FRESH_WINDOW_MS);

    pendingRef.current = p;
    if (__DEV__) console.log(`${TAG} trigger start tap=${tapCount.current}`);
    try {
      ad.load();
    } catch (_) {
      discard('error');
    }
  }, [cleanup, discard]);

  // ONE AppState listener: going to background before the ad is shown discards the trigger. Once shown it is kept.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      const p = pendingRef.current;
      if (next !== 'active' && p && !p.shown) discard('background');
    });
    return () => {
      sub.remove();
      discard('unmount');
    };
  }, [discard]);

  // Call (do not await) in onPress of content-navigation buttons, before navigate(). Never blocks navigation.
  const recordTap = useCallback(() => {
    tapCount.current += 1;
    const cfg = getRemoteAdConfig().interstitial;
    if (tapCount.current % cfg.everyNTaps !== 0) return;
    if (HIDE_ADS_FOR_SCREENSHOTS || !cfg.enabled || !initialized) return;
    if (pendingRef.current) {
      if (__DEV__) console.log(`${TAG} skip reason=pending`);
      return;
    }
    if (isFullscreenShowing()) {
      if (__DEV__) console.log(`${TAG} skip reason=showing`);
      return;
    }
    if (isInCooldown()) {
      if (__DEV__) console.log(`${TAG} skip reason=cooldown`);
      return;
    }
    startTrigger();
  }, [initialized, startTrigger]);

  const value = useMemo(() => ({ recordTap, initialized }), [recordTap, initialized]);

  return <AdContext.Provider value={value}>{children}</AdContext.Provider>;
}

export function useAd() {
  return useContext(AdContext);
}

export default AdContext;
