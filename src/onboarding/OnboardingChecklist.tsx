/**
 * NurseVerse V3 — first-run checklist card for Home (Phase 22).
 *
 * Shows the four real first steps (onboarding.ts) until they are all
 * done or the learner dismisses the card. Every row is a real
 * destination; done state comes from real progress/settings/permission
 * state. English first, Arabic underneath, identity tokens only,
 * 48pt rows, announced progress for screen readers.
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, cyanAlpha, whiteAlpha } from '../theme';
import { loadSettings } from '../state/settings';
import { remindersArmed } from '../reminders/studyReminders';
import { reminderPermission } from '../reminders/reminderWorker';
import {
  ONBOARDING_STATE_KEY,
  buildOnboardingSteps,
  onboardingProgress,
  parseOnboardingState,
  shouldShowOnboarding,
  type OnboardingState,
  type OnboardingStep,
} from './onboarding';

interface OnboardingChecklistProps {
  diagnosticDone: boolean;
  completedLessonCount: number;
  onNavigate: (route: string) => void;
}

export default function OnboardingChecklist({
  diagnosticDone,
  completedLessonCount,
  onNavigate,
}: OnboardingChecklistProps) {
  const [state, setState] = useState<OnboardingState | null>(null);
  const [armed, setArmed] = useState(false);
  const [permission, setPermission] = useState(() => reminderPermission());

  useEffect(() => {
    let alive = true;
    (async () => {
      const [raw, settings] = await Promise.all([
        AsyncStorage.getItem(ONBOARDING_STATE_KEY).catch(() => null),
        loadSettings(),
      ]);
      if (!alive) return;
      setState(parseOnboardingState(raw));
      setArmed(remindersArmed(settings));
      setPermission(reminderPermission());
    })();
    return () => {
      alive = false;
    };
  }, []);

  const persist = useCallback((next: OnboardingState) => {
    setState(next);
    void AsyncStorage.setItem(ONBOARDING_STATE_KEY, JSON.stringify(next)).catch(() => undefined);
  }, []);

  const steps = useMemo(
    () =>
      buildOnboardingSteps({
        diagnosticDone,
        completedLessonCount,
        studyPlanOpened: state?.studyPlanOpened ?? false,
        remindersArmed: armed,
        reminderPermission: permission,
      }),
    [diagnosticDone, completedLessonCount, state, armed, permission],
  );

  if (!state || !shouldShowOnboarding(state, steps)) return null;
  const progress = onboardingProgress(steps);

  const openStep = (step: OnboardingStep) => {
    if (step.id === 'studyPlan' && !state.studyPlanOpened) {
      persist({ ...state, studyPlanOpened: true });
    }
    onNavigate(step.route);
  };

  return (
    <View
      style={{
        marginTop: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: cyanAlpha(0.38),
        backgroundColor: whiteAlpha(0.05),
        padding: 16,
        gap: 6,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text
          accessibilityRole="header"
          style={{ color: COLORS.text, fontSize: 16, fontWeight: '800', flex: 1 }}
        >
          Start here
        </Text>
        <Text
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={`Getting started: ${progress.done} of ${progress.total} steps done`}
          accessibilityValue={{ min: 0, max: progress.total, now: progress.done }}
          style={{ color: COLORS.cyan, fontSize: 12.5, fontWeight: '800' }}
        >
          {progress.done}/{progress.total}
        </Text>
        <Pressable
          onPress={() => persist({ ...state, dismissed: true })}
          accessibilityRole="button"
          accessibilityLabel="Dismiss getting started checklist"
          hitSlop={4}
          style={({ pressed }) => ({
            width: 44,
            height: 44,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Ionicons name="close" size={20} color={COLORS.muted} />
        </Pressable>
      </View>
      <Text
        style={{
          color: COLORS.muted,
          fontSize: 12.5,
          lineHeight: 18,
          textAlign: 'right',
          writingDirection: 'rtl',
        }}
      >
        ابدأ من هنا — أربع خطوات حقيقية لأول أسبوع.
      </Text>
      {steps.map((step) => (
        <Pressable
          key={step.id}
          onPress={() => openStep(step)}
          accessibilityRole="button"
          accessibilityLabel={`${step.title}. ${step.done ? 'Done' : 'Not done yet'}. ${step.sub}`}
          accessibilityState={{ checked: step.done }}
          style={({ pressed }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            minHeight: 56,
            borderRadius: 14,
            paddingHorizontal: 10,
            paddingVertical: 8,
            backgroundColor: pressed ? COLORS.cyanDim : 'transparent',
            opacity: step.done ? 0.72 : 1,
          })}
        >
          <View
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1.5,
              borderColor: step.done ? COLORS.success : cyanAlpha(0.55),
              backgroundColor: step.done ? COLORS.successDim : 'transparent',
            }}
          >
            {step.done ? <Ionicons name="checkmark" size={17} color={COLORS.success} /> : null}
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text
              style={{
                color: COLORS.text,
                fontSize: 14,
                fontWeight: '700',
                textDecorationLine: step.done ? 'line-through' : 'none',
              }}
            >
              {step.title}
            </Text>
            <Text style={{ color: COLORS.muted, fontSize: 12, lineHeight: 16, marginTop: 1 }}>
              {step.sub}
            </Text>
            <Text
              style={{
                color: COLORS.mutedDark,
                fontSize: 11.5,
                lineHeight: 16,
                textAlign: 'right',
                writingDirection: 'rtl',
              }}
            >
              {step.titleAr}
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={COLORS.muted}
            accessible={false}
            importantForAccessibility="no-hide-descendants"
          />
        </Pressable>
      ))}
    </View>
  );
}
