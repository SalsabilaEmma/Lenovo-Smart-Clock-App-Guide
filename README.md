# Lenovo Smart Clock App Guide

Offline Android guide app for the Lenovo Smart Clock Essential with Alexa Built-in (model CD-4N342Y).

## What it is

An unofficial companion guide built with Expo and React Native. It explains setup, buttons,
display indicators, alarms and privacy controls of the clock.
This app is not affiliated with, endorsed by or sponsored by Lenovo or Amazon.

## Features

- Manual hub: 8 chapters, each rendered in a themed WebView
- 8 general guides (Alexa app, 2.4GHz Wi-Fi, display indicators, privacy controls,
  brightness, which model, snooze and alarm exit, known limits)
- 6 interactive tools (setup checklist, Wi-Fi readiness finder, button combo cheat sheet,
  wake-up time calculator, weekly alarm planner, troubleshooter)
- Photo gallery with 10 images and a zoomable full-screen viewer
- Bookmarks for guides, tools and manual chapters
- Dark and light theme (dark by default)
- First-launch disclaimer

## Tech stack

Versions as declared in package.json:

- expo ^53.0.0, react 19.0.0, react-native 0.79.6, typescript ~5.8.3
- @react-navigation/native ^7.2.4, bottom-tabs ^7.2.4, native-stack ^7.15.1
- react-native-webview 13.13.5, react-native-svg 15.11.2
- @react-native-async-storage/async-storage 2.1.2
- react-native-google-mobile-ads 16.0.0
- expo-asset ~11.1.7, expo-file-system ~18.1.11, expo-build-properties ~0.14.8
- react-native-reanimated ~3.17.4, react-native-gesture-handler ~2.24.0
- patch-package ^8.0.1 (runs on postinstall)

## Source layout

```
App.tsx               app entry, disclaimer, providers
plugins/              Expo config plugins (AdMob app id, gradle properties, signing)
src/
  assets/manual/      8 manual chapters (html)
  assets/images/      banners, gallery, hero images
  components/         shared UI (cards, steppers, pills, ads)
  config/             product.config.ts (app identity, ad switch)
  constants/          ad unit selection, hero image map
  context/            theme and ad providers
  hooks/              useBookmark, useHoldRepeat
  navigation/         stack and tab navigators, route types
  screens/            home, gallery, bookmarks, manual, general/, interactive/
  theme/colors.ts     dark and light palettes (only place for raw colors)
  utils/              pure logic for snooze and weekly planner
```

## Scripts

- `npm start` - expo start
- `npm run android` - expo run:android
- `npm run ios` - expo run:ios
- `npm run prebuild` - expo prebuild --platform android --clean
- `postinstall` - patch-package

## Build notes

- Run `npm run prebuild` after every app.json or config plugin change. It regenerates android/.
- After prebuild, check that the AdMob APPLICATION_ID meta-data in
  android/app/src/main/AndroidManifest.xml still has `tools:replace="android:value"`.
- The ABI list is locked in android/gradle.properties
  (`reactNativeArchitectures=arm64-v8a,armeabi-v7a`), written by plugins/withGradleProperties.js.
- Every Play Store upload needs a higher versionCode than the last one.
- Release signing is set up by plugins/withReleaseSigning.js. Keep signing files
  out of git.

## Ads

- During development keep `IS_PRODUCTION_ADS = false` in src/config/product.config.ts.
  The app then uses Google test ad units.
- Switch to production ad units only for the release build, then switch back.
- Ad IDs are not listed in this README.

## Privacy and disclaimer

The guide content works offline. The app shows ads through Google Mobile Ads, which may
collect device data under Google's policies. Lenovo, Alexa and Amazon names and marks belong
to their owners and are used only to identify the product. Content is for information only;
always follow the official manual and safety instructions.
