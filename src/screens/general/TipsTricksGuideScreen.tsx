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
import SpecTable from '../../components/SpecTable';
import GeneralHeroImage from '../../components/GeneralHeroImage';

const ID = 'tips-tricks-guide';
const TITLE = 'Tips & Tricks';
const SUBTITLE = 'Five habits that get the most out of the S1';

export default function TipsTricksGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'TipsTricksGuide');

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[s.header, { borderBottomColor: colors.cardBorder }]}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[s.title, { color: colors.text }]}>{TITLE}</Text>
        <TouchableOpacity style={s.bookmarkBtn} onPress={toggleBookmark}>
          <Ionicons name={isBookmarked ? 'bookmark' : 'bookmark-outline'} size={22} color={colors.accentDark} />
        </TouchableOpacity>
      </View>
      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <SectionHeader title="Key Takeaways" />
        <BulletList
          items={[
            'Set realistic expectations: this is a budget maintenance tool for hardwood, tile, and low-pile carpet.',
            'Do a pre-clean sweep of cords, toys, and small objects before every session — it prevents most jams.',
            'Use all three control methods situationally: app for scheduling, remote for quick starts, voice for hands-free.',
            'Keep a HEPA filter routine — especially in pet households — or suction drops over time.',
          ]}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The ROPVACNIC S1 punches above its $109.99 price when you use it the way it was designed to be used. These five habits are the difference between a robot that quietly keeps your floors clean and one that lives in a corner gathering dust.
          </Text>
        </View>

        <GeneralHeroImage
          source={require('../../../assets/icon.png')}
          realWidth={512}
          realHeight={512}
          caption="A top-down view of the S1 — the habits below keep it running well."
        />

        <SectionHeader title="Set Realistic Expectations" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The honest framing from reviewers sums it up: "Buy it for maintenance. Don't buy it expecting flagship autonomy." The S1 excels on hardwood, tile, and low-pile carpet in apartments, smaller homes, and targeted room cleaning. It's not a LiDAR robot for complex multi-room homes with thick rugs and heavy furniture. Know the difference and you'll be happy with it.
          </Text>
        </View>

        <SectionHeader title="Do a Pre-Clean Sweep" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            This single habit prevents most budget robot vacuum jams. Spend one minute picking up cords, toys, and small objects before each run. Loose cables are the #1 cause of budget robot stalls — five minutes of prep beats an hour of untangling a wedged robot.
          </Text>
        </View>

        <SectionHeader title="Use All Three Control Methods" />
        <BulletList
          items={[
            'App — for scheduling and full customization (modes, water stages, intensity).',
            'Remote — for quick one-button starts without touching your phone.',
            "Voice — Alexa or Google for hands-free starts when you're relaxing.",
          ]}
        />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            None of them requires the others — use whichever fits the moment.
          </Text>
        </View>

        <SectionHeader title="Keep a Filter Routine" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Inspect the HEPA filter regularly — and more often in pet households. A clogged filter quietly reduces suction over time, which is the most common reason an older S1 seems to "lose power." Tap out debris and replace the filter when it's visibly worn or clogged.
          </Text>
        </View>

        <SectionHeader title="Maintenance Schedule" />
        <SpecTable
          rows={[
            { label: 'Pre-clean sweep', value: 'Before every session' },
            { label: 'Empty dustbin', value: 'After each session or when full' },
            { label: 'Rinse mop cloth', value: 'After every mopping session' },
            { label: 'Check HEPA filter', value: 'Weekly (more in pet homes)' },
            { label: 'Clear side brushes', value: 'Weekly or as needed' },
          ]}
        />

        <TipBox text="Match the tool to the job. Reserve max 5200 Pa suction for pet hair and heavy debris, and lower water stages for hardwood. Using the right setting for each surface keeps the battery efficient and the results consistent." />

        <TipBox
          variant="warning"
          text="Ideal use case: apartments, smaller homes, or targeted room maintenance — not whole-home, flagship-level autonomous cleaning. Run it in the rooms it's built for and it'll do the daily upkeep reliably."
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Treat the S1 as a daily maintenance partner — clear the floor, run it on schedule, and keep the filter and cloth clean — and this budget robot will keep your floors consistently tidy with almost no effort on your part.
          </Text>
        </View>
      </ScrollView>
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
  desc: { fontSize: 14, lineHeight: 22, marginBottom: 16 },
  proseCard: {
    borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  proseText: { fontSize: 14, lineHeight: 21 },
});
