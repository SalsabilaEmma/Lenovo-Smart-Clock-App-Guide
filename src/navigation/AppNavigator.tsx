import React from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator, BottomTabBar } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../context/ThemeContext';
import BannerAdUnit from '../components/BannerAdUnit';
import { RootStackParamList, MainTabsParamList, HomeStackParamList } from './types';

import HomeScreen from '../screens/HomeScreen';
import BookmarkScreen from '../screens/BookmarkScreen';
import GalleryScreen from '../screens/GalleryScreen';

// Interactive
import CleaningModeSelectorScreen from '../screens/interactive/CleaningModeSelectorScreen';
import NoGoZoneCheckScreen from '../screens/interactive/NoGoZoneCheckScreen';
import WaterTankStageScreen from '../screens/interactive/WaterTankStageScreen';
import BatteryRuntimeEstimatorScreen from '../screens/interactive/BatteryRuntimeEstimatorScreen';
import ControlMethodFinderScreen from '../screens/interactive/ControlMethodFinderScreen';
import ConnectionTroubleshooterScreen from '../screens/interactive/ConnectionTroubleshooterScreen';

// General
import FirstTimeSetupGuideScreen from '../screens/general/FirstTimeSetupGuideScreen';
import SmartAppGuideScreen from '../screens/general/SmartAppGuideScreen';
import MoppingSystemGuideScreen from '../screens/general/MoppingSystemGuideScreen';
import SuctionModesGuideScreen from '../screens/general/SuctionModesGuideScreen';
import SlimDesignGuideScreen from '../screens/general/SlimDesignGuideScreen';
import RemoteControlGuideScreen from '../screens/general/RemoteControlGuideScreen';
import TroubleshootingGuideScreen from '../screens/general/TroubleshootingGuideScreen';
import TipsTricksGuideScreen from '../screens/general/TipsTricksGuideScreen';

// Manual hub
import UserManualListScreen from '../screens/UserManualListScreen';
import UserManualDetailScreen from '../screens/UserManualDetailScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabsParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

type TabIconName = React.ComponentProps<typeof Ionicons>['name'];
const TAB_ICONS: Record<string, { active: TabIconName; inactive: TabIconName }> = {
  HomeTab: { active: 'home', inactive: 'home-outline' },
  Saved:   { active: 'bookmark', inactive: 'bookmark-outline' },
  Gallery: { active: 'images', inactive: 'images-outline' },
};

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="CleaningModeSelector" component={CleaningModeSelectorScreen} />
      <HomeStack.Screen name="NoGoZoneCheck" component={NoGoZoneCheckScreen} />
      <HomeStack.Screen name="WaterTankStage" component={WaterTankStageScreen} />
      <HomeStack.Screen name="BatteryRuntimeEstimator" component={BatteryRuntimeEstimatorScreen} />
      <HomeStack.Screen name="ControlMethodFinder" component={ControlMethodFinderScreen} />
      <HomeStack.Screen name="ConnectionTroubleshooter" component={ConnectionTroubleshooterScreen} />
      <HomeStack.Screen name="FirstTimeSetupGuide" component={FirstTimeSetupGuideScreen} />
      <HomeStack.Screen name="SmartAppGuide" component={SmartAppGuideScreen} />
      <HomeStack.Screen name="MoppingSystemGuide" component={MoppingSystemGuideScreen} />
      <HomeStack.Screen name="SuctionModesGuide" component={SuctionModesGuideScreen} />
      <HomeStack.Screen name="SlimDesignGuide" component={SlimDesignGuideScreen} />
      <HomeStack.Screen name="RemoteControlGuide" component={RemoteControlGuideScreen} />
      <HomeStack.Screen name="TroubleshootingGuide" component={TroubleshootingGuideScreen} />
      <HomeStack.Screen name="TipsTricksGuide" component={TipsTricksGuideScreen} />
      <HomeStack.Screen name="UserManualList" component={UserManualListScreen} />
      <HomeStack.Screen name="UserManualDetail" component={UserManualDetailScreen} />
    </HomeStack.Navigator>
  );
}

function MainTabs() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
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
            <BannerAdUnit />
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
  const { isDark } = useTheme();
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="Main" component={MainTabs} />
      </RootStack.Navigator>
    </>
  );
}
