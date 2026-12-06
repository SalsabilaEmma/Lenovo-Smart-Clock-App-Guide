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

const ID = 'suction-modes-guide';
const TITLE = 'Suction & Cleaning Modes';
const SUBTITLE = '5200 Pa peak power and when to use it';

export default function SuctionModesGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'SuctionModesGuide');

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
            'Peak suction is 5200 Pa — strong for this price class.',
            'The S1 offers multiple cleaning modes, not a single fixed speed.',
            'Each mode has personalized intensity settings you can adjust in the app.',
            'Match suction to debris level and floor type for the best balance of power vs. battery.',
          ]}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The S1's headline spec is 5200 Pa of maximum suction. That's genuinely competitive for a robot vacuum at this price, but raw suction is only half the story — how you use it across the available modes matters just as much for real-world results.
          </Text>
        </View>

        <GeneralHeroImage
          source={require('../../assets/images/general/04_suction-power-demo.jpg')}
          realWidth={1200}
          realHeight={1200}
          caption="5200Pa suction power lifting dust, hair, snacks, and larger particles."
        />

        <SectionHeader title="Modes, Not Just One Button" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Unlike a basic single-button cleaner, the S1 gives you multiple cleaning modes to choose from in the ROPVACNIC Smart app. Each mode is designed around a different job — and each can be combined with the 4-stage mopping water level for a simultaneous vacuum-and-mop pass.
          </Text>
        </View>

        <SectionHeader title="Personalized Intensity" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Within a mode you can adjust intensity to match the situation rather than being locked into presets. That granular control is what separates this from budget robots with one fixed suction level. Crank it up for pet hair and heavy debris, dial it back for quiet daily maintenance.
          </Text>
        </View>
        <SpecTable
          rows={[
            { label: 'Light daily maintenance', value: 'Lower suction + Stage 1–2 water' },
            { label: 'Everyday mixed floors', value: 'Standard suction + Stage 2–3 water' },
            { label: 'Pet hair / heavy debris', value: 'Max suction (up to 5200 Pa) + Stage 3–4 water' },
          ]}
        />

        <SectionHeader title="How to Choose" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Think about two things before each run: debris level and floor type. Hardwood and tile respond well to standard suction; low-pile carpet and pet-heavy rooms benefit from max suction. Heavier suction drains the 4400 mAh battery faster, so reserve 5200 Pa for the rooms that actually need it.
          </Text>
        </View>

        <TipBox text="Reserve max suction for the right rooms. Running at full 5200 Pa everywhere shortens per-charge coverage. Use standard mode for routine passes and boost intensity only where hair, crumbs, or carpet demand it." />

        <TipBox
          variant="warning"
          text="Realistic power expectations: 5200 Pa pulls in fine dust, hair, and crumbs well, but it won't compensate for budget-tier navigation. Thick rugs, cords, and raised thresholds can still stall the robot regardless of suction strength — clear those first."
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The takeaway: the S1 gives you real power and the flexibility to use it wisely. Pair the right mode with the right intensity, and this budget robot easily handles day-to-day dirt on hardwood, tile, and low-pile carpet.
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
