import { isPlausibleEmail, normalizeEmail } from './authHardening';

/** Owner rule (2026-12-11): entry only via confirmed Gmail, Google, or Facebook. */
export const GMAIL_ONLY_MESSAGE =
  'Use a Gmail address (@gmail.com), or continue with Google or Facebook. Other email addresses cannot register or sign in.';
export const GMAIL_ONLY_MESSAGE_AR =
  'استخدم بريد Gmail (@gmail.com)، أو كمّل بجوجل أو فيسبوك. أي بريد تاني مش هيقدر يسجل أو يدخل.';

export function isGmailAddress(email: string): boolean {
  if (!isPlausibleEmail(email)) return false;
  const domain = normalizeEmail(email).split('@')[1];
  return domain === 'gmail.com' || domain === 'googlemail.com';
}

export type RegistrationProvider = 'email' | 'google' | 'facebook';

export function isAllowedRegistration(provider: string | undefined, email: string): boolean {
  if (provider === 'google' || provider === 'facebook') return true;
  return provider === 'email' && isGmailAddress(email);
}
