import React, { useEffect, useRef, useState } from 'react';
import { Image, Text, View } from 'react-native';
import {
  NativeAd,
  NativeAdView,
  NativeAsset,
  NativeAssetType,
  NativeMediaView,
} from 'react-native-google-mobile-ads';
import { useTheme } from '../context/ThemeContext';
import { useAd } from '../context/AdContext';
import { HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';
import { getRemoteAdConfig, useInitialConfigReady } from '../config/remoteAdConfig';

// White card in both themes (this project theme has no nativeAd* tokens).
const NATIVE_CARD = { bg: '#FFFFFF', border: '#EAEAEA', text: '#14193A', textSecondary: '#434D6B' };

// Delay (ms) before each retry after a failed load; max 2 retries.
const RETRY_DELAYS_MS = [5000, 15000];

export default function NativeAdComponent(props: {
  variant?: 'banner' | 'rectangle';
  /** Called with true once an ad is loaded and shown, and with false on no-fill/error or when the card unmounts. */
  onAvailabilityChange?: (available: boolean) => void;
}) {
  const { variant = 'banner' } = props;
  const { colors } = useTheme();
  const { initialized } = useAd();
  const ready = useInitialConfigReady();
  const nativeCfg = getRemoteAdConfig().native;
  const [nativeAd, setNativeAd] = useState<NativeAd | null>(null);
  const [failCount, setFailCount] = useState(0);
  const adRef = useRef<NativeAd | null>(null);
  const availabilityRef = useRef(props.onAvailabilityChange);
  availabilityRef.current = props.onAvailabilityChange;

  useEffect(() => {
    availabilityRef.current?.(!HIDE_ADS_FOR_SCREENSHOTS && nativeAd !== null);
  }, [nativeAd]);
  useEffect(() => () => { availabilityRef.current?.(false); }, []);

  useEffect(() => {
    if (HIDE_ADS_FOR_SCREENSHOTS) return;
    if (!ready || !nativeCfg.enabled || !initialized || adRef.current) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const load = () => {
      NativeAd.createForAdRequest(nativeCfg.unitId, { requestNonPersonalizedAdsOnly: true })
        .then((ad) => {
          if (cancelled) {
            ad.destroy();
            return;
          }
          adRef.current = ad;
          setNativeAd(ad);
        })
        .catch(() => {
          if (cancelled || failCount >= RETRY_DELAYS_MS.length) return;
          timer = setTimeout(() => { if (!cancelled) setFailCount((n) => n + 1); }, RETRY_DELAYS_MS[failCount]);
        });
    };
    load();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [ready, initialized, failCount, nativeCfg]);

  useEffect(() => {
    return () => {
      adRef.current?.destroy();
      adRef.current = null;
    };
  }, []);

  if (HIDE_ADS_FOR_SCREENSHOTS || !nativeAd) return null;

  const isRectangle = variant === 'rectangle';

  // The card is a white surface in both themes (nativeAd* tokens have identical values in DARK and LIGHT).
  // Two layers: the outer view carries margin + shadow/elevation (a view with overflow 'hidden' clips its own
  // shadow on iOS), the inner NativeAdView carries the border, padding and the rounded clipping.
  return (
    <View
      style={{
        marginVertical: 20,
        marginHorizontal: 16,
        borderRadius: 16,
        backgroundColor: NATIVE_CARD.bg,
        elevation: 3,
        shadowColor: NATIVE_CARD.text,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
      }}
    >
      <NativeAdView
        nativeAd={nativeAd}
        style={{
          backgroundColor: NATIVE_CARD.bg,
          borderWidth: 1,
          borderColor: NATIVE_CARD.border,
          borderRadius: 16,
          padding: 16,
          overflow: 'hidden',
        }}
      >
        <Text style={{ fontSize: 10, fontWeight: '700', color: NATIVE_CARD.textSecondary, letterSpacing: 1, marginBottom: 6 }}>Ad</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {nativeAd.icon?.url ? (
            <NativeAsset assetType={NativeAssetType.ICON}>
              <Image source={{ uri: nativeAd.icon.url }} style={{ width: 40, height: 40, borderRadius: 8, marginRight: 10 }} />
            </NativeAsset>
          ) : null}
          <View style={{ flex: 1 }}>
            <NativeAsset assetType={NativeAssetType.HEADLINE}>
              <Text style={{ color: NATIVE_CARD.text, fontWeight: '700' }} numberOfLines={1}>{nativeAd.headline}</Text>
            </NativeAsset>
            {nativeAd.advertiser ? (
              <NativeAsset assetType={NativeAssetType.ADVERTISER}>
                <Text style={{ color: NATIVE_CARD.textSecondary, fontSize: 12 }} numberOfLines={1}>{nativeAd.advertiser}</Text>
              </NativeAsset>
            ) : null}
          </View>
        </View>
        {isRectangle ? (
          <NativeMediaView
            style={{ height: 150, borderRadius: 8, marginTop: 10 }}
            resizeMode="cover"
          />
        ) : null}
        {nativeAd.body ? (
          <NativeAsset assetType={NativeAssetType.BODY}>
            <Text style={{ color: NATIVE_CARD.textSecondary, marginTop: 6 }} numberOfLines={2}>{nativeAd.body}</Text>
          </NativeAsset>
        ) : null}
        {nativeAd.callToAction ? (
          <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
            <Text
              style={{
                backgroundColor: colors.accent,
                color: colors.background,
                fontWeight: '700',
                borderRadius: 8,
                paddingVertical: 8,
                marginTop: 10,
                textAlign: 'center',
                overflow: 'hidden',
              }}
            >
              {nativeAd.callToAction}
            </Text>
          </NativeAsset>
        ) : null}
      </NativeAdView>
    </View>
  );
}
