import fs from 'fs';
import path from 'path';
import type { GarageCar } from '@/types/scripts';
import { findGarageCarFiles, findGarageDuplicates, findGarageGaps, readGarageCar } from '@/utils/scripts/carData';

// Usage: npm run list:garage-order                 (writes lists/garageOrder/garage-order.txt)
//        npm run list:garage-order -- --missing    (also lists cars with no garageOrder)
//        npm run list:garage-order -- --json       (also writes lists/garageOrder/garage-order.json)
const SEEDS_DIR = path.resolve(__dirname, '../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../lists/garageOrder');
const SHOW_MISSING = process.argv.includes('--missing');
const WRITE_JSON = process.argv.includes('--json');

function main(): void {
  const cars = findGarageCarFiles(SEEDS_DIR)
    .map((file) => readGarageCar(file, SEEDS_DIR))
    .filter((c): c is GarageCar => c !== null);
  const numbered = cars.filter((c) => c.order !== null).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const unnumbered = cars.filter((c) => c.order === null).sort((a, b) => a.name.localeCompare(b.name));
  const max = numbered.length ? (numbered[numbered.length - 1].order ?? 0) : 0;
  const gaps = findGarageGaps(new Set(numbered.map((c) => c.order ?? 0)), max);
  const duplicates = findGarageDuplicates(numbered);

  const lines: string[] = [
    `GARAGE ORDER — generated ${new Date().toLocaleString()}`,
    `Cars: ${cars.length} · with garageOrder: ${numbered.length} · without: ${unnumbered.length}`,
    `Highest number: ${max} · missing numbers: ${gaps.count}`,
    '',
    '── Numbered cars ──',
    ...numbered.map((c) => `${String(c.order).padStart(4)}  ${c.carClass}  ${c.name}`),
    '',
    '── Gaps (numbers no car has yet) ──',
    gaps.text,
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
  if (WRITE_JSON) {
    const json = numbered.map((c) => ({ garageOrder: c.order, class: c.carClass, name: c.name, normalizedKey: c.key, folder: c.folder }));
    fs.writeFileSync(path.join(OUT_DIR, 'garage-order.json'), JSON.stringify(json, null, 2) + '\n');
  }
  console.log(`Wrote lists/garageOrder/garage-order.txt${WRITE_JSON ? ' and garage-order.json' : ''}`);
  console.log(`  ${numbered.length} numbered · ${unnumbered.length} without · ${gaps.count} gaps · ${duplicates.length} duplicates`);
}

main();