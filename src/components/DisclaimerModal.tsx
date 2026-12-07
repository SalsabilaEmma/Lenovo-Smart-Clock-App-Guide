import React from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { withAlpha } from '../theme/colors';

interface Props {
  visible: boolean;
  onAccept: () => void;
}

export default function DisclaimerModal({ visible, onAccept }: Props) {
  const { colors } = useTheme();
  const { height } = useWindowDimensions();
  // Card never exceeds 85% of the window; the body scrolls (max 45% of the window,
  // and it shrinks further if needed) so icon, title, button and note stay visible.
  const cardMaxHeight = Math.round(height * 0.85);
  const bodyMaxHeight = Math.round(height * 0.45);
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={[styles.overlay, { backgroundColor: withAlpha(colors.overlay, 0.75) }]}>
        <View style={[styles.card, { backgroundColor: colors.card, maxHeight: cardMaxHeight }]}>
          <Ionicons name="information-circle-outline" size={56} color={colors.accent} style={styles.icon} />
          <Text style={[styles.title, { color: colors.text }]}>Before You Start</Text>
          <ScrollView
            style={[styles.bodyScroll, { maxHeight: bodyMaxHeight }]}
            showsVerticalScrollIndicator
          >
            <Text style={[styles.body, { color: colors.textSecondary }]}>
            This is an independent, unofficial guide. It is not affiliated with, endorsed by, or
            sponsored by Lenovo or Amazon. Lenovo, Alexa and Amazon names and marks belong to their
            owners. They are used only to identify the product. The content is for information only
            and is based on public manuals and user reports. Always follow the official manual and
            safety instructions. This app shows ads.
            </Text>
          </ScrollView>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.accent }]}
            onPress={onAccept}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={[styles.buttonText, { color: colors.onAccent }]}>I Understand - Let's Go</Text>
          </TouchableOpacity>
          <Text style={[styles.subtext, { color: colors.textMuted }]}>This notice will not appear again</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
  },
  icon: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 14, textAlign: 'center' },
  bodyScroll: { alignSelf: 'stretch', flexGrow: 0, flexShrink: 1, marginBottom: 24 },
  body: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  button: {
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignSelf: 'stretch',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: { fontWeight: 'bold', fontSize: 16 },
  subtext: { fontSize: 12 },
});
