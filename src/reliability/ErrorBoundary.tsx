/**
 * NurseVerse V3 — render error boundary (reliability).
 *
 * Audit finding this addresses: the app had NO error boundary anywhere
 * (App.tsx providers -> navigator), so any render throw — e.g. from a
 * corrupt persisted record a parser let through — white-screened the
 * whole app with no retry and no way out. This boundary contains a
 * crash to its subtree, shows an honest bilingual fallback in the
 * locked identity (navy #04101F / cyan #00E5FF via theme tokens), and
 * offers a working retry that remounts the children. It never shows
 * error details/stack to the learner and never fakes recovered data:
 * retry simply re-renders; persisted state is untouched.
 *
 * Wiring (parent/integrator, App.tsx is shared): wrap the navigator
 * inside the providers, and optionally per-screen:
 *   <ErrorBoundary onError={logError}><AppNavigator /></ErrorBoundary>
 * `resetKeys` auto-resets when e.g. the route changes, so navigating
 * away from a crashed screen recovers without a manual retry.
 */
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  /** Called with the caught error; a throwing logger cannot re-crash the boundary. */
  onError?: (error: Error, componentStack: string | null) => void;
  /** Custom fallback; receives a retry that remounts the children. */
  fallback?: (retry: () => void, error: Error) => React.ReactNode;
  /** When any key changes while crashed, the boundary resets itself. */
  resetKeys?: readonly unknown[];
}

interface ErrorBoundaryState {
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack?: string | null }): void {
    try {
      this.props.onError?.(error, info.componentStack ?? null);
    } catch {
      // Logging must never take the fallback down with it.
    }
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (!this.state.error) return;
    const prev = prevProps.resetKeys ?? [];
    const next = this.props.resetKeys ?? [];
    const changed =
      prev.length !== next.length || prev.some((key, index) => !Object.is(key, next[index]));
    if (changed) this.retry();
  }

  retry = (): void => {
    if (this.state.error) this.setState({ error: null });
  };

  render(): React.ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(this.retry, error);
    return (
      <View style={styles.root} accessibilityRole="alert" testID="nv-error-boundary">
        <Text style={styles.title}>Something went wrong on this screen</Text>
        <Text style={styles.titleAr}>حدث خطأ في هذه الشاشة</Text>
        <Text style={styles.body}>
          Your saved progress on this device is not changed. Try again — if it keeps happening,
          close and reopen the app.
        </Text>
        <Text style={styles.bodyAr}>
          تقدمك المحفوظ على هذا الجهاز لم يتغير. حاول مرة أخرى، وإذا تكرر الخطأ أغلق التطبيق وأعد
          فتحه.
        </Text>
        <Pressable
          onPress={this.retry}
          accessibilityRole="button"
          accessibilityLabel="Try again / حاول مرة أخرى"
          testID="nv-error-boundary-retry"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonLabel}>Try again</Text>
          <Text style={styles.buttonLabelAr}>حاول مرة أخرى</Text>
        </Pressable>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xxl,
    gap: SPACING.sm,
  },
  title: { color: COLORS.text, fontSize: FONT_SIZE.xl, fontWeight: '700', textAlign: 'center' },
  titleAr: { color: COLORS.muted, fontSize: FONT_SIZE.lg, textAlign: 'center' },
  body: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
    marginTop: SPACING.md,
    maxWidth: 480,
  },
  bodyAr: { color: COLORS.muted, fontSize: FONT_SIZE.md, textAlign: 'center', maxWidth: 480 },
  button: {
    marginTop: SPACING.xl,
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: { opacity: 0.85 },
  buttonLabel: { color: COLORS.onCyan, fontSize: FONT_SIZE.md, fontWeight: '700' },
  buttonLabelAr: { color: COLORS.onCyan, fontSize: FONT_SIZE.sm },
});
