import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  StyleSheet, Dimensions, ActivityIndicator,
  LayoutChangeEvent, NativeSyntheticEvent, NativeScrollEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../context/ThemeContext';
import { useAd } from '../context/AdContext';
import NativeAdComponent from '../components/NativeAdComponent';
import { HIDE_ADS_FOR_SCREENSHOTS } from '../constants/admob';
import { HomeStackParamList } from '../navigation/types';
import { PRODUCT_CONFIG } from '../config/product.config';

type HomeNav = NativeStackNavigationProp<HomeStackParamList, 'Home'>;
const { width: W } = Dimensions.get('window');
const CARD_W = (W - 48) / 2;
const BANNER_W = W - 32;

// ─── data ──────────────────────────────────────────────────────────────────

const BANNERS = [
  require('../assets/images/banners/500px.png'),
  require('../assets/images/banners/500px2.png'),
  require('../assets/images/banners/500px3.png'),
];

interface GridItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  screen: keyof HomeStackParamList;
}

interface GeneralItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: React.ComponentProps<typeof Ionicons>['name'];
  screen: keyof HomeStackParamList;
}

interface GeneralSection {
  label: string;
  items: GeneralItem[];
}

const SPEC_BADGES = ['5200 Pa Suction', '4400 mAh Battery', '2.99in Slim Design', '2.4GHz Wi-Fi App Control'];

// Icon glyph/circle colors are computed at render time — see iconGlyphColor()
// and iconCircleBg() — not stored per-entry (contrast-driven, not arbitrary).
const INTERACTIVE: GridItem[] = [
  { id: 'i1', title: 'Cleaning Mode Selector',        subtitle: 'Match your floor and debris to the right settings', icon: 'color-filter-outline', screen: 'CleaningModeSelector' },
  { id: 'i2', title: 'Obstacle & Floor Check',        subtitle: 'See how the S1 handles your floors and clutter', icon: 'alert-circle-outline', screen: 'NoGoZoneCheck' },
  { id: 'i3', title: 'Water Tank Stage Guide',        subtitle: 'Find the right water stage for your floor', icon: 'water-outline', screen: 'WaterTankStage' },
  { id: 'i4', title: 'Battery Runtime Estimator',     subtitle: 'Estimate coverage per charge for your home', icon: 'battery-charging-outline', screen: 'BatteryRuntimeEstimator' },
  { id: 'i5', title: 'Control Method Finder',         subtitle: 'App, remote, or voice — find what fits', icon: 'swap-horizontal-outline', screen: 'ControlMethodFinder' },
  { id: 'i6', title: 'Connection Troubleshooter',     subtitle: 'Pick your symptom, get the exact fix', icon: 'wifi-outline', screen: 'ConnectionTroubleshooter' },
];

const GENERAL_SECTIONS: GeneralSection[] = [
  {
    label: 'GETTING STARTED',
    items: [
      { id: 'g1', title: 'First-Time Setup',        subtitle: 'Unbox, charge, and pair in about 10 minutes', iconName: 'rocket-outline',           screen: 'FirstTimeSetupGuide' },
      { id: 'g2', title: 'The Smart App',           subtitle: 'Modes, water stages, scheduling, and voice control', iconName: 'phone-portrait-outline', screen: 'SmartAppGuide' },
    ],
  },
  {
    label: 'CLEANING SYSTEM',
    items: [
      { id: 'g3', title: 'How Mopping Works',       subtitle: '4-stage water control, not a passive drag-cloth', iconName: 'water-outline',        screen: 'MoppingSystemGuide' },
      { id: 'g4', title: 'Suction & Cleaning Modes', subtitle: '5200 Pa peak power and when to use it', iconName: 'speedometer-outline', screen: 'SuctionModesGuide' },
    ],
  },
  {
    label: 'HARDWARE & CONTROL',
    items: [
      { id: 'g5', title: 'The Slim Design',         subtitle: "What it fits under — and what it doesn't fix", iconName: 'resize-outline', screen: 'SlimDesignGuide' },
      { id: 'g6', title: 'The Physical Remote',     subtitle: 'One-button start/stop, no app required', iconName: 'radio-outline', screen: 'RemoteControlGuide' },
    ],
  },
  {
    label: 'SUPPORT',
    items: [
      { id: 'g7', title: 'Troubleshooting',         subtitle: 'Wi-Fi, stuck robot, auto-return, and mop leaks', iconName: 'construct-outline', screen: 'TroubleshootingGuide' },
      { id: 'g8', title: 'Tips & Tricks',           subtitle: 'Five habits that get the most out of the S1', iconName: 'bulb-outline', screen: 'TipsTricksGuide' },
    ],
  },
];

// Cross-shape adapters so the grid card and list row renderers can be reused
// for either section — INTERACTIVE TOOLS renders as a list here, GENERAL
// GUIDE renders as a grid, the reverse of the original template's layout.
const INTERACTIVE_AS_ROWS: GeneralItem[] = INTERACTIVE.map(({ id, title, subtitle, icon, screen }) => ({
  id, title, subtitle, iconName: icon, screen,
}));

const GENERAL_AS_GRID_SECTIONS: { label: string; items: GridItem[] }[] = GENERAL_SECTIONS.map((section) => ({
  label: section.label,
  items: section.items.map(({ id, title, subtitle, iconName, screen }) => ({
    id, title, subtitle, icon: iconName, screen,
  })),
}));

function buildGridRows(items: GridItem[]): (GridItem | null)[][] {
  const isLastAlone = items.length % 2 !== 0;
  const paired = isLastAlone ? items.slice(0, -1) : items;
  const rows: (GridItem | null)[][] = [];
  for (let i = 0; i < paired.length; i += 2) {
    rows.push([paired[i], paired[i + 1] ?? null]);
  }
  return rows;
}

// ─── HeroBanner ─────────────────────────────────────────────────────────────

function HeroBanner() {
  const { colors } = useTheme();
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (BANNERS.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex(prev => {
        const next = (prev + 1) % BANNERS.length;
        scrollRef.current?.scrollTo({ x: next * BANNER_W, animated: true });
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={bs.container}>
      <View style={bs.imageContainer}>
        <ScrollView
          ref={scrollRef}
          horizontal
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          bounces={false}
        >
          {BANNERS.map((banner, i) => (
            <Image key={i} source={banner} style={bs.image} resizeMode="cover" />
          ))}
        </ScrollView>
      </View>
      {BANNERS.length > 1 && (
        <View style={bs.dots}>
          {BANNERS.map((_, i) => (
            <View key={i} style={[bs.dot, { backgroundColor: colors.cardBorder }, activeIndex === i && [bs.dotActive, { backgroundColor: colors.accent }]]} />
          ))}
        </View>
      )}
    </View>
  );
}

// Solid accentLight badge, not a translucent tint. accentLight flips lightness
// between themes (dark charcoal in light mode, light tan in dark mode), so the
// glyph color must flip with it to stay readable. Verified ratios: circle-vs-card
// 7.97:1 (light) / 11.46:1 (dark); glyph-vs-circle 7.15:1 (light) / 12.79:1 (dark),
// both using colors.background as the glyph color — all clear the 3:1 non-text minimum.
function iconCircleBg(colors: Record<string, string>): string {
  return colors.accentLight;
}

function iconGlyphColor(colors: Record<string, string>): string {
  return colors.background;
}

const bs = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 4,
  },
  imageContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    height: 160,
  },
  image: {
    width: BANNER_W,
    height: 160,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 20,
  },
});

// ─── sub-components ─────────────────────────────────────────────────────────

function SectionLabel({ label }: { label: string }) {
  const { colors } = useTheme();
  return <Text style={[s.sectionLabel, { color: colors.textSecondary }]}>{label}</Text>;
}

function GeneralSectionLabel({ label }: { label: string }) {
  const { colors } = useTheme();
  return (
    <View style={s.genSectionLabelRow}>
      <Text style={[s.genSectionLabel, { color: colors.textMuted }]}>{label}</Text>
      <View style={[s.genSectionLine, { backgroundColor: colors.cardBorder }]} />
    </View>
  );
}

function GridCard({ item, onPress, wide = false }: { item: GridItem; onPress: () => void; wide?: boolean }) {
  const { colors } = useTheme();
  const iconColor = iconGlyphColor(colors);
  if (wide) {
    return (
      <TouchableOpacity
        style={[s.gridCardWide, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={[s.gridIconWrap, { backgroundColor: iconCircleBg(colors), marginBottom: 0 }]}>
          <Ionicons name={item.icon} size={24} color={iconColor} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[s.gridTitle, { color: colors.text }]} numberOfLines={1}>{item.title}</Text>
          <Text style={[s.gridSub, { color: colors.textMuted }]} numberOfLines={2}>{item.subtitle}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity
      style={[s.gridCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[s.gridIconWrap, { backgroundColor: iconCircleBg(colors) }]}>
        <Ionicons name={item.icon} size={24} color={iconColor} />
      </View>
      <Text style={[s.gridTitle, { color: colors.text }]} numberOfLines={2}>{item.title}</Text>
      <Text style={[s.gridSub, { color: colors.textMuted }]} numberOfLines={2}>{item.subtitle}</Text>
    </TouchableOpacity>
  );
}

function GeneralMenuRow({ item, onPress, isLast }: { item: GeneralItem; onPress: () => void; isLast: boolean }) {
  const { colors } = useTheme();
  const iconColor = iconGlyphColor(colors);
  return (
    <TouchableOpacity
      style={[s.menuRow, !isLast && { borderBottomWidth: 1, borderBottomColor: colors.cardBorder }]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={[s.menuIconBox, { backgroundColor: iconCircleBg(colors) }]}>
        <Ionicons name={item.iconName} size={19} color={iconColor} />
      </View>
      <View style={s.menuText}>
        <Text style={[s.menuTitle, { color: colors.text }]} numberOfLines={1}>{item.title}</Text>
        <Text style={[s.menuSub, { color: colors.textSecondary }]} numberOfLines={2}>{item.subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} style={s.menuChevron} />
    </TouchableOpacity>
  );
}

function UserManualButton({ onPress, loading }: { onPress: () => void; loading: boolean }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={[s.manualBtn, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={loading}
    >
      <View style={[s.manualIconBox, { backgroundColor: colors.backgroundSecondary }]}>
        <Ionicons name="book-outline" size={20} color={colors.accentDark} />
      </View>
      <View style={s.manualText}>
        <Text style={[s.manualTitle, { color: colors.text }]}>User Manual</Text>
        <Text style={[s.manualSub, { color: colors.textSecondary }]}>
          Setup, connectivity & display guides
        </Text>
      </View>
      <View style={[s.manualBadge, { backgroundColor: colors.accent }]}>
        <Text style={[s.manualBadgeText, { color: colors.background }]}>8</Text>
      </View>
      {loading
        ? <ActivityIndicator size="small" color={colors.accentDark} style={{ marginLeft: 6 }} />
        : <Ionicons name="chevron-forward" size={18} color={colors.textMuted} style={{ marginLeft: 6 }} />
      }
    </TouchableOpacity>
  );
}

// ─── screen ─────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const navigation = useNavigation<HomeNav>();
  const { isDark, toggleTheme, colors } = useTheme();
  const { recordTap } = useAd();
  const [manualLoading, setManualLoading] = useState(false);

  // ── Native ad slots share AD_UNITS.NATIVE — requesting both at once makes
  // them compete for the same ad unit and one comes back NO_FILL. Only show
  // whichever slot is currently scrolled into view so just one is ever active.
  const [showFirstNativeAd, setShowFirstNativeAd] = useState(true);
  const [adAvailable, setAdAvailable] = useState({ first: false, second: false });
  const onFirstAd = useCallback((v: boolean) => setAdAvailable((p) => (p.first === v ? p : { ...p, first: v })), []);
  const onSecondAd = useCallback((v: boolean) => setAdAvailable((p) => (p.second === v ? p : { ...p, second: v })), []);
  const nativeAd1Y = useRef<number | null>(null);
  const nativeAd2Y = useRef<number | null>(null);

  const handleNativeAd1Layout = (e: LayoutChangeEvent) => {
    if (nativeAd1Y.current === null) nativeAd1Y.current = e.nativeEvent.layout.y;
  };
  const handleNativeAd2Layout = (e: LayoutChangeEvent) => {
    if (nativeAd2Y.current === null) nativeAd2Y.current = e.nativeEvent.layout.y;
  };
  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (nativeAd1Y.current === null || nativeAd2Y.current === null) return;
    const midpoint = (nativeAd1Y.current + nativeAd2Y.current) / 2;
    const viewportCenter = e.nativeEvent.contentOffset.y + e.nativeEvent.layoutMeasurement.height / 2;
    const shouldShowFirst = viewportCenter < midpoint;
    setShowFirstNativeAd((prev) => (prev === shouldShowFirst ? prev : shouldShowFirst));
  };

  const go = (screen: keyof HomeStackParamList) => {
    recordTap();
    navigation.navigate(screen as never);
  };

  const handleManualPress = () => {
    setManualLoading(true);
    setTimeout(() => {
      setManualLoading(false);
      navigation.navigate('UserManualList');
    }, 300);
  };

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* ── Header ── */}
      <View style={[s.header, { backgroundColor: colors.background, borderBottomColor: colors.cardBorder }]}>
        <View style={s.headerLeft}>
          <Image
            source={require('../../assets/icon.png')}
            style={s.appIcon}
            resizeMode="cover"
          />
          <Text style={[s.headerTitle, { color: colors.text }]}>{PRODUCT_CONFIG.appName}</Text>
        </View>
      </View>

      <ScrollView
        style={s.scroll}
        contentContainerStyle={[s.scrollContent, { paddingBottom: 80 }]}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={100}
      >
        {/* ── Rotating Hero Banner (moved above the product card) ── */}
        <HeroBanner />

        {/* ── Product Info Card (theme toggle now lives here, not the header) ── */}
        <View style={[s.productCard, { backgroundColor: colors.card, borderLeftWidth: 3, borderLeftColor: colors.accent }]}>
          <View style={s.productTitleRow}>
            <View style={{ flex: 1 }}>
              <Text style={[s.productLabel, { color: colors.accentDark }]}>{PRODUCT_CONFIG.shortName}</Text>
              <Text style={[s.productTitle, { color: colors.text }]}>{PRODUCT_CONFIG.shortName} Guide</Text>
            </View>
            <TouchableOpacity onPress={toggleTheme} style={s.themeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name={isDark ? 'moon-outline' : 'sunny-outline'} size={22} color={colors.accent} />
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.specBadgeRow}
          >
            {SPEC_BADGES.map((badge, i) => (
              <View key={i} style={[s.specBadge, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
                <Text style={[s.specBadgeText, { color: colors.textSecondary }]}>{badge}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ── Section 1: Interactive Tools (list rows, not a grid) ── */}
        <SectionLabel label="INTERACTIVE TOOLS" />
        <View style={s.generalContainer}>
          <View style={[s.menuGroup, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            {INTERACTIVE_AS_ROWS.map((item, idx) => (
              <GeneralMenuRow
                key={item.id}
                item={item}
                onPress={() => go(item.screen)}
                isLast={idx === INTERACTIVE_AS_ROWS.length - 1}
              />
            ))}
          </View>
        </View>

        {/* ── Advertisement label + ad ── */}
        {!HIDE_ADS_FOR_SCREENSHOTS && (
          <>
            {adAvailable.first && (
              <View style={[s.genSectionLabelRow, { marginHorizontal: 16 }]}>
                <Text style={[s.genSectionLabel, { color: colors.textMuted, textTransform: 'none' }]}>
                  Advertisement
                </Text>
                <View style={[s.genSectionLine, { backgroundColor: colors.cardBorder }]} />
              </View>
            )}
            <View onLayout={handleNativeAd1Layout}>
              {showFirstNativeAd && <NativeAdComponent variant="banner" onAvailabilityChange={onFirstAd} />}
            </View>
          </>
        )}

        {/* ── Section 2: General Guide (2-col grid per subsection, not a list) ── */}
        <SectionLabel label="GENERAL GUIDE" />
        <View style={s.generalContainer}>
          {GENERAL_AS_GRID_SECTIONS.map((section) => {
            const rows = buildGridRows(section.items);
            const isLastAlone = section.items.length % 2 !== 0;
            const trailing = isLastAlone ? section.items[section.items.length - 1] : null;
            return (
              <View key={section.label}>
                <GeneralSectionLabel label={section.label} />
                <View style={[s.gridContainer, { paddingHorizontal: 0 }]}>
                  {rows.map((row, ri) => (
                    <View key={ri} style={s.gridRow}>
                      {row.map((item, ci) =>
                        item ? (
                          <GridCard key={item.id} item={item} onPress={() => go(item.screen)} />
                        ) : (
                          <View key={`empty-${ci}`} style={s.gridCardEmpty} />
                        )
                      )}
                    </View>
                  ))}
                  {trailing && (
                    <GridCard item={trailing} onPress={() => go(trailing.screen)} wide />
                  )}
                </View>
              </View>
            );
          })}
        </View>

        {/* ── Advertisement label + ad ── */}
        {!HIDE_ADS_FOR_SCREENSHOTS && (
          <>
            {adAvailable.second && (
              <View style={[s.genSectionLabelRow, { marginHorizontal: 16 }]}>
                <Text style={[s.genSectionLabel, { color: colors.textMuted, textTransform: 'none' }]}>
                  Advertisement
                </Text>
                <View style={[s.genSectionLine, { backgroundColor: colors.cardBorder }]} />
              </View>
            )}
            <View onLayout={handleNativeAd2Layout}>
              {!showFirstNativeAd && <NativeAdComponent variant="rectangle" onAvailabilityChange={onSecondAd} />}
            </View>
          </>
        )}

        {/* ── Section 3: User Manual ── */}
        <SectionLabel label="USER MANUAL" />
        <View style={s.manualContainer}>
          <UserManualButton onPress={handleManualPress} loading={manualLoading} />
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── styles ─────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  appIcon: { width: 36, height: 36, borderRadius: 10 },
  headerTitle: { fontSize: 14, fontWeight: 'bold', flexShrink: 1 },
  themeBtn: { padding: 4 },
  scroll: { flex: 1 },
  scrollContent: {},
  // Product card
  productCard: { margin: 16, borderRadius: 12, padding: 20 },
  productTitleRow: { flexDirection: 'row', alignItems: 'flex-start' },
  productLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 },
  productTitle: { fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  specBadgeRow: { flexDirection: 'row', paddingVertical: 2 },
  specBadge: {
    borderWidth: 1,
    borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4,
    marginRight: 6,
  },
  specBadgeText: { fontFamily: 'monospace', fontSize: 10 },
  // Section labels
  sectionLabel: {
    fontSize: 11, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase',
    marginHorizontal: 16, marginTop: 16, marginBottom: 10,
  },
  // Grid
  gridContainer: { paddingHorizontal: 12 },
  gridRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 0 },
  gridCard: { width: CARD_W, borderRadius: 12, borderWidth: 1, padding: 16, margin: 4 },
  gridCardWide: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderRadius: 12, borderWidth: 1, padding: 16, margin: 4,
  },
  gridCardEmpty: { width: CARD_W, margin: 4 },
  gridIconWrap: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 12, flexShrink: 0 },
  gridTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  gridSub: { fontSize: 14, lineHeight: 16 },
  // General Guide
  generalContainer: { paddingHorizontal: 16 },
  genSectionLabelRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14, marginBottom: 8 },
  genSectionLabel: { fontFamily: 'monospace', fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', marginRight: 8 },
  genSectionLine: { flex: 1, height: 1 },
  menuGroup: { borderWidth: 1, borderRadius: 16, overflow: 'hidden', marginBottom: 4 },
  menuRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 14, paddingVertical: 13 },
  menuIconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12, flexShrink: 0 },
  menuText: { flex: 1 },
  menuTitle: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
  menuSub: { fontSize: 14, lineHeight: 17 },
  menuChevron: { marginTop: 2 },
  // User Manual button
  manualContainer: { paddingHorizontal: 16 },
  manualBtn: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14 },
  manualIconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  manualText: { flex: 1 },
  manualTitle: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
  manualSub: { fontSize: 14 },
  manualBadge: { borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 },
  manualBadgeText: { fontSize: 12, fontWeight: '600' },
});
