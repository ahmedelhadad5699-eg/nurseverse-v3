import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING, TOUCH } from '../theme';

interface SectionHeaderProps {
  title: string;
  /** Arabic title under the English title. */
  titleAr?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const HAS_ARABIC = /[\u0600-\u06FF]/;

export default function SectionHeader({
  title,
  titleAr,
  actionLabel,
  onAction,
}: SectionHeaderProps) {
  const [focused, setFocused] = useState(false);
  // Arabic header mirrors the whole row (accent bar + title start from
  // the right, action ends at the left) instead of right-aligning text
  // inside an LTR row. English headers are byte-for-byte unchanged.
  const titleArabic = HAS_ARABIC.test(title);
  const actionArabic = HAS_ARABIC.test(actionLabel ?? '');
  return (
    <View style={[styles.row, titleArabic ? styles.rowRtl : null]}>
      <View style={[styles.titleWrap, titleArabic ? styles.titleWrapRtl : null]}>
        <View style={styles.accentBar} />
        <View>
          <Text
            style={[styles.title, titleArabic ? styles.titleArabic : null]}
            accessibilityRole="header"
          >
            {title}
          </Text>
          {titleAr ? <Text style={styles.titleAr}>{titleAr}</Text> : null}
        </View>
      </View>
      {actionLabel && onAction ? (
        <TouchableOpacity
          onPress={onAction}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={[
            styles.actionButton,
            titleArabic ? styles.actionButtonRtl : null,
            focused ? styles.actionButtonFocused : null,
          ]}
        >
          <Text
            style={[
              styles.action,
              actionArabic
                ? styles.actionArabic
                : titleArabic
                  ? { textAlign: 'left' as const }
                  : null,
            ]}
          >
            {titleArabic || actionArabic ? `‹ ${actionLabel}` : `${actionLabel} ›`}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: 0,
    maxWidth: '100%',
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  titleWrap: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, flex: 1, minWidth: 0 },
  rowRtl: { flexDirection: 'row-reverse' },
  titleWrapRtl: { flexDirection: 'row-reverse' },
  accentBar: { flexShrink: 0, width: 4, height: 22, borderRadius: 2, backgroundColor: COLORS.cyan },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    lineHeight: 24,
    fontWeight: '800',
    letterSpacing: -0.2,
    flexShrink: 1,
    minWidth: 0,
  },
  titleArabic: {
    textAlign: 'right',
    writingDirection: 'rtl',
    // Letter-spacing disconnects joined Arabic letters on web.
    letterSpacing: 0,
  },
  titleAr: {
    color: COLORS.cyan,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'right',
    writingDirection: 'rtl',
    letterSpacing: 0,
  },
  actionButton: {
    minHeight: TOUCH.min,
    minWidth: TOUCH.min,
    // A long action label wraps in its own column instead of squeezing
    // the title off-screen at 320px.
    flexShrink: 1,
    maxWidth: '45%',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingLeft: SPACING.md,
    borderRadius: 8,
    // Reserved 2dp focus ring (FOCUS convention), was 1dp.
    borderWidth: 2,
    borderColor: 'transparent',
  },
  actionButtonRtl: {
    alignItems: 'flex-start',
    paddingLeft: 0,
    paddingRight: SPACING.md,
  },
  actionButtonFocused: {
    borderColor: COLORS.cyan,
  },
  action: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    lineHeight: 18,
    fontWeight: '600',
    textAlign: 'right',
    flexShrink: 1,
  },
  actionArabic: {
    textAlign: 'left',
    writingDirection: 'rtl',
  },
});
