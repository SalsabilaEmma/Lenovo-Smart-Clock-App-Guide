import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';
import { useBookmark } from '../../hooks/useBookmark';
import SectionHeader from '../../components/SectionHeader';
import TipBox from '../../components/TipBox';
import BulletList from '../../components/BulletList';
import IdeaGridCard from '../../components/IdeaGridCard';
import OutcomeCallout from '../../components/OutcomeCallout';
import GeneralHeroImage from '../../components/GeneralHeroImage';

const ID = 'no-go-zone-check';
const TITLE = 'Obstacle & Floor Check';
const SUBTITLE = "Tap a surface or obstacle to see how the S1 handles it";

interface Entry {
  key: string;
  emoji: string;
  title: string;
  subtitle: string;
  verdict: string;
  type: 'handles' | 'struggles';
  text: string;
  tip: string;
}

const ENTRIES: Entry[] = [
  { key: 'hardwood', emoji: '🪵', title: 'Hardwood floors', subtitle: 'Sealed or engineered wood — Handles well', verdict: 'Handles well', type: 'handles',
    text: 'Hardwood is the sweet spot this robot is designed for — it glides across sealed or engineered wood and the 2.99in height reaches under sofas and bed frames.',
    tip: 'Use Stage 1 water on hardwood to keep it quick-drying and moisture-safe.' },
  { key: 'tile', emoji: '🧱', title: 'Tile floors', subtitle: 'Ceramic, porcelain, stone — Handles well', verdict: 'Handles well', type: 'handles',
    text: "Tile is ideal — smooth, even surfaces give the S1 its cleanest runs, and it's the best match for a combined vacuum + mop pass.",
    tip: 'Stage 3–4 water works well on tile grout lines.' },
  { key: 'lowpile', emoji: '🧶', title: 'Low-pile carpet', subtitle: 'Short, dense pile — Handles well', verdict: 'Handles well', type: 'handles',
    text: 'Low-pile carpet is fine — the 5200Pa suction lifts debris from short, dense pile without the robot getting bogged down.',
    tip: 'Skip mopping on carpet; run vacuum-only.' },
  { key: 'rugs', emoji: '🟫', title: 'Thick / high-pile rugs', subtitle: 'Shag, plush, area rugs — Struggles', verdict: 'Struggles', type: 'struggles',
    text: 'Thick or high-pile rugs can snag the brush and stall navigation. Budget-tier navigation may get stuck or simply avoid the rug entirely.',
    tip: 'Block access or set a no-go zone if your app supports it — otherwise pick the rug up before a run.' },
  { key: 'cords', emoji: '🔌', title: 'Loose cords & cables', subtitle: 'Chargers, lamp cords — Struggles', verdict: 'Struggles', type: 'struggles',
    text: 'Loose cords are the #1 cause of budget robot vacuum jams. The S1 has no advanced obstacle avoidance, so a dangling charger will wrap around the brush.',
    tip: 'Pick up cords and cables before every session — this single habit prevents most jams.' },
  { key: 'toys', emoji: '🧸', title: 'Toy-heavy rooms', subtitle: 'Small scattered objects — Struggles', verdict: 'Struggles', type: 'struggles',
    text: 'Toy-heavy rooms stop this robot in its tracks. Small scattered objects confuse its simpler navigation and can jam the intake.',
    tip: 'Clear the floor of small objects before running for best results.' },
  { key: 'thresholds', emoji: '🚪', title: 'Raised thresholds', subtitle: 'Tall door transitions — Struggles', verdict: 'Struggles', type: 'struggles',
    text: "Door transitions taller than a small lip may stop the robot. The S1 has modest climbing ability and won't mount raised thresholds.",
    tip: 'Close doors to contained areas, or add a slim ramp for problem transitions.' },
];

export default function NoGoZoneCheckScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'NoGoZoneCheck');

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = ENTRIES[selectedIndex];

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
          source={require('../../assets/images/gallery-content/ROPVACNIC2.jpg')}
          realWidth={1500}
          realHeight={1500}
          caption="Budget-tier navigation handles most floors well — a few obstacles need a little prep."
          zoomable={false}
        />

        <SectionHeader title="What You're Really Getting" />
        <BulletList
          items={[
            'Designed for hardwood, tile and low-pile carpet.',
            'Budget-tier navigation — no LiDAR, no self-emptying dock.',
            'Struggles are standard at this price, not a defect.',
            'One habit (picking up cords) prevents most jams.',
          ]}
        />

        <SectionHeader title="Tap a Surface or Obstacle" />
        <IdeaGridCard
          items={ENTRIES.map((e, i) => ({
            emoji: e.emoji,
            title: e.title,
            subtitle: e.subtitle,
            onPress: () => setSelectedIndex(i),
          }))}
          selectedIndex={selectedIndex}
        />

        <OutcomeCallout
          variant={selected.type === 'handles' ? 'success' : 'warning'}
          title={selected.verdict}
          body={selected.text}
        />
        <TipBox text={selected.tip} />

        <TipBox
          variant="warning"
          text="Set expectations: these struggles are normal for the $109.99 tier, not a defect specific to your unit. Flagship robots at 3–4× the price have LiDAR mapping and obstacle avoidance this one doesn't."
        />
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
});
