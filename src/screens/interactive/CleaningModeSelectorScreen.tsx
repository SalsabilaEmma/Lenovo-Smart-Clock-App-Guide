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
import GeneralHeroImage from '../../components/GeneralHeroImage';

const ID = 'cleaning-mode-selector';
const TITLE = 'Cleaning Mode Selector';
const SUBTITLE = 'Match your floor and debris to the right suction level and mop water stage';

type FloorKey = 'hardwood' | 'tile' | 'carpet' | 'mixed';
type DebrisKey = 'dust' | 'pet' | 'crumbs' | 'stains';

const FLOORS: { key: FloorKey; label: string }[] = [
  { key: 'hardwood', label: 'Hardwood' },
  { key: 'tile', label: 'Tile' },
  { key: 'carpet', label: 'Low-pile carpet' },
  { key: 'mixed', label: 'Mixed' },
];

const DEBRIS: { key: DebrisKey; emoji: string; title: string; subtitle: string }[] = [
  { key: 'dust', emoji: '🌫️', title: 'Dust & daily debris', subtitle: 'Fine dust, hair, light everyday build-up' },
  { key: 'pet', emoji: '🐾', title: 'Pet hair', subtitle: 'Clumped fur, dander, shedding season' },
  { key: 'crumbs', emoji: '🍞', title: 'Crumbs & food bits', subtitle: 'Kitchen mess, snacks, tracked-in grit' },
  { key: 'stains', emoji: '💧', title: 'Light stains & footprints', subtitle: 'Mop-friendly residue on hard floors' },
];

const SUCTION: Record<DebrisKey, { label: string; why: string }> = {
  dust: { label: 'Low / Quiet suction', why: 'Fine dust and light hair need far less airflow — quiet mode is gentler on the battery and just as effective for surface debris.' },
  stains: { label: 'Low / Quiet suction', why: 'Footprints and light stains are a mopping job more than a suction job — keep airflow low and let a slightly higher water stage do the work.' },
  crumbs: { label: 'Standard suction', why: "Crumbs and food bits need a bit more pull to lift off the floor, but you don't need full 5200Pa for them." },
  pet: { label: 'Max suction · 5200 Pa', why: 'Pet hair clings and mats — max suction is what actually pulls it up, especially as a combined vacuum + mop pass.' },
};

const STAGE_DESC: Record<string, string> = {
  '1': 'lightest — moisture-sensitive floors',
  '2': 'light-moderate — everyday maintenance',
  '3': 'moderate — normal residue',
  '4': 'heaviest — grout & sticky spots',
};

const WATER: Record<FloorKey, Record<DebrisKey, string>> = {
  hardwood: { dust: '1', stains: '1', crumbs: '1', pet: '2' },
  tile: { dust: '2', stains: '3', crumbs: '2', pet: '3' },
  carpet: { dust: '0', stains: '0', crumbs: '0', pet: '0' },
  mixed: { dust: '2', stains: '3', crumbs: '2', pet: '3' },
};

export default function CleaningModeSelectorScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'CleaningModeSelector');

  const [floor, setFloor] = useState<FloorKey>('hardwood');
  const [debrisIndex, setDebrisIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const debris = DEBRIS[debrisIndex];
  const suction = SUCTION[debris.key];
  const isCarpet = floor === 'carpet';
  const stageKey = WATER[floor][debris.key];
  const waterLabel = isCarpet ? 'Vacuum only — skip mopping' : `Stage ${stageKey}`;
  const floorLabel = FLOORS.find((f) => f.key === floor)!.label;
  let why = suction.why;
  if (isCarpet) why += ' Low-pile carpet doesn\'t need mopping — keep the water tank off and run vacuum-only.';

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
          source={require('../../assets/images/gallery-content/ROPVACNIC1.jpg')}
          realWidth={679}
          realHeight={680}
          caption="Pick your floor and debris type to get a matched suction and water-stage recommendation."
          zoomable={false}
        />

        <SectionHeader title="1 · Primary Floor Type" />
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

        <SectionHeader title="2 · Main Debris" />
        <IdeaGridCard
          items={DEBRIS.map((d, i) => ({
            emoji: d.emoji,
            title: d.title,
            subtitle: d.subtitle,
            onPress: () => setDebrisIndex(i),
          }))}
          selectedIndex={debrisIndex}
        />

        <TouchableOpacity
          style={[s.calcBtn, { backgroundColor: colors.accent }]}
          onPress={() => setShowResult(true)}
          activeOpacity={0.85}
        >
          <Text style={[s.calcBtnText, { color: colors.background }]}>Show My Mode</Text>
        </TouchableOpacity>

        {showResult && (
          <>
            <View style={[s.resultHero, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
              <Text style={s.resultEmoji}>{debris.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[s.resultTitle, { color: colors.text }]}>{suction.label}</Text>
                <Text style={[s.resultSub, { color: colors.textSecondary }]}>
                  {isCarpet ? `Vacuum-only pass · ${floorLabel.toLowerCase()}` : `Stage ${stageKey} water · ${STAGE_DESC[stageKey] ?? ''}`}
                </Text>
              </View>
            </View>

            <SpecTable
              rows={[
                { label: 'Suction mode', value: suction.label },
                { label: 'Mop water stage', value: waterLabel },
                { label: 'Floor type', value: floorLabel },
                { label: 'Main debris', value: debris.title },
              ]}
            />

            <TipBox variant="info" text={why} />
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
  resultEmoji: { fontSize: 36 },
  resultTitle: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
  resultSub: { fontSize: 13, lineHeight: 18 },
});
