import React, { useState } from 'react';
import {
  View, Image, Modal, TouchableOpacity, Text, StyleSheet,
  ImageSourcePropType, Dimensions,
} from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { withAlpha } from '../theme/colors';

const { width: W, height: H } = Dimensions.get('window');

interface Props {
  source: ImageSourcePropType;
  style?: object;
  caption?: string;
}

// The fullscreen photo viewer stays dark in both themes on purpose (photo on black);
// overlay / onOverlay are the same in both palettes.
export default function ZoomableImage({ source, style, caption }: Props) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const savedTx = useSharedValue(0);
  const savedTy = useSharedValue(0);

  const reset = () => {
    scale.value = withTiming(1);
    savedScale.value = 1;
    tx.value = withTiming(0);
    ty.value = withTiming(0);
    savedTx.value = 0;
    savedTy.value = 0;
  };

  const pinch = Gesture.Pinch()
    .onUpdate((e) => { scale.value = Math.max(1, Math.min(savedScale.value * e.scale, 5)); })
    .onEnd(() => { savedScale.value = scale.value; });

  const pan = Gesture.Pan()
    .onUpdate((e) => { tx.value = savedTx.value + e.translationX; ty.value = savedTy.value + e.translationY; })
    .onEnd(() => { savedTx.value = tx.value; savedTy.value = ty.value; });

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value }, { translateY: ty.value }, { scale: scale.value }],
  }));

  const handleClose = () => { reset(); setOpen(false); };

  const composed = Gesture.Simultaneous(pinch, pan);
  const tapToClose = Gesture.Tap().onEnd(() => { handleClose(); });

  return (
    <>
      <TouchableOpacity
        onPress={() => setOpen(true)}
        activeOpacity={0.9}
        accessibilityRole="imagebutton"
        accessibilityLabel={caption ? `Open photo full screen. ${caption}` : 'Open photo full screen'}
      >
        <Image source={source} style={style} resizeMode="cover" />
      </TouchableOpacity>
      <Modal visible={open} transparent statusBarTranslucent animationType="fade">
        <GestureHandlerRootView style={styles.flex}>
          <GestureDetector gesture={tapToClose}>
            <View style={[styles.overlay, { backgroundColor: withAlpha(colors.overlay, 0.95) }]}>
              <GestureDetector gesture={composed}>
                <Animated.View style={[styles.imgWrapper, animStyle]}>
                  <Image source={source} style={styles.fullImg} resizeMode="contain" />
                </Animated.View>
              </GestureDetector>
              <TouchableOpacity
                style={[styles.closeBtn, { backgroundColor: withAlpha(colors.onOverlay, 0.15) }]}
                onPress={handleClose}
                accessibilityRole="button"
                accessibilityLabel="Close photo"
              >
                <Ionicons name="close" size={28} color={colors.onOverlay} />
              </TouchableOpacity>
              <Text style={[styles.hint, { color: withAlpha(colors.onOverlay, 0.55) }]}>{'Tap outside or \u{00D7} to close'}</Text>
              {caption ? <Text style={[styles.caption, { color: withAlpha(colors.onOverlay, 0.75) }]}>{caption}</Text> : null}
            </View>
          </GestureDetector>
        </GestureHandlerRootView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imgWrapper: { width: W, height: H * 0.75, justifyContent: 'center', alignItems: 'center' },
  fullImg: { width: W, height: H * 0.75 },
  closeBtn: { position: 'absolute', top: 56, right: 20, width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  hint: { position: 'absolute', bottom: 90, fontSize: 12 },
  caption: { position: 'absolute', bottom: 60, fontSize: 14, paddingHorizontal: 24, textAlign: 'center' },
});
