import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { withAlpha } from '../theme/colors';

const { width: W, height: H } = Dimensions.get('window');

export interface ViewerItem {
  image: any;
  title: string;
  subtitle?: string;
}

interface Props {
  visible: boolean;
  images: ViewerItem[];
  startIndex: number;
  onClose: () => void;
}

// The photo viewer stays dark in both themes on purpose (photo on black);
// overlay / onOverlay are the same in both palettes.
export default function ImageViewerModal({ visible, images, startIndex, onClose }: Props) {
  const { colors } = useTheme();
  const onOverlay = colors.onOverlay;
  const [index, setIndex] = useState(startIndex);

  useEffect(() => {
    if (visible) setIndex(startIndex);
  }, [visible, startIndex]);

  const isFirst = index === 0;
  const isLast = index === images.length - 1;
  const current = images[index];

  const goPrev = () => { if (!isFirst) setIndex(index - 1); };
  const goNext = () => { if (!isLast) setIndex(index + 1); };

  return (
    <Modal visible={visible} transparent statusBarTranslucent animationType="fade" onRequestClose={onClose}>
      <View style={[s.overlay, { backgroundColor: withAlpha(colors.overlay, 0.95) }]}>
        <TouchableOpacity
          style={[s.closeBtn, { backgroundColor: withAlpha(onOverlay, 0.15) }]}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close photo viewer"
        >
          <Ionicons name="close" size={28} color={onOverlay} />
        </TouchableOpacity>

        {current && (
          <>
            <Image source={current.image} style={s.fullImg} resizeMode="contain" />
            <View style={s.viewerMeta}>
              <Text style={[s.viewerTitle, { color: onOverlay }]}>{current.title}</Text>
              {!!current.subtitle && <Text style={[s.viewerCaption, { color: withAlpha(onOverlay, 0.65) }]}>{current.subtitle}</Text>}
            </View>
          </>
        )}

        {images.length > 1 && (
          <>
            <TouchableOpacity
              style={[s.arrowBtn, s.arrowLeft, { backgroundColor: withAlpha(colors.overlay, 0.4) }, isFirst && s.arrowDisabled]}
              onPress={goPrev}
              disabled={isFirst}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Previous photo"
              accessibilityState={{ disabled: isFirst }}
            >
              <Ionicons name="chevron-back" size={28} color={onOverlay} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[s.arrowBtn, s.arrowRight, { backgroundColor: withAlpha(colors.overlay, 0.4) }, isLast && s.arrowDisabled]}
              onPress={goNext}
              disabled={isLast}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Next photo"
              accessibilityState={{ disabled: isLast }}
            >
              <Ionicons name="chevron-forward" size={28} color={onOverlay} />
            </TouchableOpacity>

            <Text style={[s.counter, { color: withAlpha(onOverlay, 0.55) }]}>{index + 1} / {images.length}</Text>
          </>
        )}
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImg: { width: W, height: H * 0.65 },
  closeBtn: {
    position: 'absolute', top: 56, right: 20,
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
    zIndex: 10,
  },
  viewerMeta: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  viewerTitle: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  viewerCaption: {
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  arrowBtn: {
    position: 'absolute',
    top: '50%',
    borderRadius: 20,
    padding: 8,
    marginTop: -22,
    zIndex: 10,
  },
  arrowLeft: { left: 16 },
  arrowRight: { right: 16 },
  arrowDisabled: { opacity: 0.25 },
  counter: {
    position: 'absolute', bottom: 52,
    fontSize: 13,
  },
});
