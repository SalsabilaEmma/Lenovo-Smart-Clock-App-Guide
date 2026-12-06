import React, { useState } from 'react';
import { View, Image, StyleSheet, ImageSourcePropType, LayoutChangeEvent } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import ZoomableImage from './ZoomableImage';

const MAX_HEIGHT = 360;

export interface GeneralHeroImageProps {
  source: ImageSourcePropType;
  /** Real bundled pixel width of the image — used to compute the correct on-screen ratio. */
  realWidth: number;
  /** Real bundled pixel height of the image. */
  realHeight: number;
  caption?: string;
  /** false = plain static image, no tap-to-fullscreen/pinch/pan. Default true. */
  zoomable?: boolean;
}

/**
 * Shared hero image for general/ guide screens. Measures its own rendered
 * container width via onLayout (percentage-width alone let images overflow
 * on-device), then sizes itself from the image's REAL aspect ratio — never
 * a forced square — capped at MAX_HEIGHT so very tall portrait sources
 * shrink-to-fit instead of dominating the screen. Tapping opens
 * ZoomableImage's fullscreen pinch/pan viewer.
 */
export default function GeneralHeroImage({ source, realWidth, realHeight, caption, zoomable = true }: GeneralHeroImageProps) {
  const { colors } = useTheme();
  const [containerWidth, setContainerWidth] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0 && Math.round(w) !== Math.round(containerWidth)) setContainerWidth(w);
  };

  let displayWidth = containerWidth;
  let displayHeight = containerWidth * (realHeight / realWidth);
  if (displayHeight > MAX_HEIGHT) {
    displayHeight = MAX_HEIGHT;
    displayWidth = MAX_HEIGHT * (realWidth / realHeight);
  }

  return (
    <View
      style={[h.wrap, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
      onLayout={onLayout}
    >
      {containerWidth > 0 && (
        zoomable ? (
          <ZoomableImage
            source={source}
            style={{ width: displayWidth, height: displayHeight, borderRadius: 10 }}
            caption={caption}
          />
        ) : (
          <Image
            source={source}
            style={{ width: displayWidth, height: displayHeight, borderRadius: 10 }}
            resizeMode="cover"
          />
        )
      )}
    </View>
  );
}

const h = StyleSheet.create({
  wrap: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 8,
    marginVertical: 8,
    alignItems: 'center',
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
});
