// Mind map shown at the end of every lesson (owner directive
// 2026-12-11). Center node = lesson title; branches = its sections
// (plus the case escalate list), each holding the section's own key
// points verbatim, English first / Arabic underneath. Branches expand
// and collapse by tap; identity tokens only (navy/cyan).
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../../theme';
import { lessonMindMap, type MindMapBranch } from '../../content/lessonMindMap';
import type { Lesson } from '../../data/types';

function Branch({ branch, wide }: { branch: MindMapBranch; wide: boolean }) {
  const [open, setOpen] = useState(true);
  const accent = branch.kind === 'escalate' ? COLORS.dangerText : COLORS.cyan;
  return (
    <View style={[styles.branchWrap, wide ? styles.branchWide : null]}>
      <View style={[styles.connector, { backgroundColor: accent }]} />
      <View style={[styles.branch, { borderColor: accent }]}>
        <Pressable
          testID={`mind-map-branch-${branch.id}`}
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          accessibilityLabel={`${branch.title.en}. ${open ? 'Collapse' : 'Expand'} mind map branch`}
          onPress={() => setOpen((v) => !v)}
          style={styles.branchHeader}
        >
          <View style={[styles.nodeDot, { backgroundColor: accent }]} />
          <View style={styles.branchTitleWrap}>
            <Text style={styles.branchTitle}>{branch.title.en}</Text>
            {branch.title.ar ? <Text style={styles.ar}>{branch.title.ar}</Text> : null}
          </View>
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={accent} />
        </Pressable>
        {open
          ? branch.nodes.map((node, i) => (
              <View key={`${node.en}-${i}`} style={styles.nodeRow}>
                <View style={[styles.nodeLine, { backgroundColor: accent }]} />
                <View style={styles.nodeText}>
                  <Text style={styles.en}>{node.en}</Text>
                  {node.ar ? <Text style={styles.ar}>{node.ar}</Text> : null}
                </View>
              </View>
            ))
          : null}
      </View>
    </View>
  );
}

export default function LessonMindMap({ lesson }: { lesson: Lesson }) {
  const { width } = useWindowDimensions();
  const map = lessonMindMap(lesson);
  if (map.branches.length === 0) return null;
  const wide = width >= 768;
  return (
    <View style={styles.panel} testID="lesson-mind-map">
      <View style={styles.header}>
        <Ionicons name="git-network-outline" size={18} color={COLORS.cyan} />
        <Text style={styles.title} accessibilityRole="header">
          MIND MAP — THE WHOLE LESSON ON ONE PAGE
        </Text>
      </View>
      <Text style={styles.titleAr}>الخريطة الذهنية — الدرس كله في صفحة واحدة</Text>
      <Text style={styles.hint}>
        Tap a branch to fold or unfold it. Every point is from this lesson itself.
      </Text>
      <Text style={styles.hintAr}>اضغط على أي فرع لطيّه أو فتحه. كل نقطة من الدرس نفسه.</Text>
      <View style={styles.centerWrap}>
        <View style={styles.center}>
          <Text style={styles.centerEn}>{map.center.en}</Text>
          {map.center.ar ? <Text style={styles.centerAr}>{map.center.ar}</Text> : null}
        </View>
        <View style={styles.spine} />
      </View>
      <View style={[styles.branches, wide ? styles.branchesWide : null]}>
        {map.branches.map((branch) => (
          <Branch key={branch.id} branch={branch} wide={wide} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  title: { flex: 1, minWidth: 0, color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  titleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  hint: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.sm },
  hintAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  centerWrap: { alignItems: 'center', marginTop: SPACING.md },
  center: {
    maxWidth: 520,
    borderWidth: 2,
    borderColor: COLORS.cyan,
    borderRadius: 999,
    backgroundColor: COLORS.cyanDim,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  centerEn: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800', textAlign: 'center' },
  centerAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  spine: { width: 2, height: SPACING.md, backgroundColor: COLORS.cyan },
  branches: { gap: SPACING.md },
  branchesWide: { flexDirection: 'row', flexWrap: 'wrap' },
  branchWrap: { alignItems: 'center' },
  branchWide: { flexBasis: '48%', flexGrow: 1, minWidth: 280 },
  connector: { width: 2, height: SPACING.sm, opacity: 0.7 },
  branch: {
    alignSelf: 'stretch',
    borderWidth: 1,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface2,
    padding: SPACING.sm,
  },
  branchHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, minHeight: 44 },
  nodeDot: { width: 10, height: 10, borderRadius: 5 },
  branchTitleWrap: { flex: 1, minWidth: 0 },
  branchTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800', lineHeight: 21 },
  nodeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    paddingLeft: SPACING.xs,
  },
  nodeLine: { width: 2, borderRadius: 1, opacity: 0.55 },
  nodeText: { flex: 1, minWidth: 0 },
  en: { color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 21 },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
});
