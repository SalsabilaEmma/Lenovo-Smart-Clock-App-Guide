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

const ID = 'water-tank-stage';
const TITLE = 'Water Tank Stage Guide';
const SUBTITLE = 'Find the right 1–4 water stage for your floor material and stain level';

type FloorKey = 'hardwood' | 'tile' | 'laminate' | 'vinyl';
type StainKey = 'light' | 'normal' | 'sticky';

const FLOORS: { key: FloorKey; label: string }[] = [
  { key: 'hardwood', label: 'Hardwood' },
  { key: 'tile', label: 'Tile' },
  { key: 'laminate', label: 'Laminate' },
  { key: 'vinyl', label: 'Vinyl' },
];

const STAINS: { key: StainKey; emoji: string; title: string; subtitle: string }[] = [
  { key: 'light', emoji: '✨', title: 'Light dust', subtitle: 'Surface dust and daily footprints' },
  { key: 'normal', emoji: '🧹', title: 'Normal residue', subtitle: 'Everyday dirt, regular foot traffic' },
  { key: 'sticky', emoji: '🍯', title: 'Light sticky spots', subtitle: 'Dried spills, grout film, tacky patches' },
];

const STAGE_TITLE: Record<string, string> = {
  '1': 'Stage 1 — lightest',
  '2': 'Stage 2 — light-moderate',
  '3': 'Stage 3 — moderate',
  '4': 'Stage 4 — heaviest',
};

const DATA: Record<FloorKey, Record<StainKey, { stage: string; why: string }>> = {
  hardwood: {
    light: { stage: '1', why: "Hardwood is moisture-sensitive, so Stage 1 keeps the flow light and the floor quick-drying. The S1's mop is for maintenance, not soaking." },
    normal: { stage: '1', why: 'Hardwood shouldn\'t get more than a light pass — Stage 1 lifts daily residue without leaving standing moisture on the wood.' },
    sticky: { stage: '2', why: 'Sticky spots on hardwood need a touch more water, but stay at Stage 2 — going higher risks moisture damage on real wood.' },
  },
  tile: {
    light: { stage: '2', why: 'Tile handles water well, and Stage 2 gives a light-moderate flow that\'s enough for surface dust without puddling on grout.' },
    normal: { stage: '3', why: 'Normal foot traffic on tile benefits from Stage 3 — a moderate flow that lifts everyday dirt without being excessive.' },
    sticky: { stage: '4', why: 'Grout film and sticky spots call for Stage 4, the heaviest flow — tile is the one surface that tolerates maximum water.' },
  },
  laminate: {
    light: { stage: '2', why: 'Laminate tolerates moderate moisture, so Stage 2 is safe for light dust while keeping the floor from getting too wet.' },
    normal: { stage: '2', why: 'Stage 2 covers everyday laminate maintenance — enough water for normal residue, still within laminate\'s moisture tolerance.' },
    sticky: { stage: '3', why: 'For sticky spots on laminate, Stage 3 gives extra water, but be careful — laminate can warp if it stays wet, so avoid Stage 4.' },
  },
  vinyl: {
    light: { stage: '2', why: 'Vinyl is water-resistant and dries fast, so Stage 2 comfortably handles light dust without leaving streaks.' },
    normal: { stage: '2', why: 'Stage 2 is the everyday sweet spot for vinyl — it lifts normal residue and dries quickly on the sealed surface.' },
    sticky: { stage: '3', why: "Vinyl can take Stage 3 for sticky patches. It's water-resistant, so a heavier flow is safe — just not puddles." },
  },
};

export default function WaterTankStageScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'WaterTankStage');

  const [floor, setFloor] = useState<FloorKey>('hardwood');
  const [stainIndex, setStainIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const stain = STAINS[stainIndex];
  const result = DATA[floor][stain.key];
  const floorLabel = FLOORS.find((f) => f.key === floor)!.label;
  const stageNum = parseInt(result.stage, 10);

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
          source={require('../../assets/images/gallery-content/ROPVACNIC3.jpg')}
          realWidth={1500}
          realHeight={1500}
          caption="Pick your floor material and stain level to get a matched water stage."
          zoomable={false}
        />

        <SectionHeader title="1 · Floor Material" />
        <View style={s.pillRow}>
          {FLOORS.map((f) => {
            const active = f.key === floor;
            return (
              <TouchableOpacity
                key={f.key}
                style={[s.pill, { backgroundColor: active ? colors.accent : colors.backgroundSecondary, borderColor: active ? colors.accent : colors.cardBorder }]}
                onPress={() => setFloor(f.key)}
                activeOpacity={0.8}
              >
                <Text style={[s.pillText, { color: active ? colors.background : colors.textSecondary }]}>{f.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <SectionHeader title="2 · Stain / Residue Level" />
        <IdeaGridCard
          items={STAINS.map((st, i) => ({
            emoji: st.emoji,
            title: st.title,
            subtitle: st.subtitle,
            onPress: () => setStainIndex(i),
          }))}
          selectedIndex={stainIndex}
        />

        <TouchableOpacity
          style={[s.calcBtn, { backgroundColor: colors.accent }]}
          onPress={() => setShowResult(true)}
          activeOpacity={0.85}
        >
          <Text style={[s.calcBtnText, { color: colors.background }]}>Show My Water Stage</Text>
        </TouchableOpacity>

        {showResult && (
          <>
            <View style={[s.resultHero, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
              <RadialGaugeDial percent={(stageNum / 4) * 100} centerLabel={result.stage} label="of 4 stages" />
              <View style={{ flex: 1 }}>
                <Text style={[s.resultTitle, { color: colors.text }]}>{STAGE_TITLE[result.stage]}</Text>
                <Text style={[s.resultSub, { color: colors.textSecondary }]}>{floorLabel} · {stain.title.toLowerCase()}</Text>
              </View>
            </View>

            <SpecTable
              rows={[
                { label: 'Floor material', value: floorLabel },
                { label: 'Stain level', value: stain.title },
              ]}
            />

            <TipBox variant="info" text={result.why} />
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
