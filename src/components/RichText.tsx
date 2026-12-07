import React from 'react';
import { Text, StyleSheet, StyleProp, TextStyle } from 'react-native';

/**
 * Inline text with bold parts, built from a segment array in code (no HTML is
 * parsed at runtime). A plain string is normal text, { b: '...' } is bold.
 * Example: ['Press ', { b: 'volume up' }, ' to save.']
 */
export type RichSegment = string | { b: string };

/** Returns the segments as Text children, for components that take a ReactNode text prop. */
export function renderRich(segments: RichSegment[]): React.ReactNode {
  return segments.map((seg, i) =>
    typeof seg === 'string' ? seg : (
      <Text key={i} style={s.bold}>{seg.b}</Text>
    )
  );
}

/** Plain text of the segments, for accessibility labels. */
export function richToPlain(segments: RichSegment[]): string {
  return segments.map((seg) => (typeof seg === 'string' ? seg : seg.b)).join('');
}

interface Props {
  segments: RichSegment[];
  style?: StyleProp<TextStyle>;
}

export default function RichText({ segments, style }: Props) {
  return <Text style={style}>{renderRich(segments)}</Text>;
}

const s = StyleSheet.create({
  bold: { fontWeight: '700' },
});
