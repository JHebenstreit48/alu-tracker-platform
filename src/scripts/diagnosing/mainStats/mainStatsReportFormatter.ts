import { isFormatOnly } from '@/scripts/diagnosing/mainStats/mainStatsChecks';
import { CAR_CLASSES, isComplete, type MainStatsCar } from '@/scripts/diagnosing/mainStats/mainStatsCars';

interface Counts {
  total: number;
  complete: number;
  incomplete: number;
  formatOnly: number;
}

function countCars(cars: MainStatsCar[]): Counts {
  const incomplete = cars.filter((car) => !isComplete(car));
  return {
    total: cars.length,
    complete: cars.length - incomplete.length,
    incomplete: incomplete.length,
    formatOnly: incomplete.filter((car) => isFormatOnly(car.result)).length,
  };
}

const pad = (value: string | number, width: number): string => String(value).padStart(width);

const row = (label: string, c: Counts): string =>
  `${label.padEnd(22)}${pad(c.total, 6)}${pad(c.complete, 10)}${pad(c.incomplete, 12)}${pad(c.formatOnly, 13)}`;

function carEntry(car: MainStatsCar): string {
  return [
    `${car.name} [${car.key ?? 'no normalizedKey'}]${car.isNew ? '  (new)' : ''}`,
    `  Path: ${car.folder}`,
    ...car.result.details.map((detail) => `  - ${detail}`),
  ].join('\n');
}

export function formatSummary(generated: string, cars: MainStatsCar[], unmatched: string[]): string {
  return [
    'MAIN STATS — SUMMARY',
    `Generated: ${generated}`,
    '',
    `${''.padEnd(22)}${pad('Total', 6)}${pad('Complete', 10)}${pad('Incomplete', 12)}${pad('Format only', 13)}`,
    row('All cars', countCars(cars)),
    row('Newer (not on MEI)', countCars(cars.filter((car) => car.isNew))),
    row('Older cars', countCars(cars.filter((car) => !car.isNew))),
    '',
    ...CAR_CLASSES.map((carClass) => row(`Class ${carClass}`, countCars(cars.filter((car) => car.carClass === carClass)))),
    '',
    `Unmatched notOnMei keys: ${unmatched.length ? unmatched.join(' · ') : 'none'}`,
    '',
    'NOTES',
    'Each class has its own file (classD.txt to classS.txt).',
    '"(new)" marks cars not on MEI. "Format only" cars only need number formatting.',
  ].join('\n');
}

export function formatClassFile(carClass: string, generated: string, cars: MainStatsCar[]): string {
  const c = countCars(cars);
  const incomplete = cars.filter((car) => !isComplete(car));
  const complete = cars.filter(isComplete);
  return [
    `MAIN STATS — CLASS ${carClass} (${c.total}) · ✅ ${c.complete} complete · ☐ ${c.incomplete} incomplete (${c.formatOnly} format only)`,
    `Generated: ${generated}`,
    '',
    `INCOMPLETE (${incomplete.length})`,
    '',
    incomplete.length ? incomplete.map(carEntry).join('\n\n') : 'None',
    '',
    `COMPLETE (${complete.length})`,
    ...(complete.length ? complete.map((car) => `  ${car.name}${car.isNew ? '  (new)' : ''}`) : ['None']),
  ].join('\n');
}