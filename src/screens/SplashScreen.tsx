import React from 'react';
import {
  View, Text, Image, TouchableOpacity,
  StyleSheet, Dimensions, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
// Matches app.json's native splash backgroundColor (sampled from start.jpg's
// dominant edge) so the native-splash to JS-splash handoff has no color flash.
import { NATIVE_SPLASH_BG } from '../theme/colors';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: NATIVE_SPLASH_BG }]}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <Image
        source={require('../assets/images/start.jpg')}
        style={styles.bg}
        resizeMode="cover"
      />
      <View style={[styles.bottom, { bottom: 50 + insets.bottom }]}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: colors.accentDark, shadowColor: colors.accent }]}
          onPress={onFinish}
          activeOpacity={0.85}
        >
          <Text style={[styles.btnText, { color: colors.background }]}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bg: {
    position: 'absolute',
    width,
    height,
  },
  bottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  btn: {
    borderRadius: 100,
    paddingVertical: 16,
    paddingHorizontal: 48,
    width: '100%',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  btnText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
