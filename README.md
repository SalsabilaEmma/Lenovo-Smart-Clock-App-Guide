# ROPVACNIC S1 RoboVac app Guide

Unofficial companion guide app for the ROPVACNIC S1 robot vacuum and mop, built with React Native + Expo. Available on the Google Play Store.

> **Disclaimer:** This app is not affiliated with or endorsed by ROPVACNIC.

## Features

- **Interactive Tools** — guided, step-by-step interactive walkthroughs (Cleaning Mode Selector, Obstacle & Floor Check, Water Tank Stage Guide, Battery Runtime Estimator, Control Method Finder, Connection Troubleshooter)
- **General Guides** — quick-reference setup and usage guides (First-Time Setup, The Smart App, How Mopping Works, Suction & Cleaning Modes, The Slim Design, The Physical Remote, Troubleshooting, Tips & Tricks)
- **User Manual (WebView)** — full product manual rendered in-app via WebView (What's in the Box, Hardware Overview, Button Reference, Charging Base, Cleaning Modes, Mop System, Connectivity, Care & Maintenance)
- **Product Gallery** — visual reference gallery for the ROPVACNIC S1
- **Dark/Light Theme** — system-aware theme switching
- **AdMob Monetization** — banner, native, and interstitial ad units
- **First-Launch Splash Screen** — branded splash shown on cold start

## Tech Stack

| Layer | Version |
|---|---|
| Expo SDK | ^53.0.0 |
| React Native | 0.79.6 |
| React | 19.0.0 |
| Gradle | 8.13 |
| compileSdkVersion | 36 (set via `expo-build-properties` in `app.json`) |
| targetSdkVersion | 36 (set via `expo-build-properties` in `app.json`) |
| minSdkVersion | `rootProject.ext.minSdkVersion` (set by Expo autolinking, not pinned in this file) |

> See `src/config/product.config.ts` for the current version - not duplicated here to avoid drift.

## Project Structure

```
src/
├── assets/          # images, icons, interactive & manual assets
│   ├── general/
│   ├── images/
│   ├── interactive/
│   └── manual/
├── components/       # reusable UI components
├── config/            # product.config.ts — single source of truth
├── constants/         # shared constants
├── context/            # React context providers (e.g. theme)
├── hooks/               # custom hooks
├── navigation/           # navigation stack/tab setup
├── screens/
│   ├── general/
│   ├── interactive/
│   ├── UserManualListScreen.tsx
│   └── UserManualDetailScreen.tsx
├── theme/                 # theme definitions (dark/light)
└── utils/                  # helper utilities

App.tsx               # app entry point
app.json               # Expo config
babel.config.js         # Babel config
index.js                 # RN entry
metro.config.js           # Metro bundler config
tsconfig.json              # TypeScript config
```

## AdMob Configuration

All AdMob values (publisher ID, ad unit IDs, and the production switch) are centralized in `src/config/product.config.ts`. No ad IDs are hardcoded anywhere else in the app.

- `IS_PRODUCTION_ADS` toggles between test and real ad units.
- During development, this flag should be `false` so only Google's test ad units serve — tapping test ads is safe and won't trigger invalid-traffic flags on the AdMob account.
- Before building a Play Store release AAB, set `IS_PRODUCTION_ADS = true`, build, then set it back to `false` immediately after so subsequent local runs stay on test ads.

## Build

### Prerequisites

- Node.js v22+
- Java 17
- Android Studio (SDK + platform tools)

### Commands

```bash
npm install
npx expo prebuild
npx expo run:android
cd android && ./gradlew bundleRelease
```

The release AAB is output to:

```
android/app/build/outputs/bundle/release/app-release.aab
```

## Notes

- `node_modules/` is git-ignored.
- `android/` is **not** fully git-ignored — only build artifacts and local/secret files are excluded: `android/app/build/`, `android/build/`, `android/.gradle/`, `android/local.properties`, and `android/keystore.properties`.
- Keystore files (`*.keystore`, `*.jks`) and `keystore.properties` are git-ignored and must never be committed.
- Always verify `IS_PRODUCTION_ADS = true` in `src/config/product.config.ts` before building a release AAB, and revert to `false` right after.

---

Built by ADP Corp · Developed by narra.dev
