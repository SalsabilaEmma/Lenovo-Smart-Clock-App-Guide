import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import BulletList from '../../components/BulletList';
import TakeawaysCard from '../../components/TakeawaysCard';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';

// Content source: src/assets/general/gen_03_reading_the_display_indicators.html
const ID = "display-indicators-guide";
const TITLE = "Reading the Display Indicators";
const SUBTITLE = "Nine screen items, from time to dB";

export default function DisplayIndicatorsGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, "DisplayIndicatorsGuide");
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[s.header, { borderBottomColor: colors.cardBorder }]}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Back">
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[s.title, { color: colors.text }]} numberOfLines={1}>{TITLE}</Text>
        <TouchableOpacity style={s.bookmarkBtn} onPress={toggleBookmark} accessibilityRole="button" accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}>
          <Ionicons name={isBookmarked ? 'bookmark' : 'bookmark-outline'} size={22} color={colors.accentDark} />
        </TouchableOpacity>
      </View>
      {/* Each section below is a direct child of the ScrollView content so an inline
          banner can later be inserted between two sections. */}
      <AdViewport>
      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false} {...scrollProps}>
        <GeneralHeroImage
          source={HERO_IMAGES.gen_03}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
        />
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <TakeawaysCard
          items={[
            "The screen has nine numbered items, 11 to 19 (Quick Start Guide).",
            "Temperature, humidity and volume (dB) readouts can be switched by voice (Quick Start Guide).",
            "The time shows in 12-hour format by default. Switch to 24-hour in the Alexa app.",
            "Whether the readings are indoor or outdoor is listed differently. Check your own clock.",
          ]}
        />
        {/* One inline banner (reference rule): mid-content between two non-interactive blocks, not after the hero. */}
        <InlineBannerAd />
        <View style={s.section}>
          <SectionHeader title={"The nine items"} />
          <BulletList
            icons={["square", "square", "square", "square", "square", "square", "square", "square", "square"]}
            items={[
              "11 LED status indicator",
              "12 Day of the week indicator",
              "13 Temperature / volume (dB) display",
              "14 Humidity display",
              "15 Indoor icon",
              "16 Weather status icon",
              "17 Microphone status icon",
              "18 Time display",
              "19 Alarm status icon",
            ]}
          />
        </View>
        <View style={s.section}>
          <SectionHeader title={"Temperature and humidity"} />
          <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[s.proseText, { color: colors.textSecondary }]}>
              {"The Amazon listing says the clock shows weather, humidity and temperature outside. The Quick Start Guide lists a humidity display next to an indoor icon."}
            </Text>
            <Text style={[s.proseText, s.paraGap, { color: colors.textSecondary }]}>
              {"One owner (2 stars, retailer site) says the clock does not show the humidity and temperature seen in the product photo. Check which readings appear on your clock."}
            </Text>
          </View>
          <TipBox variant="warning" text={"This guide describes what the screen shows. It does not interpret readings for comfort or health."} />
        </View>
      </ScrollView>
      </AdViewport>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1 },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '700', flex: 1, textAlign: 'center' },
  bookmarkBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'flex-end' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 80 },
  h1: { fontSize: 17, fontWeight: '700', marginTop: 8 },
  desc: { fontSize: 14, lineHeight: 22, marginBottom: 8 },
  section: { marginTop: 8 },
  proseCard: {
    borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 12,
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  proseText: { fontSize: 14, lineHeight: 21 },
  paraGap: { marginTop: 10 },
  note: { fontSize: 12, lineHeight: 18, marginBottom: 12 },
});
