import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Main: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  // Interactive
  CleaningModeSelector: undefined;
  NoGoZoneCheck: undefined;
  WaterTankStage: undefined;
  BatteryRuntimeEstimator: undefined;
  ControlMethodFinder: undefined;
  ConnectionTroubleshooter: undefined;
  // General
  FirstTimeSetupGuide: undefined;
  SmartAppGuide: undefined;
  MoppingSystemGuide: undefined;
  SuctionModesGuide: undefined;
  SlimDesignGuide: undefined;
  RemoteControlGuide: undefined;
  TroubleshootingGuide: undefined;
  TipsTricksGuide: undefined;
  // Manual hub
  UserManualList: undefined;
  UserManualDetail: { id: string; htmlFile: string; title: string };
};

export type MainTabsParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  Saved: undefined;
  Gallery: undefined;
};
