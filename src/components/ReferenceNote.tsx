// Reference note for a simulation: the verified document whose scope
// covers it (cyan, identity tokens only), or an honest "not mapped yet".
// English first, Arabic underneath. No link is rendered as a button —
// the citation text carries the URL, so there is no dead control.
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import { simulationCitationLines, simulationReference } from '../content/referenceRegistry';

export default function ReferenceNote({ simKey }: { simKey: string }) {
  const ref = simulationReference(simKey);
  const lines = simulationCitationLines(simKey);
  return (
    <View style={styles.box} testID={`reference-note-${simKey}`}>
      <Text style={styles.title}>REFERENCE / المرجع</Text>
      {lines.map((line) => (
        <Text key={line} style={styles.citation}>
          {line}
        </Text>
      ))}
      <Text style={styles.note}>{ref.noteEn}</Text>
      <Text style={styles.noteAr}>{ref.noteAr}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.glass1,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  title: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800', letterSpacing: 0.5 },
  citation: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  note: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  noteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
