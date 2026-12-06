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
import StepItem from '../../components/StepItem';
import IdeaGridCard from '../../components/IdeaGridCard';
import GeneralHeroImage from '../../components/GeneralHeroImage';

const ID = 'connection-troubleshooter';
const TITLE = 'Connection Troubleshooter';
const SUBTITLE = "Pick the symptom you're seeing and get the exact fix for your S1's Wi-Fi setup";

interface Symptom {
  key: string;
  emoji: string;
  title: string;
  subtitle: string;
  fixTitle: string;
  steps: string[];
}

const SYMPTOMS: Symptom[] = [
  {
    key: 'pairing', emoji: '💡', title: "Pairing won't flash green", subtitle: 'The green light never flashes when I hold the buttons',
    fixTitle: 'Fix the pairing sequence',
    steps: [
      'Press and hold the power button for 5 seconds to power the robot on first.',
      'Then long-press BOTH the power and HOME buttons together for the full 5 seconds.',
      'Watch for the green light to flash — that means network mode is active and the app can now find it.',
    ],
  },
  {
    key: 'appfind', emoji: '📱', title: "App can't find the robot", subtitle: "ROPVACNIC Smart doesn't show the S1",
    fixTitle: 'Help the app find the robot',
    steps: [
      'Confirm your phone is on 2.4GHz Wi-Fi specifically — not 5GHz. The S1 is 2.4GHz-focused.',
      'Fully close and restart the ROPVACNIC Smart app.',
      'Re-run the pairing sequence (power 5s, then power + HOME together 5s) and retry.',
    ],
  },
  {
    key: 'wifi', emoji: '📶', title: 'Wi-Fi keeps failing', subtitle: 'Connection drops during setup',
    fixTitle: 'Stop Wi-Fi from dropping',
    steps: [
      'Check your router — if it combines 2.4GHz and 5GHz under one network name, the S1 may get confused.',
      'Create a separate 2.4GHz SSID specifically for setup.',
      'Reconnect your phone to that 2.4GHz network and add the robot again.',
    ],
  },
];

export default function ConnectionTroubleshooterScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'ConnectionTroubleshooter');

  const [selectedIndex, setSelectedIndex] = useState(0);
  const symptom = SYMPTOMS[selectedIndex];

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
        <View style={[s.badge, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
          <Text style={[s.badgeText, { color: colors.accent }]}>DECISION TREE</Text>
        </View>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <GeneralHeroImage
          source={require('../../assets/images/gallery-content/ROPVACNIC6.jpg')}
          realWidth={679}
          realHeight={679}
          caption="2.4GHz Wi-Fi, phone, and robot pairing — the three pieces most setup issues trace back to."
          zoomable={false}
        />

        <SectionHeader title="Before You Start" />
        <BulletList
          items={[
            'The S1 connects on 2.4GHz Wi-Fi only.',
            'Pairing = power 5s, then power + HOME together 5s.',
            'The green light flashing means network mode is active.',
            'Official help lives at a.smart321.com/ropvacnicsmart.',
          ]}
        />

        <SectionHeader title="1 · What's Going Wrong?" />
        <IdeaGridCard
          items={SYMPTOMS.map((sym, i) => ({
            emoji: sym.emoji,
            title: sym.title,
            subtitle: sym.subtitle,
            onPress: () => setSelectedIndex(i),
          }))}
          selectedIndex={selectedIndex}
        />

        <SectionHeader title={symptom.fixTitle} />
        {symptom.steps.map((step, i) => (
          <StepItem key={i} step={i + 1} text={step} />
        ))}
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Still stuck? See the in-package APP Instruction sheet or visit a.smart321.com/ropvacnicsmart for the official setup walkthrough.
          </Text>
        </View>

        <TipBox
          variant="info"
          text="The green light is your signal. A flashing green light means the S1 has entered network mode and is ready to pair. If it never appears, go back to the pairing sequence and hold both buttons together for the full 5 seconds — pressing them separately or too briefly is the most common cause of a failed setup."
        />

        <SectionHeader title="Full Pairing Sequence" />
        <StepItem step={1} text="Press and hold the power button for 5 seconds to power the robot on." />
        <StepItem step={2} text="Long-press power + HOME together for 5 seconds until the green light flashes." />
        <StepItem step={3} text="Connect your phone to the 2.4GHz Wi-Fi network." />
        <StepItem step={4} text="Add the S1 robot in the ROPVACNIC Smart app." />

        <TipBox
          variant="info"
          text="2.4GHz, not 5GHz. The S1 is a 2.4GHz-only device. If your phone is on a 5GHz network during setup, the robot and phone can't see each other — switch the phone to 2.4GHz, or create a dedicated 2.4GHz SSID, before retrying."
        />

        <SectionHeader title="Quick Diagnosis at a Glance" />
        <BulletList
          items={[
            'No green flash → redo power + HOME together for 5s.',
            'App can\'t see it → phone must be on 2.4GHz.',
            'Wi-Fi drops → split 2.4GHz into its own SSID.',
            'All three fixed → re-run the pairing sequence.',
          ]}
        />

        <SectionHeader title="Verify It Worked" />
        <BulletList
          items={[
            'Tap Start in the app and watch the S1 respond.',
            'Press the remote Clean button as a backup test.',
            'Try a voice command if you linked Alexa or Google.',
            'Confirm the robot shows "online" on the app home screen.',
          ]}
        />

        <TipBox
          variant="info"
          text="One more thing: if the S1 pairs but the app still won't control it, check that the robot isn't too far from the router — a weak 2.4GHz signal at the far edge of your home can cause dropouts even after a successful setup. Moving the base closer to the router during first-time setup usually fixes it."
        />

        <TipBox
          variant="info"
          text={'Make sure it\'s the right app. "ROPVACNIC Smart" is a free download on both Google Play and the Apple App Store. Be careful to install the ROPVACNIC app specifically — not a similarly named generic robot-vacuum app — before you start pairing, or the S1 won\'t show up.'}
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
  badge: { alignSelf: 'flex-start', borderRadius: 100, borderWidth: 1, paddingVertical: 4, paddingHorizontal: 12, marginBottom: 10 },
  badgeText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.6 },
  desc: { fontSize: 14, lineHeight: 22, marginBottom: 16 },
  proseCard: {
    borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  proseText: { fontSize: 14, lineHeight: 21 },
});
