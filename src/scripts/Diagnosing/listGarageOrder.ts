import fs from 'fs';
import path from 'path';
import type { GarageCar } from '@/types/scripts';
import { findGarageCarFiles, findGarageDuplicates, findGarageGaps, readGarageCar } from '@/utils/scripts/carData';

// Usage: npm run list:garage-order                 (writes lists/garageOrder/garage-order.txt)
//        npm run list:garage-order -- --missing    (also lists cars with no garageOrder)
//        npm run list:garage-order -- --json       (also writes lists/garageOrder/json/ClassD.json … ClassS.json)
const SEEDS_DIR = path.resolve(__dirname, '../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../lists/garageOrder');
const JSON_DIR = path.join(OUT_DIR, 'json');
const CLASSES = ['D', 'C', 'B', 'A', 'S'] as const;
const SHOW_MISSING = process.argv.includes('--missing');
const WRITE_JSON = process.argv.includes('--json');

// One file per class, in garage order, with / in folder paths
function writeClassJson(numbered: GarageCar[]): void {
  fs.mkdirSync(JSON_DIR, { recursive: true });
  for (const carClass of CLASSES) {
    const json = numbered
      .filter((c) => c.carClass === carClass)
      .map((c) => ({ garageOrder: c.order, name: c.name, normalizedKey: c.key, folder: c.folder.replace(/\\/g, '/') }));
    fs.writeFileSync(path.join(JSON_DIR, `Class${carClass}.json`), JSON.stringify(json, null, 2) + '\n');
  }
}

function main(): void {
  const cars = findGarageCarFiles(SEEDS_DIR)
    .map((file) => readGarageCar(file, SEEDS_DIR))
    .filter((c): c is GarageCar => c !== null);
  const total = cars.length;
  const numbered = cars.filter((c) => c.order !== null).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const unnumbered = cars.filter((c) => c.order === null).sort((a, b) => a.name.localeCompare(b.name));
  const max = numbered.length ? (numbered[numbered.length - 1].order ?? 0) : 0;
  const outOfRange = numbered.filter((c) => (c.order ?? 0) < 1 || (c.order ?? 0) > total);
  const gaps = findGarageGaps(new Set(numbered.map((c) => c.order ?? 0)), total);
  const duplicates = findGarageDuplicates(numbered);

  const lines: string[] = [
    `GARAGE ORDER — generated ${new Date().toLocaleString()}`,
    `Cars in database: ${total} · with garageOrder: ${numbered.length} · without: ${unnumbered.length}`,
    `Garage numbers: 1–${total} · highest used: ${max}${max > total ? ' ⚠️ above car count' : ''} · missing numbers: ${gaps.count}`,
    '',
    '── Numbered cars ──',
    ...numbered.map((c) => `${String(c.order).padStart(4)}  ${c.carClass}  ${c.name}`),
    '',
    `── Gaps (numbers 1–${total} no car has yet) ──`,
    gaps.text || 'none',
    '',
    `── Out of range (not 1–${total}) ──`,
    ...(outOfRange.length ? outOfRange.map((c) => `${String(c.order).padStart(4)}  ${c.carClass}  ${c.name}`) : ['none']),
    '',
    '── Duplicates ──',
    ...(duplicates.length ? duplicates.map(([n, names]) => `${n}: ${names.join(' · ')}`) : ['none']),
  ];
  if (SHOW_MISSING) {
    lines.push('', `── Without garageOrder (${unnumbered.length}) ──`);
    lines.push(...unnumbered.map((c) => `  ${c.carClass}  ${c.name}  [${c.key}]`));
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'garage-order.txt'), lines.join('\n') + '\n');
  if (WRITE_JSON) writeClassJson(numbered);
  console.log(`Wrote lists/garageOrder/garage-order.txt${WRITE_JSON ? ' and json/ClassD–ClassS.json' : ''}`);
  console.log(`  ${total} cars · ${numbered.length} numbered · ${unnumbered.length} without · ${gaps.count} gaps · ${outOfRange.length} out of range · ${duplicates.length} duplicates`);
}

main();