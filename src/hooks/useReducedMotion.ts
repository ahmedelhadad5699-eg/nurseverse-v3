import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/**
 * Canonical reduced-motion hook (guardrails §8/§13: motion is decorative,
 * never blocks content, and must honour the OS/browser setting).
 *
 * Seeded synchronously from the browser `prefers-reduced-motion` query so
 * web learners never see a first frame of animation while the async
 * AccessibilityInfo check is in flight; then kept live from both the
 * native `reduceMotionChanged` event and the media-query change event.
 *
 * Older local copies (components/phase2/LivePulse, ui/Nura,
 * NclexDiagnosticScreen) predate this file and keep working; new code
 * should import from here so the behaviour cannot drift.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    try {
      const mm = (globalThis as { matchMedia?: (q: string) => { matches: boolean } }).matchMedia;
      return typeof mm === 'function' && mm('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        // Only ever raise the flag from the async check: on web it can
        // resolve false after matchMedia already said true.
        if (alive && enabled) setReduced(true);
      })
      .catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      (enabled: boolean) => setReduced(enabled),
    );
    let media:
      | {
          matches: boolean;
          addEventListener?: (t: string, f: (e: { matches: boolean }) => void) => void;
          removeEventListener?: (t: string, f: (e: { matches: boolean }) => void) => void;
        }
      | undefined;
    const onMedia = (e: { matches: boolean }) => setReduced(e.matches);
    try {
      const mm = (globalThis as { matchMedia?: (q: string) => typeof media }).matchMedia;
      if (typeof mm === 'function') {
        media = mm('(prefers-reduced-motion: reduce)');
        if (media?.matches) setReduced(true);
        media?.addEventListener?.('change', onMedia);
      }
    } catch {
      media = undefined;
    }
    return () => {
      alive = false;
      subscription?.remove?.();
      media?.removeEventListener?.('change', onMedia);
    };
  }, []);

  return reduced;
}

/** Duration for a decorative animation: 0 (instant, final state) when reduced. */
export function motionDuration(reducedMotion: boolean, durationMs: number): number {
  return reducedMotion ? 0 : durationMs;
}
