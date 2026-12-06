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

const ID = 'remote-control-guide';
const TITLE = 'The Physical Remote';
const SUBTITLE = 'One-button start/stop, no app required';

export default function RemoteControlGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'RemoteControlGuide');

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
            'The S1 includes a physical remote — completely separate from the phone app.',
            'Press the Clean button to start or stop cleaning instantly, no app or Wi-Fi needed.',
            'Great for quick spot cleans, guests without the app, or anyone who prefers physical buttons.',
            "It's a genuine backup — basic start/stop works without the app ever being installed.",
          ]}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The ROPVACNIC S1 is one of the few budget robots that keeps a physical remote control in the box. That matters more than you'd think: it means the robot's most basic function — start and stop cleaning — works even if your phone is dead, your Wi-Fi is down, or a guest wants to run it without downloading anything.
          </Text>
        </View>

        <GeneralHeroImage
          source={require('../../assets/images/general/06_voice-control-alexa-google.jpg')}
          realWidth={1200}
          realHeight={1200}
          caption="Voice control works through Amazon Alexa and Google Assistant, alongside the app and remote."
        />

        <SectionHeader title="The Clean Button" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The remote's star is the Clean button. Press it once and the robot starts cleaning; press it again and it stops. There's no pairing step for the remote, no account to log into, and no dependency on your home network. Point it toward the robot and it just works.
          </Text>
        </View>

        <SectionHeader title="When the Remote Beats the App" />
        <BulletList
          items={[
            'Quick spot cleaning — spill some crumbs and want them gone now? One button.',
            "Guests or family — anyone can start it without installing ROPVACNIC Smart.",
            'Prefer physical buttons — some people simply like hardware over screens.',
            'Wi-Fi/app trouble — the remote keeps basic control alive during connectivity issues.',
          ]}
        />

        <SectionHeader title="Range and Battery" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The remote uses standard IR-style range — point it toward the robot from across the room and it should respond. For battery, check the remote's compartment; it typically takes standard AAA or similar cells, but verify the exact type in the package before buying replacements.
          </Text>
        </View>

        <SectionHeader title="Three Ways to Control It" />
        <SpecTable
          rows={[
            { label: 'Physical remote', value: 'Quick start/stop via Clean button — no app needed' },
            { label: 'ROPVACNIC Smart app', value: 'Modes, water stages, scheduling, intensity' },
            { label: 'Alexa / Google', value: 'Hands-free voice start/stop' },
          ]}
        />

        <TipBox text="Keep the remote handy. Store it somewhere visible (mounted near the doorway or on a shelf) so quick spot cleans actually happen. The whole point of a physical button is that it's faster than opening an app." />

        <TipBox
          variant="warning"
          text="Remote ≠ full control. The remote handles basic start/stop, but it won't change suction intensity, water stages, or schedules. For anything beyond one-touch cleaning, you'll still want the ROPVACNIC Smart app."
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Three independent ways to control one robot — app, remote, and voice — is genuinely rare at the $109.99 price point. The remote is the simplest of the three, and for a lot of households, the one that actually gets used most.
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
