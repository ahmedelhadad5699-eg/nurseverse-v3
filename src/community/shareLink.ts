/**
 * NurseVerse V3 — copy/share a forum post link + attach an image.
 *
 * No new dependencies (free-only rule): copy uses the web clipboard
 * when present and falls back to the OS share sheet (React Native
 * Share) — and if neither works, the caller shows the link as
 * selectable text. Image picking uses a real file input on web; on
 * native there is no image-picker package in this build, so the UI
 * offers an https image link instead and says so honestly.
 */

import { Platform, Share } from 'react-native';
import { buildPostLink, validateImageUri } from './social';
import { watchForFilePickerCancel } from '../reliability/filePickerCancel';

export function currentOrigin(): string | null {
  try {
    const loc = (globalThis as { location?: { origin?: string } }).location;
    return loc?.origin && /^https?:\/\//.test(loc.origin) ? loc.origin : null;
  } catch {
    return null;
  }
}

export type CopyLinkResult =
  | { ok: true; method: 'clipboard' | 'share-sheet'; link: string }
  | { ok: false; link: string; message: string };

/** Copy a post link; never claims success it did not achieve. */
export async function copyPostLink(postId: string, title: string): Promise<CopyLinkResult> {
  const link = buildPostLink(postId, currentOrigin());
  try {
    const nav = (
      globalThis as { navigator?: { clipboard?: { writeText?: (t: string) => Promise<void> } } }
    ).navigator;
    if (Platform.OS === 'web' && nav?.clipboard?.writeText) {
      await nav.clipboard.writeText(link);
      return { ok: true, method: 'clipboard', link };
    }
  } catch {
    // Clipboard refused (permissions) — fall through to the share sheet.
  }
  try {
    const result = await Share.share({ title, message: `${title}\n${link}`, url: link });
    if (result.action === Share.dismissedAction) {
      return {
        ok: false,
        link,
        message: 'Sharing was dismissed — the link is shown below to copy manually.',
      };
    }
    return { ok: true, method: 'share-sheet', link };
  } catch {
    return {
      ok: false,
      link,
      message: 'Could not copy automatically — copy the link below manually.',
    };
  }
}

export const canPickImageFile = Platform.OS === 'web';

export type PickImageResult =
  { ok: true; dataUrl: string; name: string } | { ok: false; message: string; cancelled?: true };

/**
 * Pick an image file on web and read it as a capped data URL so it
 * can persist on this device. Native: honest unavailable result.
 */
export function pickImageFile(): Promise<PickImageResult> {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return Promise.resolve({
      ok: false,
      message:
        'Picking an image file works on the web version. Here, attach an https image link instead.',
    });
  }
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp,image/gif';
    // v96: cancelling the dialog never fires onchange — settle honestly
    // instead of leaving the caller waiting forever.
    const stopWatching = watchForFilePickerCancel(input, () =>
      resolve({ ok: false, message: 'No image was chosen.', cancelled: true }),
    );
    input.onchange = () => {
      stopWatching();
      const file = input.files?.[0];
      if (!file) {
        resolve({ ok: false, message: 'No image was chosen.', cancelled: true });
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => resolve({ ok: false, message: 'That image could not be read.' });
      reader.onabort = () => resolve({ ok: false, message: 'That image could not be read.' });
      reader.onload = () => {
        const dataUrl = typeof reader.result === 'string' ? reader.result : '';
        const validation = validateImageUri(dataUrl);
        if (!validation.ok) {
          resolve({ ok: false, message: validation.error ?? 'That image cannot be attached.' });
          return;
        }
        resolve({ ok: true, dataUrl, name: file.name });
      };
      reader.readAsDataURL(file);
    };
    input.click();
  });
}
import { uploadMedia } from './remoteComplete';

export type PickAndUploadResult =
  { ok: true; url: string } | { ok: false; message: string; cancelled?: true };

export function pickAndUploadMedia(kind: 'image' | 'video'): Promise<PickAndUploadResult> {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return Promise.resolve({
      ok: false,
      message: 'رفع الملفات متاح في نسخة الويب، أو الصق رابط https.',
    });
  }
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept =
      kind === 'image'
        ? 'image/png,image/jpeg,image/webp,image/gif'
        : 'video/mp4,video/webm,video/quicktime';
    // v96: dialog cancel settles as cancelled (caller stays silent and
    // does not open a second picker); it must never hang the composer.
    const stopWatching = watchForFilePickerCancel(input, () =>
      resolve({ ok: false, message: 'لم يتم اختيار ملف.', cancelled: true }),
    );
    input.onchange = async () => {
      stopWatching();
      const f = input.files?.[0];
      if (!f) return resolve({ ok: false, message: 'لم يتم اختيار ملف.', cancelled: true });
      if (f.size > 50 * 1024 * 1024) {
        return resolve({ ok: false, message: 'الملف أكبر من 50MB.' });
      }
      const r = await uploadMedia(f);
      resolve(r.ok ? { ok: true, url: r.data } : { ok: false, message: r.message });
    };
    input.click();
  });
}
