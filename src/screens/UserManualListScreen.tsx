import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, ImageSourcePropType,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../context/ThemeContext';
import { useAd } from '../context/AdContext';
import { HomeStackParamList } from '../navigation/types';
import NativeAdComponent from '../components/NativeAdComponent';
import { PRODUCT_CONFIG } from '../config/product.config';

type Nav = NativeStackNavigationProp<HomeStackParamList, 'UserManualList'>;

interface ManualItem {
  id: string;
  title: string;
  subtitle: string;
  htmlFile: string;
  thumbnail: ImageSourcePropType;
}

const MANUAL_ITEMS: ManualItem[] = [
  {
    id: 'in-the-box',
    title: "What's in the Box",
    subtitle: 'Robot, mop module, and companion app — the full unboxing list',
    htmlFile: '01_manual_in_the_box.html',
    thumbnail: require('../assets/images/manual/01_in-the-box.jpg'),
  },
  {
    id: 'hardware-overview',
    title: 'Hardware Overview',
    subtitle: 'The sensor array, body layout, and what each part does',
    htmlFile: '02_manual_hardware_overview.html',
    thumbnail: require('../assets/images/manual/02_hardware-overview.jpg'),
  },
  {
    id: 'button-reference',
    title: 'Button Reference',
    subtitle: 'Power, Wi-Fi, and HOME — every physical button explained',
    htmlFile: '03_manual_button_reference.html',
    thumbnail: require('../../assets/icon.png'),
  },
  {
    id: 'charging-base',
    title: 'Charging Base',
    subtitle: 'Placement, docking, and auto-return behavior',
    htmlFile: '04_manual_charging_base.html',
    thumbnail: require('../assets/images/manual/04_charging-base.jpg'),
  },
  {
    id: 'cleaning-modes',
    title: 'Cleaning Modes',
    subtitle: 'Suction levels and personalized intensity, explained',
    htmlFile: '05_manual_cleaning_modes.html',
    thumbnail: require('../assets/images/manual/05_cleaning-modes.jpg'),
  },
  {
    id: 'mop-system',
    title: 'Mop System',
    subtitle: 'The 4-stage electronically controlled water release',
    htmlFile: '06_manual_mop_system.html',
    thumbnail: require('../assets/images/manual/06_mop-system.jpg'),
  },
  {
    id: 'connectivity',
    title: 'Connectivity',
    subtitle: 'App, 2.4GHz Wi-Fi, and voice assistant setup',
    htmlFile: '07_manual_connectivity.html',
    thumbnail: require('../assets/images/manual/07_connectivity.jpg'),
  },
  {
    id: 'care-maintenance',
    title: 'Care & Maintenance',
    subtitle: 'Filter, brushes, and mop cloth upkeep routine',
    htmlFile: '08_manual_care_maintenance.html',
    thumbnail: require('../assets/images/manual/08_care-maintenance.jpg'),
  },
];

export default function UserManualListScreen() {
  const navigation = useNavigation<Nav>();
  const { colors } = useTheme();
  const { recordTap } = useAd();

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* TopBar */}
      <View style={[s.header, { borderBottomColor: colors.cardBorder }]}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={s.headerCenter}>
          <Text style={[s.headerTitle, { color: colors.text }]}>User Manual</Text>
          <Text style={[s.headerSub, { color: colors.textMuted }]}>{PRODUCT_CONFIG.shortName}</Text>
        </View>
        <View style={s.headerRight} />
      </View>

      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[s.sectionLabel, { color: colors.textSecondary }]}>SELECT A TOPIC</Text>

        {MANUAL_ITEMS.map((item, index) => (
          <React.Fragment key={item.id}>
            <TouchableOpacity
              style={[s.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
              onPress={() => { recordTap(); navigation.navigate('UserManualDetail', { id: item.id, htmlFile: item.htmlFile, title: item.title }); }}
              activeOpacity={0.75}
            >
              <Image
                source={item.thumbnail}
                style={s.thumbnail}
                resizeMode="cover"
              />
              <View style={s.cardBody}>
                <Text style={[s.cardTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[s.cardSub, { color: colors.textSecondary }]}>{item.subtitle}</Text>
              </View>
            </TouchableOpacity>
            {/* {index === 2 && (
              <View style={s.adBlock}>
                <View style={s.adLabelRow}>
                  <Text style={[s.adLabelText, { color: colors.textMuted }]}>Advertisement</Text>
                  <View style={[s.adLabelLine, { backgroundColor: colors.cardBorder }]} />
                </View>
                <NativeAdComponent variant="banner" />
              </View>
            )} */}
          </React.Fragment>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1,
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: { fontSize: 19, fontWeight: '700' },
  headerSub: { fontSize: 14, marginTop: 1 },
  headerRight: { width: 40 },
  scroll: { flex: 1 },
  content: { padding: 16 },
  sectionLabel: {
    fontFamily: 'monospace', fontSize: 11, letterSpacing: 2,
    textTransform: 'uppercase', marginBottom: 14,
  },
  card: {
    borderRadius: 16, borderWidth: 1,
    marginBottom: 16, overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: 14,
  },
  cardTitle: { fontSize: 17, fontWeight: '700' },
  cardSub: { fontSize: 14, marginTop: 4, lineHeight: 18 },
  adBlock: { marginVertical: 8 },
  adLabelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  adLabelText: { fontFamily: 'monospace', fontSize: 9, letterSpacing: 2 },
  adLabelLine: { flex: 1, height: 1, marginLeft: 8 },
});
