
import fs from 'fs';
import path from 'path';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../../lists/obtainableVia');
const OUT_FILE = path.join(OUT_DIR, 'obtainable-via.txt');

type Bucket = 'newFormat' | 'partial' | 'oldFormat' | 'missing';

type CarEntry = {
  brand?: string;
  model?: string;
  normalizedKey?: string;
  obtainableVia?: unknown;
};

function findCarFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return findCarFiles(full);
    return entry.name === 'car.json' ? [full] : [];
  });
}

function isGroupedEntry(value: unknown): value is { status: unknown; methods: unknown } {
  return typeof value === 'object' && value !== null &&
    'status' in value && 'methods' in value;
}

function hasStringMethods(group: { methods: unknown }): boolean {
  return Array.isArray(group.methods) &&
    group.methods.some((method) => typeof method === 'string');
}

function classify(value: unknown): Bucket {
  if (value === undefined || value === null || value === '') return 'missing';
  if (typeof value === 'string') return 'oldFormat';
  if (!Array.isArray(value) || value.length === 0) return 'missing';
  if (!value.every(isGroupedEntry)) return 'oldFormat';
  return value.some(hasStringMethods) ? 'partial' : 'newFormat';
}

function main(): void {
  const buckets: Record<Bucket, string[]> = {
    newFormat: [],
    partial: [],
    oldFormat: [],
    missing: [],
  };

  const files = findCarFiles(SEEDS_DIR);

  for (const file of files) {
    const car = JSON.parse(fs.readFileSync(file, 'utf8')) as CarEntry;
    const bucket = classify(car.obtainableVia);
    const name = [car.brand, car.model].filter(Boolean).join(' ') || 'Unknown car';
    const key = car.normalizedKey ?? 'no normalizedKey';
    const relativePath = path.relative(SEEDS_DIR, file);

    buckets[bucket].push(`  ${name} [${key}]\n    ${relativePath}`);
  }

  const lines = [
    'OBTAINABLE VIA REPORT',
    `Generated: ${new Date().toLocaleString()}`,
    `Cars checked: ${files.length}`,
    '',
    `New format: ${buckets.newFormat.length}`,
    `Partial: ${buckets.partial.length}`,
    `Old format: ${buckets.oldFormat.length}`,
    `Missing: ${buckets.missing.length}`,
    '',
  ];

  const sections: [string, Bucket][] = [
    ['NEW FORMAT', 'newFormat'],
    ['PARTIAL — METHODS STILL CONTAIN STRINGS', 'partial'],
    ['OLD FORMAT', 'oldFormat'],
    ['MISSING OBTAINABLE VIA', 'missing'],
  ];

  for (const [title, bucket] of sections) {
    lines.push(`${title} (${buckets[bucket].length})`, '');
    lines.push(...(buckets[bucket].length ? buckets[bucket] : ['  None']));
    lines.push('');
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, lines.join('\n'), 'utf8');

  console.log(`Checked ${files.length} cars.`);
  console.log(`Report saved to: ${OUT_FILE}`);
}

main();
