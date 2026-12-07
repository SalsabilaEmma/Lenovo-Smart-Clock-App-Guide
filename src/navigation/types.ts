import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Main: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  // Interactive
  SnoozeCalculator: undefined;
  WifiReadinessFinder: undefined;
  ClockTroubleshooter: undefined;
  WeeklyAlarmPlanner: undefined;
  ButtonComboCheatSheet: undefined;
  SetupChecklist: undefined;
  // General
  AlexaAppGuide: undefined;
  WifiRequirementGuide: undefined;
  DisplayIndicatorsGuide: undefined;
  PrivacyControlsGuide: undefined;
  BrightnessAutoDimGuide: undefined;
  WhichModelGuide: undefined;
  SnoozeAlarmExitGuide: undefined;
  KnownLimitsGuide: undefined;
  // Manual hub
  UserManualList: undefined;
  UserManualDetail: { id: string; htmlFile: string; title: string };
  // Legal
  PrivacyPolicy: undefined;
};

export type MainTabsParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  Saved: undefined;
  Gallery: undefined;
};
