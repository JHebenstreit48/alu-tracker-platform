import path from 'path';
import { NOT_ON_MEI } from '@/scripts/maintenance/removeMei/notOnMei';
import { isFormatOnly } from '@/scripts/Diagnosing/mainStats/mainStatsChecks';
import { isComplete, readMainStatsCars, type MainStatsCar } from '@/scripts/Diagnosing/mainStats/mainStatsCars';

const SEEDS_DIR = path.resolve(__dirname, '../../../seeds/cars');
const DETAILS = process.argv.includes('--details');
const KEYS_ARG = process.argv.find((arg) => arg.startsWith('--keys='));
const ONLY_KEYS = KEYS_ARG ? new Set(KEYS_ARG.slice(7).split(',').map((k) => k.trim()).filter(Boolean)) : null;

function carLine(car: MainStatsCar): string {
  const line = `  ${car.folder}  [${car.key ?? 'no normalizedKey'}]  (${car.result.labels.join(', ')})`;
  return DETAILS && car.result.details.length ? `${line}\n      - ${car.result.details.join('\n      - ')}` : line;
}

function printGroup(title: string, lines: string[]): void {
  if (lines.length) console.log(`${title} (${lines.length})\n${lines.join('\n')}\n`);
}

function main(): void {
  const allCars = readMainStatsCars(SEEDS_DIR);
  const foundKeys = new Set(allCars.map((car) => car.key));
  const cars = ONLY_KEYS ? allCars.filter((car) => car.key !== null && ONLY_KEYS.has(car.key)) : allCars;
  const incomplete = cars.filter((car) => !isComplete(car));
  const newer = incomplete.filter((car) => car.isNew);
  const older = incomplete.filter((car) => !car.isNew);
  const newTotal = cars.filter((car) => car.isNew).length;
  const formatOnly = incomplete.filter((car) => isFormatOnly(car.result)).length;

  console.log(`Checked ${cars.length} cars`);
  console.log(`  Complete main stats: ${cars.length - incomplete.length}`);
  console.log(`  Not complete: ${incomplete.length} (${formatOnly} only need number formatting)`);
  if (newTotal) console.log(`    Newer cars (not on MEI): ${newer.length} of ${newTotal}`);
  if (cars.length - newTotal) console.log(`    Older cars: ${older.length} of ${cars.length - newTotal}`);
  console.log('');

  const unmatched = [...(ONLY_KEYS ?? NOT_ON_MEI)].filter((key) => !foundKeys.has(key));
  printGroup(ONLY_KEYS ? 'Unknown --keys' : 'Unmatched notOnMei keys', unmatched.map((key) => `  ${key}`));
  printGroup('NEWER CARS (not on MEI)', newer.map(carLine));
  printGroup('OLDER CARS', older.map(carLine));
}

main();