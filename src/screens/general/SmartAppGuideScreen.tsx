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

const ID = 'smart-app-guide';
const TITLE = 'The ROPVACNIC Smart App';
const SUBTITLE = 'Modes, water stages, scheduling, and voice control';

export default function SmartAppGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'SmartAppGuide');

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
            'The home screen shows robot status plus quick start/stop controls at a glance.',
            'Cleaning modes come with personalized intensity settings — not just fixed presets.',
            'Water control is a 4-stage adjustment you tune to your floor type.',
            'Scheduling and Alexa / Google Assistant linking both live inside the app.',
          ]}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            ROPVACNIC Smart is the dedicated companion app for the S1 (available on both Android and iOS). It's a standalone app for this brand — not a shared platform like the Tuya-based robots — so you'll manage the S1 entirely from here: modes, mopping water level, schedules, and voice control.
          </Text>
        </View>

        <GeneralHeroImage
          source={require('../../assets/images/general/02_app-schedule-intensity.jpg')}
          realWidth={1200}
          realHeight={1200}
          caption="The ROPVACNIC Smart app's schedule screen, with custom intensity and mode settings."
        />

        <SectionHeader title="Home Screen" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Open the app and you'll see the robot's current status — battery level, whether it's docked or cleaning — along with quick start/stop buttons. It's designed so a single tap launches a cleaning cycle without digging through menus.
          </Text>
        </View>

        <SectionHeader title="Cleaning Modes" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The S1 offers multiple cleaning modes, and each mode has adjustable intensity settings. That's the key difference from a basic single-button cleaner: instead of one fixed speed, you can tailor suction to the debris level and floor type you're tackling. Choose the mode first, then fine-tune intensity to taste.
          </Text>
        </View>

        <SectionHeader title="Water Control (4-Stage)" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            For mopping, the app exposes the 4-stage water adjustment — Stage 1 lightest through Stage 4 heaviest. Pick the stage that matches your floor material and how much moisture you want left behind.
          </Text>
        </View>
        <SpecTable
          rows={[
            { label: 'Stage 1', value: 'Hardwood, moisture-sensitive floors, quick-dry priority' },
            { label: 'Stage 2', value: 'Everyday tile / laminate maintenance' },
            { label: 'Stage 3', value: 'Normal residue, mixed floor types' },
            { label: 'Stage 4', value: 'Tile grout, light sticky spots' },
          ]}
        />

        <SectionHeader title="Scheduling" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Set specific days and times for automatic cleaning. The robot will run on its own and return to base when the battery drops below 20%. This is the feature owners use most for daily maintenance — set it once and let the floors stay consistently clean.
          </Text>
        </View>

        <SectionHeader title="Voice Assistant Linking" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Inside app settings you can link Amazon Alexa or Google Assistant. Once connected, you can start or stop cleaning with a spoken command — handy when your hands are full or you're across the room. Voice, app, and remote all work independently, so none of them is a requirement for the others.
          </Text>
        </View>

        <TipBox text="Fine-tune, don't set-and-forget. Start with a sensible default (standard suction + Stage 2–3 water), run a session, then adjust intensity up or down based on what you actually see on the floor. Personalized settings are the whole point of this app." />

        <TipBox
          variant="warning"
          text="App can't find the robot? Almost always a Wi-Fi band issue — confirm your phone is on 2.4 GHz (not 5 GHz), restart the app, and retry. See the troubleshooting guide for the full fix list."
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The official manual's app reference shows scheduling, cleaning modes, and water control all on the main navigation — so once you're logged in and paired, everything above is reachable within a couple of taps.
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
