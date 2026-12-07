import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, StyleSheet, Dimensions,
  TouchableOpacity, Modal, Image, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { withAlpha } from '../theme/colors';
import ImageViewerModal from '../components/ImageViewerModal';

const { width: W } = Dimensions.get('window');
const ITEM_W = (W - 48) / 2;

interface GalleryItem {
  id: string;
  image: any;
  title: string;
  subtitle: string;
}

// Order: front views first, then views of the top buttons, then the back
// (power adapter connector and microphone mute switch), then front + back pairs.
// Captions use only what the photo shows plus facts already in the guide content.
const ITEMS: GalleryItem[] = [
  { id: 'lenovo9', image: require('../assets/images/gallery-content/lenovo9.jpg'), title: 'Front display', subtitle: 'Blue-gray fabric clock with the display showing the day, the time, the temperature and a red microphone status icon.' },
  { id: 'lenovo8', image: require('../assets/images/gallery-content/lenovo8.jpg'), title: 'Microphones off', subtitle: 'The red microphone status icon on the display shows the microphones are turned off by the mute switch.' },
  { id: 'lenovo7', image: require('../assets/images/gallery-content/lenovo7.jpg'), title: 'Front from above', subtitle: 'Blue-gray fabric clock from above the front, with the four buttons on top and the Lenovo badge under the display.' },
  { id: 'lenovo6', image: require('../assets/images/gallery-content/lenovo6.jpg'), title: 'Top buttons', subtitle: 'The four buttons on top of the blue-gray fabric clock: alarm setup, action, volume up and volume down.' },
  { id: 'lenovo2', image: require('../assets/images/gallery-content/lenovo2.jpg'), title: 'Top buttons, red', subtitle: 'Red fabric clock from an angle, with the four top buttons and the power cable at the back.' },
  { id: 'lenovo4', image: require('../assets/images/gallery-content/lenovo4.jpg'), title: 'Power and mute', subtitle: 'Back of the red fabric clock with the power cable in the power adapter connector, next to the microphone mute switch.' },
  { id: 'lenovo5', image: require('../assets/images/gallery-content/lenovo5.jpg'), title: 'Back connector', subtitle: 'Back of the red fabric clock with the power adapter connector and the microphone mute switch.' },
  { id: 'lenovo1', image: require('../assets/images/gallery-content/lenovo1.jpg'), title: 'Front and back', subtitle: 'Red fabric clock front and back: the display shows the day and time, and the back has the power cable and mute switch.' },
  { id: 'lenovo3', image: require('../assets/images/gallery-content/lenovo3.jpg'), title: 'Red pair', subtitle: 'Red fabric clock seen from the front with the Lenovo badge, and from the back with the power cable plugged in.' },
  { id: 'lenovo10', image: require('../assets/images/gallery-content/lenovo10.jpg'), title: 'Blue-gray pair', subtitle: 'Blue-gray fabric clock seen from the front, and from the back with the four buttons on top.' },
];

function GalleryCard({ item, onPress }: { item: GalleryItem; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={[s.card, { backgroundColor: colors.card }]}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="imagebutton"
      accessibilityLabel={`${item.title}. ${item.subtitle}`}
    >
      <Image source={item.image} style={s.img} resizeMode="contain" />
      <View style={[s.cardOverlay, { backgroundColor: withAlpha(colors.overlay, 0.8) }]}>
        <Text style={[s.cardTitle, { color: colors.onOverlay }]} numberOfLines={1}>{item.title}</Text>
        <Text style={[s.cardSub, { color: withAlpha(colors.onOverlay, 0.8) }]} numberOfLines={1}>{item.subtitle}</Text>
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

      {/* -- Transparent Loading Overlay -- */}
      <Modal visible={galleryLoading} transparent animationType="fade" statusBarTranslucent>
        <View style={[s.loadingOverlay, { backgroundColor: withAlpha(colors.background, 0.816) }]}>
          <View style={[s.loadingBox, { backgroundColor: withAlpha(colors.card, 0.949), borderColor: withAlpha(colors.cardBorder, 0.502) }]}>
            <ActivityIndicator size="large" color={colors.accent} />
            <Text style={[s.loadingTitle, { color: colors.text }]}>Loading Gallery</Text>
            <Text style={[s.loadingSubtitle, { color: colors.textSecondary }]}>Preparing {ITEMS.length} photos...</Text>
          </View>
        </View>
      </Modal>

      {/* -- Fullscreen Viewer Modal -- */}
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
    // Photo caption scrim stays dark in both themes on purpose (text sits on the
    // photo): overlay at 80% alpha, set inline. onOverlay text passes 4.5:1 on it.
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  cardSub: {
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
