// Writes "addedAt" into tool files that do not have it yet (run after merge).
// The line is appended as text to keep the contributor's formatting and comments.
import fs from 'node:fs';
import yaml from 'js-yaml';
import {listToolFiles, relativeToRoot, today} from './lib/tools.mjs';

const date = today();
let stamped = 0;
for (const file of listToolFiles()) {
  const content = fs.readFileSync(file, 'utf8');
  let data;
  try {
    data = yaml.load(content);
  } catch {
    continue;
  }
  if (!data || typeof data !== 'object' || data.addedAt !== undefined) continue;
  fs.writeFileSync(file, `${content.replace(/\s*$/, '')}\naddedAt: ${date}\n`, 'utf8');
  console.log(`addedAt: ${date} -> ${relativeToRoot(file)}`);
  stamped++;
}
console.log(`✅ Stamped ${stamped} file(s)`);
