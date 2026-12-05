// Adds a dark page background to the exported web index.html so the area
// outside the React root never flashes white on mobile browsers.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const path = 'dist/index.html';
if (!existsSync(path)) {
  console.error('dist/index.html not found — run expo export first');
  process.exit(1);
}
const html = readFileSync(path, 'utf8');
if (html.includes('background-color:#030B15')) {
  console.log('already patched');
  process.exit(0);
}
writeFileSync(path, html.replace('</head>', '<style>html,body{background-color:#030B15;}</style></head>'));
console.log('patched dist/index.html');
