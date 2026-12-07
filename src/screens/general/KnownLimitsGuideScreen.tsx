import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import BulletList from '../../components/BulletList';
import TakeawaysCard from '../../components/TakeawaysCard';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';

// Content source: src/assets/general/gen_08_known_limits_reported_by_reviewers_and_owners.html
const ID = "known-limits-guide";
const TITLE = "Known Limits Reported by Reviewers and Owners";
const SUBTITLE = "Reported limits, with sources";

export default function KnownLimitsGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, "KnownLimitsGuide");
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
          source={HERO_IMAGES.gen_08}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
        />
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <TakeawaysCard
          items={[
            "These are reported limits, not maker statements. Sources are labeled.",
            "A reviewer notes the clock has no audio output and no Apple Music (XDA review).",
            "Two owners say it did not play in a speaker group; the Amazon listing says groups are supported.",
            "The listing and the owner reports differ on alarm sounds too.",
          ]}
        />
        <View style={s.section}>
          <SectionHeader title={"Audio"} />
          <BulletList
            icons={["warning", "warning", "warning", "checkmark-circle"]}
            items={[
              "No audio output, per a reviewer (XDA review). One owner also noted no line-out.",
              "No Apple Music, per a reviewer (XDA review).",
              "2 owners on a retailer site say it would not play in a multi-room or speaker group. Lenovo replies suggested using the same music service and the same account on every speaker.",
              "The Amazon listing says you can create speaker groups and use multi-room audio.",
            ]}
          />
        </View>
        {/* One inline banner (reference rule): mid-content between two non-interactive blocks, not after the hero. */}
        <InlineBannerAd />
        <View style={s.section}>
          <SectionHeader title={"Alarms"} />
          <BulletList
            icons={["warning", "warning"]}
            items={[
              "1 owner says the alarm tone cannot be changed. The Amazon listing says the Alexa app lets you change alarm sounds. A reviewer says custom Alexa alarms are not available (XDA review).",
              "1 owner says snooze does not work for music alarms.",
            ]}
          />
        </View>
        <View style={s.section}>
          <SectionHeader title={"Other owner notes"} />
          <BulletList
            icons={["warning", "warning", "warning"]}
            items={[
              "1 owner found the changing volume (dB) readout distracting. Lenovo replied that display options can be changed in the Alexa app Device Settings.",
              "1 owner said the time zone was not detected automatically.",
              "1 owner noted the clock cannot switch to Google Assistant.",
            ]}
          />
          <Text style={[s.note, { color: colors.textSecondary }]}>{"Amazon's own summary (generated from reviews) describes mixed opinions on quality and sound."}</Text>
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
