// Extracts index metadata for levels from ../../curriculum/level-NN.ts into meta-NN.json (one-off helper).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
for (const nn of ['07', '08', '09', '10', '11', '12']) {
  const src = fs.readFileSync(path.join(here, `../../curriculum/level-${nn}.ts`), 'utf8');
  const body = src.slice(src.indexOf('= [') + 2, src.lastIndexOf(']') + 1);
  const arr = new Function(`return ${body}`)();
  fs.writeFileSync(path.join(here, `meta-${nn}.json`), JSON.stringify(arr, null, 1));
  console.log(nn, arr.length);
}
