/**
 * NurseVerse V3 — local-data inventory, export and erasure (Phase 8).
 *
 * One authoritative list of everything the app stores on the device,
 * what it is, and whether it also syncs to the server account. The
 * Settings data controls, the full local reset and the data export
 * all read this inventory, so a new storage key cannot silently
 * escape export/erasure the way several keys escaped the old reset.
 *
 * Export redaction: session tokens and PIN/password hashes are never
 * exported. The export proves what data exists without handing out
 * credentials that could unlock the account or the owner console.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SUPABASE_AUTH_STORAGE_KEY } from '../backend/config';

export type LocalDataSync = 'local-only' | 'syncs-when-signed-in' | 'session';

export interface LocalDataEntry {
  key: string;
  labelEn: string;
  labelAr: string;
  sync: LocalDataSync;
  /** True when the stored value contains credentials that must be redacted. */
  secret?: boolean;
}

export const LOCAL_DATA_INVENTORY: LocalDataEntry[] = [
  { key: '@nurseverse/profile/v1', labelEn: 'Local profile', labelAr: 'الملف الشخصي المحلي', sync: 'local-only', secret: true },
  { key: '@nurseverse/progress/v1', labelEn: 'Learning progress', labelAr: 'تقدم التعلم', sync: 'syncs-when-signed-in' },
  { key: '@nurseverse/evidence/v1', labelEn: 'Competency evidence', labelAr: 'أدلة الكفاءة', sync: 'syncs-when-signed-in' },
  { key: '@nurseverse/settings/v1', labelEn: 'App settings', labelAr: 'إعدادات التطبيق', sync: 'local-only' },
  { key: '@nurseverse/store/v1', labelEn: 'Store cart, library, wishlist, order draft', labelAr: 'سلة ومكتبة ومسودة طلب المتجر', sync: 'local-only' },
  { key: '@nurseverse/forum/v1', labelEn: 'Community posts, replies and likes', labelAr: 'منشورات وردود وإعجاب المجتمع', sync: 'syncs-when-signed-in' },
  { key: '@nurseverse/competitions/v1', labelEn: 'Competition teams and results', labelAr: 'فرق ونتائج المسابقات', sync: 'syncs-when-signed-in' },
  { key: '@nurseverse/challenges/v1', labelEn: 'Challenge completions', labelAr: 'إنجازات التحديات', sync: 'local-only' },
  { key: '@nurseverse/cpd/v1', labelEn: 'CPD self-tracking log', labelAr: 'سجل ساعات التطوير المهني', sync: 'local-only' },
  { key: '@nurseverse/messages/notes/v1', labelEn: 'Personal notes', labelAr: 'الملاحظات الشخصية', sync: 'local-only' },
  { key: '@nurseverse/notifications/read-ids/v1', labelEn: 'Read notifications', labelAr: 'الإشعارات المقروءة', sync: 'local-only' },
  { key: '@nurseverse/specialties/opened-ids/v1', labelEn: 'Opened specialty tracks', labelAr: 'التخصصات المفتوحة', sync: 'local-only' },
  { key: '@nurseverse/nclex-diagnostic/result/v1', labelEn: 'NCLEX diagnostic result', labelAr: 'نتيجة اختبار جاهزية NCLEX', sync: 'local-only' },
  { key: '@nurseverse/nclex-diagnostic/waitlist/v1', labelEn: 'Diagnostic waitlist marker', labelAr: 'علامة قائمة انتظار التشخيص', sync: 'local-only' },
  { key: '@nurseverse/pathway/plan/v1', labelEn: 'Study pathway plan', labelAr: 'خطة مسار المذاكرة', sync: 'local-only' },
  { key: '@nurseverse/partners/eoi/v1', labelEn: 'Partner expressions of interest', labelAr: 'طلبات إبداء الاهتمام بالشركاء', sync: 'local-only' },
  { key: '@nurseverse/authoring/v1', labelEn: 'Content authoring drafts', labelAr: 'مسودات تأليف المحتوى', sync: 'local-only' },
  { key: '@nurseverse/owner/v1', labelEn: 'Owner console protection', labelAr: 'حماية لوحة المالك', sync: 'local-only', secret: true },
  { key: '@nurseverse/student-session/v1', labelEn: 'Server account session', labelAr: 'جلسة حساب الخادم', sync: 'session', secret: true },
  { key: SUPABASE_AUTH_STORAGE_KEY, labelEn: 'Supabase auth session', labelAr: 'جلسة مصادقة Supabase', sync: 'session', secret: true },
];

/** Every key full local erasure removes. */
export const RESET_STORAGE_KEYS: string[] = LOCAL_DATA_INVENTORY.map((entry) => entry.key);

const SECRET_FIELD = /(token|password|pin|secret|hash)/i;

/** Deep-copy a value with credential-looking fields removed. */
export function redactSecrets(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redactSecrets);
  if (typeof value !== 'object' || value === null) return value;
  const out: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (SECRET_FIELD.test(key)) continue;
    out[key] = redactSecrets(entry);
  }
  return out;
}

export interface LocalDataExport {
  app: 'NurseVerse V3';
  exportedAtISO: string;
  noteEn: string;
  noteAr: string;
  entries: {
    key: string;
    labelEn: string;
    labelAr: string;
    sync: LocalDataSync;
    present: boolean;
    /** Parsed stored value with secrets redacted; null when absent/secret. */
    value: unknown;
  }[];
}

/**
 * Build the export document from raw stored values. Secret entries are
 * listed as present/absent only; their contents never leave the device
 * in an export file.
 */
export function buildLocalDataExport(
  rawByKey: Record<string, string | null>,
  exportedAtISO: string,
): LocalDataExport {
  return {
    app: 'NurseVerse V3',
    exportedAtISO,
    noteEn:
      'Your on-device NurseVerse data. Session tokens and password/PIN hashes are redacted. ' +
      'Entries marked syncs-when-signed-in may also exist on your server account; server-side records are not included in this file.',
    noteAr:
      'بيانات NurseVerse المحفوظة على هذا الجهاز. رموز الجلسة وبصمات كلمات المرور محذوفة من هذا الملف.',
    entries: LOCAL_DATA_INVENTORY.map((entry) => {
      const raw = rawByKey[entry.key] ?? null;
      let value: unknown = null;
      if (raw !== null && !entry.secret) {
        try {
          value = redactSecrets(JSON.parse(raw));
        } catch {
          value = raw;
        }
      } else if (raw !== null && entry.key === '@nurseverse/profile/v1') {
        // The profile itself is the learner's data; only its credential
        // hash is secret, and redactSecrets removes it.
        try {
          value = redactSecrets(JSON.parse(raw));
        } catch {
          value = null;
        }
      }
      return {
        key: entry.key,
        labelEn: entry.labelEn,
        labelAr: entry.labelAr,
        sync: entry.sync,
        present: raw !== null,
        value,
      };
    }),
  };
}

export async function collectLocalDataExport(
  nowISO: string = new Date().toISOString(),
): Promise<LocalDataExport> {
  const pairs = await AsyncStorage.multiGet(RESET_STORAGE_KEYS);
  const rawByKey: Record<string, string | null> = {};
  for (const [key, value] of pairs) rawByKey[key] = value;
  return buildLocalDataExport(rawByKey, nowISO);
}

export function localDataExportFilename(now: Date = new Date()): string {
  const stamp = now.toISOString().slice(0, 10);
  return `nurseverse-data-export-${stamp}.json`;
}

/**
 * Deliver the export: a real file download on web; on native the JSON
 * is handed to the system share sheet. Returns how it was delivered,
 * or throws with a learner-readable reason.
 */
export async function deliverLocalDataExport(
  doc: LocalDataExport,
): Promise<'download' | 'share'> {
  const json = JSON.stringify(doc, null, 2);
  const filename = localDataExportFilename(new Date(doc.exportedAtISO));
  const webDocument = (globalThis as { document?: Document }).document;
  if (webDocument && typeof URL !== 'undefined' && typeof Blob !== 'undefined') {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    try {
      const anchor = webDocument.createElement('a');
      anchor.href = url;
      anchor.download = filename;
      webDocument.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } finally {
      URL.revokeObjectURL(url);
    }
    return 'download';
  }
  // Lazy require keeps the web bundle free of a native-only path and
  // matches the storage-helper pattern used elsewhere in the app.
  const { Share } = require('react-native') as typeof import('react-native');
  await Share.share({ title: filename, message: json });
  return 'share';
}

/** Erase every inventoried local key. Server data is untouched. */
export async function eraseAllLocalData(): Promise<void> {
  await AsyncStorage.multiRemove(RESET_STORAGE_KEYS);
}
