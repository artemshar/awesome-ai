import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import yaml from 'js-yaml';
import {Categories, CategoryList, Tags, TagList} from '../../src/data/taxonomy.ts';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const TOOLS_DIR = path.join(ROOT, 'data', 'tools');
export const SCHEMA_PATH = path.join(ROOT, 'data', 'tool.schema.json');
export const GENERATED_JSON = path.join(ROOT, 'src', 'data', 'generated', 'tools.json');

export {Categories, CategoryList, Tags, TagList};

const ALLOWED_KEYS = ['title', 'description', 'website', 'source', 'categories', 'tags', 'preview', 'addedAt'];
const FILENAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*\.yml$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const LICENSE_TAGS = ['opensource', 'proprietary'];
const PLACEHOLDERS = {
  file: 'your-tool-name.yml',
  title: 'Your Tool',
  description: 'One or two plain sentences about what the tool does',
  host: 'example.com',
};

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function relativeToRoot(file) {
  return path.relative(ROOT, file).split(path.sep).join('/');
}

export function listToolFiles() {
  return fs
    .readdirSync(TOOLS_DIR)
    .filter((name) => name.endsWith('.yml') || name.endsWith('.yaml'))
    .sort()
    .map((name) => path.join(TOOLS_DIR, name));
}

function isHttpUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

/** Comparable form of a URL for duplicate detection. */
export function normalizeUrl(value) {
  const url = new URL(value);
  for (const key of [...url.searchParams.keys()]) {
    if (key.startsWith('utm_') || key === 'ref' || key === 'source') url.searchParams.delete(key);
  }
  const host = url.hostname.replace(/^www\./, '');
  const pathname = url.pathname.replace(/\/+$/, '');
  const search = url.searchParams.toString();
  return `${host}${pathname}${search ? `?${search}` : ''}`.toLowerCase();
}

function toDateString(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return value;
}

/** Date of the commit that added the file, or null outside git / for new files. */
function gitAddedDate(file) {
  try {
    const out = execFileSync(
      'git',
      ['log', '--diff-filter=A', '--follow', '--format=%cs', '--', relativeToRoot(file)],
      {cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']},
    ).trim();
    const dates = out.split('\n').filter(Boolean);
    return dates.at(-1) ?? null;
  } catch {
    return null;
  }
}

/**
 * Validates one parsed YAML document.
 * @returns {string[]} human readable errors
 */
export function validateTool(file, data) {
  const errors = [];
  const name = path.basename(file);

  if (!FILENAME_RE.test(name)) {
    errors.push(`File name "${name}" must be lowercase letters, digits and dashes, ending with .yml (e.g. my-tool.yml)`);
  }
  if (name === PLACEHOLDERS.file) {
    errors.push(`Rename "${name}" to the name of your tool, e.g. my-tool.yml`);
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    errors.push('The file must contain a YAML mapping (key: value pairs)');
    return errors;
  }

  for (const key of Object.keys(data)) {
    if (!ALLOWED_KEYS.includes(key)) {
      errors.push(`Unknown field "${key}". Allowed fields: ${ALLOWED_KEYS.join(', ')}`);
    }
  }

  const {title, description, website, source, categories, tags, preview} = data;
  const addedAt = toDateString(data.addedAt);

  if (typeof title !== 'string' || title.trim() === '') {
    errors.push('"title" is required');
  } else {
    if (title.length > 60) errors.push(`"title" is too long (${title.length} > 60 characters)`);
    if (title === PLACEHOLDERS.title) errors.push('Replace the placeholder "title"');
  }

  if (typeof description !== 'string' || description.trim() === '') {
    errors.push('"description" is required');
  } else {
    if (description.length < 10) errors.push('"description" is too short (min 10 characters)');
    if (description.length > 300) errors.push(`"description" is too long (${description.length} > 300 characters)`);
    if (/\n/.test(description.trim())) errors.push('"description" must be a single line');
    if (description.startsWith(PLACEHOLDERS.description)) errors.push('Replace the placeholder "description"');
  }

  if (!isHttpUrl(website)) {
    errors.push('"website" must be a valid http(s) URL');
  } else if (new URL(website).hostname === PLACEHOLDERS.host) {
    errors.push('Replace the placeholder "website"');
  }

  if (source !== undefined && source !== null && !isHttpUrl(source)) {
    errors.push('"source" must be a valid http(s) URL or be omitted');
  }
  if (preview !== undefined && preview !== null && !isHttpUrl(preview)) {
    errors.push('"preview" must be a valid http(s) URL or be omitted');
  }

  if (!Array.isArray(categories) || categories.length === 0) {
    errors.push(`"categories" must be a non-empty list, e.g. [developmentEnvironment]. Allowed: ${CategoryList.join(', ')}`);
  } else {
    if (categories.length > 4) errors.push('"categories": pick at most 4 (ideally 1-3)');
    if (new Set(categories).size !== categories.length) errors.push('"categories" contains duplicates');
    for (const category of categories) {
      if (!CategoryList.includes(category)) {
        const hint = TagList.includes(category) ? ` ("${category}" is a tag, move it to "tags")` : '';
        errors.push(`Unknown category "${category}"${hint}. Allowed: ${CategoryList.join(', ')}`);
      }
    }
  }

  if (!Array.isArray(tags) || tags.length === 0) {
    errors.push('"tags" must be a non-empty list, e.g. [proprietary] or [opensource, mcp]');
  } else {
    if (new Set(tags).size !== tags.length) errors.push('"tags" contains duplicates');
    for (const tag of tags) {
      if (!TagList.includes(tag)) {
        const hint = CategoryList.includes(tag) ? ` ("${tag}" is a category, move it to "categories")` : '';
        errors.push(`Unknown tag "${tag}"${hint}. Allowed: ${TagList.join(', ')}`);
      }
    }
    const licenses = tags.filter((tag) => LICENSE_TAGS.includes(tag));
    if (licenses.length !== 1) errors.push('"tags" must contain exactly one of: opensource, proprietary');
  }

  if (addedAt !== undefined && (typeof addedAt !== 'string' || !DATE_RE.test(addedAt))) {
    errors.push('"addedAt" must be a date in YYYY-MM-DD format (or be omitted, it is filled in automatically)');
  }

  return errors;
}

/** Converts a validated YAML document into the shape used by the site and the README. */
function normalizeTool(file, data) {
  return {
    slug: path.basename(file).replace(/\.ya?ml$/, ''),
    title: data.title.trim(),
    description: data.description.trim(),
    preview: data.preview ?? null,
    website: data.website,
    source: data.source ?? null,
    categories: data.categories,
    tags: data.tags,
    addedAt: toDateString(data.addedAt) ?? gitAddedDate(file) ?? today(),
  };
}

/** Errors that involve several files (duplicates). */
function crossFileErrors(entries) {
  const errors = [];
  const seen = {title: new Map(), website: new Map()};
  // Merged files already have addedAt: check them first so a duplicate is reported on the new file
  const ordered = [...entries].sort((a, b) => Number(a.data?.addedAt === undefined) - Number(b.data?.addedAt === undefined));
  for (const {file, data} of ordered) {
    if (typeof data?.title === 'string') {
      const key = data.title.trim().toLowerCase();
      const other = seen.title.get(key);
      if (other) errors.push({file, message: `Duplicate title "${data.title}", already used in ${relativeToRoot(other)}`});
      else seen.title.set(key, file);
    }
    if (isHttpUrl(data?.website)) {
      const key = normalizeUrl(data.website);
      const other = seen.website.get(key);
      if (other) errors.push({file, message: `Duplicate website ${data.website}, already listed in ${relativeToRoot(other)}`});
      else seen.website.set(key, file);
    }
  }
  return errors;
}

/** Keeps data/tool.schema.json enums in sync with src/data/taxonomy.ts. */
function schemaErrors() {
  const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  const errors = [];
  const same = (a, b) => a.length === b.length && a.every((value) => b.includes(value));
  if (!same(schema.properties.categories.items.enum, CategoryList)) {
    errors.push({file: SCHEMA_PATH, message: 'categories enum does not match Categories in src/data/taxonomy.ts'});
  }
  if (!same(schema.properties.tags.items.enum, TagList)) {
    errors.push({file: SCHEMA_PATH, message: 'tags enum does not match Tags in src/data/taxonomy.ts'});
  }
  return errors;
}

/**
 * Reads, validates and normalizes every file in data/tools.
 * @returns {{tools: object[], entries: {file: string, data: any}[], errors: {file: string, message: string}[]}}
 */
export function loadTools() {
  const entries = [];
  const errors = [...schemaErrors()];

  for (const file of listToolFiles()) {
    let data;
    try {
      data = yaml.load(fs.readFileSync(file, 'utf8'));
    } catch (error) {
      errors.push({file, message: `Invalid YAML: ${error.message.split('\n')[0]}`});
      continue;
    }
    entries.push({file, data});
    for (const message of validateTool(file, data)) errors.push({file, message});
  }
  errors.push(...crossFileErrors(entries));

  const tools = errors.length === 0 ? entries.map(({file, data}) => normalizeTool(file, data)) : [];
  return {tools, entries, errors};
}

export function printErrors(errors) {
  const inActions = process.env.GITHUB_ACTIONS === 'true';
  for (const {file, message} of errors) {
    const rel = relativeToRoot(file);
    console.error(inActions ? `::error file=${rel}::${message}` : `✖ ${rel}: ${message}`);
  }
}

/** Loads tools or exits the process with a readable error list. */
export function loadToolsOrExit() {
  const result = loadTools();
  if (result.errors.length > 0) {
    printErrors(result.errors);
    console.error(`\n${result.errors.length} problem(s) found in data/tools. See CONTRIBUTING.md for the format.`);
    process.exit(1);
  }
  return result.tools;
}
