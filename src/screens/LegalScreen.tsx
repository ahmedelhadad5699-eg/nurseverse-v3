/**
 * NurseVerse V3 — Privacy / Terms / Data Deletion screen (Phase 8).
 * English first, Arabic underneath, locked navy/cyan identity.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp, RouteProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import ScreenShell from '../components/ScreenShell';
import { legalDoc, type LegalDocId } from '../legal/content';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface LegalScreenProps {
  navigation?: AppNavigation;
  route?: RouteProp<RootStackParamList, 'Legal'>;
}

export default function LegalScreen({ navigation, route }: LegalScreenProps) {
  const docId: LegalDocId = route?.params?.doc ?? 'privacy';
  const doc = legalDoc(docId);
  return (
    <ScreenShell
      title={doc.titleEn}
      subtitle={`${doc.titleAr} · Updated ${doc.updatedISO}`}
      showBack
      onBack={() => navigation?.goBack()}
    >
      {doc.sections.map((section) => (
        <Card key={section.titleEn} style={styles.card}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            {section.titleEn}
          </Text>
          <Text style={styles.sectionTitleAr}>{section.titleAr}</Text>
          <Text style={styles.body}>{section.bodyEn}</Text>
          <Text style={styles.bodyAr}>{section.bodyAr}</Text>
        </Card>
      ))}
      <View style={styles.footerBox}>
        <Text style={styles.footer}>
          NurseVerse V3 — Global Nursing Education. Educational content only; not clinical guidance,
          certification, or a guarantee of any outcome.
        </Text>
        <Text style={styles.footerAr}>
          محتوى تعليمي فقط؛ ليس إرشاداً سريرياً ولا شهادة ولا ضماناً لأي نتيجة.
        </Text>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: SPACING.md },
  sectionTitle: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  sectionTitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    fontWeight: '700',
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  body: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 21, marginTop: SPACING.sm },
  bodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  footerBox: { paddingVertical: SPACING.md },
  footer: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 18, textAlign: 'center' },
  footerAr: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: SPACING.xxs,
  },
});
