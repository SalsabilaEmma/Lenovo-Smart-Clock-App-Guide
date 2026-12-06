import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackParamList } from '../navigation/types';
import { useTheme } from '../context/ThemeContext';
import { ThemeColors, DARK_COLORS } from '../theme/colors';
import { useBookmark } from '../hooks/useBookmark';

type Nav = NativeStackNavigationProp<HomeStackParamList, 'UserManualDetail'>;
type Route = RouteProp<HomeStackParamList, 'UserManualDetail'>;

const HTML_MAP: Record<string, any> = {
  '01_manual_in_the_box.html': require('../assets/manual/01_manual_in_the_box.html'),
  '02_manual_hardware_overview.html': require('../assets/manual/02_manual_hardware_overview.html'),
  '03_manual_button_reference.html': require('../assets/manual/03_manual_button_reference.html'),
  '04_manual_charging_base.html': require('../assets/manual/04_manual_charging_base.html'),
  '05_manual_cleaning_modes.html': require('../assets/manual/05_manual_cleaning_modes.html'),
  '06_manual_mop_system.html': require('../assets/manual/06_manual_mop_system.html'),
  '07_manual_connectivity.html': require('../assets/manual/07_manual_connectivity.html'),
  '08_manual_care_maintenance.html': require('../assets/manual/08_manual_care_maintenance.html'),
};

// Maps the HTML chapters' CSS custom properties to the app's live ThemeColors,
// so a chapter re-themes with the app instead of staying on its baked-in
// light preset. Var names here are the ones actually referenced via var(...)
// in src/assets/manual/*.html (verified with a grep across all 8 chapters) —
// --hero-bg is deliberately left unaliased: the hero SVG art uses hardcoded
// fills that assume a fixed dark backdrop, so re-theming just the div behind
// it would wreck contrast rather than fix anything. --cyan (hero-badge text,
// sits on that same fixed-dark hero-bg) is pinned to DARK_COLORS.accentLight
// for the same reason — it must stay light-on-dark in both app themes, not
// flip with colors.accentLight (which goes dark in light mode).
function buildThemeStyleTag(colors: ThemeColors): string {
  return `<style>
:root {
  --bg: ${colors.background};
  --surface: ${colors.card};
  --surface-2: ${colors.backgroundSecondary};
  --border: ${colors.cardBorder};
  --text: ${colors.text};
  --text-dim: ${colors.textSecondary};
  --text-muted: ${colors.textMuted};
  --accent: ${colors.accent};
  --cyan: ${DARK_COLORS.accentLight};
  --good: ${colors.success};
  --good-bg: ${colors.success}1F;
  --good-border: ${colors.success}40;
  --warn: ${colors.warning};
  --warn-bg: ${colors.warning}1F;
  --warn-border: ${colors.warning}40;
  --tip-text: ${colors.calloutSuccessText};
  --warn-text: ${colors.calloutWarningText};
  --on-accent: ${colors.onAccent};
  --diagram-bg: ${colors.diagramBg};
  --on-light-muted: ${colors.onLightMuted};
}
/* The chapter CSS hardcodes light-mode text colors; these rules (injected last) route them through theme tokens. */
.tip { color: var(--tip-text); }
.warn-box { color: var(--warn-text); }
.steps li::before { color: var(--on-accent); }
.diagram { background: var(--diagram-bg); }
.diagram-caption { color: var(--on-light-muted); }
.product-photo figcaption { color: var(--on-light-muted); }
</style>
</head>`;
}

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

  const showSpinner = fileLoading || (rawHtml !== null && webviewLoading);

  // Re-render with the current theme's real colors baked in — a toggle while a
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
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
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

      {/* Keep WebView mounted once file is ready; hide it while it initialises */}
      {!fileLoading && htmlContent && (
        <WebView
          source={{ html: htmlContent, baseUrl: '' }}
          style={[s.webview, { backgroundColor: colors.background }, showSpinner && s.hidden]}
          originWhitelist={['*']}
          onLoadStart={() => setWebviewLoading(true)}
          onLoadEnd={() => setWebviewLoading(false)}
          showsVerticalScrollIndicator={false}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          setBuiltInZoomControls={true}
          setDisplayZoomControls={false}
        />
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
  webview: {
    flex: 1,
  },
  hidden: {
    opacity: 0,
  },
});
