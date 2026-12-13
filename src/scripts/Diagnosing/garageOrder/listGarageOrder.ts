import fs from 'fs';
import path from 'path';
import type { GarageCar } from '@/types/scripts';
import { findGarageCarFiles, findGarageDuplicates, findGarageGaps, readGarageCar } from '@/utils/scripts/carData';
import { compareGarageOrder, GARAGE_CLASSES, garageRow } from '@/scripts/Diagnosing/garageOrder/compareGarageOrder';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../../lists/garageOrder');
const JSON_DIR = path.join(OUT_DIR, 'json');
const SHOW_MISSING = process.argv.includes('--missing');
const WRITE_JSON = process.argv.includes('--json');

function writeClassJson(numbered: GarageCar[]): void {
  fs.mkdirSync(JSON_DIR, { recursive: true });
  for (const carClass of GARAGE_CLASSES) {
    const json = numbered
      .filter((c) => c.carClass === carClass)
      .map((c) => ({ garageOrder: c.order, name: c.name, normalizedKey: c.key, folder: c.folder.replace(/\\/g, '/') }));
    fs.writeFileSync(path.join(JSON_DIR, `Class${carClass}.json`), JSON.stringify(json, null, 2) + '\n');
  }
}

function writeText(name: string, text: string): void {
  fs.writeFileSync(path.join(OUT_DIR, name), text);
  console.log(`  ${name} (${text.split('\n').length - 1} lines)`);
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
  const compare = compareGarageOrder(cars);
  const generated = new Date().toLocaleString();

  const lines: string[] = [
    `GARAGE ORDER — SUMMARY · generated ${generated}`,
    `Cars in database: ${total} · with garageOrder: ${numbered.length} · without: ${unnumbered.length}`,
    `Garage numbers: 1–${total} · highest used: ${max}${max > total ? ' ⚠️ above car count' : ''} · missing numbers: ${gaps.count}`,
    'Each class has its own file (classD.txt to classS.txt).',
    '',
    ...compare.lines,
    '',
    `── Gaps (numbers 1–${total} no car has yet) ──`,
    gaps.text || 'none',
    '',
    `── Out of range (not 1–${total}) ──`,
    ...(outOfRange.length ? outOfRange.map((c) => garageRow(c.order, c.carClass, c.name)) : ['none']),
    '',
    '── Duplicates ──',
    ...(duplicates.length ? duplicates.map(([n, names]) => `${n}: ${names.join(' · ')}`) : ['none']),
  ];
  if (SHOW_MISSING) {
    lines.push('', `── Without garageOrder (${unnumbered.length}) ──`);
    lines.push(...unnumbered.map((c) => `  ${c.carClass}  ${c.name}  [${c.key}]`));
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Wrote to lists/garageOrder:`);
  writeText('summary.txt', lines.join('\n') + '\n');
  GARAGE_CLASSES.forEach((carClass) => writeText(`class${carClass}.txt`, compare.classFile(carClass, generated)));
  if (WRITE_JSON) {
    writeClassJson(numbered);
    console.log('  json/ClassD.json to json/ClassS.json');
  }
  console.log(`  ${total} cars · ${numbered.length} numbered · ${unnumbered.length} without · ${gaps.count} gaps · ${outOfRange.length} out of range · ${duplicates.length} duplicates`);
  console.log(compare.summary);
}

main();