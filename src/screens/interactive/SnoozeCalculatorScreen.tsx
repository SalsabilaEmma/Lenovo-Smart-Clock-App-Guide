import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import TimeStepper, { TimeValue } from '../../components/TimeStepper';
import NumberStepper from '../../components/NumberStepper';
import OutcomeCallout from '../../components/OutcomeCallout';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import { renderRich } from '../../components/RichText';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';
import { computeSnooze, MIN_SNOOZES, MAX_SNOOZES } from '../../utils/snoozeLogic';

// Content source: src/assets/interactive/01_snooze_wake_up_time_calculator.html
const ID = 'snooze-calculator';
const TITLE = 'Snooze Wake-Up Time Calculator';
const SUBTITLE = 'Final ring time with the 9-minute snooze';
const BADGE = 'CALCULATOR';

// html input defaults: time value="06:30", snoozes value="2".
const DEFAULT_ALARM: TimeValue = { hour: 6, minute: 30 };
const DEFAULT_SNOOZES = 2;

export default function SnoozeCalculatorScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'SnoozeCalculator');
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  const [alarm, setAlarm] = useState<TimeValue>(DEFAULT_ALARM);
  const [snoozes, setSnoozes] = useState(DEFAULT_SNOOZES);
  const result = useMemo(() => computeSnooze(alarm, snoozes), [alarm, snoozes]);

  const body =
    'Extra minutes in bed: ' + result.extraMinutes +
    '\n\nRing times:\n' +
    result.rings.map((r) => r.label + ': ' + r.text).join('\n');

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
          source={HERO_IMAGES.int_01}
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
          text={renderRich([
            'Snooze repeats the alarm ',
            { b: '9 minutes' },
            ' later (Quick Start Guide). Enter your alarm time and how many times you snooze.',
          ])}
        />

        <View style={s.section}>
          <SectionHeader title="Alarm time" />
          <TimeStepper value={alarm} onChange={(v) => { if (v) setAlarm(v); }} />
        </View>

        <View style={s.section}>
          <SectionHeader title="Snooze presses" />
          <NumberStepper
            value={snoozes}
            min={MIN_SNOOZES}
            max={MAX_SNOOZES}
            onChange={setSnoozes}
            label="Number of snoozes"
          />
        </View>

        <View accessibilityLiveRegion="polite">
          <OutcomeCallout
            variant="success"
            title={'Final ring time: ' + result.finalRing.text}
            body={body}
          />
        </View>

        <Text style={[s.note, { color: colors.textSecondary }]}>
          Math: ring time = alarm time + 9 minutes x number of snoozes. The clock shows 12-hour time by default and can switch to 24-hour in the Alexa app (Quick Start Guide).
        </Text>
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
  note: { fontSize: 12, lineHeight: 18, marginTop: 4, paddingHorizontal: 4 },
});
