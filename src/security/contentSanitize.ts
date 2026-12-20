/**
 * NurseVerse V3 — user-generated text sanitization (display + ingest).
 *
 * User text renders through React Native <Text>, never as markup, so
 * classic HTML XSS has no sink here. What plain text CAN still do:
 *  - bidi overrides/isolates (U+202A–202E, U+2066–2069, U+200E/200F,
 *    U+061C) reorder displayed text — the "trojan source" trick that
 *    makes a link or instruction read as something it is not;
 *  - zero-width / BOM / word-joiner characters hide content from
 *    search, moderation word lists and duplicate detection;
 *  - C0/C1 control characters corrupt exports, logs and share text;
 *  - unbounded length from a server row (a post inserted straight
 *    through the API bypasses the composer's client validation) is a
 *    storage/render denial-of-service on low-end phones.
 *
 * sanitizeUserText strips the spoofing/control characters, NFC-
 * normalises, and caps length. It deliberately KEEPS ZWNJ (U+200C,
 * needed for correct Arabic/Persian orthography) and ZWJ (U+200D,
 * needed for emoji sequences) — stripping those would corrupt
 * legitimate learner text. Arabic RTL rendering does not need bidi
 * control characters; the platform bidi algorithm handles it.
 */

// C0 controls except \n and \t, DEL, and C1 controls.
// eslint-disable-next-line no-control-regex
const CONTROLS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/g;
// Bidi embeddings/overrides/isolates + directional marks.
const BIDI_CONTROLS = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;
// Zero-width space, word joiner, BOM/ZWNBSP, soft hyphen, interlinear
// annotation anchors — invisible characters with no learner use.
const INVISIBLES = /[\u00ad\u200b\u2060-\u2064\ufeff\ufff9-\ufffb]/g;

const UNSAFE_ANY = new RegExp(`${CONTROLS.source}|${BIDI_CONTROLS.source}|${INVISIBLES.source}`);

/** True when the text carries spoofing/control characters (for validation). */
export function containsUnsafeTextControls(value: unknown): boolean {
  return typeof value === 'string' && UNSAFE_ANY.test(value);
}

export interface SanitizeOptions {
  /** Hard cap applied after stripping; omit for no cap. */
  maxLength?: number;
  /** Collapse newlines/tabs to spaces (titles, names, one-line fields). */
  singleLine?: boolean;
}

/**
 * Clean user text for storage/display. Non-strings become ''.
 * Never throws; the result is always safe to render, export or share.
 */
export function sanitizeUserText(value: unknown, options: SanitizeOptions = {}): string {
  if (typeof value !== 'string') return '';
  let text = value
    .normalize('NFC')
    .replace(CONTROLS, '')
    .replace(BIDI_CONTROLS, '')
    .replace(INVISIBLES, '');
  if (options.singleLine) text = text.replace(/[\r\n\t]+/g, ' ');
  else text = text.replace(/\r\n?/g, '\n');
  if (options.maxLength !== undefined && text.length > options.maxLength) {
    text = text.slice(0, options.maxLength);
  }
  return text;
}
