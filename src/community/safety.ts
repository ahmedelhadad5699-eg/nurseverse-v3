/**
 * NurseVerse V3 — community safety & trust, product side (goal 5).
 *
 * Block / mute an author, plus the community guidelines shown in the
 * Forum. Honest limits, baked into the copy below and the UI:
 *
 * - Block and mute are ON THIS DEVICE ONLY. There is no server table
 *   for them yet, so they do not notify the author, do not stop them
 *   posting, and do not follow the learner to another device. They
 *   only filter what this device shows: mute hides the author's
 *   posts from the feed; block hides their posts AND their replies.
 * - Only identifiable authors can be blocked/muted. The generic
 *   backend label ("NurseVerse member") may be many different people
 *   under one name (see social.authorKeyFor), so blocking it would
 *   silently hide strangers — the control is not offered for it, and
 *   the learner can never block/mute themselves.
 * - No fake users, posts, counts or moderation claims: the guidelines
 *   describe only rules the app actually enforces (moderation.ts
 *   validation, report/hide) and say plainly where enforcement stops.
 *
 * Persistence uses the existing safe-storage pattern
 * (reliability/safeStorage: loadValidated + saveJson) under its own
 * key, so ForumContext's stored shape is untouched. The key is
 * registered in the local-data inventory (src/state/localData.ts)
 * for export/erasure. Quarantine stays off for this key, so no
 * quarantine copy exists to inventory.
 */

import { useEffect, useState } from 'react';
import type { ForumPost, ForumReply } from '../data/types';
import {
  isPlainRecord,
  loadValidated,
  saveJson,
  type StorageLike,
} from '../reliability/safeStorage';
import { authorKeyFor, postAuthorKey } from './social';

export const COMMUNITY_SAFETY_STORAGE_KEY = '@nurseverse/community-safety/v1';

/** Hard cap so a corrupt/hostile payload cannot grow storage without bound. */
export const SAFETY_ENTRIES_MAX = 500;
const AUTHOR_NAME_MAX = 80;
const AUTHOR_KEY_MAX = 160;

export type SafetyKind = 'blocked' | 'muted';

export interface SafetyEntry {
  /** Identifiable-author key from social.authorKeyFor (`name:<normalized>`). */
  authorKey: string;
  /** Display name as it appeared on the post, for the undo list. */
  authorName: string;
  kind: SafetyKind;
  createdAtISO: string;
}

export interface CommunitySafetyState {
  entries: SafetyEntry[];
  /** True once the persisted state has been read (or failed to read). */
  loaded: boolean;
  /** True when the last persist attempt failed; entries live in memory only. */
  saveFailed: boolean;
}

export function emptySafetyState(): CommunitySafetyState {
  return { entries: [], loaded: false, saveFailed: false };
}

function isBlockableKey(authorKey: unknown): authorKey is string {
  return (
    typeof authorKey === 'string' &&
    authorKey.startsWith('name:') &&
    authorKey.length > 'name:'.length &&
    authorKey.length <= AUTHOR_KEY_MAX
  );
}

function sanitizeEntry(value: unknown): SafetyEntry | undefined {
  if (!isPlainRecord(value)) return undefined;
  const { authorKey, authorName, kind, createdAtISO } = value;
  if (!isBlockableKey(authorKey)) return undefined; // drops 'me' and generic labels
  if (kind !== 'blocked' && kind !== 'muted') return undefined;
  if (typeof authorName !== 'string' || !authorName.trim()) return undefined;
  if (typeof createdAtISO !== 'string' || Number.isNaN(Date.parse(createdAtISO))) return undefined;
  return {
    authorKey,
    authorName: authorName.trim().slice(0, AUTHOR_NAME_MAX),
    kind,
    createdAtISO,
  };
}

/**
 * Validate a persisted payload for loadValidated. A non-record top
 * level or a non-array `entries` is an invalid shape (undefined ->
 * fallback); individual bad entries are dropped, the rest survive.
 * Duplicate author keys: the last entry wins (mute -> block upgrades).
 */
export function parseSafetyState(parsed: unknown): CommunitySafetyState | undefined {
  if (!isPlainRecord(parsed) || !Array.isArray(parsed.entries)) return undefined;
  const byKey = new Map<string, SafetyEntry>();
  for (const raw of parsed.entries) {
    const entry = sanitizeEntry(raw);
    if (entry) byKey.set(entry.authorKey, entry);
  }
  return {
    entries: Array.from(byKey.values()).slice(-SAFETY_ENTRIES_MAX),
    loaded: true,
    saveFailed: false,
  };
}

/** Add or replace the entry for an author (one entry per author). Pure. */
export function upsertSafetyEntry(
  state: CommunitySafetyState,
  entry: SafetyEntry,
): CommunitySafetyState {
  if (!isBlockableKey(entry.authorKey)) return state;
  const rest = state.entries.filter((e) => e.authorKey !== entry.authorKey);
  return { ...state, entries: [...rest, entry].slice(-SAFETY_ENTRIES_MAX) };
}

/** Remove any block/mute for an author (unblock / unmute). Pure. */
export function removeSafetyEntry(
  state: CommunitySafetyState,
  authorKey: string,
): CommunitySafetyState {
  return { ...state, entries: state.entries.filter((e) => e.authorKey !== authorKey) };
}

export function safetyKindFor(
  state: CommunitySafetyState,
  authorKey: string | null | undefined,
): SafetyKind | undefined {
  if (!authorKey) return undefined;
  return state.entries.find((e) => e.authorKey === authorKey)?.kind;
}

/**
 * Can this post's author be blocked/muted? Only identifiable authors
 * other than the learner — same rule as following (social.ts).
 */
export function canBlockOrMuteAuthor(post: ForumPost): boolean {
  return isBlockableKey(postAuthorKey(post));
}

/** Feed filter: blocked AND muted authors' posts are hidden. */
export function filterPostsBySafety(posts: ForumPost[], state: CommunitySafetyState): ForumPost[] {
  if (state.entries.length === 0) return posts;
  const hidden = new Set(state.entries.map((e) => e.authorKey));
  return posts.filter((post) => {
    const key = postAuthorKey(post);
    return key === null || !hidden.has(key);
  });
}

/**
 * Reply filter: only BLOCKED authors' replies are hidden. Muting is
 * the lighter tool — their posts leave the feed, but a reply inside a
 * thread you opened still shows, so conversations stay readable.
 */
export function filterRepliesBySafety(
  replies: ForumReply[],
  state: CommunitySafetyState,
): ForumReply[] {
  const blocked = new Set(
    state.entries.filter((e) => e.kind === 'blocked').map((e) => e.authorKey),
  );
  if (blocked.size === 0) return replies;
  return replies.filter((reply) => {
    const key = authorKeyFor(reply.author, reply.mine);
    return key === null || !blocked.has(key);
  });
}

/* ------------------------------------------------------------------ */
/* Persistence (safe-storage pattern, injectable for tests)            */
/* ------------------------------------------------------------------ */

export async function loadSafetyState(storage: StorageLike): Promise<CommunitySafetyState> {
  const result = await loadValidated(
    storage,
    COMMUNITY_SAFETY_STORAGE_KEY,
    parseSafetyState,
    () => ({ ...emptySafetyState(), loaded: true }),
    // No quarantine copy for this key (see the header note).
    { quarantine: false },
  );
  return result.value;
}

export async function saveSafetyState(
  storage: StorageLike,
  state: CommunitySafetyState,
): Promise<boolean> {
  const result = await saveJson(
    storage,
    COMMUNITY_SAFETY_STORAGE_KEY,
    { entries: state.entries },
    { maxBytes: 64 * 1024 },
  );
  return result.ok;
}

/* ------------------------------------------------------------------ */
/* Shared store: PostCard actions and the Forum feed/panel must see    */
/* the same state in the same render pass, without a new context file. */
/* ------------------------------------------------------------------ */

export interface SafetyStore {
  getState(): CommunitySafetyState;
  subscribe(listener: () => void): () => void;
  ensureLoaded(): Promise<void>;
  set(kind: SafetyKind, authorKey: string, authorName: string): void;
  clear(authorKey: string): void;
}

export function createSafetyStore(getStorage: () => StorageLike): SafetyStore {
  let state = emptySafetyState();
  let loadPromise: Promise<void> | null = null;
  const listeners = new Set<() => void>();

  const emit = () => listeners.forEach((listener) => listener());
  const persist = () => {
    void saveSafetyState(getStorage(), state).then((ok) => {
      if (state.saveFailed === !ok) return;
      state = { ...state, saveFailed: !ok };
      emit();
    });
  };

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    ensureLoaded() {
      if (!loadPromise) {
        loadPromise = loadSafetyState(getStorage()).then((loaded) => {
          // Entries added before the read finished (fast tap on a
          // slow device) win over the stored copy for their author.
          let merged = loaded;
          for (const entry of state.entries) merged = upsertSafetyEntry(merged, entry);
          state = merged;
          emit();
        });
      }
      return loadPromise;
    },
    set(kind, authorKey, authorName) {
      if (!isBlockableKey(authorKey) || !authorName.trim()) return;
      state = upsertSafetyEntry(state, {
        authorKey,
        authorName: authorName.trim().slice(0, AUTHOR_NAME_MAX),
        kind,
        createdAtISO: new Date().toISOString(),
      });
      emit();
      persist();
    },
    clear(authorKey) {
      if (!state.entries.some((e) => e.authorKey === authorKey)) return;
      state = removeSafetyEntry(state, authorKey);
      emit();
      persist();
    },
  };
}

type AsyncStorageLike = StorageLike;

function getDefaultStorage(): AsyncStorageLike {
  // Lazy require, same pattern as diagnostic/logic.ts: a top-level
  // AsyncStorage import breaks pure-logic tests on the native module.

  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as AsyncStorageLike;
}

const sharedStore = createSafetyStore(getDefaultStorage);

/** React binding over the shared store (PostCard + ForumScreen). */
export function useCommunitySafety(): {
  state: CommunitySafetyState;
  block: (authorKey: string, authorName: string) => void;
  mute: (authorKey: string, authorName: string) => void;
  clear: (authorKey: string) => void;
} {
  const [state, setState] = useState<CommunitySafetyState>(() => sharedStore.getState());
  useEffect(() => {
    const unsubscribe = sharedStore.subscribe(() => setState(sharedStore.getState()));
    void sharedStore.ensureLoaded();
    return unsubscribe;
  }, []);
  return {
    state,
    block: (authorKey, authorName) => sharedStore.set('blocked', authorKey, authorName),
    mute: (authorKey, authorName) => sharedStore.set('muted', authorKey, authorName),
    clear: (authorKey) => sharedStore.clear(authorKey),
  };
}

/* ------------------------------------------------------------------ */
/* Community guidelines (real rules only — see header)                 */
/* ------------------------------------------------------------------ */

export interface CommunityGuideline {
  id: string;
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
}

export const COMMUNITY_GUIDELINES: CommunityGuideline[] = [
  {
    id: 'no-patient-information',
    titleEn: 'Never post patient-identifiable information',
    titleAr: 'لا تنشر أبداً معلومات تُعرّف بمريض',
    bodyEn:
      'No names, photos, record numbers, dates or details that could identify a patient, a family member or a colleague. Describe the clinical situation in general terms only.',
    bodyAr:
      'لا أسماء ولا صور ولا أرقام ملفات ولا تواريخ أو تفاصيل قد تُعرّف بمريض أو فرد من أسرته أو زميل. صِف الحالة السريرية بعبارات عامة فقط.',
  },
  {
    id: 'clinical-advice-limits',
    titleEn: 'Peer learning, not a clinical order',
    titleAr: 'تعلّم بين الزملاء، وليس أمراً سريرياً',
    bodyEn:
      'Posts are peer discussion for learning. They do not replace your facility policy, your scope of practice, or a direct order from the responsible clinician. If a situation is urgent, escalate through your real chain of command first.',
    bodyAr:
      'المنشورات نقاش تعليمي بين الزملاء. لا تحل محل سياسة منشأتك أو نطاق ممارستك أو أمر مباشر من الطبيب المسؤول. في الحالات العاجلة صعّد عبر سلسلة القيادة الحقيقية أولاً.',
  },
  {
    id: 'respect',
    titleEn: 'Respect every member',
    titleAr: 'احترم كل عضو',
    bodyEn:
      'No harassment, insults, hate speech or profanity. Disagree with the idea, not the person. The app rejects posts and replies containing listed profanity before they are saved.',
    bodyAr:
      'لا مضايقة ولا إهانات ولا خطاب كراهية ولا ألفاظ بذيئة. اختلف مع الفكرة لا مع الشخص. يرفض التطبيق المنشورات والردود التي تحتوي ألفاظاً بذيئة مدرجة قبل حفظها.',
  },
  {
    id: 'no-spam',
    titleEn: 'No spam or advertising',
    titleAr: 'لا رسائل مزعجة ولا إعلانات',
    bodyEn:
      'No advertising, recruitment fees, or repeated promotional posts. A post or reply may contain at most 3 links; link-heavy posts are rejected by the app.',
    bodyAr:
      'لا إعلانات ولا رسوم توظيف ولا منشورات ترويجية متكررة. المنشور أو الرد يحتوي على 3 روابط كحد أقصى؛ ويرفض التطبيق المنشورات كثيرة الروابط.',
  },
  {
    id: 'your-controls',
    titleEn: 'Your controls: hide, report, mute, block',
    titleAr: 'أدواتك: إخفاء، إبلاغ، كتم، حظر',
    bodyEn:
      'Hide removes one post from your feed. Report records the post on this device, hides it from your feed, and lists it in your report queue with its delivery state: not sent, or delivery unconfirmed — this device never claims a moderator received a report without recorded proof, and you can export the queue yourself from the Community screen. Mute hides an author\u2019s posts on this device; block also hides their replies. Mute and block are on this device only — they do not notify the author and do not stop them posting.',
    bodyAr:
      'الإخفاء يزيل منشوراً واحداً من خلاصتك. الإبلاغ يحفظ المنشور على هذا الجهاز ويخفيه من خلاصتك ويدرجه في قائمة بلاغاتك مع حالة التسليم: غير مُرسل، أو التسليم غير مؤكد — لا يدّعي هذا الجهاز أبداً أن مشرفاً استلم بلاغاً بلا دليل مسجل، ويمكنك تصدير القائمة بنفسك من شاشة المجتمع. الكتم يخفي منشورات مؤلف على هذا الجهاز؛ والحظر يخفي ردوده أيضاً. الكتم والحظر على هذا الجهاز فقط — لا يُعلمان المؤلف ولا يمنعانه من النشر.',
  },
  {
    id: 'honest-enforcement',
    titleEn: 'What enforcement can and cannot promise',
    titleAr: 'ما يستطيع الإشراف وعدك به وما لا يستطيع',
    bodyEn:
      'There is no round-the-clock moderation team and no guaranteed removal time. What exists today is on-device validation, your hide/report/mute/block controls, and your report queue on this device with an honest delivery state per report. Server-side moderation applies only when the community backend is switched on and a report\u2019s delivery is recorded.',
    bodyAr:
      'لا يوجد فريق إشراف على مدار الساعة ولا وقت إزالة مضمون. الموجود اليوم هو التحقق على الجهاز، وأدوات الإخفاء والإبلاغ والكتم والحظر، وقائمة بلاغاتك على هذا الجهاز مع حالة تسليم صادقة لكل بلاغ. الإشراف على الخادم يعمل فقط عند تفعيل خادم المجتمع وتسجيل تسليم البلاغ.',
  },
];

/** One-line honest summary shown above the guidelines list. */
export const SAFETY_PANEL_NOTE_EN =
  'Block and mute work on this device only. They filter your feed; they do not notify the author, stop them posting, or sync to your other devices.';
export const SAFETY_PANEL_NOTE_AR =
  'الحظر والكتم يعملان على هذا الجهاز فقط. يصفّيان خلاصتك؛ ولا يُعلمان المؤلف ولا يمنعانه من النشر ولا يتزامنان مع أجهزتك الأخرى.';
