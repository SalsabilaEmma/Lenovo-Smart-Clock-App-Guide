import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import SpecTable from '../../components/SpecTable';
import IdeaGridCard from '../../components/IdeaGridCard';
import RadialGaugeDial from '../../components/RadialGaugeDial';
import GeneralHeroImage from '../../components/GeneralHeroImage';

const ID = 'battery-runtime-estimator';
const TITLE = 'Battery Runtime Estimator';
const SUBTITLE = 'Estimate how much floor the 4400mAh S1 covers per charge';

type HomeKey = 'studio' | '2br' | '3br';
type SuctionKey = 'light' | 'standard' | 'max';

const HOMES: { key: HomeKey; label: string; sqft: number; disp: string }[] = [
  { key: 'studio', label: 'Studio / 1BR', sqft: 600, disp: '≈ 600 sq ft' },
  { key: '2br', label: '2BR', sqft: 1000, disp: '≈ 1,000 sq ft' },
  { key: '3br', label: '3BR+', sqft: 1500, disp: '≈ 1,500 sq ft' },
];

const SUCTIONS: { key: SuctionKey; emoji: string; title: string; subtitle: string; runtime: number; coverage: number }[] = [
  { key: 'light', emoji: '🔇', title: 'Light / Quiet', subtitle: 'Lowest airflow, longest runtime', runtime: 130, coverage: 1300 },
  { key: 'standard', emoji: '⚡', title: 'Standard', subtitle: 'Balanced power and runtime', runtime: 100, coverage: 1000 },
  { key: 'max', emoji: '💪', title: 'Max (5200 Pa)', subtitle: 'Highest suction, shortest runtime', runtime: 70, coverage: 700 },
];

export default function BatteryRuntimeEstimatorScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'BatteryRuntimeEstimator');

  const [home, setHome] = useState<HomeKey>('studio');
  const [suctionIndex, setSuctionIndex] = useState(1);
  const [showResult, setShowResult] = useState(false);

  const homeData = HOMES.find((h) => h.key === home)!;
  const suction = SUCTIONS[suctionIndex];
  const charges = Math.max(1, Math.ceil(homeData.sqft / suction.coverage));
  const cycleLabel = charges === 1 ? '1 full cycle' : `${charges} charge cycles`;
  const gaugePercent = Math.min(1, suction.coverage / 1600) * 100;

  let note = '';
  if (charges === 1) {
    note = "Good news: One charge should cover your home in a single pass. You're within the S1's comfortable single-cycle range.";
  } else if (charges === 2) {
    note = 'Heads up: your home is slightly larger than one charge covers, so expect 2 cycles for a full clean. The robot auto-returns below 20% and resumes after recharging in most cases.';
  } else {
    note = `Plan for multiple passes: at max suction on a ${homeData.label} home, you're likely looking at ${charges} cycles. Consider standard or light suction for everyday runs, and save max for targeted deep cleans.`;
  }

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

        <GeneralHeroImage
          source={require('../../assets/images/gallery-content/ROPVACNIC4.jpg')}
          realWidth={1500}
          realHeight={1500}
          caption="Pick your home size and everyday suction mode to estimate per-charge coverage."
          zoomable={false}
        />

        <SectionHeader title="1 · Approximate Home Size" />
        <View style={s.pillRow}>
          {HOMES.map((h) => {
            const active = h.key === home;
            return (
              <TouchableOpacity
                key={h.key}
                style={[s.pill, { backgroundColor: active ? colors.accent : colors.backgroundSecondary, borderColor: active ? colors.accent : colors.cardBorder }]}
                onPress={() => setHome(h.key)}
                activeOpacity={0.8}
              >
                <Text style={[s.pillText, { color: active ? colors.background : colors.textSecondary }]}>{h.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <SectionHeader title="2 · Suction Mode You Use" />
        <IdeaGridCard
          items={SUCTIONS.map((sc, i) => ({
            emoji: sc.emoji,
            title: sc.title,
            subtitle: sc.subtitle,
            onPress: () => setSuctionIndex(i),
          }))}
          selectedIndex={suctionIndex}
        />

        <TouchableOpacity
          style={[s.calcBtn, { backgroundColor: colors.accent }]}
          onPress={() => setShowResult(true)}
          activeOpacity={0.85}
        >
          <Text style={[s.calcBtnText, { color: colors.background }]}>Estimate Coverage</Text>
        </TouchableOpacity>

        {showResult && (
          <>
            <View style={[s.resultHero, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
              <RadialGaugeDial percent={gaugePercent} centerLabel={suction.coverage.toLocaleString()} label="sq ft / charge" />
              <View style={{ flex: 1 }}>
                <Text style={[s.resultTitle, { color: colors.text }]}>Coverage per charge</Text>
                <Text style={[s.resultSub, { color: colors.textSecondary }]}>{suction.title} · {homeData.label} home</Text>
              </View>
            </View>

            <SpecTable
              rows={[
                { label: 'Estimated runtime', value: `≈ ${suction.runtime} min` },
                { label: 'Your home size', value: homeData.disp },
                { label: 'Charges for full home', value: cycleLabel },
              ]}
            />

            <TipBox variant="info" text={note} />
            <TipBox
              variant="warning"
              text="Auto-return: the S1 automatically heads back to base when the battery drops below 20% — no manual intervention needed. Larger homes may need more than one cycle; the robot resumes after recharging in most cases (verify in app settings)."
            />
          </>
        )}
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
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  pill: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1.5 },
  pillText: { fontSize: 13, fontWeight: '700' },
  calcBtn: { borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginVertical: 12 },
  calcBtnText: { fontSize: 16, fontWeight: '800' },
  resultHero: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    borderRadius: 16, borderWidth: 1, padding: 18, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  resultTitle: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
  resultSub: { fontSize: 13, lineHeight: 18 },
});
