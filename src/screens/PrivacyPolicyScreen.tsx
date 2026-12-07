import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView, WebViewNavigation } from 'react-native-webview';
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { buildThemeStyleTag } from '../utils/webviewTheme';

const POLICY_HTML = require('../assets/privacy_policy.html');

// Only the bundled policy loads inside the WebView. Web links (Google policies)
// open in the system browser instead.
function handleRequest(req: WebViewNavigation): boolean {
  if (/^https?:\/\//i.test(req.url)) {
    Linking.openURL(req.url).catch(() => {});
    return false;
  }
  return true;
}

export default function PrivacyPolicyScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [rawHtml, setRawHtml] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const asset = await Asset.fromModule(POLICY_HTML).downloadAsync();
        setRawHtml(await FileSystem.readAsStringAsync(asset.localUri!));
      } catch (_) {
        setFailed(true);
      }
    })();
  }, []);

  // Same theming as the manual chapters: theme colors are baked into the html.
  const htmlContent = useMemo(
    () => (rawHtml === null ? null : rawHtml.replace('</head>', buildThemeStyleTag(colors))),
    [rawHtml, colors],
  );

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[s.header, { borderBottomColor: colors.cardBorder }]}>
        <TouchableOpacity
          style={s.backBtn}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[s.title, { color: colors.text }]} numberOfLines={1} accessibilityRole="header">
          Privacy Policy
        </Text>
        <View style={s.backBtn} />
      </View>

      {htmlContent ? (
        <WebView
          source={{ html: htmlContent, baseUrl: '' }}
          style={[s.webview, { backgroundColor: colors.background }]}
          originWhitelist={['*']}
          onShouldStartLoadWithRequest={handleRequest}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={s.center}>
          {failed ? (
            <Text style={[s.msg, { color: colors.textSecondary }]}>The privacy policy could not be loaded.</Text>
          ) : (
            <ActivityIndicator size="large" color={colors.accent} />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1 },
  backBtn: { width: 44, height: 44, justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '700', flex: 1, textAlign: 'center' },
  webview: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  msg: { fontSize: 14, textAlign: 'center' },
});
