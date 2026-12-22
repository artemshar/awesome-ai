// Compiles data/tools/*.yml into src/data/generated/tools.json for the site.
import fs from 'node:fs';
import path from 'node:path';
import {GENERATED_JSON, loadToolsOrExit, relativeToRoot, today} from './lib/tools.mjs';

const tools = loadToolsOrExit();
fs.mkdirSync(path.dirname(GENERATED_JSON), {recursive: true});
fs.writeFileSync(GENERATED_JSON, `${JSON.stringify({generatedAt: today(), tools}, null, 2)}\n`, 'utf8');
console.log(`✅ ${tools.length} tools written to ${relativeToRoot(GENERATED_JSON)}`);
