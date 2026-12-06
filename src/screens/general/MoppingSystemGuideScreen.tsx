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
import StepItem from '../../components/StepItem';
import GeneralHeroImage from '../../components/GeneralHeroImage';

const ID = 'mopping-system-guide';
const TITLE = 'How Mopping Works';
const SUBTITLE = "4-stage water control, not a passive drag-cloth";

export default function MoppingSystemGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'MoppingSystemGuide');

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
            'Mopping is electronically controlled — water release is managed per stage, not a passive gravity drag-cloth.',
            'You pick from 4 water stages (Stage 1 lightest → Stage 4 heaviest) to match your floor.',
            'The tank is removable and high-capacity for easy filling.',
            'Rinse and air-dry the mop cloth after every session to keep results consistent.',
          ]}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            A lot of budget robot mops are just a damp cloth dragged behind the robot. The S1 is different: its mopping is electronically controlled, so water release is regulated automatically according to the stage you select in the ROPVACNIC Smart app — from a light mist to a heavier wet pass.
          </Text>
        </View>

        <GeneralHeroImage
          source={require('../../assets/images/general/03_electric-mopping-action.jpg')}
          realWidth={1200}
          realHeight={1200}
          caption="Vacuum and mop simultaneously, with multi-stage adjustable water flow."
        />

        <SectionHeader title="The 4-Stage Water Adjustment" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Choose the stage that fits your floor material and how much moisture you want left behind. It's tuned in the app under water control settings.
          </Text>
        </View>
        <SpecTable
          rows={[
            { label: 'Stage 1', value: 'Hardwood, moisture-sensitive floors — lightest, fastest to dry' },
            { label: 'Stage 2', value: 'Everyday tile and laminate maintenance' },
            { label: 'Stage 3', value: 'Normal residue and mixed floor types' },
            { label: 'Stage 4', value: 'Tile grout and light sticky spots — heaviest release' },
          ]}
        />

        <SectionHeader title="Water Tank and Mop Cloth" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The tank is removable and high-capacity — lift it out, fill it, and snap it back in place. The mop cloth attaches to the mop pad holder underneath the robot, which keeps the cloth in contact with the floor during a vacuum-and-mop pass.
          </Text>
        </View>

        <SectionHeader title="What This System Actually Does" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            This is a maintenance-level mopping system, not a scrubbing machine. Where it shines is keeping floors free of footprints, light dirt, and surface dust throughout the day — especially on hardwood, tile, and laminate. For baked-on or heavy grime, you'll still want a real mop; the S1 keeps the in-between clean.
          </Text>
        </View>

        <SectionHeader title="Mopping Routine" />
        <StepItem step={1} text="Fill the tank — remove it, fill with clean water (don't exceed the marked capacity), and seat it firmly back into the robot." />
        <StepItem step={2} text="Attach the mop cloth — stretch it onto the mop pad holder and secure it to the underside of the robot." />
        <StepItem step={3} text="Pick a water stage in the app, set for your floor type before starting the combined vacuum + mop cycle." />
        <StepItem step={4} text="Clean the cloth after — remove it, rinse, and air-dry before reattaching for the next session." />

        <TipBox text="Dry the cloth between uses. A damp cloth left attached can harbor odor and mildew. Rinse and air-dry it after every mopping session, and it'll stay fresh and effective longer." />

        <TipBox
          variant="warning"
          text="Don't overfill the tank. Filling past the marked capacity can cause leaks and drips during a run. If you see water pooling, first check the tank is properly seated and sealed, then confirm you're within the fill line."
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Bottom line: treat the S1's mop as a daily upkeep tool rather than a deep-cleaning replacement. Dial in the right water stage for each surface and you'll rarely need to hand-mop for light daily dirt.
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
