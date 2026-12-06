/**
 * NurseVerse V3 — expression of interest for partner programs.
 *
 * Stored on this device only. Nothing is sent to a server, a partner
 * or anyone else; saving the form creates no application and promises
 * no job, visa, licence, insurance or exam outcome. The learner can
 * delete their saved entries at any time (clearExpressionsOfInterest).
 *
 * AsyncStorage is loaded lazily inside load/save only, mirroring
 * src/agents/challengeAgent.ts, so the pure validation functions stay
 * importable in Jest without the native module. Tests inject an
 * in-memory adapter instead.
 */
import type { ExpressionOfInterest, PartnerProgramId } from './types';

export const EOI_STORAGE_KEY = '@nurseverse/partners/eoi/v1';

const PROGRAMS: PartnerProgramId[] = [
  'b2b-sponsorship',
  'jobs-board',
  'insurance-legal',
  'live-workshops',
];

export interface ExpressionOfInterestInput {
  program: PartnerProgramId | '';
  name: string;
  email: string;
  countryOfResidence: string;
  targetCountry?: string;
  specialty?: string;
  /** Raw form text; validated as a whole number of years, 0–60. */
  yearsExperience?: string;
  message?: string;
  consentToContact: boolean;
}

export interface BilingualError {
  en: string;
  ar: string;
}

export type ExpressionOfInterestErrors = Partial<
  Record<keyof ExpressionOfInterestInput, BilingualError>
>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateExpressionOfInterest(input: ExpressionOfInterestInput): {
  valid: boolean;
  errors: ExpressionOfInterestErrors;
} {
  const errors: ExpressionOfInterestErrors = {};

  if (!PROGRAMS.includes(input.program as PartnerProgramId)) {
    errors.program = { en: 'Choose a program.', ar: 'اختر برنامجاً.' };
  }
  if (input.name.trim().length < 2) {
    errors.name = { en: 'Enter your name.', ar: 'أدخل اسمك.' };
  }
  if (!EMAIL.test(input.email.trim())) {
    errors.email = { en: 'Enter a valid email address.', ar: 'أدخل بريداً إلكترونياً صحيحاً.' };
  }
  if (input.countryOfResidence.trim().length < 2) {
    errors.countryOfResidence = {
      en: 'Enter the country you live in now.',
      ar: 'أدخل البلد الذي تعيش فيه الآن.',
    };
  }
  const years = (input.yearsExperience ?? '').trim();
  if (years.length > 0) {
    const value = Number(years);
    if (!Number.isInteger(value) || value < 0 || value > 60) {
      errors.yearsExperience = {
        en: 'Years of experience must be a whole number from 0 to 60.',
        ar: 'سنوات الخبرة يجب أن تكون عدداً صحيحاً من صفر إلى ستين.',
      };
    }
  }
  if ((input.message ?? '').trim().length > 500) {
    errors.message = {
      en: 'Keep the message under 500 characters.',
      ar: 'اجعل الرسالة أقل من 500 حرف.',
    };
  }
  if (!input.consentToContact) {
    errors.consentToContact = {
      en: 'Consent is required to save your interest on this device.',
      ar: 'الموافقة مطلوبة لحفظ اهتمامك على هذا الجهاز.',
    };
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function createExpressionOfInterest(
  input: ExpressionOfInterestInput,
  now: Date = new Date(),
): ExpressionOfInterest {
  const check = validateExpressionOfInterest(input);
  if (!check.valid) {
    throw new Error(
      `Invalid expression of interest: ${Object.keys(check.errors).join(', ')}`,
    );
  }
  const years = (input.yearsExperience ?? '').trim();
  const optional = (value?: string) => {
    const trimmed = (value ?? '').trim();
    return trimmed.length > 0 ? trimmed : undefined;
  };
  return {
    id: `eoi-${now.getTime()}`,
    program: input.program as PartnerProgramId,
    name: input.name.trim(),
    email: input.email.trim(),
    countryOfResidence: input.countryOfResidence.trim(),
    targetCountry: optional(input.targetCountry),
    specialty: optional(input.specialty),
    yearsExperience: years.length > 0 ? Number(years) : undefined,
    message: optional(input.message),
    consentToContact: true,
    createdAt: now.toISOString(),
    storage: 'on-device-only',
  };
}

export interface EoiStorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem?(key: string): Promise<void>;
}

function getStorage(): EoiStorageAdapter {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as EoiStorageAdapter;
}

function isStoredEntry(value: unknown): value is ExpressionOfInterest {
  if (typeof value !== 'object' || value === null) return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.id === 'string' &&
    PROGRAMS.includes(entry.program as PartnerProgramId) &&
    typeof entry.name === 'string' &&
    typeof entry.email === 'string' &&
    entry.consentToContact === true &&
    entry.storage === 'on-device-only'
  );
}

export async function loadExpressionsOfInterest(
  storage: EoiStorageAdapter = getStorage(),
): Promise<ExpressionOfInterest[]> {
  try {
    const raw = await storage.getItem(EOI_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isStoredEntry);
  } catch {
    return [];
  }
}

export async function saveExpressionOfInterest(
  entry: ExpressionOfInterest,
  storage: EoiStorageAdapter = getStorage(),
): Promise<ExpressionOfInterest[]> {
  const existing = await loadExpressionsOfInterest(storage);
  const next = [...existing.filter((item) => item.id !== entry.id), entry];
  await storage.setItem(EOI_STORAGE_KEY, JSON.stringify(next));
  return next;
}

export async function clearExpressionsOfInterest(
  storage: EoiStorageAdapter = getStorage(),
): Promise<void> {
  if (storage.removeItem) {
    await storage.removeItem(EOI_STORAGE_KEY);
  } else {
    await storage.setItem(EOI_STORAGE_KEY, '[]');
  }
}
