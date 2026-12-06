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

const ID = 'first-time-setup-guide';
const TITLE = 'First-Time Setup';
const SUBTITLE = 'Unbox, charge, and pair in about 10 minutes';

export default function FirstTimeSetupGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'FirstTimeSetupGuide');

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
            'The box includes 10 items — robot, mop pad holder, charging base, power adapter, water tank, mopping cloth, HEPA filter, side brushes, cleaning brush, and remote.',
            'Pairing is a two-step button combo: hold power 5s, then power + HOME together 5s until the green light flashes.',
            'The S1 needs 2.4 GHz Wi-Fi — 5 GHz support is not confirmed, so use a 2.4 GHz network.',
            'You end up with three independent controls to test: the app, the physical remote, and Alexa/Google voice.',
          ]}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            The ROPVACNIC S1 is a robot vacuum and mop combo with 5200 Pa suction, an ultra-slim 2.99-inch profile, and a 4400 mAh battery. Setup takes most people about 10 minutes — the only genuinely tricky part is the Wi-Fi pairing button sequence, and that's exactly what this guide walks through first.
          </Text>
        </View>

        <GeneralHeroImage
          source={require('../../assets/images/general/01_robot-app-mop-module.jpg')}
          realWidth={1199}
          realHeight={1200}
          caption="ROPVACNIC S1 — robot, companion app, and mop module, ready for first-time setup."
        />

        <SectionHeader title="What's in the Box" />
        <BulletList
          items={[
            'ROPVACNIC S1 robot vacuum cleaner',
            'Mop pad holder and mopping cloth',
            'Charging base + power adapter',
            'Removable water tank',
            'HEPA filter, side brushes, and cleaning brush',
            'Physical remote control + user manual',
          ]}
        />

        <SectionHeader title="Step-by-Step Setup" />
        <StepItem step={1} text="Place the charging base against a wall with clear space on both sides and directly in front. The robot needs an unobstructed approach path to dock reliably." />
        <StepItem step={2} text="Connect power and charge — plug the adapter into the base, then set the robot on it. Let it charge fully before the first run; the contacts are on the underside and self-align when docked." />
        <StepItem step={3} text="Download ROPVACNIC Smart from Google Play or the App Store, create an account, and follow the in-app prompts. It's the dedicated companion app — not a shared platform." />
        <StepItem step={4} text="Enter pairing mode — press and hold the power button for 5 seconds, then long-press power + HOME together for 5 seconds until the green light flashes rapidly." />
        <StepItem step={5} text="Connect to your 2.4 GHz network (not 5 GHz) and enter the password. If your router combines both bands under one name, split out a 2.4 GHz SSID for setup." />
        <StepItem step={6} text="Add the S1 in the app — it scans for the robot, then adds it to your device list. You're now ready to clean." />
        <StepItem step={7} text="Test all three controls: start a cycle from the app, press the remote's Clean button, and (if set up) try an Alexa or Google voice command. All three should work independently." />

        <SectionHeader title="Quick Reference" />
        <SpecTable
          rows={[
            { label: 'Suction power', value: '5200 Pa' },
            { label: 'Height / diameter', value: '2.99 in / 12 in' },
            { label: 'Battery', value: '4400 mAh' },
            { label: 'Auto-return', value: 'Below 20% battery' },
            { label: 'Wi-Fi', value: '2.4 GHz' },
            { label: 'MSRP', value: '$109.99' },
          ]}
        />

        <TipBox text="Charge first, run second. Give the S1 a full charge before its first cleaning cycle. It auto-returns to the base when the battery drops below 20%, but a topped-up start makes the first mapping/cleaning pass smoother." />

        <TipBox
          variant="warning"
          text="Pairing mistake to avoid: the most common error is tapping the buttons separately or too briefly. Hold power + HOME together for the full 5 seconds and watch for the green flash before proceeding. If it never flashes, restart the robot and try again."
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            If pairing still won't complete, the in-package app instruction sheet and the official walkthrough at a.smart321.com/ropvacnicsmart both cover the current sequence. Once you're connected, head to the app guide to set up modes, scheduling, and voice linking.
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
