import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING } from '../theme';

/**
 * NurseVerse V3 logo lockup, as in the auth references:
 * a cyan heart with a cross, "NurseVerse V3" (Verse in cyan) and
 * "GLOBAL NURSING EDUCATION" underneath. The reference's glowing
 * heart-and-globe artwork has no image asset in the repo, so the
 * mark is drawn with text/borders in the same navy + cyan language.
 */
export default function AuthHeader({ compact }: { compact?: boolean }) {
  return (
    <View style={[styles.root, compact ? styles.rootCompact : null]}>
      <View style={styles.logoRow}>
        <View style={styles.mark}>
          <Text style={styles.markText}>✚</Text>
        </View>
        <View>
          <Text style={styles.wordmark}>
            Nurse<Text style={styles.wordmarkCyan}>Verse</Text>{' '}
            <Text style={styles.wordmarkV}>V3</Text>
          </Text>
          <Text style={styles.tagline}>GLOBAL NURSING EDUCATION</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    paddingTop: SPACING.xxl,
    paddingBottom: SPACING.md,
  },
  rootCompact: {
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mark: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  markText: {
    color: COLORS.cyan,
    fontSize: 28,
    fontWeight: '800',
  },
  wordmark: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: '800',
  },
  wordmarkCyan: {
    color: COLORS.cyan,
  },
  wordmarkV: {
    color: COLORS.text,
  },
  tagline: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 2.5,
    marginTop: 2,
  },
});
