import React, { useState } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator, BottomTabBar, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../context/ThemeContext';
import BannerAdUnit from '../components/BannerAdUnit';
import { RootStackParamList, MainTabsParamList, HomeStackParamList } from './types';

import HomeScreen from '../screens/HomeScreen';
import BookmarkScreen from '../screens/BookmarkScreen';
import GalleryScreen from '../screens/GalleryScreen';

// Interactive
import SnoozeCalculatorScreen from '../screens/interactive/SnoozeCalculatorScreen';
import WifiReadinessFinderScreen from '../screens/interactive/WifiReadinessFinderScreen';
import ClockTroubleshooterScreen from '../screens/interactive/ClockTroubleshooterScreen';
import WeeklyAlarmPlannerScreen from '../screens/interactive/WeeklyAlarmPlannerScreen';
import ButtonComboCheatSheetScreen from '../screens/interactive/ButtonComboCheatSheetScreen';
import SetupChecklistScreen from '../screens/interactive/SetupChecklistScreen';

// General
import AlexaAppGuideScreen from '../screens/general/AlexaAppGuideScreen';
import WifiRequirementGuideScreen from '../screens/general/WifiRequirementGuideScreen';
import DisplayIndicatorsGuideScreen from '../screens/general/DisplayIndicatorsGuideScreen';
import PrivacyControlsGuideScreen from '../screens/general/PrivacyControlsGuideScreen';
import BrightnessAutoDimGuideScreen from '../screens/general/BrightnessAutoDimGuideScreen';
import WhichModelGuideScreen from '../screens/general/WhichModelGuideScreen';
import SnoozeAlarmExitGuideScreen from '../screens/general/SnoozeAlarmExitGuideScreen';
import KnownLimitsGuideScreen from '../screens/general/KnownLimitsGuideScreen';

// Manual hub
import UserManualListScreen from '../screens/UserManualListScreen';
import UserManualDetailScreen from '../screens/UserManualDetailScreen';

// Legal
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabsParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

type TabIconName = React.ComponentProps<typeof Ionicons>['name'];
const TAB_ICONS: Record<string, { active: TabIconName; inactive: TabIconName }> = {
  HomeTab: { active: 'home', inactive: 'home-outline' },
  Saved:   { active: 'bookmark', inactive: 'bookmark-outline' },
  Gallery: { active: 'images', inactive: 'images-outline' },
};

// Anchored banner (above the tab bar) shows ONLY on these screens. Every detail screen (guides, tools, manual chapter)
// carries one inline banner inside its scroll content instead, so exactly one banner is visible per screen.
// PrivacyPolicy is in neither list: no ad.
const ANCHORED_BANNER_SCREENS: ReadonlySet<string> = new Set(['Home', 'UserManualList', 'Saved', 'Gallery']);
/** Clear space (dp) between the anchored banner's bottom edge and the tab bar. */
const BANNER_TAB_GAP = 8;

function focusedScreenName(state: BottomTabBarProps['state']): string {
  const route = state.routes[state.index];
  // Nested HomeStack route; undefined before the stack has rendered (= its initial route, Home).
  if (route.name === 'HomeTab') return getFocusedRouteNameFromRoute(route) ?? 'Home';
  return route.name;
}

// NavigationContainer (App.tsx) has no theme, so its default light background
// would show behind screens during transitions. Every navigator sets the
// scene background from the app theme instead.
function HomeStackNavigator() {
  const { colors } = useTheme();
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="SnoozeCalculator" component={SnoozeCalculatorScreen} />
      <HomeStack.Screen name="WifiReadinessFinder" component={WifiReadinessFinderScreen} />
      <HomeStack.Screen name="ClockTroubleshooter" component={ClockTroubleshooterScreen} />
      <HomeStack.Screen name="WeeklyAlarmPlanner" component={WeeklyAlarmPlannerScreen} />
      <HomeStack.Screen name="ButtonComboCheatSheet" component={ButtonComboCheatSheetScreen} />
      <HomeStack.Screen name="SetupChecklist" component={SetupChecklistScreen} />
      <HomeStack.Screen name="AlexaAppGuide" component={AlexaAppGuideScreen} />
      <HomeStack.Screen name="WifiRequirementGuide" component={WifiRequirementGuideScreen} />
      <HomeStack.Screen name="DisplayIndicatorsGuide" component={DisplayIndicatorsGuideScreen} />
      <HomeStack.Screen name="PrivacyControlsGuide" component={PrivacyControlsGuideScreen} />
      <HomeStack.Screen name="BrightnessAutoDimGuide" component={BrightnessAutoDimGuideScreen} />
      <HomeStack.Screen name="WhichModelGuide" component={WhichModelGuideScreen} />
      <HomeStack.Screen name="SnoozeAlarmExitGuide" component={SnoozeAlarmExitGuideScreen} />
      <HomeStack.Screen name="KnownLimitsGuide" component={KnownLimitsGuideScreen} />
      <HomeStack.Screen name="UserManualList" component={UserManualListScreen} />
      <HomeStack.Screen name="UserManualDetail" component={UserManualDetailScreen} />
      <HomeStack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
    </HomeStack.Navigator>
  );
}

function MainTabs() {
  const { colors } = useTheme();
  // Anchored banner on screen (loaded). Drives the 8 dp non-clickable spacer between the banner and the tab buttons.
  const [bannerShown, setBannerShown] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          sceneStyle: { backgroundColor: colors.background },
          tabBarStyle: {
            backgroundColor: colors.backgroundSecondary,
            borderTopColor: colors.cardBorder,
            borderTopWidth: 1,
            height: 60,
            paddingBottom: 8,
          },
          tabBarActiveTintColor: colors.accentDark,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarIcon: ({ focused, color, size }) => {
            const icons = TAB_ICONS[route.name];
            const name: TabIconName = focused ? icons.active : icons.inactive;
            return <Ionicons name={name} size={size} color={color} />;
          },
        })}
        tabBar={(props) => (
          <>
            {ANCHORED_BANNER_SCREENS.has(focusedScreenName(props.state)) ? (
              <>
                <BannerAdUnit onLoadedChange={setBannerShown} />
                {/* Spacer: same background as the banner container; 0 when no ad is shown (not loaded, failed or hidden). */}
                {bannerShown ? <View pointerEvents="none" style={{ height: BANNER_TAB_GAP, backgroundColor: colors.background }} /> : null}
              </>
            ) : null}
            <BottomTabBar {...props} />
          </>
        )}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStackNavigator}
          options={{ title: 'Home' }}
          listeners={({ navigation }) => ({
            tabPress: (e) => {
              e.preventDefault();
              navigation.navigate('HomeTab', { screen: 'Home' });
            },
          })}
        />
        <Tab.Screen name="Saved" component={BookmarkScreen} />
        <Tab.Screen name="Gallery" component={GalleryScreen} />
      </Tab.Navigator>
    </View>
  );
}

export default function AppNavigator() {
  const { isDark, colors } = useTheme();
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <RootStack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <RootStack.Screen name="Main" component={MainTabs} />
      </RootStack.Navigator>
    </>
  );
}
