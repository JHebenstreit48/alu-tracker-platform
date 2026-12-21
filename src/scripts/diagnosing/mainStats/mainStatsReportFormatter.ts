import { isFormatOnly } from '@/scripts/diagnosing/mainStats/mainStatsChecks';
import { CAR_CLASSES, LATEST_UPDATE_FROM, isComplete, type MainStatsCar } from '@/scripts/diagnosing/mainStats/mainStatsCars';

interface Counts {
  total: number;
  complete: number;
  incomplete: number;
  formatOnly: number;
  missing: number;
}

type CarTest = (car: MainStatsCar) => boolean;

const GROUPS: [string, CarTest][] = [
  ['Newer (not on MEI)', (car) => car.isNew && !car.isLatestUpdate],
  ['New update cars', (car) => car.isLatestUpdate],
  ['Older cars', (car) => !car.isNew && !car.isLatestUpdate],
];

function countCars(cars: MainStatsCar[]): Counts {
  const incomplete = cars.filter((car) => !isComplete(car));
  const formatOnly = incomplete.filter((car) => isFormatOnly(car.result)).length;
  return {
    total: cars.length,
    complete: cars.length - incomplete.length,
    incomplete: incomplete.length,
    formatOnly,
    missing: incomplete.length - formatOnly,
  };
}

const pad = (value: string | number, width: number): string => String(value).padStart(width);

const header = `${''.padEnd(22)}${pad('Total', 6)}${pad('Complete', 10)}${pad('Incomplete', 12)}${pad('Format only', 13)}${pad('Missing data', 14)}`;

const row = (label: string, c: Counts): string =>
  `${label.padEnd(22)}${pad(c.total, 6)}${pad(c.complete, 10)}${pad(c.incomplete, 12)}${pad(c.formatOnly, 13)}${pad(c.missing, 14)}`;

const groupRows = (cars: MainStatsCar[]): string[] =>
  GROUPS.map(([label, test]) => row(label, countCars(cars.filter(test))));

const marker = (car: MainStatsCar): string => (car.isLatestUpdate ? '  (new update)' : car.isNew ? '  (newer)' : '');

function carEntry(car: MainStatsCar): string {
  return [
    `${car.name} [${car.key ?? 'no normalizedKey'}]${marker(car)}`,
    `  Path: ${car.folder}`,
    ...car.result.details.map((detail) => `  - ${detail}`),
  ].join('\n');
}

export function formatSummary(generated: string, cars: MainStatsCar[], unmatched: string[]): string {
  return [
    'MAIN STATS — SUMMARY',
    `Generated: ${generated}`,
    '',
    header,
    row('All cars', countCars(cars)),
    ...groupRows(cars),
    '',
    ...CAR_CLASSES.map((carClass) => row(`Class ${carClass}`, countCars(cars.filter((car) => car.carClass === carClass)))),
    '',
    `Unmatched notOnMei keys: ${unmatched.length ? unmatched.join(' · ') : 'none'}`,
    '',
    'NOTES',
    'Each class has its own file (classD.txt to classS.txt).',
    `"(new update)" marks cars with an addedDate on or after ${LATEST_UPDATE_FROM}.`,
    '"(newer)" marks other cars not on MEI. Older cars have no marker.',
    'Incomplete = Format only (🟡) + Missing data (❌).',
  ].join('\n');
}

export function formatClassFile(carClass: string, generated: string, cars: MainStatsCar[]): string {
  const c = countCars(cars);
  const incomplete = cars.filter((car) => !isComplete(car));
  const complete = cars.filter(isComplete);
  return [
    `MAIN STATS — CLASS ${carClass} (${c.total}) · ✅ ${c.complete} complete · 🟡 ${c.formatOnly} format only · ❌ ${c.missing} missing data`,
    `Generated: ${generated}`,
    '',
    `INCOMPLETE (${incomplete.length})`,
    '',
    incomplete.length ? incomplete.map(carEntry).join('\n\n') : 'None',
    '',
    `COMPLETE (${complete.length})`,
    ...(complete.length ? complete.map((car) => `  ${car.name}${marker(car)}`) : ['None']),
    '',
    'BY GROUP',
    header,
    ...groupRows(cars),
  ].join('\n');
}