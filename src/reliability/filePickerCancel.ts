/**
 * NurseVerse V3 — file-picker cancellation (v96).
 *
 * Audit finding: every web file picker (community image/video upload,
 * profile photo) resolved its promise only from `input.onchange`.
 * When the learner cancels the OS file dialog, `change` never fires
 * in most browsers, so the promise never settled: the tap appeared
 * dead forever and (in the forum composer) the fallback picker could
 * never open either. Same hang family as the v92–v95 fetch deadlines,
 * but on a user-gesture path instead of the network.
 *
 * Fix: watch for cancellation two ways and report it exactly once —
 *  1. the standard `cancel` event on the input (Chrome 113+, Safari
 *     16.4+, Firefox 91+), and
 *  2. a window `focus` fallback for older browsers: focus returns to
 *     the page when the dialog closes; after a short grace period
 *     (so a real `change` that is still being dispatched wins), if
 *     no file was chosen, the dialog was cancelled.
 * The caller MUST call the returned cleanup when a file is chosen,
 * so a later window focus can never cancel a completed pick.
 */

export interface FileInputLike {
  files?: { length: number } | null;
  addEventListener(type: string, listener: () => void): void;
  removeEventListener(type: string, listener: () => void): void;
}

export interface WindowLike {
  addEventListener(type: string, listener: () => void): void;
  removeEventListener(type: string, listener: () => void): void;
}

export interface FilePickerCancelOptions {
  /** Grace after window focus before declaring cancel. Default 600ms. */
  focusGraceMs?: number;
  /** Injectable for tests; defaults to the global window when present. */
  windowLike?: WindowLike | null;
}

export function watchForFilePickerCancel(
  input: FileInputLike,
  onCancel: () => void,
  options: FilePickerCancelOptions = {},
): () => void {
  const focusGraceMs = options.focusGraceMs ?? 600;
  const win =
    options.windowLike !== undefined
      ? options.windowLike
      : typeof window !== 'undefined'
        ? (window as unknown as WindowLike)
        : null;

  let settled = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const cleanup = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
    try {
      input.removeEventListener('cancel', handleCancel);
    } catch {
      // A non-DOM input in tests/native must not break the picker.
    }
    try {
      win?.removeEventListener('focus', handleFocus);
    } catch {
      // Same: cleanup is best-effort, never a new failure.
    }
  };

  const handleCancel = () => {
    if (settled) return;
    settled = true;
    cleanup();
    onCancel();
  };

  const handleFocus = () => {
    if (settled || timer !== undefined) return;
    timer = setTimeout(() => {
      timer = undefined;
      // A chosen file means `change` is handling it; never cancel that.
      if (settled || (input.files && input.files.length > 0)) return;
      handleCancel();
    }, focusGraceMs);
  };

  try {
    input.addEventListener('cancel', handleCancel);
  } catch {
    // No cancel event support: the focus fallback still applies.
  }
  try {
    win?.addEventListener('focus', handleFocus);
  } catch {
    // No window: only the cancel event can settle this picker.
  }

  return () => {
    settled = true;
    cleanup();
  };
}
