import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Dimensions, StyleSheet, StyleProp, ViewStyle, LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';
import { getRemoteAdConfig, useInitialConfigReady } from '../config/remoteAdConfig';
import { useTheme } from '../context/ThemeContext';
import { useAd } from '../context/AdContext';

// Inline adaptive banner for detail screens (one per screen, inside the scroll content, never anchored).
// Lazy: the BannerAd is not mounted (no request) until its slot is within ~1 screen height of the viewport; once mounted it
// stays mounted, so scrolling never reloads it. The "Ad" label and the banner show only after onAdLoaded;
// on failure the slot collapses to nothing.

/** Max inline banner height in dp. */
const MAX_HEIGHT = 250;
/** Distance (in viewport heights) below the visible area at which the banner starts loading. */
const LOAD_AHEAD = 1;

interface ViewportStore {
  scrollY: number;
  height: number;
  listeners: Set<() => void>;
}

const ViewportContext = createContext<ViewportStore | null>(null);

export interface InlineAdScrollProps {
  onScroll: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onLayout: (e: LayoutChangeEvent) => void;
  scrollEventThrottle: number;
}

/**
 * Tracks the scroll position / viewport height of the screen's ScrollView for the lazy mount.
 * Spread `scrollProps` on the ScrollView, wrap it in `Provider`, and make InlineBannerAd a DIRECT child of the
 * ScrollView content (its layout.y must be relative to the scroll content).
 */
export function useInlineAdViewport() {
  const store = useRef<ViewportStore>({ scrollY: 0, height: 0, listeners: new Set() }).current;
  const notify = useCallback(() => { store.listeners.forEach((fn) => fn()); }, [store]);
  const scrollProps = useMemo<InlineAdScrollProps>(() => ({
    onScroll: (e) => { store.scrollY = e.nativeEvent.contentOffset.y; notify(); },
    onLayout: (e) => { store.height = e.nativeEvent.layout.height; notify(); },
    scrollEventThrottle: 100,
  }), [store, notify]);
  const Provider = useCallback(
    ({ children }: { children: React.ReactNode }) => <ViewportContext.Provider value={store}>{children}</ViewportContext.Provider>,
    [store],
  );
  return { Provider, scrollProps };
}

export default function InlineBannerAd({ style }: { style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  const ready = useInitialConfigReady();
  // No request before setRequestConfiguration + initialize (AdProvider), so the test-device config always applies.
  const { initialized } = useAd();
  const store = useContext(ViewportContext);
  const [slot, setSlot] = useState<{ y: number; width: number } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const onLayout = (e: LayoutChangeEvent) => {
    const { y, width } = e.nativeEvent.layout;
    setSlot((p) => (p && Math.round(p.y) === Math.round(y) && Math.round(p.width) === Math.round(width) ? p : { y, width }));
  };

  // Lazy mount: wait for the slot layout, then for the viewport to come within LOAD_AHEAD screens of the slot.
  useEffect(() => {
    if (mounted || !slot) return;
    if (!store) { setMounted(true); return; }
    const near = () => {
      const h = store.height || Dimensions.get('window').height;
      return slot.y <= store.scrollY + h * (1 + LOAD_AHEAD);
    };
    if (near()) { setMounted(true); return; }
    const fn = () => { if (near()) setMounted(true); };
    store.listeners.add(fn);
    return () => { store.listeners.delete(fn); };
  }, [mounted, slot, store]);

  if (HIDE_ADS_FOR_SCREENSHOTS) return null;
  const cfg = getRemoteAdConfig().banner;
  if (!ready || !initialized || !cfg.enabled) return null;

  const width = slot ? Math.floor(slot.width) : 0;
  const showAd = mounted && !failed && width > 0;
  return (
    <View onLayout={onLayout} style={[loaded && !failed ? s.visible : s.hidden, style]}>
      {showAd ? (
        // ONE container for label + banner, with no fill and no border: label and banner sit on the screen background.
        // The "Ad" label is plain textMuted text (>= 4.5:1 on background and card, both themes).
        <View style={[s.box, { width }]}>
          {loaded && !failed ? <Text style={[s.label, { color: colors.textMuted }]}>Ad</Text> : null}
          <View style={s.adWrap}>
            <BannerAd
              unitId={cfg.unitId}
              size={BannerAdSize.INLINE_ADAPTIVE_BANNER}
              maxHeight={MAX_HEIGHT}
              width={width - 2}
              requestOptions={{ requestNonPersonalizedAdsOnly: true }}
              onAdLoaded={() => setLoaded(true)}
              onAdFailedToLoad={() => setFailed(true)}
            />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  // Collapsed until the ad loaded (and again after a failure, even a later refresh failure): no gap, no label. Still laid out (width + y are needed to size and place the request).
  hidden: { height: 0, overflow: 'hidden' },
  // 12dp outer margin, applied only once the ad loaded (collapsed slot = 0).
  visible: { marginTop: 12, marginBottom: 12 },
  // Plain text, left-aligned above the banner, 6dp gap.
  label: { fontSize: 12, fontWeight: '600', alignSelf: 'flex-start', paddingLeft: 10, paddingTop: 8, marginBottom: 6 },
  box: { overflow: 'hidden', alignSelf: 'center' },
  adWrap: { alignItems: 'center', justifyContent: 'center' },
});
