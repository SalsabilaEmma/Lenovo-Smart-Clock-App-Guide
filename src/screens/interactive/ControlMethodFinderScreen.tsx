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
import BulletList from '../../components/BulletList';
import IdeaGridCard from '../../components/IdeaGridCard';
import GeneralHeroImage from '../../components/GeneralHeroImage';

const ID = 'control-method-finder';
const TITLE = 'Control Method Finder';
const SUBTITLE = 'App, remote, or voice? Pick what fits this moment';

interface Method {
  key: string;
  emoji: string;
  title: string;
  subtitle: string;
  resultTitle: string;
  best: string;
  why: string;
  how: string;
}

const METHODS: Method[] = [
  { key: 'app', emoji: '📱', title: 'Full scheduling & customization', subtitle: 'Modes, water stages, schedules, fine-tuning',
    resultTitle: 'Use the ROPVACNIC Smart app', best: 'Scheduling & customization',
    why: 'Full access to cleaning modes, water stages, scheduling and personalized intensity settings.',
    how: 'Download ROPVACNIC Smart (Android + iOS), log in, add the S1, then tap Start or set a schedule.' },
  { key: 'remote', emoji: '🎛️', title: 'Quick start without touching my phone', subtitle: 'One button, instant start/stop',
    resultTitle: 'Use the physical remote', best: 'Quick start, no phone',
    why: 'Press the Clean button for immediate start/stop without opening the app or unlocking your phone.',
    how: 'Point the remote at the robot and press the Clean button to start or stop cleaning instantly.' },
  { key: 'voice', emoji: '🗣️', title: 'Hands-free while I relax', subtitle: 'Just say a command out loud',
    resultTitle: 'Use Alexa or Google voice', best: 'Hands-free control',
    why: 'Compatible with Amazon Alexa and Google Assistant — say a command to start cleaning while you relax.',
    how: 'Link Alexa or Google Assistant in the app settings, then say "start the vacuum" from across the room.' },
];

const METHOD_COMPARE = [
  { emoji: '📱', title: 'ROPVACNIC Smart app', subtitle: 'Full access to cleaning modes, 4-stage water control, scheduling and personalized intensity — Android & iOS.' },
  { emoji: '🎛️', title: 'Physical remote', subtitle: 'Press the Clean button for immediate start/stop — no phone or app required, works at standard remote range.' },
  { emoji: '🗣️', title: 'Alexa & Google voice', subtitle: 'Link your assistant in the app settings once, then start a clean by speaking a command from across the room.' },
];

export default function ControlMethodFinderScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'ControlMethodFinder');

  const [selectedIndex, setSelectedIndex] = useState(0);
  const method = METHODS[selectedIndex];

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
          source={require('../../assets/images/gallery-content/ROPVACNIC5.jpg')}
          realWidth={1500}
          realHeight={1500}
          caption="Three independent ways to control the S1 — app, remote, and voice."
          zoomable={false}
        />

        <SectionHeader title="Three Ways, All Independent" />
        <BulletList
          items={[
            'App — full scheduling, modes and water stages.',
            'Remote — one-button Clean for instant start/stop.',
            'Voice — Alexa or Google for hands-free commands.',
            "You're never locked into one — switch freely.",
          ]}
        />

        <SectionHeader title="What's Your Priority Right Now?" />
        <IdeaGridCard
          items={METHODS.map((m, i) => ({
            emoji: m.emoji,
            title: m.title,
            subtitle: m.subtitle,
            onPress: () => setSelectedIndex(i),
          }))}
          selectedIndex={selectedIndex}
        />

        <View style={[s.resultHero, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={s.resultEmoji}>{method.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[s.resultTitle, { color: colors.text }]}>{method.resultTitle}</Text>
            <Text style={[s.resultSub, { color: colors.textSecondary }]}>Best for: {method.best}</Text>
          </View>
        </View>

        <SpecTable
          rows={[
            { label: 'Why this', value: method.why },
            { label: 'How to use', value: method.how },
          ]}
        />

        <TipBox variant="info" text="No need to choose one: all three methods work independently — use whichever fits the moment." />

        <SectionHeader title="Compare the Three Methods" />
        <IdeaGridCard items={METHOD_COMPARE} />

        <TipBox
          variant="info"
          text="Which one when? Use the app when you want schedules and fine control, the remote for one-touch spot cleans or when a guest doesn't have the app, and voice when your hands are full. They don't depend on each other — the robot keeps working even if the app is closed."
        />

        <SectionHeader title="Pro Tips for Using All Three" />
        <BulletList
          items={[
            'Set a schedule in the app once, then mostly forget it.',
            'Keep the remote handy near the door for quick runs.',
            'Link voice so anyone in the house can start a clean.',
            'Every method triggers the same robot — no conflicts.',
          ]}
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
  resultHero: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    borderRadius: 16, borderWidth: 1, padding: 18, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  resultEmoji: { fontSize: 36 },
  resultTitle: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
  resultSub: { fontSize: 13, lineHeight: 18 },
});
