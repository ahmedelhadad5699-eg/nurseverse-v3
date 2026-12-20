import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles, RADIUS } from '../theme';
import Card from '../components/Card';
import ScreenShell from '../components/ScreenShell';
import { DKA_PLAN } from '../data/dka';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface DKACarePlanScreenProps {
  navigation?: AppNavigation;
}

export default function DKACarePlanScreen({ navigation }: DKACarePlanScreenProps) {
  const plan = DKA_PLAN;
  const c = plan.case;

  return (
    <ScreenShell
      title={plan.title}
      subtitle={plan.titleAr}
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.safetyBanner}>
        <Text style={styles.safetyTitle}>Safety alert — read first</Text>
        <Text style={styles.safetyText}>{plan.safetyWarning.en}</Text>
        <Text style={styles.safetyTextAr}>{plan.safetyWarning.ar}</Text>
      </Card>

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        Case Summary
      </Text>
      <Card>
        <Text style={styles.caseLine}>{c.description}</Text>
        <View style={styles.vitalsGrid}>
          <View style={styles.vital}>
            <Text style={styles.vitalValue}>{c.glucoseMgDl}</Text>
            <Text style={styles.vitalLabel}>Glucose mg/dL</Text>
          </View>
          <View style={styles.vital}>
            <Text style={styles.vitalValue}>{c.ph}</Text>
            <Text style={styles.vitalLabel}>pH</Text>
          </View>
          <View style={styles.vital}>
            <Text style={styles.vitalValue}>{c.bicarbonateMeqL}</Text>
            <Text style={styles.vitalLabel}>HCO3 mEq/L</Text>
          </View>
          <View style={styles.vital}>
            <Text style={styles.vitalValue}>{c.potassiumMeqL}</Text>
            <Text style={styles.vitalLabel}>K+ mEq/L</Text>
          </View>
          <View style={styles.vital}>
            <Text style={styles.vitalValue}>{c.gcs}</Text>
            <Text style={styles.vitalLabel}>GCS</Text>
          </View>
          <View style={styles.vital}>
            <Text style={styles.vitalValue}>{c.pulsePerMin}</Text>
            <Text style={styles.vitalLabel}>Pulse /min</Text>
          </View>
          <View style={styles.vital}>
            <Text style={styles.vitalValue}>{c.bloodPressure}</Text>
            <Text style={styles.vitalLabel}>Blood pressure</Text>
          </View>
          <View style={styles.vital}>
            <Text style={styles.vitalValue}>{c.spo2Percent}%</Text>
            <Text style={styles.vitalLabel}>SpO2</Text>
          </View>
        </View>
        <Text style={styles.caseMeta}>
          {c.age}-year-old {c.sex.toLowerCase()} · {c.diabetesType} for {c.diabetesDurationYears}{' '}
          years · Severity: {c.severity}
        </Text>
        <Text style={styles.caseAr}>{c.descriptionAr}</Text>
        <Text style={styles.caseNote}>{c.potassiumNote}</Text>
      </Card>

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        Severity Criteria
      </Text>
      <Card>
        {plan.severityCriteria.map((row) => (
          <View key={row.criterion} style={styles.severityRow}>
            <Text style={styles.severityCriterion}>{row.criterion}</Text>
            <Text style={styles.severityValue}>
              Mild: {row.mild} · Moderate: {row.moderate} · Severe: {row.severe}
            </Text>
          </View>
        ))}
      </Card>

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        ABCDE Assessment
      </Text>
      {plan.assessmentABCDE.map((step) => (
        <Card key={step.domain} style={styles.abcdeCard}>
          <Text style={styles.abcdeTitle}>{step.domain}</Text>
          <Text style={styles.abcdeBody}>{step.assess}</Text>
          <Text style={styles.abcdeAr}>{step.assessAr}</Text>
          <Text style={styles.redFlag}>Red flags: {step.redFlags}</Text>
          <Text style={styles.redFlagAr}>{step.redFlagsAr}</Text>
        </Card>
      ))}

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        NANDA Diagnoses — in Priority Order
      </Text>
      {plan.diagnoses.map((diagnosis) => (
        <Card key={diagnosis.priority} style={styles.diagnosisCard}>
          <Text style={styles.diagnosisTitle}>
            {diagnosis.priority}. {diagnosis.diagnosis}
            {diagnosis.priorityLabel ? ` — ${diagnosis.priorityLabel}` : ''}
          </Text>
          <Text style={styles.diagnosisAr}>{diagnosis.diagnosisAr}</Text>
          <Text style={styles.diagnosisRelated}>Related to: {diagnosis.relatedTo}</Text>
          <Text style={styles.diagnosisRelatedAr}>{diagnosis.relatedToAr}</Text>
          <Text style={styles.subHeading}>Defining characteristics</Text>
          {diagnosis.definingCharacteristics.map((item) => (
            <Text key={item} style={styles.bullet}>
              • {item}
            </Text>
          ))}
          <Text style={styles.subHeading}>Goals</Text>
          {diagnosis.goals.map((goal) => (
            <Text key={goal} style={styles.bullet}>
              • {goal}
            </Text>
          ))}
          <Text style={styles.subHeading}>Interventions</Text>
          {diagnosis.interventions.map((intervention) => (
            <Text key={intervention} style={styles.bullet}>
              • {intervention}
            </Text>
          ))}
          <Text style={styles.subHeading}>Rationale</Text>
          <Text style={styles.bodyText}>{diagnosis.rationale}</Text>
          {diagnosis.evaluation ? (
            <>
              <Text style={styles.subHeading}>Evaluation</Text>
              <Text style={styles.bodyText}>{diagnosis.evaluation}</Text>
            </>
          ) : null}
        </Card>
      ))}

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        First Hour Checklist
      </Text>
      <Card>
        {plan.firstHourChecklist.map((item, i) => (
          <View key={i}>
            <Text style={styles.bullet}>• {item.en}</Text>
            <Text style={styles.bulletAr}>{item.ar}</Text>
          </View>
        ))}
      </Card>

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        Hourly Monitoring
      </Text>
      <Card>
        {plan.monitoringTable.map((row) => (
          <View key={row.parameter} style={styles.monitorRow}>
            <Text style={styles.monitorParam}>{row.parameter}</Text>
            <Text style={styles.monitorFreq}>{row.frequency}</Text>
            <Text style={styles.monitorAction}>{row.action}</Text>
          </View>
        ))}
      </Card>

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        Resolution Criteria
      </Text>
      <Card>
        {plan.resolutionCriteria.map((item, i) => (
          <View key={i}>
            <Text style={styles.bullet}>• {item.en}</Text>
            <Text style={styles.bulletAr}>{item.ar}</Text>
          </View>
        ))}
      </Card>

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        Complications to Watch For
      </Text>
      {plan.complications.map((comp) => (
        <Card key={comp.name} style={styles.complicationCard}>
          <Text style={styles.complicationTitle}>{comp.name}</Text>
          <Text style={styles.bodyText}>{comp.warningSigns}</Text>
          <Text style={styles.bodyText}>Action: {comp.action}</Text>
        </Card>
      ))}

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        Sick Day Rules
      </Text>
      <Card>
        {plan.sickDayRules.map((rule, i) => (
          <View key={i}>
            <Text style={styles.bullet}>• {rule.en}</Text>
            <Text style={styles.bulletAr}>{rule.ar}</Text>
          </View>
        ))}
      </Card>

      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        SBAR Handover
      </Text>
      <Card>
        <Text style={styles.subHeading}>Situation</Text>
        <Text style={styles.bodyText}>{plan.sbar.situation}</Text>
        <Text style={styles.subHeading}>Background</Text>
        <Text style={styles.bodyText}>{plan.sbar.background}</Text>
        <Text style={styles.subHeading}>Assessment</Text>
        <Text style={styles.bodyText}>{plan.sbar.assessment}</Text>
        <Text style={styles.subHeading}>Recommendation</Text>
        <Text style={styles.bodyText}>{plan.sbar.recommendation}</Text>
      </Card>

      <Text style={styles.footerNote}>{plan.sourceNote}</Text>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  safetyBanner: {
    backgroundColor: COLORS.dangerDim,
    borderColor: COLORS.danger,
    marginBottom: SPACING.md,
  },
  safetyTitle: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  safetyText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  safetyTextAr: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    lineHeight: 24,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
  caseLine: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  vital: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: COLORS.surface2,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  vitalValue: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  vitalLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
  },
  caseMeta: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: SPACING.md,
  },
  caseAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  caseNote: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  severityRow: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  severityCriterion: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  severityValue: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xxs,
  },
  abcdeCard: {
    marginBottom: SPACING.sm,
  },
  abcdeTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  abcdeBody: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  abcdeAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  redFlag: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  redFlagAr: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  diagnosisCard: {
    marginBottom: SPACING.md,
  },
  diagnosisTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    lineHeight: 22,
  },
  diagnosisAr: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  diagnosisRelated: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  diagnosisRelatedAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  subHeading: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    marginTop: SPACING.md,
    marginBottom: SPACING.xxs,
  },
  bullet: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 21,
    marginTop: SPACING.xxs,
  },
  bulletAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  bodyText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 21,
    marginTop: SPACING.xxs,
  },
  monitorRow: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  monitorParam: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  monitorFreq: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: SPACING.xxs,
  },
  monitorAction: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xxs,
  },
  complicationCard: {
    marginBottom: SPACING.sm,
    borderColor: COLORS.warning,
  },
  complicationTitle: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  footerNote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});
