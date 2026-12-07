import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import StepItem from '../../components/StepItem';
import TimeStepper, { TimeValue } from '../../components/TimeStepper';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import { renderRich, RichSegment } from '../../components/RichText';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';
import { AlarmGroup, HourStep, groupWeek } from '../../utils/weeklyPlannerLogic';

// Content source: src/assets/interactive/04_weekly_alarm_planner.html
const ID = 'weekly-alarm-planner';
const TITLE = 'Weekly Alarm Planner';
const SUBTITLE = 'Group days and get the button steps';
const BADGE = 'PLANNER';

/** Day labels from the html inputs. Index 0 = Monday. */
const DAY_LABELS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/**
 * Hours step text. Correction b): above 12 the clock shows PM automatically,
 * so PM hours give the 24-hour value with the 12-hour time in brackets.
 * 12 AM / 12 PM name no numeric hour (the device value there is not verified).
 */
function hoursSegments(step: HourStep): RichSegment[] {
  if (step.kind === 'pm24') {
    return [
      { b: 'Hours:' },
      ' set ' + step.value + ' (' + step.label12 + ') with volume up/down (above 12 the display switches from AM to PM automatically), then press alarm setup.',
    ];
  }
  if (step.kind === 'twelve') {
    return [
      { b: 'Hours:' },
      ' set the hour until the display shows 12:xx ' + step.meridiem + ' with volume up/down, then press alarm setup.',
    ];
  }
  return [{ b: 'Hours:' }, ' set ' + step.label12 + ' with volume up/down, then press alarm setup.'];
}

function groupSteps(g: AlarmGroup): RichSegment[][] {
  const days = g.days.join(', ');
  return [
    ['Hold the ', { b: 'alarm setup' }, ' button for more than 2 seconds to enter setting mode.'],
    [
      { b: 'Routine:' },
      ' use volume up/down to choose the setting that fits ' + days + ', then press alarm setup. The sources do not list the routine options, so read them on the clock.',
    ],
    hoursSegments(g.hourStep),
    [{ b: 'Minutes:' }, ' set ' + g.minuteText + ' with volume up/down.'],
    ['Press ', { b: 'volume up' }, ' to confirm and save.'],
  ];
}

export default function WeeklyAlarmPlannerScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'WeeklyAlarmPlanner');
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  // html inputs start empty: no alarm on any day.
  const [times, setTimes] = useState<(TimeValue | null)[]>(() => DAY_LABELS.map(() => null));
  const groups = useMemo(() => groupWeek(times), [times]);

  const setDay = (index: number, v: TimeValue | null) => {
    setTimes((prev) => prev.map((t, i) => (i === index ? v : t)));
  };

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
          source={HERO_IMAGES.int_04}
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
          text="Leave a day empty for no alarm. Days with the same time are grouped so you create fewer alarms."
        />

        <View style={s.section}>
          <SectionHeader title="Wake time per day" />
          {DAY_LABELS.map((day, i) => (
            <TimeStepper
              key={day}
              label={day}
              value={times[i]}
              onChange={(v) => setDay(i, v)}
              allowEmpty
            />
          ))}
        </View>

        <View style={s.section} accessibilityLiveRegion="polite">
          <SectionHeader title="Alarms to create" />
          {groups.length === 0 ? (
            <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
              <Text style={[s.bodyText, { color: colors.text }]}>Enter at least one time.</Text>
            </View>
          ) : (
            <>
              <Text style={[s.count, { color: colors.textSecondary }]}>{groups.length + ' alarm(s) to create.'}</Text>
              {groups.map((g) => (
                <View key={g.key}>
                  <Text style={[s.groupTitle, { color: colors.text }]}>{g.label + ' - ' + g.days.join(', ')}</Text>
                  {groupSteps(g).map((seg, i) => (
                    <StepItem key={g.key + i} step={i + 1} text={renderRich(seg)} />
                  ))}
                </View>
              ))}
              <Text style={[s.note, { color: colors.textSecondary }]}>No input for 8 seconds exits setting mode (Quick Start Guide).</Text>
            </>
          )}
        </View>

        <TipBox text="You can also set alarms by voice or in the Alexa app (Amazon listing). The button steps below follow the Quick Start Guide." />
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
  bodyText: { fontSize: 14, lineHeight: 21 },
  count: { fontSize: 13, lineHeight: 19, marginBottom: 4 },
  groupTitle: { fontSize: 16, fontWeight: '700', marginTop: 10, marginBottom: 10 },
  note: { fontSize: 12, lineHeight: 18, marginBottom: 12 },
});
