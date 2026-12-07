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

// Content source: src/assets/general/gen_07_how_snooze_and_alarm_exit_work.html
const ID = "snooze-alarm-exit-guide";
const TITLE = "How Snooze and Alarm Exit Work";
const SUBTITLE = "9-minute snooze and 8-second exit";

export default function SnoozeAlarmExitGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, "SnoozeAlarmExitGuide");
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
          source={HERO_IMAGES.gen_07}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
        />
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <TakeawaysCard
          items={[
            "Snooze repeats the alarm 9 minutes later (Quick Start Guide).",
            "Tap or press the alarm setup button to snooze. The Amazon listing says to tap the top of the clock to dismiss or snooze.",
            "Short press the action button to stop an alarm (Quick Start Guide).",
            "Alarm setting mode exits after 8 seconds of no input, or when you hold alarm setup for over 2 seconds.",
          ]}
        />
        <View style={s.section}>
          <SectionHeader title={"Snooze and stop"} />
          <BulletList
            icons={["checkmark-circle", "checkmark-circle", "checkmark-circle"]}
            items={[
              "Snooze: tap or press the alarm setup button while the alarm sounds. It repeats 9 minutes later.",
              "Stop: short press the action button, or use a voice command.",
              "Dismiss or snooze by tap: tap the top of the clock (Amazon listing).",
            ]}
          />
        </View>
        {/* One inline banner (reference rule): mid-content between two non-interactive blocks, not after the hero. */}
        <InlineBannerAd />
        <View style={s.section}>
          <SectionHeader title={"Exiting alarm setting"} />
          <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[s.proseText, { color: colors.textSecondary }]}>
              {"In setting mode, take no action for at least 8 seconds, or hold the alarm setup button for more than 2 seconds, to exit (Quick Start Guide)."}
            </Text>
            <Text style={[s.proseText, s.paraGap, { color: colors.textSecondary }]}>
              {"When you set hours above 12, the display switches from AM to PM automatically (Quick Start Guide)."}
            </Text>
          </View>
        </View>
        <View style={s.section}>
          <SectionHeader title={"Owner notes"} />
          <BulletList
            icons={["warning", "warning"]}
            items={[
              "One owner reported that snooze does not work when the alarm is a music alarm.",
              "One owner found the snooze and dismiss controls unintuitive. Lenovo replied: say \"Stop\" or \"Alexa snooze\", or tap the top of the clock.",
            ]}
          />
          <Text style={[s.note, { color: colors.textSecondary }]}>{"Owner reports from a retailer site; they are not maker statements."}</Text>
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
