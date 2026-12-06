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
import StepItem from '../../components/StepItem';
import GeneralHeroImage from '../../components/GeneralHeroImage';

const ID = 'troubleshooting-guide';
const TITLE = 'Troubleshooting';
const SUBTITLE = 'Wi-Fi, stuck robot, auto-return, and mop leaks';

export default function TroubleshootingGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, 'TroubleshootingGuide');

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
            "App won't connect? It's almost always the 2.4 GHz Wi-Fi band — verify your phone is on it, not 5 GHz.",
            'Getting stuck on rugs, cords, or thresholds is expected budget-tier behavior — clear the floor first.',
            'Auto-return not triggering? Check the base is powered and the path to it is clear.',
            'Mop leaking? Confirm the tank is seated, sealed, and not overfilled past its marked line.',
          ]}
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Most S1 issues boil down to four things — Wi-Fi band, floor clutter, base placement, or water tank seating. None are defects; they're standard budget-robot behaviors with straightforward fixes. Here's how to handle each.
          </Text>
        </View>

        <GeneralHeroImage
          source={require('../../assets/images/general/07_sensing-system-obstacles.jpg')}
          realWidth={1200}
          realHeight={1200}
          caption="The advanced sensing system — relevant when troubleshooting a robot that gets stuck."
        />

        <SectionHeader title="Won't Connect to ROPVACNIC Smart" />
        <StepItem step={1} text="Confirm 2.4 GHz Wi-Fi — make sure your phone is on the 2.4 GHz band, not 5 GHz. The S1 is 2.4 GHz-focused." />
        <StepItem step={2} text="Repeat the pairing sequence — hold power for 5 seconds, then power + HOME together for 5 seconds until the green light flashes rapidly." />
        <StepItem step={3} text="Restart the app and retry — close ROPVACNIC Smart completely, reopen it, and attempt to add the robot again." />
        <StepItem step={4} text="Split your router bands — if your router merges 2.4 GHz and 5 GHz under one network name, create a separate 2.4 GHz SSID specifically for setup." />

        <SectionHeader title="Robot Gets Stuck on Rugs, Cords, or Thresholds" />
        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            This is expected budget-tier behavior, not a fault. Thick or high-pile rugs, loose cords, toy clutter, and raised thresholds all trip up simpler navigation. The fix is prevention:
          </Text>
        </View>
        <BulletList
          items={[
            'Pick up cords and small objects before each session — the #1 jam cause.',
            'For persistent problem areas, consider physically blocking access if the app doesn\'t offer no-go zones.',
          ]}
        />

        <SectionHeader title="Auto-Return to Base Not Triggering" />
        <BulletList
          items={[
            'Confirm the charging base is powered on and the adapter is plugged in.',
            "Check that the robot's path to the base isn't blocked — clear the approach area.",
            'Make sure the base sits against a wall with clear space on the sides and front.',
          ]}
        />

        <SectionHeader title="Mop Leaking or Water Tank Issues" />
        <BulletList
          items={[
            'Confirm the water tank is properly seated and sealed.',
            'Check for cracks or damage if leaking persists.',
            "Don't overfill beyond the tank's marked capacity.",
          ]}
        />

        <TipBox text="Persistent connection problems? Refer to the in-package app instruction sheet or visit a.smart321.com/ropvacnicsmart for the current official setup walkthrough." />

        <TipBox
          variant="warning"
          text="Set expectations first. If the robot keeps getting stuck on thick rugs or raised thresholds, that's the price-tier trade-off at $109.99 — not something a reset will fix. Clear the floor or block off those areas, and it'll run reliably on the surfaces it's built for."
        />

        <View style={[s.proseCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[s.proseText, { color: colors.textSecondary }]}>
            Work through these checks in order and the vast majority of S1 issues resolve in minutes. For anything hardware-related that persists — a cracked tank or a failing battery — reach out to the seller or ROPVACNIC support with your order details.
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
