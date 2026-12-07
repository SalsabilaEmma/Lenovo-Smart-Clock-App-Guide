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
import TakeawaysCard from '../../components/TakeawaysCard';
import GeneralHeroImage from '../../components/GeneralHeroImage';
import InlineBannerAd, { useInlineAdViewport } from '../../components/InlineBannerAd';
import { HERO_IMAGES, HERO_IMAGE_SIZE } from '../../constants/heroImages';

// Content source: src/assets/general/gen_02_the_2_4ghz_wi_fi_requirement_explained.html
const ID = "wifi-requirement-guide";
const TITLE = "The 2.4GHz Wi-Fi Requirement Explained";
const SUBTITLE = "Band, label and what to have ready";

export default function WifiRequirementGuideScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { isBookmarked, toggleBookmark } = useBookmark(ID, TITLE, SUBTITLE, "WifiRequirementGuide");
  const { Provider: AdViewport, scrollProps } = useInlineAdViewport();

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[s.header, { borderBottomColor: colors.cardBorder }]}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Back">
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[s.title, { color: colors.text }]} numberOfLines={1}>{TITLE}</Text>
        <TouchableOpacity style={s.bookmarkBtn} onPress={toggleBookmark} accessibilityRole="button" accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}>
          <Ionicons name={isBookmarked ? 'bookmark' : 'bookmark-outline'} size={22} color={colors.accentDark} />
        </TouchableOpacity>
      </View>
      {/* Each section below is a direct child of the ScrollView content so an inline
          banner can later be inserted between two sections. */}
      <AdViewport>
      <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false} {...scrollProps}>
        <GeneralHeroImage
          source={HERO_IMAGES.gen_02}
          realWidth={HERO_IMAGE_SIZE.width}
          realHeight={HERO_IMAGE_SIZE.height}
        />
        <Text style={[s.h1, { color: colors.text }]}>{TITLE}</Text>
        <Text style={[s.desc, { color: colors.textSecondary }]}>{SUBTITLE}</Text>

        <TakeawaysCard
          items={[
            "The Quick Start Guide says the WLAN network supports 2.4GHz only.",
            "The Amazon listing and the XDA review label the Wi-Fi as WiFi 5 (802.11 b/g/n).",
            "The listing names a standard; the guide names a band. Follow the guide.",
            "Have your Wi-Fi name, password and phone Bluetooth ready.",
          ]}
        />
        <View style={s.section}>
          <SectionHeader title={"What the sources say"} />
          <SpecTable
            rows={[
              { label: "Quick Start Guide", value: "WLAN network supports 2.4GHz only." },
              { label: "Amazon listing", value: "Connectivity: WiFi 5 802.11 b/g/n, Bluetooth 5.1." },
              { label: "XDA review", value: "Uses the same WiFi 5 (802.11 b/g/n) label." },
              { label: "Status", value: "The wording differs. For the band, use the Quick Start Guide." },
            ]}
          />
        </View>
        {/* One inline banner (reference rule): mid-content between two non-interactive blocks, not after the hero. */}
        <InlineBannerAd />
        <View style={s.section}>
          <SectionHeader title={"What to have ready"} />
          <BulletList
            icons={["checkmark-circle", "checkmark-circle", "checkmark-circle", "checkmark-circle"]}
            items={[
              "A 2.4GHz Wi-Fi network",
              "Your Wi-Fi name and password",
              "Bluetooth on for your phone or tablet",
              "An Amazon account for the Alexa app",
            ]}
          />
        </View>
        <TipBox variant="warning" text={"One owner reported that no Wi-Fi networks appeared during setup (retailer review). The cause was not established, so this guide does not name one."} />
      </ScrollView>
      </AdViewport>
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
  h1: { fontSize: 17, fontWeight: '700', marginTop: 8 },
  desc: { fontSize: 14, lineHeight: 22, marginBottom: 8 },
  section: { marginTop: 8 },
  proseCard: {
    borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 12,
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  proseText: { fontSize: 14, lineHeight: 21 },
  paraGap: { marginTop: 10 },
  note: { fontSize: 12, lineHeight: 18, marginBottom: 12 },
});
