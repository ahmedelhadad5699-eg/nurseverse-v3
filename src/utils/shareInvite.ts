/**
 * Share / invite — Phase 22.
 *
 * Real routes only, in order: the Web Share API (`navigator.share`) when
 * the browser offers it, the async clipboard for copy, then the React
 * Native share sheet (native builds). Every result says exactly what
 * happened — a dismissed sheet is not a share, a refused clipboard is
 * not a copy — and failures return the link so the UI can show it as
 * selectable text for manual copying. No referral codes, rewards, or
 * tracking parameters are invented: an invite is just the real app link.
 */
import { Platform, Share } from 'react-native';

/** Canonical published app address (same base the certificate screen uses). */
export const NURSEVERSE_APP_URL = 'https://ahmedelhadad5699-eg.github.io/nurseverse-v3/';

export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

export type ShareInviteResult =
  | { ok: true; method: 'web-share' | 'clipboard' | 'share-sheet'; url: string }
  | { ok: false; method: 'dismissed' | 'unavailable'; url: string; message: string };

/** Injectable browser surface, so the routing is testable without a DOM. */
export interface ShareEnvironment {
  share?: (data: SharePayload) => Promise<void>;
  canShare?: (data: SharePayload) => boolean;
  writeClipboard?: (text: string) => Promise<void>;
  nativeShare?: (data: SharePayload) => Promise<'shared' | 'dismissed'>;
}

function browserEnvironment(): ShareEnvironment {
  const nav = (
    globalThis as {
      navigator?: {
        share?: (data: SharePayload) => Promise<void>;
        canShare?: (data: SharePayload) => boolean;
        clipboard?: { writeText?: (text: string) => Promise<void> };
      };
    }
  ).navigator;
  return {
    share: nav?.share ? (data) => nav.share!(data) : undefined,
    canShare: nav?.canShare ? (data) => nav.canShare!(data) : undefined,
    writeClipboard:
      Platform.OS === 'web' && nav?.clipboard?.writeText
        ? (text) => nav.clipboard!.writeText!(text)
        : undefined,
    nativeShare: async (data) => {
      const result = await Share.share({
        title: data.title,
        message: `${data.text}\n${data.url}`,
        url: data.url,
      });
      return result.action === Share.dismissedAction ? 'dismissed' : 'shared';
    },
  };
}

/** Only real web addresses are shareable; anything else is refused, not fixed up. */
export function isShareableUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isAbort(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as { name?: unknown }).name === 'AbortError'
  );
}

/**
 * Share via the Web Share API, falling back to copying the link, then to
 * the native share sheet. Never claims a share/copy that did not happen.
 */
export async function shareOrCopy(
  payload: SharePayload,
  env: ShareEnvironment = browserEnvironment(),
): Promise<ShareInviteResult> {
  if (!isShareableUrl(payload.url)) {
    return {
      ok: false,
      method: 'unavailable',
      url: payload.url,
      message: 'That link cannot be shared. / لا يمكن مشاركة هذا الرابط.',
    };
  }
  if (env.share && (env.canShare ? safeCanShare(env, payload) : true)) {
    try {
      await env.share(payload);
      return { ok: true, method: 'web-share', url: payload.url };
    } catch (error) {
      if (isAbort(error)) {
        return {
          ok: false,
          method: 'dismissed',
          url: payload.url,
          message:
            'Sharing was dismissed — nothing was sent. You can copy the link instead. / ' +
            'أُلغيت المشاركة — لم يُرسل شيء. يمكنك نسخ الرابط بدلاً من ذلك.',
        };
      }
      // A real share failure falls through to copy; it is not reported as shared.
    }
  }
  const copied = await copyLink(payload.url, env);
  if (copied.ok) return copied;
  if (env.nativeShare) {
    try {
      const action = await env.nativeShare(payload);
      if (action === 'dismissed') {
        return {
          ok: false,
          method: 'dismissed',
          url: payload.url,
          message:
            'Sharing was dismissed — nothing was sent. Copy the link below manually. / ' +
            'أُلغيت المشاركة — لم يُرسل شيء. انسخ الرابط بالأسفل يدوياً.',
        };
      }
      return { ok: true, method: 'share-sheet', url: payload.url };
    } catch {
      // Fall through to the honest unavailable result below.
    }
  }
  return copied;
}

function safeCanShare(env: ShareEnvironment, payload: SharePayload): boolean {
  try {
    return env.canShare!(payload);
  } catch {
    return false;
  }
}

/** Copy a link to the clipboard; refusal returns the link for manual copy. */
export async function copyLink(
  url: string,
  env: ShareEnvironment = browserEnvironment(),
): Promise<ShareInviteResult> {
  if (!isShareableUrl(url) || !env.writeClipboard) {
    return {
      ok: false,
      method: 'unavailable',
      url,
      message:
        'Automatic copy is not available here — copy the link below manually. / ' +
        'النسخ التلقائي غير متاح هنا — انسخ الرابط بالأسفل يدوياً.',
    };
  }
  try {
    await env.writeClipboard(url);
    return { ok: true, method: 'clipboard', url };
  } catch {
    return {
      ok: false,
      method: 'unavailable',
      url,
      message:
        'The browser refused clipboard access — copy the link below manually. / ' +
        'رفض المتصفح الوصول إلى الحافظة — انسخ الرابط بالأسفل يدوياً.',
    };
  }
}

/** Bilingual invite payload. No rewards/referral claims: just the app. */
export function invitePayload(url: string = NURSEVERSE_APP_URL): SharePayload {
  return {
    title: 'NurseVerse — Global Nursing Education',
    text:
      'Learn nursing with me on NurseVerse: 18 levels of lessons, quizzes and simulations, ' +
      'English first with Arabic underneath. / ' +
      'تعلّم التمريض معي على NurseVerse: ١٨ مستوى من الدروس والاختبارات والمحاكاة، ' +
      'بالإنجليزية أولاً والعربية تحتها.',
    url,
  };
}

/** Human, bilingual status line for a result — matches what actually happened. */
export function shareResultMessage(result: ShareInviteResult): string {
  if (!result.ok) return result.message;
  switch (result.method) {
    case 'web-share':
      return 'Shared. / تمت المشاركة.';
    case 'share-sheet':
      return 'Share sheet opened with the link. / فُتحت قائمة المشاركة وبها الرابط.';
    case 'clipboard':
      return 'Link copied. / نُسخ الرابط.';
  }
}
