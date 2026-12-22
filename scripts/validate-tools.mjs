// Validates every file in data/tools.
//
// Usage:
//   node scripts/validate-tools.mjs                         # validate all files
//   node scripts/validate-tools.mjs --added a.yml b.yml     # also apply contributor rules to new files
//   node scripts/validate-tools.mjs --added ... --check-urls  # and check that their URLs respond
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, loadTools, printErrors, relativeToRoot} from './lib/tools.mjs';

const args = process.argv.slice(2);
const checkUrls = args.includes('--check-urls');
const addedIndex = args.indexOf('--added');
const added =
  addedIndex === -1
    ? []
    : args
        .slice(addedIndex + 1)
        .filter((arg) => !arg.startsWith('--'))
        .map((file) => path.resolve(ROOT, file))
        .filter((file) => fs.existsSync(file));

const inActions = process.env.GITHUB_ACTIONS === 'true';
const warn = (file, message) =>
  console.warn(inActions ? `::warning file=${relativeToRoot(file)}::${message}` : `⚠ ${relativeToRoot(file)}: ${message}`);

const {entries, errors} = loadTools();
const byFile = new Map(entries.map((entry) => [entry.file, entry.data]));

for (const file of added) {
  const data = byFile.get(file);
  if (!data || typeof data !== 'object') continue;
  if (Array.isArray(data.tags) && data.tags.includes('favorite')) {
    errors.push({file, message: 'The "favorite" tag is set by maintainers only, please remove it'});
  }
  if (data.addedAt !== undefined) {
    warn(file, '"addedAt" is filled in automatically after merge, you can remove it');
  }
  if (Array.isArray(data.tags) && data.tags.includes('opensource') && !data.source) {
    warn(file, 'Open source tool without "source": please add the repository URL');
  }
}

async function checkUrl(file, field, url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {'user-agent': 'Mozilla/5.0 (compatible; awesome-ai-link-check)'},
    });
    // Many sites block bots (401/403/429), only report clear failures.
    if (response.status === 404 || response.status >= 500) {
      warn(file, `"${field}" ${url} responded with HTTP ${response.status}`);
    }
  } catch (error) {
    warn(file, `"${field}" ${url} is not reachable (${error.name === 'AbortError' ? 'timeout' : error.message})`);
  } finally {
    clearTimeout(timer);
  }
}

if (checkUrls) {
  const checks = [];
  for (const file of added) {
    const data = byFile.get(file);
    for (const field of ['website', 'source']) {
      if (typeof data?.[field] === 'string') checks.push(checkUrl(file, field, data[field]));
    }
  }
  await Promise.all(checks);
}

if (errors.length > 0) {
  printErrors(errors);
  console.error(`\n${errors.length} problem(s) found. See CONTRIBUTING.md for the expected format.`);
  process.exit(1);
}
console.log(`✅ ${entries.length} tools are valid${added.length ? ` (${added.length} new)` : ''}`);
