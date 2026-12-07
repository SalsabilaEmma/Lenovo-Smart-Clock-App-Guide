import 'react-native-gesture-handler';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Font from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import * as ExpoSplashScreen from 'expo-splash-screen';
import { ThemeProvider } from './src/context/ThemeContext';
import { AdProvider } from './src/context/AdContext';
import AppOpenAdManager from './src/context/AppOpenAdManager';
import AppNavigator from './src/navigation/AppNavigator';
import DisclaimerModal from './src/components/DisclaimerModal';
import SplashScreen from './src/screens/SplashScreen';
import { resolveInitial, startRemoteFetch } from './src/config/remoteAdConfig';
import { runStorageMigration } from './src/utils/storageMigration';

// Keep native splash visible until JS is ready
ExpoSplashScreen.preventAutoHideAsync();

export default function App() {
  const [appReady, setAppReady] = useState(false);
  const [showSplash, setShowSplash] = useState<boolean | null>(null);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const isReturningUserRef = useRef(false);

  useEffect(() => {
    prepareApp();
  }, []);

  const prepareApp = async () => {
    try {
      // One-time wipe of the previous app's data (same package). Never rejects; must finish before the keys below are read.
      await runStorageMigration();
      const [, hasLaunched, disclaimerAccepted] = await Promise.all([
        Font.loadAsync(Ionicons.font).catch(() => {}),
        AsyncStorage.getItem('has_launched'),
        AsyncStorage.getItem('disclaimer_accepted'),
        resolveInitial(), // never rejects; must finish before ad components mount
      ]);
      setShowSplash(hasLaunched === null);
      // App Open ad: only for returning users (splash already seen AND disclaimer already accepted).
      isReturningUserRef.current = hasLaunched !== null && disclaimerAccepted !== null;
      if (!disclaimerAccepted) setShowDisclaimer(true);
    } catch (_) {
      setShowSplash(false);
    } finally {
      setAppReady(true);
      // Background fetch, once per cold start. Applies on the next launch. Never throws.
      startRemoteFetch();
      // Hide native splash only after JS is ready - avoids stuck small-image flash
      await ExpoSplashScreen.hideAsync();
    }
  };

  const handleGetStarted = useCallback(async () => {
    try { await AsyncStorage.setItem('has_launched', 'true'); } catch (_) {}
    setShowSplash(false);
  }, []);

  const handleDisclaimerAccept = useCallback(async () => {
    try { await AsyncStorage.setItem('disclaimer_accepted', 'true'); } catch (_) {}
    setShowDisclaimer(false);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        {(() => {
          // Keep native splash visible while initialising
          if (!appReady || showSplash === null) return null;

          // First launch - show custom splash with Get Started
          if (showSplash) {
            return <SplashScreen onFinish={handleGetStarted} />;
          }

          // Main app - all providers intact
          return (
            <ThemeProvider>
              <AdProvider>
                <NavigationContainer>
                  <AppNavigator />
                </NavigationContainer>
                <DisclaimerModal visible={showDisclaimer} onAccept={handleDisclaimerAccept} />
                <AppOpenAdManager isReturningUser={isReturningUserRef.current} />
              </AdProvider>
            </ThemeProvider>
          );
        })()}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
