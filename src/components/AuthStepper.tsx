import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING } from '../theme';

export interface AuthStep {
  label: string;
}

/**
 * 4-step progress stepper from the Create Account references:
 * Personal Info → Academic Info → Role → Complete. Completed steps
 * show a check, the current step is a filled cyan circle, upcoming
 * steps are outlined. Connected by a cyan line.
 */
export default function AuthStepper({
  steps,
  current,
}: {
  steps: AuthStep[];
  /** 0-based index of the current step. */
  current: number;
}) {
  return (
    <View style={styles.root}>
      <View style={styles.row}>
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <React.Fragment key={step.label}>
              <View style={styles.step}>
                <View
                  style={[
                    styles.circle,
                    done ? styles.circleDone : null,
                    active ? styles.circleActive : null,
                  ]}
                >
                  <Text
                    style={[
                      styles.circleText,
                      done ? styles.circleTextDone : null,
                      active ? styles.circleTextActive : null,
                    ]}
                  >
                    {done ? '✓' : String(index + 1)}
                  </Text>
                </View>
                <Text
                  style={[styles.label, active ? styles.labelActive : null]}
                  numberOfLines={1}
                >
                  {step.label}
                </Text>
              </View>
              {index < steps.length - 1 ? <View style={styles.line} /> : null}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    paddingVertical: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  step: {
    alignItems: 'center',
    width: 72,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleDone: {
    backgroundColor: COLORS.cyanDim,
    borderColor: COLORS.cyan,
  },
  circleActive: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
  },
  circleText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  circleTextDone: {
    color: COLORS.cyan,
  },
  circleTextActive: {
    color: COLORS.background,
  },
  label: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '600',
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  labelActive: {
    color: COLORS.cyan,
  },
  line: {
    flex: 1,
    height: 1.5,
    backgroundColor: COLORS.border,
    marginTop: 18,
  },
});
