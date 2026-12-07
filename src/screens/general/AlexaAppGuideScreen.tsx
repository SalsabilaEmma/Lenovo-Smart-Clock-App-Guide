import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import StepItem from '../../components/StepItem';
import TakeawaysCard from '../../components/TakeawaysCard';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';

// Content source: src/assets/general/gen_01_why_this_clock_uses_the_amazon_alexa_app.html
const ID = "alexa-app-guide";
const TITLE = "Why This Clock Uses the Amazon Alexa App";
const SUBTITLE = "No separate Lenovo app";

export default function AlexaAppGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, "AlexaAppGuide");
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
          source={HERO_IMAGES.gen_01}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
        />
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <TakeawaysCard
          items={[
            "There is no Lenovo app for this clock. Setup and settings use the Amazon Alexa app (Quick Start Guide; Amazon listing).",
            "In the app, pick Clock from the device list if setup does not start on its own (Quick Start Guide).",
            "A reviewer notes it is not obvious to pick Clock instead of Speaker (XDA review).",
            "Some owners report settings split across two device entries in the app (2 owners on a retailer site).",
          ]}
        />
        <View style={s.section}>
          <SectionHeader title={"One app, from Amazon"} />
          <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[s.proseText, { color: colors.textSecondary }]}>
              {"The Quick Start Guide sends you to the Alexa app: log in or create an Amazon account, then add the clock. The Amazon listing says the app also lets you customize what the display shows."}
            </Text>
            <Text style={[s.proseText, s.paraGap, { color: colors.textSecondary }]}>
              {"The Android listing for the app uses the package id com.amazon.dee.app (Google Play page). It is a general Amazon app that covers many devices, not a Lenovo app."}
            </Text>
          </View>
        </View>
        {/* One inline banner (reference rule): mid-content between two non-interactive blocks, not after the hero. */}
        <InlineBannerAd />
        <View style={s.section}>
          <SectionHeader title={"Add the clock"} />
          <StepItem step={1} text={"Install the Amazon Alexa app and turn on Bluetooth (Quick Start Guide)."} />
          <StepItem step={2} text={"Log in or create an Amazon account."} />
          <StepItem step={3} text={"If setup does not start: Devices > + > Add Device > Clock."} />
          <StepItem step={4} text={"Check the app for the exact screen names."} />
        </View>
        <TipBox text={"Help is under Help & Feedback in the Alexa app (Quick Start Guide)."} />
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
