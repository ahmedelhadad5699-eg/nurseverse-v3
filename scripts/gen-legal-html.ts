/**
 * Generate public/privacy.html, public/terms.html and
 * public/data-deletion.html from src/legal/content.ts so the static
 * GitHub Pages URLs always match the in-app Legal screen.
 * Run: bun scripts/gen-legal-html.ts
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LEGAL_DOCS, type LegalDoc } from '../src/legal/content';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function page(doc: LegalDoc): string {
  const sections = doc.sections
    .map(
      (section) => `    <section>
      <h2>${escapeHtml(section.titleEn)}</h2>
      <p class="ar" dir="rtl" lang="ar">${escapeHtml(section.titleAr)}</p>
      <p>${escapeHtml(section.bodyEn)}</p>
      <p class="ar" dir="rtl" lang="ar">${escapeHtml(section.bodyAr)}</p>
    </section>`,
    )
    .join('\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<!-- Static legal page: no script, no external load of any kind.
     GitHub Pages cannot set headers, so the policy rides in meta;
     frame-ancestors is unavailable in meta form (honest limit). -->
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'" />
<meta name="referrer" content="strict-origin-when-cross-origin" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#04101F" />
<title>${escapeHtml(doc.titleEn)} — NurseVerse V3</title>
<style>
  body { margin:0; background:#04101F; color:#E8F4FF; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 32px 20px 56px; }
  h1 { color:#00E5FF; font-size: 30px; margin: 0 0 4px; }
  .sub { color:#8FB0CC; margin: 0 0 28px; }
  section { background:#0A1B2E; border:1px solid #123049; border-radius:16px; padding:18px 20px; margin-bottom:16px; }
  h2 { color:#00E5FF; font-size:19px; margin:0 0 6px; }
  p { line-height:1.65; margin:8px 0; }
  .ar { color:#8FB0CC; text-align:right; }
  footer { color:#84B0D4; font-size:13px; text-align:center; margin-top:28px; line-height:1.6; }
  a { color:#00E5FF; }
</style>
</head>
<body>
<main>
  <h1>${escapeHtml(doc.titleEn)}</h1>
  <p class="sub" dir="rtl" lang="ar">${escapeHtml(doc.titleAr)}</p>
  <p class="sub">NurseVerse V3 — Global Nursing Education · Updated ${doc.updatedISO}</p>
${sections}
  <footer>
    Educational content only; not clinical guidance, certification, or a guarantee of any outcome.<br />
    <a href="./">Open NurseVerse V3</a> · <a href="./privacy.html">Privacy</a> ·
    <a href="./terms.html">Terms</a> · <a href="./data-deletion.html">Data Deletion</a>
  </footer>
</main>
</body>
</html>
`;
}

for (const doc of Object.values(LEGAL_DOCS)) {
  const filename = doc.id === 'privacy' ? 'privacy.html' : doc.id === 'terms' ? 'terms.html' : 'data-deletion.html';
  writeFileSync(join(process.cwd(), 'public', filename), page(doc));
  console.log(`wrote public/${filename}`);
}
