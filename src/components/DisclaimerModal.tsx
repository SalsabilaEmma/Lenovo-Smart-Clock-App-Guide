import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

interface Props {
  visible: boolean;
  onAccept: () => void;
}

export default function DisclaimerModal({ visible, onAccept }: Props) {
  const { colors } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Ionicons name="information-circle-outline" size={56} color={colors.accent} style={styles.icon} />
          <Text style={[styles.title, { color: colors.text }]}>Before You Start</Text>
          <Text style={[styles.body, { color: colors.textSecondary }]}>
            This is an independent, unofficial guide for educational purposes, made for fans and
            enthusiasts. Not affiliated with or endorsed by ROPVACNIC.
          </Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.accent }]}
            onPress={onAccept}
            activeOpacity={0.85}
          >
            <Text style={[styles.buttonText, { color: colors.background }]}>I Understand — Let's Go</Text>
          </TouchableOpacity>
          <Text style={[styles.subtext, { color: colors.textMuted }]}>This notice will not appear again</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
  },
  icon: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 14, textAlign: 'center' },
  body: { fontSize: 15, textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  button: {
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignSelf: 'stretch',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: { fontWeight: 'bold', fontSize: 16 },
  subtext: { fontSize: 12 },
});
