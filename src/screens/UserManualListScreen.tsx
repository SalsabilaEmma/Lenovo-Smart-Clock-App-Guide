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

export const MANUAL_ITEMS: ManualItem[] = [
  {
    id: 'what-comes-in-the-box',
    title: 'What Comes in the Box',
    subtitle: 'Clock, guide and adapter',
    htmlFile: 'man_01_what_comes_in_the_box.html',
    thumbnail: require('../assets/images/gallery-content/lenovo10.jpg'),
  },
  {
    id: 'parts-and-buttons-overview',
    title: 'Parts and Buttons Overview',
    subtitle: 'Ten numbered parts',
    htmlFile: 'man_02_parts_and_buttons_overview.html',
    thumbnail: require('../assets/images/gallery-content/lenovo6.jpg'),
  },
  {
    id: 'plugging-in-and-starting-setup',
    title: 'Plugging In and Starting Setup',
    subtitle: 'Adapter, two buttons, orange light',
    htmlFile: 'man_03_plugging_in_and_starting_setup.html',
    thumbnail: require('../assets/images/gallery-content/lenovo1.jpg'),
  },
  {
    id: 'connecting-through-the-alexa-app',
    title: 'Connecting Through the Alexa App',
    subtitle: 'Bluetooth, sign in, Add Device, Clock',
    htmlFile: 'man_04_connecting_through_the_alexa_app.html',
    thumbnail: require('../assets/images/gallery-content/lenovo7.jpg'),
  },
  {
    id: 'setting-checking-and-deleting-alarms',
    title: 'Setting, Checking and Deleting Alarms',
    subtitle: 'Short press, hold, confirm',
    htmlFile: 'man_05_setting_checking_and_deleting_alarms.html',
    thumbnail: require('../assets/images/gallery-content/lenovo2.jpg'),
  },
  {
    id: 'talking-to-alexa-and-using-mic-mute',
    title: 'Talking to Alexa and Using Mic Mute',
    subtitle: 'Action button, blue light, mute switch',
    htmlFile: 'man_06_talking_to_alexa_and_using_mic_mute.html',
    thumbnail: require('../assets/images/gallery-content/lenovo4.jpg'),
  },
  {
    id: 'wi-fi-setup-mode-and-factory-reset',
    title: 'Wi-Fi Setup Mode and Factory Reset',
    subtitle: 'Two button combos with hold times',
    htmlFile: 'man_07_wi_fi_setup_mode_and_factory_reset.html',
    thumbnail: require('../assets/images/gallery-content/lenovo9.jpg'),
  },
  {
    id: 'safety-care-and-warranty-info',
    title: 'Safety, Care and Warranty Info',
    subtitle: 'Safety notes and warranty lookup',
    htmlFile: 'man_08_safety_care_and_warranty_info.html',
    thumbnail: require('../assets/images/gallery-content/lenovo8.jpg'),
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
