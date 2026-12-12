
import fs from 'fs';
import path from 'path';
import { NOT_ON_MEI } from '@/scripts/maintenance/removeMei/notOnMei';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../../lists/mainStats');
const OUT_FILE = path.join(OUT_DIR, 'main-stats.txt');

const NEW_KEYS = new Set(NOT_ON_MEI);
const FIELDS = ['rank', 'topSpeed', 'acceleration', 'handling', 'nitro'] as const;
const STAR_KEYS = ['oneStar', 'twoStar', 'threeStar', 'fourStar', 'fiveStar', 'sixStar'];

type Json = Record<string, unknown>;
type CarInfo = {
  brand?: string;
  model?: string;
  normalizedKey?: string;
  stars?: number;
};

type CheckResult = {
  issues: string[];
  formatOnly: boolean;
};

function findCarFolders(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const here = entries.some((entry) => entry.isFile() && entry.name === 'car.json') ? [dir] : [];
  const below = entries
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => findCarFolders(path.join(dir, entry.name)));

  return [...here, ...below];
}

function readJson(file: string): Json | null {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as Json;
  } catch {
    return null;
  }
}

function isFinished(obj: unknown): boolean {
  if (typeof obj !== 'object' || obj === null) return false;
  return FIELDS.every((field) =>
    typeof (obj as Json)[field] === 'number' && (obj as Json)[field] !== 0
  );
}

function formatIssues(text: string, fileKey: string): string[] {
  const issues: string[] = [];
  let section = fileKey;

  for (const [, field, value] of text.matchAll(/"(\w+)"\s*:\s*(\{|-?[\d.]+)/g)) {
    if (value === '{') {
      section = field;
      continue;
    }

    if (value === '0') continue;

    const valid = field === 'rank'
      ? /^\d+$/.test(value)
      : /^\d+\.\d{2}$/.test(value);

    if (!valid) {
      issues.push(`${section === fileKey ? '' : `${section} `}${field}: ${value}`);
    }
  }

  return issues;
}

function checkFile(folder: string, file: string, keys: string[]): string[] {
  const full = path.join(folder, 'stats', file);
  const name = file.replace('.json', '');

  if (!fs.existsSync(full)) return [`${name}: missing file`];

  const json = readJson(full);
  if (!json) return [`${name}: unreadable JSON`];

  const issues: string[] = [];
  const unfinished = keys.filter((key) => !isFinished(json[key]));
  const extra = Object.keys(json).filter((key) => !keys.includes(key));
  const format = formatIssues(fs.readFileSync(full, 'utf8'), name);

  if (unfinished.length) {
    issues.push(`${name}: unfinished ${unfinished.join(', ')}`);
  }

  if (extra.length) {
    issues.push(`${name}: unexpected keys ${extra.join(', ')}`);
  }

  if (format.length) {
    issues.push(`${name}: formatting ${format.join(', ')}`);
  }

  return issues;
}

function checkCar(folder: string, stars: number): CheckResult {
  const issues = [
    ...checkFile(folder, 'stock.json', ['stock']),
    ...checkFile(folder, 'maxStar.json', STAR_KEYS.slice(0, stars)),
    ...checkFile(folder, 'gold.json', ['gold']),
  ];

  const formatOnly = issues.length > 0 &&
    issues.every((issue) => issue.includes(': formatting'));

  return { issues, formatOnly };
}

function main(): void {
  const folders = findCarFolders(SEEDS_DIR).sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base' })
  );

  const newer: string[] = [];
  const older: string[] = [];
  let complete = 0;
  let unfinished = 0;
  let formatOnly = 0;
  let checked = 0;

  for (const folder of folders) {
    const car = readJson(path.join(folder, 'car.json')) as CarInfo | null;
    if (!car) continue;

    checked++;

    const key = car.normalizedKey ?? 'no normalizedKey';
    const name = [car.brand, car.model].filter(Boolean).join(' ') || 'Unknown car';
    const stars = typeof car.stars === 'number' ? car.stars : 0;

    const result = stars
      ? checkCar(folder, stars)
      : { issues: ['car.json: missing or invalid star count'], formatOnly: false };

    if (!result.issues.length) {
      complete++;
      continue;
    }

    unfinished++;
    if (result.formatOnly) formatOnly++;

    const entry = [
      `${name} [${key}]`,
      `  Path: ${path.relative(SEEDS_DIR, folder)}`,
      ...result.issues.map((issue) => `  - ${issue}`),
    ].join('\n');

    (NEW_KEYS.has(key) ? newer : older).push(entry);
  }

  const lines = [
    'MAIN STATS REPORT',
    `Generated: ${new Date().toLocaleString()}`,
    `Cars checked: ${checked}`,
    `Complete: ${complete}`,
    `Incomplete: ${unfinished}`,
    `Only needing number formatting: ${formatOnly}`,
    `Newer cars (not on MEI): ${newer.length}`,
    `Older cars: ${older.length}`,
    '',
    `NEWER CARS — NOT ON MEI (${newer.length})`,
    '',
    ...(newer.length ? newer : ['None']),
    '',
    `OLDER CARS (${older.length})`,
    '',
    ...(older.length ? older : ['None']),
    '',
  ];

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, lines.join('\n'), 'utf8');

  console.log(`Checked ${checked} cars.`);
  console.log(`Complete: ${complete} | Incomplete: ${unfinished}`);
  console.log(`Report saved to: ${OUT_FILE}`);
}

main();
