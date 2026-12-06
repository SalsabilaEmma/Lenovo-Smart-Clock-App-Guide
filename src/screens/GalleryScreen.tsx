import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, StyleSheet, Dimensions,
  TouchableOpacity, Modal, Image, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import ImageViewerModal from '../components/ImageViewerModal';

const { width: W } = Dimensions.get('window');
const ITEM_W = (W - 48) / 2;

interface GalleryItem {
  id: string;
  image: any;
  title: string;
  subtitle: string;
}

const ITEMS: GalleryItem[] = [
  { id: '1', image: require('../assets/images/gallery-content/ROPVACNIC1.jpg'), title: 'S1 Robot, App & Mop Module', subtitle: 'The ROPVACNIC S1 with its companion app and removable mop/water module — vacuum and mop in one combo' },
  { id: '2', image: require('../assets/images/gallery-content/ROPVACNIC2.jpg'), title: 'Smart Obstacle Sensing', subtitle: 'Sensor-guided navigation steers around cords, slippers, and clutter on its way through the room' },
  { id: '3', image: require('../assets/images/gallery-content/ROPVACNIC3.jpg'), title: '5200 Pa Suction Power', subtitle: 'Peak suction lifts dust, hair, crumbs, and larger debris in a single pass' },
  { id: '4', image: require('../assets/images/gallery-content/ROPVACNIC4.jpg'), title: 'Slim 2.99" Profile', subtitle: 'An ultra-slim body reaches the dust that collects under beds and low furniture' },
  { id: '5', image: require('../assets/images/gallery-content/ROPVACNIC5.jpg'), title: 'Hands-Free Voice Control', subtitle: 'Start a clean with a spoken command through Amazon Alexa or Google Assistant' },
  { id: '6', image: require('../assets/images/gallery-content/ROPVACNIC6.jpg'), title: 'Vacuum + Mop, One Pass', subtitle: 'Electronically controlled, multi-stage water release — vacuums and mops at the same time' },
];

function GalleryCard({ item, onPress }: { item: GalleryItem; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity style={[s.card, { backgroundColor: colors.card }]} onPress={onPress} activeOpacity={0.85}>
      <Image source={item.image} style={s.img} resizeMode="contain" />
      <View style={s.cardOverlay}>
        <Text style={s.cardTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={s.cardSub} numberOfLines={1}>{item.subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function GalleryScreen() {
  const { colors } = useTheme();
  const isFocused = useIsFocused();
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [galleryLoading, setGalleryLoading] = useState(false);

  useEffect(() => {
    if (!isFocused) return;
    setGalleryLoading(true);
    const timer = setTimeout(() => setGalleryLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [isFocused]);

  const openViewer = (index: number) => setViewerIndex(index);
  const closeViewer = () => setViewerIndex(null);

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[s.header, { borderBottomColor: colors.cardBorder }]}>
        <Text style={[s.headerTitle, { color: colors.text }]}>Photo Gallery</Text>
      </View>

      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item, index }) => (
          <GalleryCard item={item} onPress={() => openViewer(index)} />
        )}
        contentContainerStyle={s.grid}
        columnWrapperStyle={s.row}
        showsVerticalScrollIndicator={false}
      />

      {/* ── Transparent Loading Overlay ── */}
      <Modal visible={galleryLoading} transparent animationType="fade" statusBarTranslucent>
        <View style={[s.loadingOverlay, { backgroundColor: `${colors.background}D0` }]}>
          <View style={[s.loadingBox, { backgroundColor: `${colors.card}F2`, borderColor: `${colors.cardBorder}80` }]}>
            <ActivityIndicator size="large" color={colors.accent} />
            <Text style={[s.loadingTitle, { color: colors.text }]}>Loading Gallery</Text>
            <Text style={[s.loadingSubtitle, { color: colors.textSecondary }]}>Preparing {ITEMS.length} photos...</Text>
          </View>
        </View>
      </Modal>

      {/* ── Fullscreen Viewer Modal ── */}
      <ImageViewerModal
        visible={viewerIndex !== null}
        images={ITEMS}
        startIndex={viewerIndex ?? 0}
        onClose={closeViewer}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1 },
  headerTitle: { fontSize: 22, fontWeight: 'bold' },
  grid: { padding: 12, paddingBottom: 70 },
  row: { justifyContent: 'space-between', marginBottom: 0 },
  // Gallery card
  card: {
    flex: 1,
    margin: 6,
    borderRadius: 12,
    overflow: 'hidden',
    aspectRatio: 4 / 5,
  },
  img: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  cardSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    marginTop: 2,
  },
  // Loading overlay
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingBox: {
    borderRadius: 20,
    paddingVertical: 32,
    paddingHorizontal: 40,
    alignItems: 'center',
    borderWidth: 1,
  },
  loadingTitle: { fontSize: 17, fontWeight: '700', marginTop: 16 },
  loadingSubtitle: { fontSize: 14, marginTop: 6 },
});
