import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import ChecklistRow from '../../components/ChecklistRow';
import ProgressBar from '../../components/ProgressBar';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import RichText, { RichSegment, renderRich, richToPlain } from '../../components/RichText';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';

// Content source: src/assets/interactive/06_alexa_app_setup_checklist.html
const ID = 'setup-checklist';
const TITLE = 'Alexa App Setup Checklist';
const SUBTITLE = 'From film to Add Device';
const BADGE = 'CHECKLIST';

/** Setup steps in html order. Ticks are not saved (no persistence). */
const STEPS: RichSegment[][] = [
  ['Peel the film off the clock before using it (Amazon listing)'],
  ['Plug in the provided power adapter (Quick Start Guide)'],
  ['Hold alarm setup + volume up until the LED status indicator turns ', { b: 'orange' }, ' (Quick Start Guide)'],
  ['Install the ', { b: 'Amazon Alexa' }, ' app (no Lenovo app is used)'],
  ['Turn on Bluetooth on your phone or tablet (Quick Start Guide)'],
  ['Sign in or create an Amazon account (Quick Start Guide)'],
  ['If setup does not start: Devices > + > Add Device > ', { b: 'Clock' }, ' (Quick Start Guide)'],
  ['Give the clock a custom name before using voice commands (third-party copy of the User Guide)'],
];

export default function SetupChecklistScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'SetupChecklist');
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  const [checked, setChecked] = useState<boolean[]>(() => STEPS.map(() => false));
  const toggle = (index: number) => setChecked((prev) => prev.map((c, i) => (i === index ? !c : c)));

  const done = checked.filter(Boolean).length;
  const rest = STEPS.filter((_, i) => !checked[i]);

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
          source={HERO_IMAGES.int_06}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
          zoomable={false}
        />
        <View style={[s.badge, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
          <Text style={[s.badgeText, { color: colors.accentDark }]}>{BADGE}</Text>
        </View>
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <View style={s.section}>
          <SectionHeader title="Tick each step" />
          {STEPS.map((step, i) => (
            <ChecklistRow
              key={i}
              label={richToPlain(step)}
              richLabel={renderRich(step)}
              checked={checked[i]}
              onToggle={() => toggle(i)}
            />
          ))}
        </View>

        <View style={s.section}>
          <SectionHeader title="Progress" />
          <View
            style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            accessibilityLiveRegion="polite"
          >
            <ProgressBar value={done} total={STEPS.length} />
            {rest.length === 0 ? (
              <View style={s.doneRow}>
                <Ionicons name="checkmark-circle" size={18} color={colors.successStrong} style={s.doneIcon} />
                <Text style={[s.doneText, { color: colors.successStrong }]}>All steps ticked. The clock is ready to use with Alexa.</Text>
              </View>
            ) : (
              <View>
                <Text style={[s.leftLabel, { color: colors.textSecondary }]}>Still to do:</Text>
                {rest.map((step) => (
                  <View key={richToPlain(step)} style={s.leftRow}>
                    <Ionicons name="ellipse" size={7} color={colors.accent} style={s.leftDot} />
                    <RichText style={[s.leftText, { color: colors.textSecondary }]} segments={step} />
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>

        <TipBox
          text={renderRich([
            'Pick ',
            { b: 'Clock' },
            ', not Speaker, in the Alexa device list. Check the app for the exact screen names.',
          ])}
        />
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
    borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 12,
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  doneRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 4 },
  doneIcon: { marginRight: 8, marginTop: 1 },
  doneText: { flex: 1, fontSize: 14, lineHeight: 20, fontWeight: '600' },
  leftLabel: { fontSize: 13, marginTop: 4, marginBottom: 6 },
  leftRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 6 },
  leftDot: { marginTop: 7, marginRight: 10 },
  leftText: { flex: 1, fontSize: 14, lineHeight: 20 },
});
