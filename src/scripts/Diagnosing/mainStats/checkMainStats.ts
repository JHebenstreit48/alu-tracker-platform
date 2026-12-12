import fs from 'fs';
import path from 'path';
import { NOT_ON_MEI } from '@/scripts/maintenance/removeMei/notOnMei';

// Usage: npm run check:main-stats                       (one line per car)
//        npm run check:main-stats -- --details            (every field listed)
//        npm run check:main-stats -- --keys=key1,key2     (only these cars; add --details if wanted)
const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const DETAILS = process.argv.includes('--details');
const KEYS_ARG = process.argv.find((a) => a.startsWith('--keys='));
const ONLY_KEYS = KEYS_ARG ? new Set(KEYS_ARG.slice(7).split(',').map((k) => k.trim()).filter(Boolean)) : null;
const NEW_KEYS = new Set(NOT_ON_MEI);
const FIELDS = ['rank', 'topSpeed', 'acceleration', 'handling', 'nitro'] as const;
const STAR_KEYS = ['oneStar', 'twoStar', 'threeStar', 'fourStar', 'fiveStar', 'sixStar'];

type Json = Record<string, unknown>;
type Result = { labels: string[]; details: string[] };

function findCarFolders(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const here = entries.some((e) => e.isFile() && e.name === 'car.json') ? [dir] : [];
  const below = entries.filter((e) => e.isDirectory()).flatMap((e) => findCarFolders(path.join(dir, e.name)));
  return [...here, ...below];
}

function readJson(file: string): Json | null {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')) as Json; } catch { return null; }
}

/** True if every field is a number other than 0. */
function isFinished(obj: unknown): boolean {
  if (typeof obj !== 'object' || obj === null) return false;
  return FIELDS.every((f) => typeof (obj as Json)[f] === 'number' && (obj as Json)[f] !== 0);
}

/** Raw text: rank is a whole number, the other stats have exactly 2 decimals. */
function formatIssues(text: string, fileKey: string): string[] {
  const issues: string[] = [];
  let section = fileKey;
  for (const [, field, value] of text.matchAll(/"(\w+)"\s*:\s*(\{|-?[\d.]+)/g)) {
    if (value === '{') { section = field; continue; }
    if (value === '0') continue;
    const ok = field === 'rank' ? /^\d+$/.test(value) : /^\d+\.\d{2}$/.test(value);
    if (!ok) issues.push(`${section === fileKey ? '' : `${section} `}${field} ${value}`);
  }
  return issues;
}

/** Short labels for the summary line, plus details for --details. */
function checkFile(folder: string, file: string, keys: string[]): Result {
  const name = file.replace('.json', '');
  const full = path.join(folder, 'stats', file);
  if (!fs.existsSync(full)) return { labels: [`${name} missing`], details: [] };
  const json = readJson(full);
  if (!json) return { labels: [`${name} unreadable`], details: [] };

  const labels: string[] = [];
  const details: string[] = [];
  const unfinished = keys.filter((k) => !isFinished(json[k]));
  const extra = Object.keys(json).filter((k) => !keys.includes(k));
  const format = formatIssues(fs.readFileSync(full, 'utf8'), name);
  if (unfinished.length === keys.length) labels.push(`${name} empty`);
  else if (unfinished.length) labels.push(`${name} unfinished`);
  if (extra.length) labels.push(`${name} wrong keys`);
  if (format.length) labels.push(`${name} format`);
  if (unfinished.length) details.push(`${name} unfinished: ${unfinished.join(', ')}`);
  if (extra.length) details.push(`${name} unexpected key: ${extra.join(', ')}`);
  if (format.length) details.push(`${name} format: ${format.join(', ')}`);
  return { labels, details };
}

/** maxStar keys follow the car's star count (3★ cars stop at threeStar). */
function checkCar(folder: string, stars: number): Result {
  const results = [
    checkFile(folder, 'stock.json', ['stock']),
    checkFile(folder, 'maxStar.json', STAR_KEYS.slice(0, stars)),
    checkFile(folder, 'gold.json', ['gold']),
  ];
  return { labels: results.flatMap((r) => r.labels), details: results.flatMap((r) => r.details) };
}

const byName = (a: string, b: string) => a.localeCompare(b, undefined, { sensitivity: 'base' });

function printGroup(title: string, lines: string[]): void {
  if (!lines.length) return;
  console.log(`${title} (${lines.length})\n${lines.join('\n')}\n`);
}

function main() {
  const folders = findCarFolders(SEEDS_DIR).sort(byName);
  const newer: string[] = [];
  const older: string[] = [];
  const foundKeys = new Set<string>();
  let formatOnly = 0;
  let checked = 0;

  for (const folder of folders) {
    const car = readJson(path.join(folder, 'car.json'));
    const key = typeof car?.normalizedKey === 'string' ? car.normalizedKey : null;
    if (key) foundKeys.add(key);
    if (ONLY_KEYS && (!key || !ONLY_KEYS.has(key))) continue;
    checked++;
    const stars = typeof car?.stars === 'number' ? car.stars : 0;
    const result = stars ? checkCar(folder, stars) : { labels: ['car.json has no stars'], details: [] };
    if (!result.labels.length) continue;
    if (result.labels.every((l) => l.endsWith('format'))) formatOnly++;
    let line = `  ${path.relative(SEEDS_DIR, folder)}  [${key ?? 'no normalizedKey'}]  (${result.labels.join(', ')})`;
    if (DETAILS && result.details.length) line += `\n      - ${result.details.join('\n      - ')}`;
    (key && NEW_KEYS.has(key) ? newer : older).push(line);
  }

  const inScope = (k: string) => foundKeys.has(k) && (!ONLY_KEYS || ONLY_KEYS.has(k));
  const newTotal = NOT_ON_MEI.filter(inScope).length;
  const unfinished = newer.length + older.length;
  console.log(`Checked ${checked} cars`);
  console.log(`  Complete main stats: ${checked - unfinished}`);
  console.log(`  Not complete: ${unfinished} (${formatOnly} only need number formatting)`);
  if (newTotal) console.log(`    Newer cars (not on MEI): ${newer.length} of ${newTotal}`);
  if (checked - newTotal) console.log(`    Older cars: ${older.length} of ${checked - newTotal}`);
  console.log('');

  // Keys that match no car.json (typos or not seeded yet)
  const unmatched = [...(ONLY_KEYS ?? NOT_ON_MEI)].filter((k) => !foundKeys.has(k));
  if (unmatched.length) printGroup(ONLY_KEYS ? 'Unknown --keys' : 'Unmatched notOnMei keys', unmatched.map((k) => `  ${k}`));
  printGroup('NEWER CARS (not on MEI)', newer);
  printGroup('OLDER CARS', older);
}

main();