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

// Content source: src/assets/general/gen_04_privacy_controls_on_the_clock.html
const ID = "privacy-controls-guide";
const TITLE = "Privacy Controls on the Clock";
const SUBTITLE = "Camera, wake word, blue light, mute switch";

export default function PrivacyControlsGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, "PrivacyControlsGuide");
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
          source={HERO_IMAGES.gen_04}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
        />
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <TakeawaysCard
          items={[
            "No camera (Amazon listing).",
            "Alexa listens only after it detects the wake word (Quick Start Guide).",
            "A blue light shows when audio is sent to Amazon's cloud (Quick Start Guide).",
            "A mute switch disconnects the microphones; a red indicator on the display shows when they are off (Amazon listing).",
          ]}
        />
        <View style={s.section}>
          <SectionHeader title={"What the clock offers"} />
          <BulletList
            icons={["checkmark-circle", "checkmark-circle", "checkmark-circle", "checkmark-circle", "checkmark-circle"]}
            items={[
              "No camera, per the Amazon listing.",
              "Wake word: Alexa listens only after it detects the wake word (Quick Start Guide).",
              "Blue light: audio is being sent to Amazon's cloud (Quick Start Guide).",
              "Mute switch: disconnects the microphones. The microphone status icon is item 17 on the screen.",
              "Recordings: view and delete them in the Alexa app at any time (Quick Start Guide).",
            ]}
          />
        </View>
        {/* One inline banner (reference rule): mid-content between two non-interactive blocks, not after the hero. */}
        <InlineBannerAd />
        <View style={s.section}>
          <SectionHeader title={"Where the mute switch is"} />
          <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[s.proseText, { color: colors.textSecondary }]}>
              {"The parts list calls it the microphone mute switch (part 9, Quick Start Guide). A reviewer notes it sits on the back and can be hard to reach from bed (XDA review)."}
            </Text>
          </View>
        </View>
        <TipBox text={"This page lists the controls the sources name. It does not rate how private the clock is."} />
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
