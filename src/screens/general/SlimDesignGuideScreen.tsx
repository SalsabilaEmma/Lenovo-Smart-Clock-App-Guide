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

const ID = 'slim-design-guide';
const TITLE = 'The Slim 2.99" Design';
const SUBTITLE = "What it fits under — and what it doesn't fix";

export default function SlimDesignGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'SlimDesignGuide');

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
            'The S1 is just 2.99 inches tall with a 12-inch diameter — a notably slim, compact footprint.',
            "It slips under and around low furniture — sofas, low bed frames, and cabinet gaps taller robots can't reach.",
            'Slim design does not equal smart navigation — those are separate things.',
            'Budget-tier limits still apply: thick rugs, cords, and raised thresholds can stall it.',
          ]}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The S1's most practical selling point is its size. At 2.99 inches tall and 12 inches in diameter, it's one of the slimmer robots in its class — and that translates into a real, everyday benefit: it physically fits where chunkier robots simply can't go.
          </Text>
        </View>

        <GeneralHeroImage
          source={require('../../assets/images/general/05_slim-body-under-bed.jpg')}
          realWidth={1200}
          realHeight={1200}
          caption="At 2.99 inches tall, the S1 slips under beds and furniture other robots can't reach."
        />

        <SectionHeader title="What the Slim Profile Gets You" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Sofas with low skirting, bed frames close to the floor, and cabinet toe-kicks are all reachable when the robot is under 3 inches tall. Dust bunnies that accumulate in those dark gaps are exactly what the S1 is built to chase. If you've owned a taller robot that bounced off your furniture, this is the upgrade you'll notice immediately.
          </Text>
        </View>

        <SectionHeader title="What Slim Design Does NOT Solve" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Here's the honest part: navigation sophistication is separate from physical size. Being thin doesn't make the S1 a LiDAR robot. It still uses simpler budget-tier navigation, which means:
          </Text>
        </View>
        <BulletList
          items={[
            'Thick or high-pile rugs can trap it or get avoided entirely.',
            'Loose cords are the #1 jam cause at this price tier.',
            'Raised thresholds and door transitions higher than a small lip can stop it.',
            'Toy-heavy rooms need a quick pre-clean sweep before it runs.',
          ]}
        />

        <SectionHeader title="At a Glance" />
        <SpecTable
          rows={[
            { label: 'Height', value: '2.99 in (ultra-slim)' },
            { label: 'Diameter', value: '12 in (compact)' },
            { label: 'Fits under', value: 'Sofas, low bed frames, cabinet gaps' },
            { label: 'Navigation type', value: 'Budget-tier (not LiDAR)' },
          ]}
        />

        <TipBox text="Best use case: homes with lower furniture clearance where taller robots physically can't reach. If your dust collects under a low couch or bed, the S1's slim frame is the reason to buy it." />

        <TipBox
          variant="warning"
          text={"Don't buy it for flagship autonomy. As one reviewer put it — \"Buy it for maintenance. Don't buy it expecting flagship autonomy.\" The slim profile is a genuine win; the navigation is standard budget-tier, and that's not a defect, just the trade-off at $109.99."}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            If you pair realistic expectations with the S1's strengths — low-furniture access on hardwood, tile, and low-pile carpet — the slim design delivers real value. Just remember that "slim" describes where it fits, not how it thinks.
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
