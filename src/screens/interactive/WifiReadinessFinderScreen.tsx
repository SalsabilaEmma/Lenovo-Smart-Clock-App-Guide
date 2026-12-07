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
import OutcomeCallout from '../../components/OutcomeCallout';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';

// Content source: src/assets/interactive/02_wi_fi_setup_readiness_finder.html
const ID = 'wifi-readiness-finder';
const TITLE = 'Wi-Fi Setup Readiness Finder';
const SUBTITLE = 'Four checks before you start';
const BADGE = 'CHECKER';

type Answer = 'yes' | 'no';

/** Questions in Quick Start Guide order (html data-q 0..3). */
const QUESTIONS = [
  'A 2.4GHz Wi-Fi network is available',
  'Wi-Fi name and password are ready',
  'Phone Bluetooth is on',
  'Amazon account is ready',
];

/** [name, fix] per question, same index as QUESTIONS (html fixes). */
const FIXES: [string, string][] = [
  ['2.4GHz network', 'The Quick Start Guide says the WLAN network supports 2.4GHz only. Have a 2.4GHz network available before you start.'],
  ['Wi-Fi name and password', 'Have your WLAN name and password ready (Quick Start Guide).'],
  ['Phone Bluetooth', 'Keep Bluetooth on your phone or tablet during setup (Quick Start Guide).'],
  ['Amazon account', 'In the Alexa app, log in or create an Amazon account (Quick Start Guide).'],
];

const READY_BODY = 'Plug in the clock, hold the alarm setup and volume up buttons until the LED status indicator turns orange, then follow the Alexa app (Quick Start Guide).';

const BULLET = '\u2022';

export default function WifiReadinessFinderScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'WifiReadinessFinder');
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  const [answers, setAnswers] = useState<(Answer | null)[]>([null, null, null, null]);

  const setAnswer = (index: number, key: string) => {
    setAnswers((prev) => prev.map((a, i) => (i === index ? (key as Answer) : a)));
  };

  // html render(): count unanswered, collect "no" answers in question order.
  const left = answers.filter((a) => a === null).length;
  const nos = answers.map((a, i) => (a === 'no' ? i : -1)).filter((i) => i >= 0);

  let result: React.ReactNode;
  if (nos.length) {
    let body = FIXES[nos[0]][1];
    if (nos.length > 1) {
      body += '\n\nThen:';
      for (let i = 1; i < nos.length; i++) body += '\n' + BULLET + ' ' + FIXES[nos[i]][0] + ': ' + FIXES[nos[i]][1];
    }
    if (left) body += '\n\n' + left + ' question(s) still unanswered.';
    result = <OutcomeCallout variant="warning" title={'Fix first: ' + FIXES[nos[0]][0]} body={body} />;
  } else if (left) {
    result = (
      <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        <Text style={[s.statusText, { color: colors.textSecondary }]}>{left + ' question(s) still to answer.'}</Text>
      </View>
    );
  } else {
    result = <OutcomeCallout variant="success" title="Ready." body={READY_BODY} />;
  }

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
          source={HERO_IMAGES.int_02}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
          zoomable={false}
        />
        <View style={[s.badge, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
          <Text style={[s.badgeText, { color: colors.accentDark }]}>{BADGE}</Text>
        </View>
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <TipBox
          variant="info"
          text="Answer four questions. The finder shows what to fix first, using the order of the Quick Start Guide."
        />

        <View style={s.section}>
          <SectionHeader title="Ready to set up?" />
          <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            {QUESTIONS.map((q, i) => (
              <View
                key={q}
                style={[s.qRow, i < QUESTIONS.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.cardBorder }]}
              >
                <Text style={[s.qText, { color: colors.text }]}>{q}</Text>
                <ChoicePills
                  layout="segmented"
                  selectedKey={answers[i]}
                  onSelect={(key) => setAnswer(i, key)}
                  options={[
                    { key: 'yes', label: 'Yes', accessibilityLabel: q + ': Yes' },
                    { key: 'no', label: 'No', accessibilityLabel: q + ': No' },
                  ]}
                />
              </View>
            ))}
          </View>
        </View>

        <View accessibilityLiveRegion="polite">{result}</View>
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
    borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 4, marginBottom: 12,
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  qRow: { paddingVertical: 10 },
  qText: { fontSize: 14, fontWeight: '600' },
  statusText: { fontSize: 14, lineHeight: 21, paddingVertical: 10 },
});
