import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import ChoicePills from '../../components/ChoicePills';
import SpecTable from '../../components/SpecTable';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import RichText from '../../components/RichText';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';

// Content source: src/assets/interactive/05_button_combo_cheat_sheet.html
const ID = 'button-combo-cheat-sheet';
const TITLE = 'Button Combo Cheat Sheet';
const SUBTITLE = 'Which buttons, how long';
const BADGE = 'CHEAT SHEET';

interface Goal {
  key: string;
  emoji: string;
  title: string;
  buttons: string;
  press: string;
  /** null = no note line. */
  note: string | null;
}

const GOALS: Goal[] = [
  { key: 'talk', emoji: '\u{1F5E3}\u{FE0F}', title: 'Talk to Alexa', buttons: 'Action button', press: 'Short press', note: 'A short press starts Alexa. Holding the action button is listed for Intercom; check the Alexa app for the current menu.' },
  { key: 'check', emoji: '\u{1F50D}', title: 'Check alarms', buttons: 'Alarm setup button', press: 'Short press', note: 'Short press again to move to the next alarm if you have several.' },
  { key: 'set', emoji: '\u{2795}', title: 'Set an alarm', buttons: 'Alarm setup button', press: 'Hold for more than 2 seconds', note: 'You enter setting mode. Confirm each category (routine, hours, minutes) with alarm setup, change values with volume up/down, then press volume up to save.' },
  { key: 'del', emoji: '\u{1F5D1}\u{FE0F}', title: 'Delete an alarm', buttons: 'Alarm setup + volume down', press: 'Short press together, in the check screen', note: 'Do this while an alarm is shown on the check screen.' },
  { key: 'snooze', emoji: '\u{1F4A4}', title: 'Snooze', buttons: 'Alarm setup button (or tap the clock)', press: 'Tap or press when the alarm sounds', note: 'The alarm repeats 9 minutes later.' },
  { key: 'stop', emoji: '\u{23F9}\u{FE0F}', title: 'Stop an alarm', buttons: 'Action button', press: 'Short press', note: 'A voice command also stops the alarm.' },
  { key: 'start', emoji: '\u{1F7E0}', title: 'Start first setup', buttons: 'Alarm setup + volume up', press: 'Hold until the LED status indicator turns orange', note: 'Alexa greets you in about one minute. Then continue in the Alexa app.' },
  { key: 'wlan', emoji: '\u{1F4F6}', title: 'Wi-Fi setup mode', buttons: 'Alarm setup + volume up', press: 'Hold together for 3 seconds', note: 'Keep Bluetooth on and have your Wi-Fi name and password ready.' },
  // Correction a): the html note was only about a 6-second Lenovo reply; removed.
  { key: 'reset', emoji: '\u{1F501}', title: 'Factory reset', buttons: 'Alarm setup + volume down', press: 'Hold together for 12 seconds', note: null },
];

const QUICK_REFERENCE = [
  { label: 'Talk to Alexa', value: 'Action button, short press' },
  { label: 'Check alarms', value: 'Alarm setup, short press' },
  { label: 'Set an alarm', value: 'Alarm setup, hold over 2 s' },
  { label: 'Delete an alarm', value: 'Alarm setup + volume down (check screen)' },
  { label: 'Snooze', value: 'Tap or press alarm setup (9 minutes)' },
  { label: 'Stop an alarm', value: 'Action button, short press' },
  { label: 'Wi-Fi setup mode', value: 'Alarm setup + volume up, 3 s' },
  { label: 'Factory reset', value: 'Alarm setup + volume down, 12 s' },
];

const GOAL_OPTIONS = GOALS.map((g) => ({ key: g.key, label: g.emoji + ' ' + g.title, accessibilityLabel: g.title }));

export default function ButtonComboCheatSheetScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'ButtonComboCheatSheet');
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  const [goalKey, setGoalKey] = useState<string | null>(null);
  const goal = GOALS.find((g) => g.key === goalKey) ?? null;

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
      {/* Every block below is a direct child of the ScrollView content so an inline
          banner can later be inserted between two blocks. */}
      <AdViewport>
      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false} {...scrollProps}>
        <GeneralHeroImage
          source={HERO_IMAGES.int_05}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
          zoomable={false}
        />
        <View style={[s.badge, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
          <Text style={[s.badgeText, { color: colors.accentDark }]}>{BADGE}</Text>
        </View>
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <TipBox variant="info" text="Pick a goal to see the buttons. Source: Quick Start Guide." />

        <View style={s.section}>
          <SectionHeader title="What do you want to do?" />
          <ChoicePills layout="wrap" options={GOAL_OPTIONS} selectedKey={goalKey} onSelect={setGoalKey} />
        </View>

        {goal !== null ? (
          <View
            style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            accessibilityLiveRegion="polite"
          >
            <Text style={[s.resultTitle, { color: colors.text }]}>{goal.title}</Text>
            <RichText style={[s.bodyText, { color: colors.textSecondary }]} segments={[{ b: 'Buttons:' }, ' ' + goal.buttons]} />
            <RichText style={[s.bodyText, s.gap, { color: colors.textSecondary }]} segments={[{ b: 'Press:' }, ' ' + goal.press]} />
            {goal.note !== null ? (
              <Text style={[s.bodyText, s.gap, { color: colors.textSecondary }]}>{goal.note}</Text>
            ) : null}
          </View>
        ) : null}

        <View style={s.section}>
          <SectionHeader title="Quick reference" />
          <SpecTable rows={QUICK_REFERENCE} />
        </View>
        {/* One inline banner at the END of the content (reference tool rule: no mid slot). */}
        <InlineBannerAd />
      </ScrollView>
      </AdViewport>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1 },
  backBtn: { width: 44, height: 44, justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '700', flex: 1, textAlign: 'center' },
  bookmarkBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-end' },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 80 },
  badge: { alignSelf: 'flex-start', borderRadius: 100, borderWidth: 1, paddingVertical: 4, paddingHorizontal: 12, marginTop: 8 },
  badgeText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.6 },
  h1: { fontSize: 17, fontWeight: '700', marginTop: 8 },
  desc: { fontSize: 14, lineHeight: 22, marginBottom: 8 },
  section: { marginTop: 8 },
  card: {
    borderRadius: 12, borderWidth: 1, padding: 14, marginTop: 4, marginBottom: 12,
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  resultTitle: { fontSize: 17, fontWeight: '800', marginBottom: 8 },
  bodyText: { fontSize: 14, lineHeight: 21 },
  gap: { marginTop: 6 },
});
