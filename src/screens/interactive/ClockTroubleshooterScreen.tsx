import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import StepItem from '../../components/StepItem';
import IdeaGridCard from '../../components/IdeaGridCard';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import RichText from '../../components/RichText';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';

// Content source: src/assets/interactive/03_clock_problem_troubleshooter.html
const ID = 'clock-troubleshooter';
const TITLE = 'Clock Problem Troubleshooter';
const SUBTITLE = 'Documented steps with their sources';
const BADGE = 'TROUBLESHOOTER';

interface Symptom {
  key: string;
  emoji: string;
  title: string;
  desc: string;
  cause: string;
  steps: string[];
}

const SYMPTOMS: Symptom[] = [
  {
    key: 'wifi',
    emoji: '\u{1F4F6}',
    title: 'No Wi-Fi networks in setup',
    desc: 'List stays empty',
    cause: 'The Quick Start Guide says the WLAN network supports 2.4GHz only. One owner reported that no networks appeared during setup; the cause was not established.',
    steps: [
      'Make sure a 2.4GHz network is available (Quick Start Guide).',
      'Enter WLAN setup mode: hold the alarm setup and volume up buttons together for 3 seconds (Quick Start Guide).',
      'Keep Bluetooth on your phone or tablet and have the Wi-Fi name and password ready (Quick Start Guide).',
      'A Lenovo reply to an owner suggested using the same Wi-Fi network and enabling phone Bluetooth (retailer review reply).',
    ],
  },
  {
    key: 'alexa',
    emoji: '\u{1F5E3}\u{FE0F}',
    title: 'Alexa not responding',
    desc: 'Weak or missed wake word',
    cause: 'Several owners report a weak or missed wake word. Lenovo replies suggest voice training.',
    steps: [
      'Short press the action button to start Alexa (Quick Start Guide).',
      'Train Alexa to recognize your voice, or reset voice recognition in the Alexa app (Lenovo replies to owners).',
      'Use Help & Feedback in the Alexa app (Quick Start Guide).',
    ],
  },
  {
    key: 'dim',
    emoji: '\u{1F505}',
    title: 'Screen too dim',
    desc: 'Hard to read in the dark',
    cause: 'The display auto-dims (Amazon listing). One owner found it too dim at night.',
    steps: [
      'Say "Alexa, brighten screen to 20 percent" (Lenovo reply to an owner).',
      'Screen brightness goes from 1 to 100 by voice (third-party copy of the User Guide).',
      'You can also turn the screen off in the Alexa app (Amazon listing).',
    ],
  },
  {
    key: 'freeze',
    emoji: '\u{1F9CA}',
    title: 'Frozen display',
    desc: 'Blank or stuck screen',
    cause: 'A few owners report a frozen, blank or wrong-time display. One says power cycling fixes it. This is an owner report, not a maker step.',
    steps: [
      'Unplug the provided power adapter and plug it back in (owner report).',
      'If it keeps happening, use Help & Feedback in the Alexa app (Quick Start Guide).',
      'For warranty questions, see the Lenovo Limited Warranty link in the Quick Start Guide.',
    ],
  },
  {
    key: 'reset',
    emoji: '\u{1F501}',
    title: 'Need to start over',
    desc: 'Reset the clock',
    cause: 'The Quick Start Guide lists two button combinations.',
    // Correction a): the html step about a 6-second Lenovo reply is removed.
    // Factory reset is only alarm setup + volume down held 12 seconds.
    steps: [
      'Factory reset: hold the alarm setup and volume down buttons together for 12 seconds (Quick Start Guide).',
      'To set up again, hold alarm setup and volume up until the LED status indicator turns orange (Quick Start Guide).',
    ],
  },
];

export default function ClockTroubleshooterScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'ClockTroubleshooter');
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const symptom = SYMPTOMS.find((x) => x.key === selectedKey) ?? null;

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
          source={HERO_IMAGES.int_03}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
          zoomable={false}
        />
        <View style={[s.badge, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
          <Text style={[s.badgeText, { color: colors.accentDark }]}>{BADGE}</Text>
        </View>
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        {/* Same as the html: the symptom list hides while a fix is shown. */}
        {symptom === null ? (
          <View style={s.section}>
            <SectionHeader title="Pick a symptom" />
            <IdeaGridCard
              items={SYMPTOMS.map((sym) => ({
                emoji: sym.emoji,
                title: sym.title,
                subtitle: sym.desc,
                onPress: () => setSelectedKey(sym.key),
              }))}
            />
          </View>
        ) : null}

        {symptom !== null ? (
          <Pressable
            onPress={() => setSelectedKey(null)}
            accessibilityRole="button"
            accessibilityLabel="All symptoms"
            style={({ pressed }) => [s.backLink, { opacity: pressed ? 0.7 : 1 }]}
          >
            <Ionicons name="chevron-back" size={18} color={colors.accentDark} />
            <Text style={[s.backLinkText, { color: colors.accentDark }]}>All symptoms</Text>
          </Pressable>
        ) : null}

        {symptom !== null ? (
          <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[s.fixHeader, { color: colors.text }]}>{symptom.title}</Text>
            <RichText
              style={[s.bodyText, { color: colors.textSecondary }]}
              segments={[{ b: 'Background:' }, ' ' + symptom.cause]}
            />
          </View>
        ) : null}

        {symptom !== null ? (
          <View>
            {symptom.steps.map((step, i) => (
              <StepItem key={symptom.key + i} step={i + 1} text={step} />
            ))}
          </View>
        ) : null}

        <TipBox text="Each step shows its source. Owner reports and retailer replies are not maker instructions." />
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
  backLink: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', minHeight: 44, paddingRight: 12, marginTop: 4 },
  backLinkText: { fontSize: 14, fontWeight: '700', marginLeft: 2 },
  card: {
    borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 12,
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  fixHeader: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  bodyText: { fontSize: 14, lineHeight: 21 },
});
