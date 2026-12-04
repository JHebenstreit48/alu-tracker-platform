import fs from 'fs';
import path from 'path';
import { NOT_ON_MEI } from '@/scripts/maintenance/removeMei/notOnMei';

const SEEDS_DIR = path.resolve(__dirname, '../../seeds/cars');
const STAT_FILES = ['stock.json', 'maxStar.json', 'gold.json'] as const;
const NEW_KEYS = new Set(NOT_ON_MEI);

type StatFile = (typeof STAT_FILES)[number];

/** Every car folder (a folder containing car.json). */
function findCarFolders(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const here = entries.some((entry) => entry.isFile() && entry.name === 'car.json') ? [dir] : [];
  const below = entries
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => findCarFolders(path.join(dir, entry.name)));
  return [...here, ...below];
}

/** True if the value holds at least one number other than 0. */
function hasRealNumber(value: unknown): boolean {
  if (typeof value === 'number') return value !== 0;
  if (Array.isArray(value)) return value.some(hasRealNumber);
  if (typeof value === 'object' && value !== null) return Object.values(value).some(hasRealNumber);
  return false;
}

/** "missing" (no file), "empty" (no real numbers) or null (has data). */
function checkFile(carFolder: string, file: StatFile): 'missing' | 'empty' | null {
  const fullPath = path.join(carFolder, 'stats', file);
  if (!fs.existsSync(fullPath)) return 'missing';
  try {
    return hasRealNumber(JSON.parse(fs.readFileSync(fullPath, 'utf8'))) ? null : 'empty';
  } catch {
    return 'empty';
  }
}

/** normalizedKey from car.json, or null if unreadable. */
function readKey(carFolder: string): string | null {
  try {
    const car = JSON.parse(fs.readFileSync(path.join(carFolder, 'car.json'), 'utf8')) as {
      normalizedKey?: unknown;
    };
    return typeof car.normalizedKey === 'string' ? car.normalizedKey : null;
  } catch {
    return null;
  }
}

/** Case-insensitive sort, like VS Code's explorer. */
function byName(a: string, b: string): number {
  return a.localeCompare(b, undefined, { sensitivity: 'base' });
}

function printGroup(title: string, lines: string[]): void {
  console.log(`${title} (${lines.length})`);
  lines.forEach((line) => console.log(line));
  console.log('');
}

function main() {
  const folders = findCarFolders(SEEDS_DIR).sort(byName);
  const newMissing: string[] = [];
  const oldMissing: string[] = [];
  const foundKeys = new Set<string>();

  for (const folder of folders) {
    const key = readKey(folder);
    if (key) foundKeys.add(key);
    const issues = STAT_FILES.flatMap((file) => {
      const result = checkFile(folder, file);
      return result ? [`${file.replace('.json', '')} ${result}`] : [];
    });
    if (!issues.length) continue;
    const line = `  ${path.relative(SEEDS_DIR, folder)}  (${issues.join(', ')})`;
    (key && NEW_KEYS.has(key) ? newMissing : oldMissing).push(line);
  }

  const newTotal = NOT_ON_MEI.filter((key) => foundKeys.has(key)).length;
  const oldTotal = folders.length - newTotal;
  const missing = newMissing.length + oldMissing.length;

  console.log(`Checked ${folders.length} cars`);
  console.log(`  Complete main stats: ${folders.length - missing}`);
  console.log(`  Missing or empty: ${missing}`);
  console.log(`    Newer cars (not on MEI): ${newMissing.length} of ${newTotal}`);
  console.log(`    Older cars: ${oldMissing.length} of ${oldTotal}\n`);

  // Keys in notOnMei.ts with no matching car.json (typos or not seeded yet)
  const unmatched = NOT_ON_MEI.filter((key) => !foundKeys.has(key));
  if (unmatched.length) printGroup('Unmatched notOnMei keys', unmatched.map((k) => `  ${k}`));

  printGroup('NEWER CARS (not on MEI)', newMissing);
  printGroup('OLDER CARS', oldMissing);
}

main();