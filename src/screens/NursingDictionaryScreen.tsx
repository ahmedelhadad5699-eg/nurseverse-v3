/**
 * TEMPORARY STUB (PR3): the original Nursing Audio Dictionary screen was never committed
 * to git. This honest placeholder keeps the route and the back button working until the
 * original is restored on main. It shows no fake terms or audio.
 */
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONT_SIZE, SPACING } from '../theme';

export default function NursingDictionaryScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.wrap}>
      <Text style={styles.title} accessibilityRole="header">
        قاموس التمريض الصوتي
      </Text>
      <Text style={styles.body}>القاموس غير متاح حالياً. هيرجع قريب.</Text>
      <Pressable
        style={styles.button}
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        accessibilityLabel="رجوع"
      >
        <Text style={styles.buttonText}>رجوع</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  body: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  button: {
    minHeight: 48,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cyan,
  },
  buttonText: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '600' },
});
