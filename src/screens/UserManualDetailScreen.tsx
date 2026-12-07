import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, ScrollView, Dimensions, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { buildThemeStyleTag } from '../utils/webviewTheme';
import { useBookmark } from '../hooks/useBookmark';
import InlineBannerAd, { useInlineAdViewport } from '../components/InlineBannerAd';

type Nav = NativeStackNavigationProp<HomeStackParamList, 'UserManualDetail'>;
type Route = RouteProp<HomeStackParamList, 'UserManualDetail'>;

const HTML_MAP: Record<string, any> = {
  'man_01_what_comes_in_the_box.html': require('../assets/manual/man_01_what_comes_in_the_box.html'),
  'man_02_parts_and_buttons_overview.html': require('../assets/manual/man_02_parts_and_buttons_overview.html'),
  'man_03_plugging_in_and_starting_setup.html': require('../assets/manual/man_03_plugging_in_and_starting_setup.html'),
  'man_04_connecting_through_the_alexa_app.html': require('../assets/manual/man_04_connecting_through_the_alexa_app.html'),
  'man_05_setting_checking_and_deleting_alarms.html': require('../assets/manual/man_05_setting_checking_and_deleting_alarms.html'),
  'man_06_talking_to_alexa_and_using_mic_mute.html': require('../assets/manual/man_06_talking_to_alexa_and_using_mic_mute.html'),
  'man_07_wi_fi_setup_mode_and_factory_reset.html': require('../assets/manual/man_07_wi_fi_setup_mode_and_factory_reset.html'),
  'man_08_safety_care_and_warranty_info.html': require('../assets/manual/man_08_safety_care_and_warranty_info.html'),
};

// Auto-height (reference): the WebView does not scroll (the page and the inline banner share ONE ScrollView), so the page
// reports its own height. The html element's box height is posted on load, window resize, font load, image load, and on
// any ResizeObserver / MutationObserver change. Measuring only: no ad markup is injected into the page.
const MEASURE_JS = `(function(){
  if (window.__rnMeasure) { window.__rnMeasure(); return; }
  var last = -1;
  function measure() {
    var h = Math.ceil(document.documentElement.getBoundingClientRect().height);
    if (h !== last) { last = h; window.ReactNativeWebView.postMessage(JSON.stringify({ t: 'h', h: h })); }
  }
  window.__rnMeasure = measure;
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  document.addEventListener('DOMContentLoaded', measure);
  if (window.ResizeObserver) new ResizeObserver(measure).observe(document.documentElement);
  if (window.MutationObserver) new MutationObserver(measure).observe(document.documentElement, { childList: true, subtree: true, attributes: true, characterData: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  var imgs = document.querySelectorAll('img');
  for (var i = 0; i < imgs.length; i++) if (!imgs[i].complete) imgs[i].addEventListener('load', measure);
  setTimeout(measure, 150); setTimeout(measure, 600); setTimeout(measure, 1500);
})(); true;`;

export default function UserManualDetailScreen() {
  const navigation = useNavigation<Nav>();
  const { colors } = useTheme();
  const { params } = useRoute<Route>();
  const { id, htmlFile, title } = params;
  const { isBookmarked, toggleBookmark } = useBookmark(
    id, title, 'User Manual chapter', 'UserManualDetail', 'manual', { id, htmlFile, title },
  );

  const [rawHtml, setRawHtml] = useState<string | null>(null);
  const [fileLoading, setFileLoading] = useState(true);
  const [webviewLoading, setWebviewLoading] = useState(true);
  // Page height in dp reported by MEASURE_JS (null until the first report).
  const [contentH, setContentH] = useState<number | null>(null);
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  const showSpinner = fileLoading || (rawHtml !== null && webviewLoading);

  // Re-render with the current theme's real colors baked in - a toggle while a
  // chapter is open reloads the WebView with fresh values, since the colors
  // are injected into the HTML string itself rather than patched live.
  const htmlContent = useMemo(() => {
    if (rawHtml === null) return null;
    return rawHtml.replace('</head>', buildThemeStyleTag(colors));
  }, [rawHtml, colors]);

  useEffect(() => {
    const loadHtml = async () => {
      try {
        const htmlAsset = await Asset.fromModule(HTML_MAP[htmlFile]).downloadAsync();
        const rawContent = await FileSystem.readAsStringAsync(htmlAsset.localUri!);
        setRawHtml(rawContent);
      } catch (e) {
        console.error('Failed to load HTML:', e);
      } finally {
        setFileLoading(false);
      }
    };
    loadHtml();
  }, [htmlFile]);

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* TopBar */}
      <View style={[s.header, { backgroundColor: colors.background, borderBottomColor: colors.cardBorder }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={s.backBtn}
          // 24dp icon + 10dp slop on each side = 44dp touch area.
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[s.headerTitle, { color: colors.text }]} numberOfLines={1}>{title}</Text>
        <TouchableOpacity onPress={toggleBookmark} style={s.themeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name={isBookmarked ? 'bookmark' : 'bookmark-outline'} size={22} color={colors.accentDark} />
        </TouchableOpacity>
      </View>

      {showSpinner && (
        <View style={[s.loadingContainer, { backgroundColor: colors.background }]}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text style={[s.loadingText, { color: colors.textSecondary }]}>Loading content...</Text>
        </View>
      )}

      {/* Keep WebView mounted once file is ready; hide it while it initialises. Page + inline banner are ONE scroll. */}
      {!fileLoading && htmlContent && (
        <AdViewport>
          <ScrollView
            style={s.scroll}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={s.scrollContent}
            overScrollMode="never"
            {...scrollProps}
          >
            <WebView
              source={{ html: htmlContent, baseUrl: '' }}
              style={[s.webview, { height: contentH ?? Dimensions.get('window').height, backgroundColor: colors.background }, showSpinner && s.hidden]}
              originWhitelist={['*']}
              scrollEnabled={false}
              injectedJavaScript={MEASURE_JS}
              onMessage={(e) => {
                try {
                  const m = JSON.parse(e.nativeEvent.data);
                  if (m && m.t === 'h' && typeof m.h === 'number' && m.h > 0) setContentH(m.h);
                } catch (_) { /* not a measure message */ }
              }}
              onLoadStart={() => setWebviewLoading(true)}
              onLoadEnd={() => setWebviewLoading(false)}
              showsVerticalScrollIndicator={false}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              setBuiltInZoomControls={true}
              setDisplayZoomControls={false}
            />
            {/* Inline banner BELOW the WebView (not inside it), only once the page height is known (so its position is
                real). It stays collapsed (0 height) until an ad loads, so no-fill leaves no empty space. */}
            {contentH !== null ? <InlineBannerAd style={s.adSlot} /> : null}
          </ScrollView>
        </AdViewport>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: { marginRight: 12 },
  themeBtn: { padding: 4, marginLeft: 8 },
  headerTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    top: 60,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 13,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 12 },
  adSlot: { marginHorizontal: 16 },
  webview: {
    width: '100%',
  },
  hidden: {
    opacity: 0,
  },
});
