import fs from 'fs';
import path from 'path';
import type { GarageCar } from '@/types/scripts';
import { findGarageCarFiles, findGarageDuplicates, findGarageGaps, readGarageCar } from '@/utils/scripts/carData';
import { compareGarageOrder, GARAGE_CLASSES, garageRow } from '@/scripts/diagnosing/garageOrder/compareGarageOrder';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const OUT_DIR = path.resolve(__dirname, '../../../../lists/garageOrder');
const SHOW_MISSING = process.argv.includes('--missing');
const TIMESTAMP_PATTERN = /\d{1,2}\/\d{1,2}\/\d{4},\s\d{1,2}:\d{2}:\d{2}\s?[AP]M/g;

interface ReportFile {
  name: string;
  text: string;
}

function withoutTimestamp(text: string): string {
  return text.replace(TIMESTAMP_PATTERN, '').trimEnd();
}

function hasChanged({ name, text }: ReportFile): boolean {
  const file = path.join(OUT_DIR, name);
  if (!fs.existsSync(file)) return true;
  return withoutTimestamp(fs.readFileSync(file, 'utf8')) !== withoutTimestamp(text);
}

function writeText({ name, text }: ReportFile): void {
  fs.writeFileSync(path.join(OUT_DIR, name), text);
  console.log(`  ${name} (${text.split('\n').length} lines)`);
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

  const summary: ReportFile = { name: 'summary.txt', text: lines.join('\n') };
  const classFiles: ReportFile[] = GARAGE_CLASSES.map((carClass) => ({
    name: `class${carClass}.txt`,
    text: compare.classFile(carClass, generated),
  }));
  const changedClasses = classFiles.filter(hasChanged);
  const unchangedClasses = classFiles.filter((file) => !changedClasses.includes(file));

  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`  ${total} cars · ${numbered.length} numbered · ${unnumbered.length} without · ${gaps.count} gaps · ${outOfRange.length} out of range · ${duplicates.length} duplicates`);
  console.log(compare.summary);

  if (changedClasses.length === 0 && !hasChanged(summary)) {
    console.log('No changes since the last run · nothing written');
    return;
  }

  console.log('Wrote to lists/garageOrder:');
  writeText(summary);
  changedClasses.forEach(writeText);
  if (unchangedClasses.length > 0) {
    console.log(`Unchanged: ${unchangedClasses.map((file) => file.name).join(', ')}`);
  }
}

main();