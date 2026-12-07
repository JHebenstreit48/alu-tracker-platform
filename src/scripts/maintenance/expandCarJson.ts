import fs from 'fs';
import path from 'path';

// Rewrites every car.json: each object on its own lines (2-space indent),
// arrays of plain values (sources, country, from) kept on one line.
// Usage: npm run format:car-json -- --dry   (preview)
//        npm run format:car-json            (apply)
const SEEDS_DIR = path.resolve(__dirname, '../../seeds/cars');
const DRY = process.argv.includes('--dry');

function findCarJson(dir: string, found: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findCarJson(full, found);
    else if (entry.name === 'car.json') found.push(full);
  }
  return found;
}

const VALUE = String.raw`(?:"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?|true|false|null)`;
const PLAIN_ARRAY = new RegExp(String.raw`\[\s*\n\s*(${VALUE}(?:,\s*\n\s*${VALUE})*)\s*\n\s*\]`, 'g');

/** Expanded JSON, with arrays of plain values joined onto one line. */
function format(data: unknown): string {
  const json = JSON.stringify(data, null, 2);
  return json.replace(PLAIN_ARRAY, (_m, inner: string) => `[${inner.split(/,\s*\n\s*/).join(', ')}]`) + '\n';
}

let changed = 0;
let failed = 0;
for (const file of findCarJson(SEEDS_DIR)) {
  const before = fs.readFileSync(file, 'utf8');
  try {
    const after = format(JSON.parse(before));
    if (after === before) continue;
    changed++;
    if (DRY) console.log(`  [dry] ${path.relative(SEEDS_DIR, file)}`);
    else fs.writeFileSync(file, after, 'utf8');
  } catch (err) {
    failed++;
    console.log(`  [skip] ${path.relative(SEEDS_DIR, file)}: ${(err as Error).message}`);
  }
}

console.log(`\n${changed} car.json file(s) ${DRY ? 'would change' : 'rewritten'}${failed ? `, ${failed} unreadable` : ''}.`);