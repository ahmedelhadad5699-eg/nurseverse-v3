// Lesson map: where you are in this lesson, how much you have read, and a
// one-tap jump to any part. Replaces the anonymous progress dashes — a
// learner returning to a lesson can see the section names, what is already
// read (checklist) and what is left, instead of guessing from bar lengths.
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../../theme';
import { readProgress } from '../../content/lessonStudy';

export interface OutlineItem {
  key: string;
  /** Full name, e.g. the section title. */
  label: string;
  /** Chip-sized name, e.g. "S2", "Case", "Summary". */
  shortLabel: string;
  sublabel?: string;
}

interface Props {
  items: OutlineItem[];
  current: number;
  /** Indexes of blocks the learner has opened. */
  visited: ReadonlySet<number>;
  onJump: (index: number) => void;
}

export default function LessonOutline({ items, current, visited, onJump }: Props) {
  // Short lessons show the checklist straight away; long ones (teaching +
  // case) start folded so the reading itself is not pushed off the phone.
  const [open, setOpen] = useState(items.length <= 6);
  const pct = readProgress(visited.size, items.length);

  return (
    <View style={styles.wrap} testID="lesson-outline">
      <View style={styles.headerRow}>
        <Text style={styles.eyebrow}>LESSON MAP</Text>
        <Text style={styles.pct} accessibilityLiveRegion="polite">
          {`${pct}% read · ${visited.size} of ${items.length}`}
        </Text>
      </View>
      <Text style={styles.eyebrowAr}>خريطة الدرس — اضغط أي جزء للانتقال إليه</Text>
      <View
        style={styles.track}
        accessibilityRole="progressbar"
        accessibilityLabel={`Lesson progress ${pct} percent read`}
        accessibilityValue={{ min: 0, max: 100, now: pct }}
      >
        <View style={[styles.fill, { width: `${pct}%` }]} />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {items.map((item, index) => {
          const isCurrent = index === current;
          const isRead = visited.has(index);
          return (
            <Pressable
              key={item.key}
              onPress={() => onJump(index)}
              accessibilityRole="button"
              accessibilityLabel={`Go to ${item.label}${isCurrent ? ', current part' : isRead ? ', already read' : ''}`}
              accessibilityState={{ selected: isCurrent }}
              style={({ pressed }) => [
                styles.chip,
                isCurrent && styles.chipCurrent,
                pressed && styles.pressed,
              ]}
            >
              {isRead && !isCurrent ? (
                <Ionicons name="checkmark" size={13} color={COLORS.successBright} />
              ) : null}
              <Text style={[styles.chipText, isCurrent && styles.chipTextCurrent]}>
                {item.shortLabel}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Pressable
        onPress={() => setOpen((value) => !value)}
        accessibilityRole="button"
        accessibilityLabel={open ? 'Hide section checklist' : 'Show section checklist'}
        accessibilityState={{ expanded: open }}
        style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
      >
        <Ionicons name={open ? 'chevron-up' : 'list-outline'} size={16} color={COLORS.cyan} />
        <Text style={styles.toggleText}>{open ? 'Hide checklist' : 'Section checklist'}</Text>
        <Text style={styles.toggleAr}>{open ? 'إخفاء القائمة' : 'قائمة الأقسام'}</Text>
      </Pressable>

      {open ? (
        <View style={styles.checklist}>
          {items.map((item, index) => {
            const isCurrent = index === current;
            const isRead = visited.has(index);
            return (
              <Pressable
                key={item.key}
                onPress={() => onJump(index)}
                accessibilityRole="button"
                accessibilityLabel={`${item.label}, ${isCurrent ? 'current part' : isRead ? 'read' : 'not read yet'}`}
                accessibilityState={{ selected: isCurrent }}
                style={({ pressed }) => [
                  styles.row,
                  isCurrent && styles.rowCurrent,
                  pressed && styles.pressed,
                ]}
              >
                <Ionicons
                  name={isCurrent ? 'play-circle' : isRead ? 'checkmark-circle' : 'ellipse-outline'}
                  size={20}
                  color={isCurrent ? COLORS.cyan : isRead ? COLORS.successBright : COLORS.mutedDark}
                />
                <View style={styles.rowText}>
                  <Text
                    style={[styles.rowLabel, isCurrent && styles.rowLabelCurrent]}
                    numberOfLines={2}
                  >
                    {item.label}
                  </Text>
                  {item.sublabel ? <Text style={styles.rowSub}>{item.sublabel}</Text> : null}
                </View>
                <Text style={styles.rowState}>{isCurrent ? 'Now' : isRead ? 'Read' : ''}</Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.glass1,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  eyebrow: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 0.6 },
  eyebrowAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  pct: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  track: {
    height: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.track,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: RADIUS.pill, backgroundColor: COLORS.cyan },
  chips: { gap: SPACING.sm, paddingVertical: SPACING.xxs },
  chip: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.glass2,
  },
  chipCurrent: { backgroundColor: COLORS.cyan, borderColor: COLORS.cyan },
  chipText: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  chipTextCurrent: { color: COLORS.onCyan },
  toggle: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.sm,
  },
  toggleText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  toggleAr: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginLeft: 'auto' },
  checklist: { gap: SPACING.xxs },
  row: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.md,
  },
  rowCurrent: { backgroundColor: COLORS.cyanDim, borderWidth: 1, borderColor: COLORS.border },
  rowText: { flex: 1 },
  rowLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  rowLabelCurrent: { fontWeight: '800' },
  rowSub: { color: COLORS.muted, fontSize: FONT_SIZE.xs, textAlign: 'right' },
  rowState: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    minWidth: 32,
    textAlign: 'right',
  },
  pressed: { opacity: 0.82 },
});
