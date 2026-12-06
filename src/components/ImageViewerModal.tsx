import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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

export default function ImageViewerModal({ visible, images, startIndex, onClose }: Props) {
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
      <View style={s.overlay}>
        <TouchableOpacity style={s.closeBtn} onPress={onClose}>
          <Ionicons name="close" size={28} color="#fff" />
        </TouchableOpacity>

        {current && (
          <>
            <Image source={current.image} style={s.fullImg} resizeMode="contain" />
            <View style={s.viewerMeta}>
              <Text style={s.viewerTitle}>{current.title}</Text>
              {!!current.subtitle && <Text style={s.viewerCaption}>{current.subtitle}</Text>}
            </View>
          </>
        )}

        {images.length > 1 && (
          <>
            <TouchableOpacity
              style={[s.arrowBtn, s.arrowLeft, isFirst && s.arrowDisabled]}
              onPress={goPrev}
              disabled={isFirst}
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={28} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[s.arrowBtn, s.arrowRight, isLast && s.arrowDisabled]}
              onPress={goNext}
              disabled={isLast}
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-forward" size={28} color="#fff" />
            </TouchableOpacity>

            <Text style={s.counter}>{index + 1} / {images.length}</Text>
          </>
        )}
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImg: { width: W, height: H * 0.65 },
  closeBtn: {
    position: 'absolute', top: 56, right: 20,
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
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
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  viewerCaption: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  arrowBtn: {
    position: 'absolute',
    top: '50%',
    backgroundColor: 'rgba(0,0,0,0.4)',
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
    color: 'rgba(255,255,255,0.4)',
    fontSize: 13,
  },
});
